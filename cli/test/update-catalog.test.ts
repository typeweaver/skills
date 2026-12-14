import { afterEach, assert, it } from "@effect/vitest";
import {
  chmodSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import type { ContentSelection, Env, ReceiptV2 } from "../src/domain.js";
import { isRecord } from "../src/domain.js";
import { rootPaths } from "../src/env.js";
import { installLifecycle } from "../src/install-lifecycle.js";
import { followsCatalog, readReceiptState, SKILLS_OF_0_3_0 } from "../src/receipt.js";
import { uninstallLifecycle } from "../src/uninstall-lifecycle.js";
import { updateLifecycle } from "../src/update-lifecycle.js";

const repository = resolve(import.meta.dirname, "../..");
const newSkill = "arrive-later";
const newerSkill = "arrive-last";
const temporaryDirectories = new Set<string>();

const temporaryDirectory = (prefix: string): string => {
  const directory = mkdtempSync(join(tmpdir(), prefix));
  temporaryDirectories.add(directory);
  return directory;
};

afterEach(() => {
  for (const directory of temporaryDirectories) {
    rmSync(directory, { recursive: true, force: true });
  }
  temporaryDirectories.clear();
});

const temporaryEnv = (): Env => {
  const home = temporaryDirectory("equip-it-catalog-");
  return {
    home,
    codexHome: join(home, ".codex"),
    configHome: join(home, ".config"),
    kiroHome: join(home, ".kiro"),
  };
};

/** A package that bundles exactly the named skills. */
const packageOf = (names: ReadonlyArray<string>): string => {
  const content = temporaryDirectory("equip-it-content-");
  cpSync(join(repository, "agents"), join(content, "agents"), { recursive: true });
  for (const name of names) {
    cpSync(
      join(repository, "skills", "engineering", "shape-it"),
      join(content, "skills", "engineering", name),
      { recursive: true },
    );
  }
  return content;
};

const install = (env: Env, contentDirectory: string, skills: ContentSelection) =>
  installLifecycle(
    {
      env,
      contentDirectory,
      harnesses: ["claude-code", "codex"],
      skills,
      agents: { kind: "none" },
      mode: "symlink",
      force: false,
      dryRun: false,
    },
    "1.0.0",
  );

const update = (
  env: Env,
  contentDirectory: string,
  options: { readonly force?: boolean; readonly dryRun?: boolean } = {},
) =>
  updateLifecycle(
    { env, contentDirectory, force: options.force ?? false, dryRun: options.dryRun ?? false },
    "1.1.0",
  );

const canonical = (env: Env, name: string): string => join(env.home, ".agents", "skills", name);

const installed = (env: Env, name: string): boolean =>
  existsSync(join(canonical(env, name), "SKILL.md"));

const takesEverySkill = (env: Env): boolean | undefined => {
  const state = readReceiptState(rootPaths(env));
  return state.kind === "valid" ? state.receipt.allSkills : undefined;
};

const rewriteSelectionRecord = (env: Env, allSkills: boolean | undefined): void => {
  const path = join(rootPaths(env).state, "receipt.json");
  const receipt: unknown = JSON.parse(readFileSync(path, "utf8"));
  assert.isTrue(isRecord(receipt));
  if (isRecord(receipt)) {
    const { allSkills: _, ...rest } = receipt;
    const next = allSkills === undefined ? rest : { ...rest, allSkills };
    writeFileSync(path, `${JSON.stringify(next, null, 2)}\n`);
  }
};

const baseline = [...SKILLS_OF_0_3_0];
const afterBaseline = ["craft-it", "shape-it", newSkill];

it("update adds a new bundled skill to an installation that took every skill", () => {
  const env = temporaryEnv();
  install(env, packageOf(["craft-it", "shape-it"]), { kind: "all" });
  assert.isTrue(takesEverySkill(env));
  const report = update(env, packageOf(["craft-it", "shape-it", newSkill]));
  assert.isTrue(installed(env, newSkill));
  assert.isTrue(existsSync(join(env.home, ".claude", "skills", newSkill)));
  assert.isUndefined(report.skillsNotInstalled);
  assert.isTrue(takesEverySkill(env));
});

it("update keeps a named selection and reports the new bundled skill", () => {
  const env = temporaryEnv();
  install(env, packageOf(["craft-it", "shape-it"]), { kind: "names", names: ["shape-it"] });
  assert.isFalse(takesEverySkill(env));
  const report = update(env, packageOf(["craft-it", "shape-it", newSkill]));
  assert.isFalse(installed(env, newSkill));
  assert.deepEqual(report.skillsNotInstalled, [newSkill, "craft-it"].toSorted());
  assert.isFalse(takesEverySkill(env));
});

it("a receipt without the record that holds every 0.3.0 skill gets new skills", () => {
  const env = temporaryEnv();
  install(env, packageOf(baseline), { kind: "all" });
  rewriteSelectionRecord(env, undefined);
  update(env, packageOf(afterBaseline));
  assert.isTrue(installed(env, newSkill));
  assert.isFalse(installed(env, "aurelius"));
  assert.isTrue(takesEverySkill(env));
});

const receiptHolding = (names: ReadonlyArray<string>, allSkills?: boolean): ReceiptV2 => ({
  schemaVersion: 2,
  packageVersion: "0.3.0",
  ...(allSkills === undefined ? {} : { allSkills }),
  components: names.map((name) => ({
    key: `skill:${name}`,
    kind: "skill",
    name,
    consumers: ["codex"],
    artifacts: [],
    requestedMode: "symlink",
  })),
});

it("a receipt without the record counts only when it holds every 0.3.0 skill", () => {
  assert.isTrue(followsCatalog(receiptHolding(baseline)));
  for (const missing of baseline) {
    const rest = baseline.filter((name) => name !== missing);
    assert.isFalse(followsCatalog(receiptHolding(rest)), `without ${missing}`);
  }
  assert.isFalse(followsCatalog(receiptHolding(baseline, false)));
  assert.isTrue(followsCatalog(receiptHolding(["craft-it"], true)));
});

it("a receipt without the record that lacks a 0.3.0 skill keeps its selection", () => {
  const env = temporaryEnv();
  install(env, packageOf(baseline), {
    kind: "names",
    names: baseline.filter((name) => name !== "own-it"),
  });
  rewriteSelectionRecord(env, undefined);
  update(env, packageOf(afterBaseline));
  assert.isFalse(installed(env, newSkill));
  assert.isFalse(takesEverySkill(env));
});

it("a recorded named selection is not inferred to take every skill", () => {
  const env = temporaryEnv();
  install(env, packageOf(baseline), { kind: "all" });
  rewriteSelectionRecord(env, false);
  update(env, packageOf(afterBaseline));
  assert.isFalse(installed(env, newSkill));
});

it("update does not bring back a skill the user uninstalled", () => {
  const env = temporaryEnv();
  const first = packageOf(["craft-it", "shape-it"]);
  install(env, first, { kind: "all" });
  uninstallLifecycle(
    {
      env,
      contentDirectory: first,
      force: false,
      dryRun: false,
      skills: { kind: "names", names: ["shape-it"] },
    },
    "1.0.0",
  );
  assert.isFalse(takesEverySkill(env));
  update(env, packageOf(["craft-it", "shape-it", newSkill]));
  assert.isFalse(installed(env, "shape-it"));
  assert.isFalse(installed(env, newSkill));
});

it("installing a further skill by name keeps an installation on the whole catalog", () => {
  const env = temporaryEnv();
  install(env, packageOf(["craft-it", "shape-it"]), { kind: "all" });
  install(env, packageOf(["craft-it", "shape-it", newSkill]), { kind: "names", names: [newSkill] });
  assert.isTrue(takesEverySkill(env));
  update(env, packageOf(["craft-it", "shape-it", newSkill, newerSkill]));
  assert.isTrue(installed(env, newerSkill));
});

it("a new skill reaches only the harnesses that hold every installed skill", () => {
  const env = temporaryEnv();
  const first = packageOf(["craft-it", "shape-it"]);
  const request = {
    env,
    contentDirectory: first,
    agents: { kind: "none" as const },
    mode: "symlink" as const,
    force: false,
    dryRun: false,
  };
  installLifecycle({ ...request, harnesses: ["codex"], skills: { kind: "all" } }, "1.0.0");
  installLifecycle(
    { ...request, harnesses: ["claude-code"], skills: { kind: "names", names: ["craft-it"] } },
    "1.0.0",
  );
  update(env, packageOf(["craft-it", "shape-it", newSkill]));
  assert.isTrue(installed(env, newSkill));
  assert.isFalse(existsSync(join(env.home, ".claude", "skills", newSkill)));
  assert.isTrue(existsSync(join(env.home, ".claude", "skills", "craft-it")));
});

it("update leaves an occupied target of a new skill alone, even with force", () => {
  const env = temporaryEnv();
  install(env, packageOf(["craft-it", "shape-it"]), { kind: "all" });
  mkdirSync(canonical(env, newSkill), { recursive: true });
  writeFileSync(join(canonical(env, newSkill), "notes.txt"), "mine");
  const report = update(env, packageOf(["craft-it", "shape-it", newSkill]), {
    force: true,
    dryRun: false,
  });
  assert.equal(readFileSync(join(canonical(env, newSkill), "notes.txt"), "utf8"), "mine");
  assert.isFalse(installed(env, newSkill));
  assert.deepEqual(report.skillsNotInstalled, [newSkill]);
});

it("a dry run reports the planned result and changes nothing", () => {
  const env = temporaryEnv();
  install(env, packageOf(["craft-it", "shape-it"]), { kind: "all" });
  const report = update(env, packageOf(["craft-it", "shape-it", newSkill]), {
    force: false,
    dryRun: true,
  });
  assert.isTrue(report.dryRun);
  assert.isTrue(
    report.actions.some(
      (action) => action.kind === "Create" && action.node.relativePath === newSkill,
    ),
  );
  assert.isUndefined(report.skillsNotInstalled);
  assert.isFalse(installed(env, newSkill));
});

it.skipIf(process.platform === "win32" || process.getuid?.() === 0)(
  "update leaves out a new skill whose harness folder exists and cannot be read",
  () => {
    const env = temporaryEnv();
    install(env, packageOf(["craft-it", "shape-it"]), { kind: "all" });
    const occupied = join(env.home, ".claude", "skills", newSkill);
    mkdirSync(occupied, { mode: 0o000 });
    try {
      const report = update(env, packageOf(["craft-it", "shape-it", newSkill]));
      assert.isFalse(installed(env, newSkill));
      assert.deepEqual(report.skillsNotInstalled, [newSkill]);
    } finally {
      chmodSync(occupied, 0o755);
    }
  },
);

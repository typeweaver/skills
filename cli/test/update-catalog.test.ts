import { afterEach, assert, it } from "@effect/vitest";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import type { ContentSelection, Env } from "../src/domain.js";
import { isRecord } from "../src/domain.js";
import { rootPaths } from "../src/env.js";
import { installLifecycle } from "../src/install-lifecycle.js";
import { readReceiptState } from "../src/receipt.js";
import { uninstallLifecycle } from "../src/uninstall-lifecycle.js";
import { updateLifecycle } from "../src/update-lifecycle.js";

const repository = resolve(import.meta.dirname, "../..");
const newSkill = "arrive-later";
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

const installRequest = (env: Env, skills: ContentSelection) => ({
  env,
  contentDirectory: repository,
  harnesses: ["claude-code", "codex"] as const,
  skills,
  agents: { kind: "none" as const },
  mode: "symlink" as const,
  force: false,
  dryRun: false,
});

/** A later package: the repository's content plus one skill it did not have. */
const laterPackage = (): string => {
  const content = temporaryDirectory("equip-it-content-");
  cpSync(join(repository, "skills"), join(content, "skills"), { recursive: true });
  cpSync(join(repository, "agents"), join(content, "agents"), { recursive: true });
  cpSync(
    join(content, "skills", "engineering", "shape-it"),
    join(content, "skills", "engineering", newSkill),
    { recursive: true },
  );
  return content;
};

const update = (env: Env, contentDirectory: string) =>
  updateLifecycle({ env, contentDirectory, force: false, dryRun: false }, "1.1.0");

const installed = (env: Env, name: string): boolean =>
  existsSync(join(env.home, ".agents", "skills", name, "SKILL.md"));

const dropSelectionRecord = (env: Env): void => {
  const path = join(rootPaths(env).state, "receipt.json");
  const receipt: unknown = JSON.parse(readFileSync(path, "utf8"));
  assert.isTrue(isRecord(receipt));
  if (isRecord(receipt)) {
    const { allSkills: _, ...rest } = receipt;
    writeFileSync(path, `${JSON.stringify(rest, null, 2)}\n`);
  }
};

it("update adds a new bundled skill to an installation that took every skill", () => {
  const env = temporaryEnv();
  installLifecycle(installRequest(env, { kind: "all" }), "1.0.0");
  const report = update(env, laterPackage());
  assert.isTrue(installed(env, newSkill));
  assert.isTrue(existsSync(join(env.home, ".claude", "skills", newSkill)));
  assert.isUndefined(report.skillsNotInstalled);
});

it("update keeps a named selection and reports the new bundled skill", () => {
  const env = temporaryEnv();
  installLifecycle(installRequest(env, { kind: "names", names: ["shape-it"] }), "1.0.0");
  const report = update(env, laterPackage());
  assert.isFalse(installed(env, newSkill));
  assert.isTrue(report.skillsNotInstalled?.includes(newSkill));
});

it("update adds new skills to a receipt without the record that holds every earlier skill", () => {
  const env = temporaryEnv();
  installLifecycle(installRequest(env, { kind: "all" }), "1.0.0");
  dropSelectionRecord(env);
  update(env, laterPackage());
  assert.isTrue(installed(env, newSkill));
  const state = readReceiptState(rootPaths(env));
  assert.isTrue(state.kind === "valid" && state.receipt.allSkills === true);
});

it("update keeps a receipt without the record that lacks an earlier skill as it is", () => {
  const env = temporaryEnv();
  installLifecycle(installRequest(env, { kind: "names", names: ["shape-it"] }), "1.0.0");
  dropSelectionRecord(env);
  update(env, laterPackage());
  assert.isFalse(installed(env, newSkill));
});

it("update does not bring back a skill the user uninstalled", () => {
  const env = temporaryEnv();
  installLifecycle(installRequest(env, { kind: "all" }), "1.0.0");
  uninstallLifecycle(
    {
      env,
      contentDirectory: repository,
      force: false,
      dryRun: false,
      skills: { kind: "names", names: ["shape-it"] },
    },
    "1.0.0",
  );
  update(env, laterPackage());
  assert.isFalse(installed(env, "shape-it"));
  assert.isFalse(installed(env, newSkill));
});

it("installing one more skill keeps an installation on the whole catalog", () => {
  const env = temporaryEnv();
  installLifecycle(installRequest(env, { kind: "all" }), "1.0.0");
  installLifecycle(installRequest(env, { kind: "names", names: ["shape-it"] }), "1.0.0");
  update(env, laterPackage());
  assert.isTrue(installed(env, newSkill));
});

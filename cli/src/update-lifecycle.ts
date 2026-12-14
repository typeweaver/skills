import type { DesiredComponent, ReceiptV2, RootPaths, SkillComponentReceipt } from "./domain.js";
import { HARNESSES } from "./domain.js";
import { buildAgentComponent, buildSkillComponent } from "./content.js";
import type { ActionReport, BuiltMutation, PreparedLifecycle, UpdateRequest } from "./lifecycle.js";
import {
  buildNextReceipt,
  executeMutation,
  inspectForPlan,
  prepareLifecycle,
} from "./lifecycle.js";
import { planComponents } from "./planner.js";
import {
  agentsRequireSkills,
  followsCatalog,
  hasAgentWithoutSkill,
  installedSkillNames,
  readReceiptState,
} from "./receipt.js";

const bundledSkills = (prepared: PreparedLifecycle): ReadonlySet<string> =>
  new Set(prepared.index.skills.keys());

const newSkills = (
  prepared: PreparedLifecycle,
  receipt: ReceiptV2,
): ReadonlyArray<DesiredComponent> => {
  const installed = receipt.components.filter(
    (component): component is SkillComponentReceipt => component.kind === "skill",
  );
  const first = installed[0];
  if (first === undefined) {
    return [];
  }
  const names = installedSkillNames(receipt);
  const consumers = HARNESSES.filter((harness) =>
    installed.some((component) => component.consumers.includes(harness)),
  );
  return [...prepared.index.skills.keys()]
    .filter((name) => !names.has(name))
    .flatMap((name): ReadonlyArray<DesiredComponent> => {
      const desired = buildSkillComponent(prepared.index, name, consumers, first.requestedMode);
      return desired === undefined ? [] : [desired];
    });
};

const recordedComponents = (
  prepared: PreparedLifecycle,
  receipt: ReceiptV2,
): ReadonlyArray<DesiredComponent> =>
  receipt.components.flatMap((component): ReadonlyArray<DesiredComponent> => {
    const desired =
      component.kind === "skill"
        ? buildSkillComponent(
            prepared.index,
            component.name,
            component.consumers,
            component.requestedMode,
          )
        : buildAgentComponent(prepared.index, component.name, component.consumers);
    return desired === undefined ? [] : [desired];
  });

const requireManagedReceipt = (roots: RootPaths): ReceiptV2 => {
  const state = readReceiptState(roots);
  if (state.kind === "valid" && state.receipt.components.length > 0) {
    return state.receipt;
  }
  const detail = state.kind === "missing" ? "missing" : state.kind;
  throw new Error(`A valid, non-empty Receipt v2 is required for update (${detail}).`);
};

const buildUpdate = (
  prepared: PreparedLifecycle,
  request: UpdateRequest,
  packageVersion: string,
): BuiltMutation => {
  const receipt = requireManagedReceipt(prepared.roots);
  if (hasAgentWithoutSkill(receipt.components)) {
    throw new Error(
      `This installation records agents but no skills. ${agentsRequireSkills} ` +
        "Run `equip-it install --skills all`, then retry update.",
    );
  }
  const allSkills = followsCatalog(receipt, bundledSkills(prepared));
  const desired = [
    ...recordedComponents(prepared, receipt),
    ...(allSkills ? newSkills(prepared, receipt) : []),
  ];
  if (hasAgentWithoutSkill(desired)) {
    throw new Error(
      `This update would leave agents without any installed skill. ${agentsRequireSkills} ` +
        "Run `equip-it install --skills all` to add the repository skills, then retry update.",
    );
  }
  const next = buildNextReceipt(packageVersion, [], desired, allSkills);
  return {
    plan: planComponents({
      desired,
      previous: receipt.components,
      snapshots: inspectForPlan(prepared.roots, desired, receipt.components),
      roots: prepared.roots,
      force: request.force,
      allowAdoption: false,
      nextReceipt: next,
    }),
    nextReceipt: next,
    componentCount: desired.length,
  };
};

const skillsNotInstalled = (prepared: PreparedLifecycle): ReadonlyArray<string> => {
  const state = readReceiptState(prepared.roots);
  if (state.kind !== "valid") {
    return [];
  }
  const recorded = installedSkillNames(state.receipt);
  return [...prepared.index.skills.keys()].filter((name) => !recorded.has(name)).toSorted();
};

/**
 * Refreshes the components recorded in Receipt v2. An installation that takes every bundled skill
 * also gets the new ones; any other is told which bundled skills it lacks.
 */
export const updateLifecycle = (request: UpdateRequest, packageVersion: string): ActionReport => {
  const prepared = prepareLifecycle(request);
  const report = executeMutation(prepared, request, () =>
    buildUpdate(prepared, request, packageVersion),
  );
  const omitted = skillsNotInstalled(prepared);
  return omitted.length === 0 ? report : { ...report, skillsNotInstalled: omitted };
};

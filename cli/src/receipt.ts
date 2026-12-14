import { lstatSync, readFileSync } from "node:fs";
import type { ReceiptState, ReceiptV2, RootPaths } from "./domain.js";
import { isRecord } from "./domain.js";
import { parseReceipt } from "./receipt-decode.js";

export { isRootId, isSafeRelativePath, parseReceipt } from "./receipt-decode.js";

export const receiptPath = (roots: RootPaths): string => `${roots.state}/receipt.json`;

/** The lead shared by every error when an agent is installed without skills. */
export const agentsRequireSkills =
  "Agents route to other repository skills at runtime, so install the repository skills too.";

/**
 * A component set that records an agent but no skill cannot satisfy an agent
 * that routes to repository skills. It covers a legacy receipt and a resolved
 * update selection whose skills no longer exist in the package.
 */
export const hasAgentWithoutSkill = (
  components: ReadonlyArray<{ readonly kind: "skill" | "agent" }>,
): boolean =>
  components.some((component) => component.kind === "agent") &&
  !components.some((component) => component.kind === "skill");

/** The skills of 0.3.0, the last release whose receipts do not record the selection. */
const SKILLS_BEFORE_SELECTION_WAS_RECORDED: ReadonlyArray<string> = [
  "ask-barbara-liskov",
  "ask-donald-knuth",
  "ask-john-ousterhout",
  "ask-kent-beck",
  "ask-linus-torvalds",
  "ask-martin-fowler",
  "ask-rich-hickey",
  "aurelius",
  "conventional-commit",
  "craft-it",
  "create-pull-request",
  "define-goal",
  "drive-it",
  "nextjs-feature-architecture",
  "own-it",
  "plan-it",
  "pr-review-loop",
  "review-it",
  "scaffold-it",
  "shape-it",
  "summarize-it",
  "to-issues",
];

export const installedSkillNames = (receipt: ReceiptV2): ReadonlySet<string> =>
  new Set(
    receipt.components
      .filter((component) => component.kind === "skill")
      .map((component) => component.name),
  );

/**
 * Whether the installation takes every bundled skill, so an update adds new ones.
 * A receipt without the record counts when it holds every earlier skill the package still bundles.
 */
export const followsCatalog = (receipt: ReceiptV2, bundled: ReadonlySet<string>): boolean => {
  if (receipt.allSkills !== undefined) {
    return receipt.allSkills;
  }
  const installed = installedSkillNames(receipt);
  const surviving = SKILLS_BEFORE_SELECTION_WAS_RECORDED.filter((name) => bundled.has(name));
  return surviving.length > 0 && surviving.every((name) => installed.has(name));
};

const isMissingError = (error: unknown): boolean => isRecord(error) && error["code"] === "ENOENT";

export const readReceiptState = (roots: RootPaths): ReceiptState => {
  try {
    const path = receiptPath(roots);
    const stat = lstatSync(path);
    if (stat.isSymbolicLink() || !stat.isFile()) {
      return { kind: "invalid", message: "Receipt path must be a regular file." };
    }
    return parseReceipt(readFileSync(path, "utf8"));
  } catch (error) {
    if (isMissingError(error)) {
      return { kind: "missing" };
    }
    return { kind: "invalid", message: `Cannot read receipt: ${String(error)}` };
  }
};

export const serializeReceipt = (receipt: ReceiptV2): string =>
  `${JSON.stringify(receipt, null, 2)}\n`;

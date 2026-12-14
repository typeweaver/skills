---
name: craft-it
description: Use whenever code is changed,
  whether for a new feature, bug fix, refactoring, or any other implementation work.
  Not for throwaway prototypes.
---

# Craft It

Build what was agreed, as well as it can be built.
The agreement decides how far the solution goes; the effort does not.
Raise a better direction instead of building it on your own, and note what you find beside the outcome as a follow-up.
Report each choice a competent engineer could have made differently:
what was to decide, the options, your choice, and why.

When the user set a measurable target, such as ten times faster or all call sites,
fix how it is measured before you start: the command, the workload, and what must still hold.
Report the figure you reached on that measure, never a different one that looks better.

## Checks

A check is worth running where its result can change your next decision.
While you work, that is the fast, narrow check on what you touched.
The full suite, end-to-end tests, and CI run once per result that ships on its own, on the head that will ship.
A step you hand to a lead or merge into an integration branch is not that point.
Do not run the full suite locally when CI runs it on the same commit.
When the final run fails, collect every failure, fix them together, and run it again.

Keep the process as light as you found it.
Add no gate the task did not ask for: no new CI job, hook, or required step, and no slower form of an existing one.
Report a check that is too slow for its point; do not skip it, and do not add a faster copy beside it.
A check the repository's instructions or hooks demand at a given point runs there.

## Code

Remove code your change makes unnecessary.
Follow the repository's conventions unless another way is clearly better; then take it and say so.

Write no comments by default.
A comment may state a fact the code cannot: a unit, a contract, the source of a constant.
Never justify, narrate, or record history in a comment.
A justification outlives its reason and keeps the next reader from improving the code.
Document a public interface where its users need it, and nothing else.

Test behavior through public interfaces, with the step that adds it.
Prefer integration tests, and add unit tests for isolated logic such as a calculation or an algorithm.

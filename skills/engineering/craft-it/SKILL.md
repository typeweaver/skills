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
Where the outcome is a measure, fix how it is measured before you start, and report that figure.

## Checks

A check is worth running where its result can change your next decision.
While you work, that is the fast, narrow check on what you touched.
The full suite, end-to-end tests, and CI run once per result that ships on its own, on the head that will ship.
A step you hand to a lead or merge into an integration branch is not that point.
A check that already ran on this state has nothing new to tell you.
When the final run fails, collect every failure, fix them together, and run it again.

Before you add a check, a rule, or a step to the process, say which failure it catches that the existing ones miss.
If you cannot, do not add it; every later change would pay for it.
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

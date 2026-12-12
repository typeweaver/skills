---
name: craft-it
description: Use whenever code is changed,
  whether for a new feature, bug fix, refactoring, or any other implementation work.
  Not for throwaway prototypes.
---

# Craft It

Build what was agreed, as well as it can be built.
The agreement decides how far the solution goes; the effort does not.
Do not shrink the design to keep the change small, and do not grow it past what the goal needs.
If you see a better direction than the agreed one, raise it instead of building it on your own.

Stay on the outcome.
Note what you find beside it as a follow-up and move on.

## Checks

A check is worth running where its result can change your next decision.
While you work, that is the fast, narrow check on what you touched.
The full suite, end-to-end tests, and CI run once per delivery, on the state you intend to deliver.
Do not run the full suite locally when CI runs it on the same commit.
A check the repository's instructions or hooks demand at a given point runs there.
When the final run fails, collect every failure, then fix them together.

## Code

Remove code your change makes unnecessary.
Follow the repository's conventions unless another way is clearly better; then take it and say so.

Write no comments by default.
A comment may state a fact the code cannot: a unit, a contract, the source of a constant.
Never justify, narrate, or record history in a comment.
A justification outlives its reason and keeps the next reader from improving the code.
Document a public interface where its users need it, and nothing else.

Test behavior through public interfaces, not implementation internals.
Prefer integration tests, and add unit tests for isolated logic such as a calculation or an algorithm.
Write the tests for new behavior with the step that adds it.

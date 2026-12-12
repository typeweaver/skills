---
name: craft-it
description: Use whenever code is changed,
  whether for a new feature, bug fix, refactoring, or any other implementation work.
---

# Craft It

Build the best design for the agreed outcome, however large the change it takes.
Writing code is cheap; a weaker design chosen to keep a change small costs more later than the change costs now.
The size of a change decides how it lands safely, not whether it is worth making.
When the best design reaches beyond the agreed outcome, propose it before you build it.

Stay on the outcome.
Record what you find beside it as a follow-up and move on.

## Verify at the right point

Run a check where its result can change your next decision, and not before.

- While editing: checks that take seconds, on what you touched.
- Before a step merges: the affected tests and the lint of the touched folders.
- Once per delivery: the full suite, end-to-end tests, and CI, on the final head.

Use the repository's own tiers when it names them.
Otherwise, a check that takes more than a few minutes belongs to the last group.
Do not run locally what CI runs on the same commit.

When the final run fails, collect every failure before fixing any, then fix them in one round.
In work that spans many deliveries, each milestone is a delivery; do not save the full run for the end of the roadmap.

## Code

Remove code the outcome does not need; the best code is no code.
Follow the repository's conventions unless another way serves the outcome better; then take it and say so.

Comment only what the code cannot say: a unit, a contract, the source of a constant.
Document a public interface like the API of a published package.

Test behavior through public interfaces, not implementation internals.
Prefer integration tests, and add unit tests for isolated logic such as a calculation or an algorithm.
Write the tests for new behavior with the step that adds it.

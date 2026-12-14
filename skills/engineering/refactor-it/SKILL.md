---
name: refactor-it
description: Refactor a large part of a codebase in one sweep, with the full verification once at the end.
  Use when the user asks for a refactoring across many modules, packages, or apps, or has approved a plan that names it.
  Not for changing behavior, and not for a cleanup of leftovers.
---

# Refactor It

Rebuild the structure in one sweep, across every module, package, and app it reaches, then verify once.
In between, the code may fail to build and the checks may be red.
That is the price of not paying for every step, and it is worth it only on safe ground.

## Before you start

- **The net.** The tests must be able to show at the end that behavior survived.
  Judge them against what the refactoring moves: do they test behavior through public interfaces,
  and do they reach the paths you will change?
  Where they do not, say so and write the missing tests first, against the code as it is.
  A test bound to the old structure breaks with it and proves nothing.
- **The ground.** Work where a broken state in between harms no one: a branch, a test system.
  Never where users or other teams depend on the state, such as production or a shared environment,
  unless the user explicitly said so.
- **The target.** The structure you are heading for is agreed, and behavior stays the same.
  The finished change may break only what the user named, such as stored data, a format, or a public interface.
  If that was not said, ask once before you start, with your recommendation.

## Sweep

Follow the order the refactoring needs, not the order that keeps the checks green.
Between steps there is no full suite, no wait for CI, and no review.
Run only what changes your next move, such as the compiler on what you just moved.

Leave nothing of the old shape beside the new: no compatibility layer, alias, or flag for the transition.
Note what you find beside the refactoring and leave it; a second goal doubles the sweep.

With a team, split by area and let each step merge into one integration branch at once.
A brief is all its agent knows: give it the target, its area, the proof that it is done, and when to stop and report.
"Done" is a claim; check it against the repository before you build on it.
Split no further than the machines can carry, and run heavy jobs one at a time.

The speed comes from dropped gates and parallel work.
It never comes from a narrower outcome or a skipped final verification.

## Finish

Freeze the result and run the full verification once: the whole suite, end-to-end tests, and CI.
Collect every failure before you fix one, fix them together, and run it again.
A failing test is evidence: decide whether behavior changed or the test was bound to the old structure,
and repair the code or rewrite the test accordingly. Do not bend a test until it passes.

Then run the `review-it` skill once, on that head.
Merging into the default branch is the user's decision unless they said otherwise.

Report the new structure, what breaks, what the review left open, and what was not verified.

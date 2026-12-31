---
name: learn-it
description: Turn a mistake into a check, so it cannot happen again.
  Use when the user corrects the same thing again, or when a bug or review finding could come back.
---

# Learn It

Change the project so that the next agent cannot make this mistake, even if it has read no instructions.

- Find the kind of mistake, not only this case: look for it in earlier corrections, fixes, and review comments.
- Prevent it with the first of these that works:
  1. **Structure:** one owner and one way to do it; the wrong way is gone.
  2. **Types:** the wrong way does not compile.
  3. **Lint rule:** its message names what to use instead.
  4. **Test:** it fails when the behavior breaks.
  5. **Written rule:** only where judgment is needed, with an example of the mistake.
- Prove that the check fails on the real mistake and passes on the fix.
- Fix the places that already break it.
  Where there are too many for now, let the check fail only on new ones and say how many remain.
- Run it with the same command locally and in CI, so that nobody can skip it.
- Delete the written instruction the check replaces.

Report the kind of mistake, how often it happened, what prevents it now, and why nothing higher in the list worked.

---
name: learn-it
description: Turn a mistake into a check, so it cannot happen again.
  Use after fixing a bug or a review finding, when the user corrects the same thing again,
  or to go through a project's past mistakes.
---

# Learn It

Change the project so that the next agent cannot make this mistake, even if it has read no instructions.

- Find the kind of mistake behind this case, and look for it in earlier fixes, corrections, and review comments.
  Asked to go through the whole project, start from those and take the kinds that keep coming back.
- Catch it before the code runs where you can.
  Structure, types, and static analysis cover every case of the mistake; a test covers the cases someone thought of.
  Take the first of these that works:
  1. **Structure:** one owner and one way to do it; the wrong way is gone.
  2. **Types:** the wrong way does not compile.
  3. **Static analysis:** a lint or analysis rule whose message says what to use instead.
  4. **Test:** only for behavior no static check can see.
     It fails when the behavior breaks, not when the code is rewritten.
  5. **Written rule:** only where judgment is needed, with an example of the mistake.
- Add a check only if it catches the real mistake, leaves correct code alone, and costs less than the mistake.
  If none does, say so and add nothing: a check people work around is worse than no check.
- Prove it: the check fails on the mistake and passes on the fix.
- Fix the places that already break it.
  Where there are too many for now, let the check fail only on new ones and say how many remain.
- Run it with the same command locally and in CI, so nobody can skip it.
- Delete the written instruction the check replaces.
- Just add a rule or a test. Propose a change to the structure or to CI before you make it.

Report the kind of mistake, how often it happened, what prevents it now, and why nothing higher in the list worked.

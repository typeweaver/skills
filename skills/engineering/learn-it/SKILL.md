---
name: learn-it
description: Turn a mistake into a check, so it cannot happen again.
  Use after fixing a bug or a review finding, when the user corrects the same thing again,
  or to go through a project's past mistakes.
---

# Learn It

Change the project so that the next agent cannot make this mistake, even if it has read no instructions.

- Find the kind of mistake behind this case, and look for it in earlier fixes, corrections, and review comments.
  Asked to go through the whole project, start from those, take the kinds that keep coming back,
  and show the list before you add anything.
- Where you can, catch it before the code runs.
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
- Add a type, a lint rule, or a test without asking.
  Where a change to the structure or to CI would be better, add the best check below it now and propose that change.
- Prove it: the check fails on the mistake and passes on the fix.
- Fix the few places that already fail it.
  Where there are many, let the check fail only on new ones and say how many remain.
- Put it in the command that already runs locally and in CI, so nobody can skip it.
- Delete the written instruction the check replaces.

Report the kind of mistake, how often it happened, what prevents it now, and why nothing higher in the list worked.

---
name: review-it
description: Get an independent review of a change before it is delivered, and say whether to merge it or wait.
  Use for a diff, branch, commit, or your own pull request,
  optionally with a number of independent reviewers ("review it 3").
  Not for a pull request someone else wrote, for acting on review feedback, or for documents and plans.
---

# Review It

Get an unbiased verdict on a change: merge, or wait.
A review changes nothing in the code and publishes nothing.

If another agent started you as a reviewer, review the change yourself, return your findings,
and start no reviewers of your own.

## Reviewers

You do not review what you wrote or orchestrated.
Decide yourself, without asking, how much review the change deserves; a number from the user wins.

- **One** is the usual case.
- **Two or three** where a defect would be expensive or hard to undo, where the change is too large for one,
  or where you want a second opinion on its approach.
  Give each its own perspective or area, and leave no part unread.

See which agents, models, and command-line tools you can start here and are signed in to.
Take them in this order, and use different providers before you use one twice:

1. Another provider than the one whose model built the change.
2. Another strong model of the same provider.
3. The same model in a fresh context.

Do not stop or ask because a provider is missing; take the next best.
If you can start no reviewer, review it yourself and say so.

Use the review command the reviewer's own harness ships, such as `codex review` or Claude Code's `/code-review`,
and make sure it is not an installed skill of the same name.
Give each reviewer the exact scope, what the change is meant to achieve, and its perspective,
but not your conclusions.
Ask for findings with file and line.

## Verdict

Check each finding against the code and drop what the code disproves.
On a change you built, list what you dropped and why; every other disagreement counts as required.

- **Required:** something breaks, data is lost or exposed, or the repair costs far more after the merge.
  Name the case that fails.
- **Optional:** everything else worth doing. Leave out what nobody would act on.

Say **Merge** when nothing is required.
Say **Wait** otherwise, and also when a required check is red or running, or something essential could not be verified.

## Report

Lead with the verdict and its reason, then the required changes with file and line, the optional ones as a short list,
and what you could not verify.

Close with who reviewed, on which provider and model, and whether that was enough for this change.
If you would have wanted more, say what, why, and what was missing here to do it.

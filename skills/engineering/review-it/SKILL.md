---
name: review-it
description: Get independent reviewers for a change you built, and say merge or wait.
  Use before your diff, branch, or pull request is merged or handed over.
---

# Review It

Get an unbiased verdict on a change: merge, or wait.
A review changes nothing in the code and publishes nothing.

If another agent started you as a reviewer, review the change yourself, return your findings,
and start no reviewers of your own.

## Reviewers

Do not review what you wrote or orchestrated.
Decide for yourself, without asking, how much review the change deserves; if the user gave a number, use it.

- **None** for a small change that is obvious at a glance and easy to revert, where a defect would be cheap.
  Say that you skipped the review. If the user asked for one, run it.
- **One** is the usual case.
- **Two or three** where a defect would be expensive or hard to undo, where the change is too large for one,
  or where you want a second opinion on its approach.
  Give each its own perspective or area, and leave no part unread.

Check which agents, models, and command-line tools you can start here and are signed in to.
Pick in this order, and use a second provider before you use one twice:

1. A provider other than the one whose model built the change.
2. Another strong model from the same provider.
3. The same model in a fresh context.

Do not stop or ask because a provider is missing; take the next best.
If you cannot start any reviewer, review it yourself and say so.

Use the review command built into the reviewer's own harness, such as `codex review` or Claude Code's `/code-review`;
an installed skill of the same name is not that command.
Give each reviewer the exact scope, what the change is meant to achieve, and the perspective to take,
but not your conclusions.
Ask for findings with file and line.

## Verdict

Check each finding against the code and drop what the code disproves.
On a change you built, list what you dropped and why;
a finding you disagree with but cannot disprove counts as required.

- **Required:** something breaks, data is lost or exposed, or the fix costs far more after the merge.
  Name the case that fails.
- **Optional:** everything else worth doing. Leave out what nobody would act on.

Say **Merge** when nothing is required.
Say **Wait** otherwise, and also when a required check is red or still running,
or something essential could not be verified.

## Report

Lead with the verdict and its reason, then the required changes with file and line, the optional ones as a short list,
and what you could not verify.

Close with who reviewed, on which provider and model, and whether that was enough for this change.
If you wanted more, say what, why, and what kept you from getting it.

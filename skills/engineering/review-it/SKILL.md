---
name: review-it
description: Get an independent review of a change before it is delivered, and say whether to merge it or wait.
  Use for a diff, branch, commit, or your own pull request,
  optionally with a number of independent reviewers ("review it 3").
  Not for a pull request someone else wrote, for acting on review feedback, or for documents and plans.
---

# Review It

Get an unbiased verdict on a change before it is delivered: merge, or wait.
A review changes nothing in the code and publishes nothing.

If another agent started you as a reviewer, you are that reviewer:
review the change yourself, return your findings, and start no reviewers of your own.

## How much review

Decide this yourself, without asking; a number from the user wins.
Look at the change first, then spend what a missed defect in it would cost:

- **One reviewer** is the usual case.
- **Two or three** where a defect would be expensive or hard to undo, such as in access rights, data, or money,
  where the change is too large for one to read in full, or where you want a second opinion on its approach.
  Give each its own perspective or area, and leave no part of the change unread.

## Who reviews

You do not review what you wrote or orchestrated.
Find out which agents, models, and command-line tools you can start here and are signed in to,
and choose each reviewer in this order:

1. Another provider than the one whose model built the change.
2. Another model of the same provider, strong enough for this change.
3. The same model in a fresh context.

With several reviewers, use different providers before you use one twice.
A provider you cannot reach is no reason to stop or to ask; take the next best and note it.
If you can start no reviewer at all, review it yourself and say that no independent review ran.

Use the review command the reviewer's own harness ships, such as `codex review` or Claude Code's `/code-review`.
An installed skill can carry the same name; make sure you start the harness's own.
Where there is none, or it cannot take the scope, ask for the review in your own words.

Give a reviewer the repository, the exact refs, uncommitted files in scope, what the change is meant to achieve,
and its perspective.
Leave out your conclusions and this conversation.
Ask for findings with file and line, and for no edits and nothing published.

## Verdict

Check each finding against the code and drop what the code disproves.
If you wrote or orchestrated the change, you are not its judge:
list what you dropped with the lines that disprove it,
and count every other disagreement as required until the user decides.

- **Required:** the change should not merge without it.
  Something breaks, data is lost or exposed, or the repair costs far more after the merge than before.
  Name the case that fails.
- **Optional:** worth doing, but no reason to wait.
  A finding whose failing case or later cost you cannot name belongs here; one nobody would act on is left out.

Say **Merge** when nothing is required and **Wait** otherwise.
A required check that is red or still running,
or something the merge depends on that you could not verify, also means Wait.

## Report

Lead with the verdict and the reason that decides it.
Then list the required changes with file and line, the optional ones as one short list, and what you could not verify.

Close with a short note on the review itself:
who reviewed, on which provider and model, and whether that was enough for this change.
If you would have wanted more, say what, such as a second provider or another perspective,
why this change calls for it, and what was missing here to do it.

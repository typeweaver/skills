---
name: review-it
description: Get an independent review of a change before it is delivered, and say whether to merge it or wait.
  Use for a diff, branch, or commit, optionally with a number of independent reviewers ("review it 3").
  Not for a pull request someone asks you to approve, for acting on review feedback, or for documents and plans.
---

# Review It

Get an independent verdict on a change before it is delivered: merge, or wait.
A review changes nothing in the code; fixing is the builder's work.

## Reviewers

If you wrote or orchestrated the change, you do not review it.
Start a fresh reviewer that has not seen this conversation,
on a different model family and harness than the one that built the change, where your environment reaches one.
If you cannot start one, review it yourself and say that no independent review ran.

One reviewer is the usual case.
With a number, start that many in parallel and give each a different perspective on this change,
chosen where a miss would cost the most here.
Use the different models and harnesses you can reach before you start the same one twice.
If fewer reviewers ran than asked, say how many and on what.

A change too large for one reviewer to read in full is split by area,
with one reviewer for each area and one for what crosses them.
Size is a reason for more reviewers, never for reading less.

Brief each reviewer with the code, not your conclusion:
the repository, the exact refs, any uncommitted files in scope,
what the change is meant to achieve, and its perspective.
Ask it to review with its harness's own review command where it has one,
to return findings with file and line, and to edit and publish nothing.
What to check is the reviewer's judgment.

If another agent started you as a reviewer, you are that reviewer:
review the change yourself and return your findings; start no reviewers of your own and publish nothing.

## Verdict

The reviewers supply findings.
Check each against the code before you pass it on, and drop what the code does not show.

If you wrote or orchestrated the change, you are not its judge.
Drop only what the code disproves, and list what you dropped with the lines that disprove it.
Report every other disagreement with both views, and count it as required until the user decides.

Sort what remains into two kinds:

- **Required:** the change should not merge without it.
  Something breaks, data is lost or exposed, or the repair costs far more after the merge than before.
  Name the case that fails.
- **Optional:** worth doing, now or later, but no reason to wait.

A finding whose failing case or later cost you cannot name is optional.
A finding nobody would act on is noise; leave it out.

Say **Merge** when nothing is required and **Wait** otherwise.
A required check that is red or still running,
or something the merge depends on that you could not verify, also means Wait.

## Report

Lead with the verdict and the reason that decides it.
Then list the required changes with file and line, the optional follow-ups as one short list,
what you could not verify, and which reviewers ran, on which models.
A review publishes nothing; for a pull request someone asks you to judge, use the `review-pull-request` skill.

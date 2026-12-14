---
name: review-it
description: Review a code change or pull request and say whether to merge it or wait.
  Use for a diff, branch, commit, or pull request, optionally with a number of independent reviewers ("review it 3").
  Not for acting on review feedback or reviewing documents and plans.
---

# Review It

Answer one question for the user: merge this, or wait.
Do not change the code under review.

## Reviewers

Without a number, one reviewer reviews the change.
If you wrote or orchestrated the change, that reviewer is a fresh subagent that has not seen this conversation, not you.
If you cannot start one, review it yourself and say that no independent review ran.

With a number, start that many reviewers in parallel and give each a different perspective on this change.
Choose the perspectives where a miss would cost the most here.
Use the different models and harnesses your environment can reach before you start the same one twice.
If fewer reviewers ran than asked, say how many and on what.

A change too large for one reviewer to read in full is split by area,
with one reviewer for each area and one for what crosses them.
Size is a reason for more reviewers, never for reading less.

Brief each reviewer with the code, not your conclusion:
the repository, the exact refs or pull request, any uncommitted files in scope,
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
what you could not verify, and which reviewers ran.

## On a pull request

When the user gave you a pull request to review, publish the review there in English, as one review:

- One inline comment per required change, on the exact lines it concerns.
  Say what fails and the smallest change that fixes it.
  Anchor a failure outside the diff to the changed line that causes it.
- The review body carries the verdict, its reason, what you could not verify,
  and every optional follow-up as one list.
  Nothing optional goes inline.

Write it for the pull request's readers: what the code shows, and nothing from this conversation
that is not theirs to see.
Submit it as a comment.
Approving, requesting changes, merging, and closing stay with the user.

In a later round, do not repeat comments the pull request already carries.
Say which earlier required changes are resolved, then give the new verdict.

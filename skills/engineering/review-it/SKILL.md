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
If you wrote or orchestrated the change, that reviewer is a fresh subagent, not you.
If you cannot start one, review it yourself and say so.

With a number, start that many reviewers in parallel and give each a different perspective on this change.
Choose the perspectives where a miss would cost the most here.
Use the different models and harnesses your environment can reach before you start the same one twice.
If fewer reviewers ran than asked, say how many and on what.

Each reviewer uses its harness's own review skill or command, other than this one, when it has one.
What to check is the reviewer's judgment.

Brief each reviewer with the code, not your conclusion:
the repository, the exact refs or pull request, what the change is meant to achieve, and its perspective.
Leave out your opinion of the change and the verdict you expect.
Ask for findings with file and line, and for no edits.

If another agent started you as a reviewer, you are that reviewer:
review the change yourself, start no one, return your findings, and publish nothing.

## Verdict

The reviewers supply findings; the verdict is yours.
Check each finding against the code before you pass it on, and drop what the code does not show.

Sort what remains into two kinds:

- **Required:** the change should not merge without it.
  Something breaks, data is lost or exposed, or the repair costs far more after the merge than before.
  Name the case that fails.
- **Optional:** worth doing, now or later, but no reason to wait.

A finding whose failing case or later cost you cannot name is optional.
A finding you would not act on yourself is noise; leave it out.

Say **Merge** when nothing is required and **Wait** otherwise.
A red required check, or something the merge depends on that you could not verify, also means Wait.

## Report

Lead with the verdict and the reason that decides it.
Then list the required changes with file and line, the optional follow-ups as one short list,
what you could not verify, and which reviewers ran.

## On a pull request

Given a pull request, publish the review there in English, as one review:

- One inline comment per required change, on the exact lines it concerns.
  Say what fails and the smallest change that fixes it.
  Anchor a failure outside the diff to the changed line that causes it.
- The review body carries the verdict and every optional follow-up as one list.
  Nothing optional goes inline.

Submit it as a comment.
Approving, requesting changes, merging, and closing stay with the user.

In a later round, do not repeat comments the pull request already carries.
Say which earlier required changes are resolved, then give the new verdict.

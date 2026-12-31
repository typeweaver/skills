---
name: judge-it
description: Review a pull request someone else wrote, say whether to approve it or request changes,
  and post that review on the pull request once the user agrees.
  Use when asked to review a pull request or whether one can be approved or merged,
  optionally with a number of independent reviewers.
  Not for a change still being built, and not for addressing review comments on a pull request.
---

# Judge It

Tell the user whether this pull request should be approved, and what stands in the way if not.
Change nothing in it.

## Review

Read it the way its reviewer would: the description, the complete diff, and what the change touches outside the diff.
Decide yourself whether you need independent reviewers beside you, and choose them as the `review-it` skill describes.
A number from the user wins.
If you wrote the change, do not review it yourself; leave it to a fresh reviewer.

## Verdict

Check each finding against the code, and drop what the code does not show.

- **Required:** the pull request should not merge without it.
  Something breaks, data is lost or exposed, or the repair costs far more after the merge than before.
  Name the case that fails.
- **Optional:** worth doing, now or later, but no reason to hold the pull request.
  A finding whose failing case or later cost you cannot name belongs here; one nobody would act on is left out.

Say **Approve** when nothing is required and **Request changes** otherwise.
Name a required check that is red or still running, and what the merge depends on that you could not verify.

## Report

Lead with the verdict and the reason that decides it.
Then list the required changes with file and line, the optional follow-ups as one short list,
what you could not verify, who reviewed, and whether that was enough for this change.

## Post

If the user already allowed posting on this pull request, post what your verdict supports.
Otherwise ask once whether to post it, and as what: an approval, a request for changes, or a comment.
Post nothing before the user answers.
Permission for one pull request does not carry over to another.

Check that the pull request's head is still the one you reviewed, and submit one review in English:

- One inline comment per required change, on the exact lines it concerns.
  Say what fails and the smallest change that fully fixes it.
  Anchor a failure outside the diff to the changed line that causes it.
- The review body carries the verdict, its reason, what you could not verify,
  and every optional follow-up as one list.
  Nothing optional goes inline.

Write it for the pull request's readers: what the code shows, and nothing from this conversation
that is not theirs to see.
Merging and closing stay with the user.

In a later round, do not repeat comments the pull request already carries.
Say which earlier required changes are resolved, then give the new verdict.

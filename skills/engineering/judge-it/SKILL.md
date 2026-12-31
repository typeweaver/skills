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

## Review

Read the description, the complete diff, and what the change touches outside it.
Choose independent reviewers where the change deserves them, and sort all findings into required and optional,
both as the `review-it` skill describes.

Say **Approve** when nothing is required and **Request changes** otherwise.
Lead with that verdict and its reason, then the required changes with file and line, the optional follow-ups,
red or running checks, what you could not verify, and who reviewed and whether that was enough.

## Post

If the user already allowed posting on this pull request, post what your verdict supports.
Otherwise ask once whether to post it as an approval, a request for changes, or a comment, and wait for the answer.
Permission for one pull request does not carry over to another.

Check that the head is still the one you reviewed, then submit one review in English:

- One inline comment per required change, on the exact lines,
  with what fails and the smallest change that fully fixes it.
  Anchor a failure outside the diff to the changed line that causes it.
- The body carries the verdict, its reason, what you could not verify, and all optional follow-ups as one list.
- Nothing from this conversation that is not the readers' to see.

In a later round, say which required changes are resolved and do not repeat earlier comments.
Change nothing in the pull request; merging and closing stay with the user.

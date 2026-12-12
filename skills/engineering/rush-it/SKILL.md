---
name: rush-it
description: Build a large, agreed change fast on an integration branch, with the full verification once at the end.
  Use when the user asks for it, wants agreed work to go much faster, or has approved a plan that names it.
  Not for shaping or planning the change.
---

# Rush It

Build a large, agreed change at full speed: no gate on each step, one full verification at the end.
If someone outside the work depends on a state in between, that state gets the full verification first.

The speed comes from dropped gates, small steps, and parallel work; say which gates you drop.
It never comes from a narrower outcome or a skipped final verification.

## Ground

Everything lands on one integration branch per outcome that ships on its own.
The default branch sees only the finished result.

The finished change may break only what the user named, such as stored data, a format, or a public interface.
If it was not said, ask once before you start, with your recommendation.

If another agent briefed you for a step, do that step, merge it, and report; the rest is the lead's.

## Build

Steps are small.
Each merges into the integration branch at once, by whoever wrote it, after the fast checks on what it touched.
No step waits for CI or a review.

When the integration branch moved, merge it into your branch
and resolve conflicts toward the agreed design, keeping the other author's intent.
Do not force-push over someone else's work.

## Team

Split the work among agents where that makes it faster, and no further than the machines can carry.
An overloaded machine slows every agent on it; run heavy jobs one at a time.

A brief is all its agent knows.
Give it the goal, the proof that the goal is reached, the checks to run,
and when to stop and report instead of pressing on.

"Done" is a claim.
Check it against the repository before you build on it, and state as fact only what you verified.

## Second opinion

Before the work, have a fresh agent challenge the plan and the starting point.
Use a different model than the one that builds where you can reach one.
Give it the material and the question, never your conclusion.

## Finish

Freeze the integration branch and open one pull request into the default branch, or the split the plan names.
On that head, let the full verification run once, the pipeline and whatever it does not cover,
and run the `review-it` skill with a fresh reviewer, again on a different model where you can.
Collect every failure and every required change, fix them together,
and run both again until the checks are green and the review says Merge.

Merging into the default branch is the user's decision unless they said otherwise.

Report what was built, what breaks, what the review left open, and what was not verified.

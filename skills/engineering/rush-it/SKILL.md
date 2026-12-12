---
name: rush-it
description: Build a large, agreed change fast on an integration branch, with the full verification once at the end.
  Use when the user asks for it or has approved a plan that names it.
  Not for shaping or planning the change.
---

# Rush It

Build a large, agreed change at full speed: no gate on each step, one full verification at the end.
That holds as long as no one outside the work depends on a step in between.

## Ground

Everything lands on one integration branch per outcome that ships on its own.
The default branch sees only the finished result.

Nothing may break except what the user named, such as stored data, a format, or a public interface.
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

Have a fresh reviewer judge the starting point or the plan before the work, and the result after it.
Use a different model than the one that builds where you can reach one.
Give it the code and the question, never your conclusion.

After the work it signs off or names its reservations, ranked by what they will cost.
Settle each reservation or record it.
Repeat with a fresh reviewer until one signs off or only recorded reservations remain.

## Finish

Freeze the integration branch and open one pull request into the default branch, or the split the plan names.
Let the full verification run once on that head: the pipeline, and whatever it does not cover.
Collect every failure, fix them together, and run it again.

Merging into the default branch is the user's decision unless they said otherwise.

Report what was built, what breaks, the reservations still open, and what was not verified.

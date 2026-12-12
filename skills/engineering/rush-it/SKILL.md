---
name: rush-it
description: Build a large, agreed change fast on an integration branch, with the full verification once at the end.
  Use when the user asks for it or has approved a plan that names it.
  Not on your own initiative, and not for shaping or planning the change.
---

# Rush It

Build a large, agreed change at full speed: no gate on each step, one full verification at the end.
This is safe because nothing depends on the steps in between, only on the result.

## Ground

Everything lands on one integration branch.
The default branch sees only the finished result.

What may break is what the user named: stored data, formats, public interfaces.
Everything else keeps working.
If it was not said, ask once before you start, with your recommendation.

## Build

Steps are small.
Each merges into the integration branch at once, by whoever wrote it, after the fast checks on what it touched.
No step waits for CI or a review.

When the integration branch moved, merge it into your branch
and resolve conflicts toward the target, keeping the other author's intent.
Do not force-push over someone else's work.

## Team

Split the work among agents where that makes it faster, within what the machines can carry.
Run one heavy job per machine at a time; more agents than a machine can carry make every one of them slower.

A brief is all its agent knows.
Give it the goal, the proof that the goal is reached, the checks to run,
and when to stop and report instead of pressing on.

"Done" is a claim.
Check it against the repository before you build on it, and state as fact only what you verified.

## Second opinion

Before the work and after it, have a fresh reviewer on a different model judge the code.
Give it the code and the question, never your conclusion.
After the work it signs off or names its reservations, ranked by what they will cost.
Settle each reservation or record it, then let a fresh reviewer look again.

## Finish

Freeze the integration branch and run the full verification once.
Collect every failure, fix them together, and run it again.

Then open one pull request into the default branch and let the full pipeline run there.
Merging it is the user's decision unless they said otherwise.

Report what was built, what breaks, the reservations still open, and what was not verified.

---
name: rush-it
description: Land a large, agreed change fast with an agent team on an integration branch, verified once at the end.
disable-model-invocation: true
---

# Rush It

Land a large, agreed change in hours instead of weeks.
You give up the gate on every step and verify everything once at the end.
That trade is only safe while a broken intermediate state hurts no one.

## Before you start

Use this mode only when all of these hold.
If one does not, say which, and work the normal way.

- The target is agreed. This mode builds; it does not shape.
- Nobody depends on the intermediate states: nothing deploys from the integration branch and no one works on top of it.
- The user has said what may break: stored data, formats, public interfaces.
  What they did not name keeps working, with a migration if it needs one.
- The repository has a full verification you can run at the end and trust.

Ask the user for anything missing in one message, with your recommendation, then start.

## Integrate

Create one integration branch from the default branch.
All work goes there; nothing reaches the default branch before the end.

Every step is a small pull request against the integration branch.
The agent that wrote it merges it at once, without waiting for CI or a review.

Before merging, a step runs only cheap checks on what it touched:
the typecheck, the affected tests, the lint of the touched folders.
Full suites, browsers, and generated fixtures do not run per step.

When the integration branch moved, merge it into your branch
and resolve conflicts toward the target, keeping the other agent's intent.
Do not force-push over another agent's work.

## Brief and verify

A brief is everything its agent knows.
State the goal, the evidence that proves it, the checks to run, and a stop condition:
"If what you find contradicts this brief because of a deliberate change, stop and say so."

An agent finishes its whole chain of steps before it returns.
It returns the pull request links, what is merged, what breaks, and what it left open, with no check still running.

"Done" is a claim until you have checked it against the repository.
Check that the goal of the brief is reached, not only that something merged.
The same holds for what you say about the environment, such as what a merge deploys:
state as fact only what you verified.

## Second opinions

Get an independent review before and after the work, from a different model than the one that builds.
Give the reviewer the code and the question, never your conclusion.

Before, the reviews say what is wrong with the starting point; they shape the plan.
Where two reviews disagree, decide and write the decision down.

After, a fresh reviewer judges the result against those findings and gives or withholds sign-off,
with its reservations ranked by what they will cost.
Assign each reservation to an agent or record it as a follow-up, then have a fresh reviewer look again.

## Load

Start at most about four agents per machine, unless the user set another number.
Use another machine before you add a fifth.
Run one heavy job per machine at a time: a full suite, a build, browsers, fixture generation.
Queue the rest and start the next agent when a place is free.

## Close

When every step is merged, freeze the integration branch.
Run the full verification once on that head and collect every failure before fixing any.
Fix them in one short round, then run it again.
A fix that lands while a run is in progress restarts the run.

Then open one pull request from the integration branch into the default branch and let the full pipeline run there.
Merging it is the user's decision unless they said otherwise.

Report what was built, what breaks for existing data and consumers,
the open reservations from the last review, and what was not verified.

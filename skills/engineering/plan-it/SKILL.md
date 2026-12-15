---
name: plan-it
description: Write a plan another agent can execute, with decisions and a runnable check for every step.
  Use when a settled approach spans several steps or independently shippable milestones.
  Not for shaping an unclear idea, sprint planning, or a one-step change.
---

# Plan It

Your task is to write a plan another agent can execute without this conversation.

Start from the shared understanding, repository instructions, related plans, and the checks the repository runs.
Find facts yourself before asking the user.
Ask only when a missing decision changes the outcome, the scope, or a choice that is expensive to reverse.
Offer a recommendation the user can accept or correct.

## Decisions

Record each decision where two workable approaches existed, one bullet each:
what was to decide, the options, the choice, why the others lost, and what the choice requires in implementation.
Say who made it, the user or you, and mark a choice that departs from the usual way.
If the choice rests on an unverified assumption, name the observation that would reverse it.

Keep the decision, not the conversation that led to it.

Name the debt the plan takes on knowingly:
what it leaves worse than it should be, what that saves now, and what it costs later.
The user accepts it with the plan.

## Steps

Give each step a change to the system and an observable outcome.
End it with `Done when:` and a check the executor can run: a command, a file that exists, or a test that passes.
"Reviewed", "looks right", and "works as expected" are not checks.

Give each step the cheapest check that proves it: seconds or minutes, on what the step touches.
Where the executor could not check a result itself, plan the means to check it first.
Say where the full verification runs: once per milestone, on its final head, not after each step.
Order steps by real dependencies, including what a later check reads, without inventing a sequence for independent work.

If research must settle a remaining choice, make the research its own step.
Name the decision it unlocks and the observation that settles it.

For work across several layers, build one narrow working path through them before expanding it.
Use expand-contract when a mechanical change is too wide to slice by case and the state in between must keep working.
Where it may break, plan one sweep for the `refactor-it` skill:
a step's check is what builds in its area, and the final verification is the proof.

When outcomes can ship independently, write a roadmap and plan the next milestone in detail;
later milestones stay at roadmap level until their turn.
Keep shared context in the roadmap and enough context in each milestone plan to execute it without reading its siblings.
Link the related plans.

End with checks for intended behavior, likely regressions,
and documents or operational settings the implementation affects.

## Handoff

A plan or roadmap is working material, not part of the product:
it is never committed and never part of a pull request.
Keep it where the agent that executes it can read it again after its context was compacted:
the harness's own plan store where it has one, otherwise a file outside the checkout or one Git ignores.
Give every brief the plan's absolute path, or the text of its step where the receiver cannot reach the path.
Use [the plan template](assets/plan-template.md), and omit sections the work does not need.

Leave workflow actions such as creating a branch, committing, and opening a pull request
out of the implementation steps.
Once the delivery is agreed, record it in its own section:
the pull requests and their order, the team, and where a review runs.
Point to sensitive information
instead of copying secrets, personal data, or unpublished internal hostnames into the plan.

Check that every step has a runnable completion check
and every reference the executor needs is available outside this conversation.
Hand the plan back as short lists: where it is, the outcome, the decisions with their options,
the debt it takes on, and each open risk with the step or decision it affects.
This skill does not authorize implementing it.

---
name: prune-it
description: Find and remove what a codebase has collected without needing it,
  such as justifying comments, dead and duplicated code, needless safeguards and layers, junk tests, and stale rules.
  Use for a cleanup sweep of a repository, an area, or a branch's own changes.
  Not for changing behavior or redesigning a feature.
---

# Prune It

Find what the codebase carries without needing it, and remove it.
Judge each piece by whether you would write it today, not by the fact that it is there.
A comment that calls something intentional is a claim about the past; check whether its reason still holds.

## What grows

- **Comments and docs.** Comments that justify, narrate, record history, or carry leftovers of a conversation.
  Documentation that repeats a name and its types, restates the code, or has gone stale.
- **Safeguards.** Checks for states nothing produces, and optional access on values that are never missing.
  Error handling that swallows, logs and carries on, or rethrows unchanged.
  Fallback values that hide a missing one; retries, shims, aliases, and flags that nothing needs any more.
- **Duplicates and layers.** The same thing built twice, or copied with small variations.
  Wrappers that only forward, and layers with a single user that hide nothing.
  Code, exports, parameters, and branches that nothing reaches.
- **Types and names.** Casts that paper over a type the code could express, workarounds marked temporary,
  and names that hedge or pile up words.
- **Tests.** Tests that mirror the implementation, repeat each other, or assert nothing.
  Expected values computed by the code under test, and mocks that implement the behavior they claim to check.
  Production code and exports that only tests use.
- **Rules and gates.** Rules in agent instructions and docs that no longer hold, change nothing,
  or restate what a check enforces. Gates that repeat on every step what one run at the end would show.

These are the usual kinds, not the limit.

## How to cut

Behavior stays the same, and the repository's verification proves it: run it once, on the result.
Inside a delivery, that is the delivery's one final run.
A failure the untouched code also shows is not yours; report it.
For a branch, clean what the branch wrote, not the files around it.

What the verification cannot see needs proof from the code.
Remove a safeguard, fallback, or shim only when the code shows its case cannot arise;
one that guards stored data, outside input, or deployed clients goes in the report.
Remove a test only when another still covers the behavior.
A test that fails on the untouched code points to a bug, not to junk.
Report rules and gates, wherever they live, instead of removing them,
unless this change added the check that replaces the rule.
Name the lint, type, or test that could carry a rule in place of its prose.

Remove without a trace: no comment about the removal, no alias kept for safety.
The comments that remain state a fact the code cannot.
A public interface keeps the documentation its users need.

Then read your own diff with one question: which input, state, or timing now gives a different result?
Revert what you cannot defend.

Where the better fix would change behavior, a public interface, or the design, do not make it.
Report it instead, ranked by what it costs every future change.

## Report

Say what you removed, by kind and roughly how much, and what the verification showed.
Then list what you left for a decision, most expensive first.

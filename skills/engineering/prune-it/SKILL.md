---
name: prune-it
description: Find and remove what a codebase has collected without needing it,
  such as justifying comments, dead and duplicated code, needless safeguards and layers, and stale docs and rules.
  Use for a cleanup sweep of a repository, an area, or a branch.
  Not for changing behavior or redesigning a feature.
---

# Prune It

Find what the codebase carries without needing it, and remove it.
Judge each piece by whether you would write it today, not by the fact that it is there.
A comment that calls something intentional is a claim about the past; check whether its reason still holds.

## What grows

- Comments that justify, narrate, or record history; documentation that restates the code or has gone stale.
- Safeguards for cases that cannot occur; fallbacks, shims, and flags that nothing needs any more.
- The same thing built twice; wrappers and layers with a single user; code that nothing reaches.
- Escapes from the type system, and workarounds marked temporary.
- Tests that mirror the implementation or repeat each other.
- Rules in agent instructions and docs that no longer hold, change nothing, or restate what a check enforces.
- Gates that repeat on every step what one run at the end would show.

These are the usual kinds, not the limit.
Follow what this repository shows you.

## How to cut

Behavior stays the same, and the repository's verification proves it: run it once, on the result.
What the verification cannot see needs proof from the code.
Remove a safeguard, fallback, or shim only when the code shows its case cannot arise;
one that guards stored data, outside input, or deployed clients goes in the report.
Remove a test only when another still covers the behavior.
Report rules and gates in agent instructions instead of removing them,
and name the lint, type, or test that could carry a rule in place of its prose.

Remove without a trace: no comment about the removal, no alias kept for safety.
The comments that remain state a fact the code cannot.
A public interface keeps the documentation its users need.

Where the better fix would change behavior, a public interface, or the design, do not make it.
Report it instead, ranked by what it costs every future change.

## Report

Say what you removed, by kind and roughly how much, and what the verification showed.
Then list what you left for a decision, most expensive first.

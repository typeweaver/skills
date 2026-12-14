---
name: to-issues
description: Record technical debt that was taken on knowingly as GitHub issues,
  so it stays visible and can be paid back.
  Use when a plan or a change leaves a shortcut, a deferred cleanup, or a reported finding behind.
  Not for features, for a defect in the current change, or for leaving a TODO in source.
---

# To Issues

Record debt as GitHub issues: what was left worse than it should be, and what that costs.
This skill records debt only; features and product work are not recorded this way.

## What counts

- A shortcut a plan took knowingly and the user approved.
- A cleanup or redesign that a review or the `prune-it` skill reported and nobody carried out.
- What earlier work left behind and this change did not remove.

A defect in the current change is not debt; fix it now.
Debt nobody approved is not yet accepted.
Put it to the user as a decision first: what is left, what that saves now, and what it costs later.

## Write the issue

Make one issue per debt that can be paid back on its own,
and add to an existing issue when it already covers that debt.
Each issue says:

- what was left, and where;
- the decision behind it: who made it, what it was chosen over, and what it bought;
- what it costs for as long as it stays;
- what paying it back takes, and what will show that it is done.

Link the pull request, review, or code instead of copying them.
A plan is not published; copy the decision out of it.
Do not put credentials, tokens, private keys, `.env` contents, or unpublished internal hostnames in an issue.

## Publish

Create the issues in the repository's GitHub tracker, with its label for debt where it has one,
when the user asked you to record the debt or approved a delivery that includes recording it.
Otherwise, or without access, return the issues as drafts in your response.
Write no issue files into the repository.

## Finish

Report the links, and name every item left as a draft or not recorded.

---
name: create-pull-request
description: Open or update a pull request whose description lets a reviewer judge the change without reading the code.
  Use when asked to put work up for review or to write or refresh a pull request description.
  Not for reviewing a diff, addressing review comments, or committing work.
---

# Create Pull Request

Write the description for a reader who knows the product and has not read the code.
From it alone they should know what happens when this merges and whether the work is clean.
The next agent reads it too: to review the change, to continue it, or to find out later why it exists.

Read the complete diff against the base before you write.
Describe what is there, not what you remember doing.

## Description

Use these sections, in this order, in English:

```markdown
## After merge

<what is different once this is merged: for users, for operators, for other developers;
include what deploys, migrates, or cannot be undone>

## Why

<the problem or goal in one or two sentences, with a link to the issue or plan>

## How

<the shape of the solution in plain language,
and each decision a reviewer could have made differently, with the reason for yours>

## Evidence

<what you ran or observed and the result; before and after for a visible change;
what you did not verify>

## Risk

<what could go wrong, how it would show, and how to undo it>

## Follow-ups

<work deliberately left out, with links; omit when empty>
```

Name things by what they do; a file or symbol name earns its place only when the reader must find it.
Do not list changes file by file; the diff does that.
Use a small before-and-after, flow, or table when it says more than a paragraph.

The reader should finish in two minutes.
A larger change gets a longer How, not more sections.
A small change may leave out a section that has nothing to say, but never After merge.

When the repository has its own pull request template, use it and fit this content into it.

## Publish

Use a Conventional Commits title: `<type>(<scope>): <description>`.

Before you push, look through the diff and the description
for credentials, tokens, private keys, and hostnames the repository does not already publish.
If you find one, stop and report it.

When the branch changes after the pull request is open, update the description so it stays true.

Opening a pull request does not authorize merging it.

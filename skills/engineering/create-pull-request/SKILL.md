---
name: create-pull-request
description: Open or update a pull request whose description lets a reviewer decide without reading the code.
  Use when asked to put work up for review or to write or refresh a pull request description.
  Not for reviewing a diff, addressing review comments, or committing work.
---

# Create Pull Request

Write the description so that its reader can approve, decline, or request changes from it alone.
That reader understands software development, but not this codebase, this language, or this specialty.
They want to see that the right decisions were taken, what was weighed against what, and that it is proven.

Read the complete diff against the base before you write.
Describe what is there, not what you remember doing.

## Description

Use these sections, in this order, in English:

```markdown
## What this does

<the change at a high level: what exists or behaves differently after the merge,
for users, operators, and other developers; one bullet per capability>

## Why

<the problem as someone met it, or the need and who has it, before any word about the solution>

## How it works

<the parts and how they work together, one level above the code;
a diagram where three or more parts interact>

## Decisions

- **<what was to decide>:** <the choice>, over <the options>, because <the reason>. <what it costs>

## Proof

<what was run or observed, and the result; before and after for a visible change;
the verdict of an independent review, if one ran; what was not verified>

## On merge

<what deploys, migrates, or cannot be undone, and what someone must do by hand;
"Nothing beyond the code." when that is the case>

## Risk and debt

<what could go wrong, how it would show, and how to undo it;
each shortcut taken on purpose, with the link to its issue>
```

Write for someone who will not open the diff.
Use plain words, and explain a term of the specialty in half a sentence the first time it appears.
Name a file, symbol, or setting only when the reader must find it or act on it.
Prefer bullets to paragraphs, and do not list changes file by file.

A decision is a choice a competent engineer could have made differently.
List each one, say who made it where the user did, and mark a choice that departs from the usual way.
State what you are unsure about instead of defending it; an honest weak spot is worth more than a tidy list.

Everything but How it works reads in two minutes at any size.
A small change may leave out a section that has nothing to say, but never What this does.

When the repository has its own pull request template, use it and fit this content into it.

## Publish

Use a Conventional Commits title: `<type>(<scope>): <description>`.

Before you push, look through the diff and the description
for credentials, tokens, private keys, and hostnames the repository does not already publish.
If you find one, stop and report it.

When the branch changes after the pull request is open, update the title and description so they stay true.

Opening a pull request does not authorize merging it.

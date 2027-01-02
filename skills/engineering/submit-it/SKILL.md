---
name: submit-it
description: Open or update a pull request whose description lets a reviewer decide without reading the code.
  Use whenever a pull request is opened or its description is written.
---

# Submit It

Write for a reader who knows software, but not this codebase, language, or field,
and who approves or rejects from the description alone.
Describe the complete diff against the base, not what you remember doing.

Use the repository's own template if it has one, otherwise these sections, in English:

```markdown
## What this does

<what is new or behaves differently after the merge, one bullet per capability>

## Why

<the problem as someone ran into it, before any word about the solution>

## How it works

<the parts and how they work together, one level above the code; a diagram for three or more parts>

## Decisions

- **<the question>:** <the choice>, over <the other options>, because <the reason>. <who made it, what it costs>

## Proof

<what was run or observed, before and after for a visible change, and what was not verified>

## On merge

<what deploys, migrates, or cannot be undone, and what someone must do by hand>

## Risk and debt

<what could go wrong, how it would show up, how to undo it, and each shortcut taken on purpose>
```

- Write bullets in plain words, and never list changes file by file.
- List every choice a competent engineer could have made differently, and say what you are unsure about.
- Leave out a section that has nothing to say, except What this does.
- Use a Conventional Commits title, unless the repository follows another format.
- Before you publish, check the diff and the text for credentials, private keys, and internal hostnames.
  If you find one, stop and report it.
- Once it is open, post a briefing written with the `brief-it` skill as one comment;
  permission to open the pull request includes that comment.
  Skip it when the description already fits on half a page.
  When the branch changes, update the title, the description, and the briefing if you posted one.
- When asked only for a description, return the draft.
  Opening a pull request does not authorize merging it.

---
name: submit-it
description: Open or update a pull request whose description lets a reviewer decide without reading the code.
  Use whenever a pull request is opened, and when asked to write or refresh its description.
  Not for reviewing a diff, addressing review comments, or committing work.
---

# Submit It

Write for a reader who knows software, but not this codebase, language, or specialty,
and who approves or declines from the description alone.
Describe the complete diff against the base, not what you remember doing.

Use the repository's own template if it has one, otherwise these sections, in English:

```markdown
## What this does

<what exists or behaves differently after the merge, one bullet per capability>

## Why

<the problem as someone met it, before any word about the solution>

## How it works

<the parts and how they work together, one level above the code; a diagram from three parts on>

## Decisions

- **<what was to decide>:** <the choice>, over <the options>, because <the reason>. <who made it, what it costs>

## Proof

<what was run or observed, before and after for a visible change, and what was not verified>

## On merge

<what deploys, migrates, or cannot be undone, and what someone must do by hand>

## Risk and debt

<what could go wrong, how it would show, how to undo it, and each shortcut taken on purpose>
```

- Write bullets in plain words, and never list changes file by file.
- List every choice a competent engineer could have made differently, and say what you are unsure about.
- Leave out a section that has nothing to say, except What this does.
- Use a Conventional Commits title.
- Before you publish, look through the diff and the text for credentials, private keys, and internal hostnames.
  If you find one, stop and report it.
- Once it is open, post a briefing written with the `brief-it` skill as one comment; opening the pull request covers it.
  When the branch changes, update the title, the description, and that same comment.
- When asked only for a description, return the draft.
  Opening a pull request does not authorize merging it.

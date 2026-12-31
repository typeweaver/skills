---
name: commit-it
description: Create Conventional Commits from completed changes.
  Use when asked to stage or commit work, write or revise a commit message, or split work into separate commits.
  Not for pushing, tagging, opening a pull request, or explaining the format when there is nothing to commit.
---

# Commit It

Turn finished work into commits that can each be reverted without breaking the build or tests.

- Read the staged and unstaged diff of every changed file first.
  Split independent changes; keep code and its tests together.
- Withhold and report any file with credentials, private keys, `.env` contents, or internal hostnames.
- Stage by path, never with `git add -A`, `git add .`, or `git commit -a`, and leave unrelated work in the tree.
- Write `<type>(<scope>): <imperative description>` in English, unless the repository enforces another format.
  Take the type from the diff and the scope from recent history; omit the scope when none fits.
- Add a body only for a reason the diff does not show.
- Mark a breaking change with `!` or a `BREAKING CHANGE:` footer
  only when a caller, consumer, or configuration has to change.
- Do not amend or rewrite existing commits unless asked, and do not skip hooks.
- Stop after committing: no push, no tag, no pull request.
  When asked only for a message, return it and commit nothing.

---
name: commit-it
description: Create Conventional Commits.
  Use when committing, splitting work into commits, or writing a commit message.
---

# Commit It

Turn finished work into commits that can each be reverted without breaking the build or tests.

- Read the staged and unstaged diff and every untracked file first.
  Split independent changes; keep code and its tests together.
- Hold back and report any file with credentials, private keys, `.env` contents, or internal hostnames.
- Stage by path, never with `git add -A`, `git add .`, or `git commit -a`, and leave unrelated work in the tree.
- Write `<type>(<scope>): <imperative description>` in English, unless the repository follows another format.
  Take the type from the diff and the scope from recent history; omit the scope when none fits.
- Add a body only for a reason the diff does not show.
- Mark a breaking change with `!` or a `BREAKING CHANGE:` footer
  only when a caller, consumer, or configuration has to change.
- Do not amend or rewrite existing commits unless asked, and do not skip hooks.
- Committing does not authorize a push, a tag, or a pull request.
  When asked only for a message, return it and commit nothing.

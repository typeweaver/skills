# Repository Guidelines

This repository owns reusable agent skills and thin agent adapters. Keep it
small, explicit, and portable across supported agent harnesses.

## Structure

- Put stable software-engineering skills under `skills/engineering/<name>/`.
- Every skill directory requires `SKILL.md` and `agents/openai.yaml`.
- Define each agent once in `agents/<name>/agent.yaml` plus `instructions.md`.
  The harness adapters (`claude.md`, `opencode.md`, `codex.toml`,
  `codex-profile.toml`) are generated from that source with
  `equip-it generate` and stay committed; never edit them by hand.
- Keep the installer CLI in `cli/`; it bundles `skills/` and `agents/` into
  the published package at pack time.
- Keep optional scripts, references, and assets inside the skill that owns them.
- Keep `CLAUDE.md` as a symlink to `AGENTS.md`; do not duplicate repository
  instructions by harness.
- Keep the top-level `README.md` and the relevant bucket `README.md` in sync
  with every added, renamed, moved, or removed skill.
- Keep `agents/README.md` and the top-level `README.md` in sync with agent
  changes.
- Use `scripts/` only for repository-wide maintenance helpers.

## Writing skills

- Give a skill one job, and keep only sentences that change what an agent does:
  cut any sentence the agent would follow if it were deleted.
- State principles and limits, not personas, mindsets, or lists of cases.
- Keep a fixed form only where a reader or another skill relies on it.
- Write a description as one sentence on what the skill does and one on when to use it,
  in words the user would say, under 200 characters. How it works belongs in the body.
- Refer to another skill by name instead of copying its rules.
- Write reusable instructions and repository documentation in English.
- Write Markdown prose as one sentence or clause per line. Keep every line
  under 120 characters; `check-skills.sh` fails on longer ones.
- Match the directory name and the `name` field in `SKILL.md` exactly.
- Use model invocation when the agent can usefully discover the skill from the
  task context. Use user-only invocation only for workflows that should start
  exclusively by an explicit human command, and encode that choice for every
  supported harness.
- Give every `agents/openai.yaml` a `display_name`, `short_description`, and
  `default_prompt`. Declare invocation policy only when it deviates from the
  harness default of model invocation, mirroring the frontmatter convention.

## Writing agents

- Use agents for execution context, role, tool boundaries, or context isolation;
  keep reusable knowledge and procedures in skills.
- Keep adapters thin. Route to skills by name instead of copying their rules.
- Preserve the same role and safety boundary across harnesses while using each
  harness's native format.
- Prefer a small set of durable roles over overlapping specialist agents.

## Releases

- The npm package `equip-it` is versioned with Changesets: add a
  changeset (`pnpm changeset`) to every release-worthy change. The release
  workflow opens a version PR on `main`; merging it publishes to npm.
- Publishing happens only from `release.yml` through npm trusted publishing
  (OIDC). Never publish manually: `publishConfig.provenance` rejects
  publishes outside a supported CI, and `pnpm release` refuses to run
  outside GitHub Actions. Keep both guards in place.

## Safety

- Preserve unrelated working-tree changes.
- Do not commit, push, publish, request external review, or merge unless the
  user explicitly asks for that action.
- Do not weaken approval gates while adapting a skill to another harness.
- Treat existing skill behavior as deliberate until a requested revision says
  otherwise.

## Verification

Run these checks after changing the repository:

```bash
bash -n scripts/*.sh
./scripts/check-skills.sh
./scripts/check-agents.sh
node ./scripts/check-relative-links.mjs
./scripts/link-skills.sh --dry-run
./scripts/link-agents.sh --dry-run
pnpm check
git diff --check
```

Inspect the final diff and Git status before handing work back.

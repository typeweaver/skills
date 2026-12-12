# Skill your Agents

Opinionated software-engineering skills and optional agent adapters for coding
agents. Install them with `equip-it`. Skills hold reusable behavior; agents add
startup context or tool boundaries for supported harnesses. See the
[skill philosophy](docs/skill-philosophy.md) for how skills are scoped and
tested.

## Where to start

| You need to...                                                                        | Start with...                                            |
| ------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Take an idea to a production-ready pull request, or pick up the workflow at any phase | [drive-it](skills/engineering/drive-it/SKILL.md)         |
| Work through an unsettled idea together                                               | [shape-it](skills/engineering/shape-it/SKILL.md)         |
| Get an independent engineering recommendation                                         | [aurelius](skills/engineering/aurelius/SKILL.md)         |
| Find a direction by reacting to throwaway prototypes                                  | [prototype-it](skills/engineering/prototype-it/SKILL.md) |
| Understand what to expect from a piece of work and how it works                       | [summarize-it](skills/engineering/summarize-it/SKILL.md) |
| Implement an agreed change                                                            | [craft-it](skills/engineering/craft-it/SKILL.md)         |
| Learn whether a change can merge or should wait                                       | [review-it](skills/engineering/review-it/SKILL.md)       |

Every skill works on its own. `drive-it` runs the full workflow by calling the
others. The [catalog below](#skill-catalog) covers the remaining skills.

## Install

Install the skills and native agent adapters with `equip-it`:

```bash
npx equip-it install
```

It supports Claude Code, Codex, OpenCode, and Kiro. See the
[CLI guide](cli/README.md) for flags, symlink and copy modes, updates, and
uninstall.

Install skills only with the Agent Skills CLI:

```bash
npx skills@latest add typeweaver/skills
```

Native agent adapters require `equip-it` or the repository linker below.

For local development, preview or create symlinks from this checkout into the
shared agent skills directory (`~/.agents/skills`, read by Codex and other
harnesses) and the Claude Code skills directory (`~/.claude/skills`):

```bash
./scripts/link-skills.sh --dry-run
./scripts/link-skills.sh
```

The linker preserves existing directories and unrelated symlinks. Run
`./scripts/link-skills.sh --help` for custom destinations and explicit symlink
replacement.

To switch this machine from CLI-installed copies to the live checkout, preview
and then replace only entries whose names belong to this repository:

```bash
./scripts/link-skills.sh --dry-run --replace-existing
./scripts/link-skills.sh --replace-existing
```

The normal command remains non-destructive. `--replace-existing` removes the
matching installed entries before linking them to this checkout. Running
`npx skills@latest add typeweaver/skills` again and confirming the overwrite
restores the published version. A later CLI update may do the same while local
links are active.

## Agents

Install the native agent adapters from a checkout of this repository (the same
path serves local development). Install the skills first: agents route to
repository skills at runtime, and `link-agents.sh` installs adapters only.

```bash
./scripts/link-skills.sh --dry-run
./scripts/link-skills.sh
./scripts/link-agents.sh --dry-run
./scripts/link-agents.sh
```

Claude Code and OpenCode receive live symlinks. Codex profiles and custom agents
are copied; rerun the linker after a Codex adapter changes.

- **[aurelius-drive](agents/aurelius-drive/codex-profile.toml)** — Explicit primary mode
  that takes an idea to a production-ready pull request or picks up the
  workflow at any phase. It adopts Aurelius and runs Drive It. Every harness
  receives the canonical `aurelius` and `drive-it` content inline as startup
  context, then routes to the installed repository skills. Codex selects it with
  `codex --profile aurelius-drive`.
- **[review-it](agents/review-it/codex.toml)** — Fresh reviewer that inspects a
  change or pull-request diff, may run shell checks, and reports findings
  without edits. It activates a requested Expert lens when available.

Agent sources can define other roles later. When a source or preloaded skill
changes, run `pnpm generate` and keep the generated adapters with it. See the
[agent catalog](agents/README.md) for the source and adapter layout.

## Workflow

Invoke `drive-it` explicitly from any phase. It uses existing decisions and
artifacts, then guides the user through the remaining phases with focused skills:

```text
shape or prototype → plan → build → prune → review → PR
```

When those phases are needed, the user confirms the shared understanding and
approves the plan. Existing confirmations and approvals carry forward. Approving
the plan in `drive-it` covers building, committing, pushing, and opening pull
requests. Merging, external issues or review requests, deployment, and release
each need their own approval. `summarize-it` briefs the user on what to expect
and how it works; each focused skill also works independently.

## Skill catalog

### Core workflow

- [drive-it](skills/engineering/drive-it/SKILL.md) — Run the full workflow on
  explicit request.
- [own-it](skills/engineering/own-it/SKILL.md) — Finish agreed work without
  waiting for the user, on explicit request.
- [rush-it](skills/engineering/rush-it/SKILL.md) — Build a large, agreed change
  fast on an integration branch and verify it once at the end.
- [aurelius](skills/engineering/aurelius/SKILL.md) — Give an independent senior
  engineering recommendation.
- [shape-it](skills/engineering/shape-it/SKILL.md) — Resolve an unsettled idea
  through critical dialogue.
- [prototype-it](skills/engineering/prototype-it/SKILL.md) — Build throwaway
  prototypes in different directions for the user to react to.
- [summarize-it](skills/engineering/summarize-it/SKILL.md) — Brief the person
  responsible on what to expect and how it works.
- [plan-it](skills/engineering/plan-it/SKILL.md) — Write executable steps for a
  settled approach.
- [define-goal](skills/engineering/define-goal/SKILL.md) — Give an agent one
  objective, completion evidence, and a stopping point.
- [scaffold-it](skills/engineering/scaffold-it/SKILL.md) — Check the proposed
  structure before implementing it.
- [craft-it](skills/engineering/craft-it/SKILL.md) — Implement an agreed code
  change.
- [review-it](skills/engineering/review-it/SKILL.md) — Review a change or pull
  request and say whether to merge it or wait.
- [prune-it](skills/engineering/prune-it/SKILL.md) — Find and remove what a
  codebase carries without needing it.
- [conventional-commit](skills/engineering/conventional-commit/SKILL.md) — Split
  and describe commits from the diff.
- [create-pull-request](skills/engineering/create-pull-request/SKILL.md) — Open
  or update a pull request for review.
- [pr-review-loop](skills/engineering/pr-review-loop/SKILL.md) — Address PR
  feedback and required checks until a human merges.
- [to-issues](skills/engineering/to-issues/SKILL.md) — Record authorized
  follow-up work.

### Expert lenses

Use one when its judgment changes the decision: [Barbara Liskov](skills/engineering/ask-barbara-liskov/SKILL.md),
[Donald Knuth](skills/engineering/ask-donald-knuth/SKILL.md),
[John Ousterhout](skills/engineering/ask-john-ousterhout/SKILL.md),
[Kent Beck](skills/engineering/ask-kent-beck/SKILL.md),
[Linus Torvalds](skills/engineering/ask-linus-torvalds/SKILL.md),
[Martin Fowler](skills/engineering/ask-martin-fowler/SKILL.md), or
[Rich Hickey](skills/engineering/ask-rich-hickey/SKILL.md).

### Specialized

- [frontend-architecture](skills/engineering/frontend-architecture/SKILL.md)
  — Cut a React application into features with one owner for every rule and
  boundaries a tool checks.

See the [engineering catalog](skills/engineering/README.md) for invocation
details.

## License

Released under the [MIT License](LICENSE).

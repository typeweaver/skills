# Skill your Agents

A few opinionated skills for coding agents, for the moments where the result depends on
how the agent and you work together: agreeing on what to build, seeing it, understanding it, reviewing it,
and learning from it.
Install them with `equip-it`.

| When                                              | Skill                                                    | What you get                                                       |
| ------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------ |
| You have an idea or want a feature                | [shape-it](skills/engineering/shape-it/SKILL.md)         | Research, the right approach, a few questions, and an agreement    |
| You want to see it before you decide              | [prototype-it](skills/engineering/prototype-it/SKILL.md) | Clickable variants behind one start page, with switches for states |
| An interface is about to be shown                 | [critique-it](skills/engineering/critique-it/SKILL.md)   | A verdict from the screen by someone who did not build it          |
| You want to understand a plan or a result         | [brief-it](skills/engineering/brief-it/SKILL.md)         | Half a page: what changes, why, and how it works                   |
| Work is ready to be committed                     | [commit-it](skills/engineering/commit-it/SKILL.md)       | Conventional Commits that can each be reverted                     |
| Work is ready for a pull request                  | [submit-it](skills/engineering/submit-it/SKILL.md)       | A pull request with a full description and a short briefing        |
| A change should be checked before it is delivered | [review-it](skills/engineering/review-it/SKILL.md)       | One to three unbiased reviewers, from another provider if possible |
| Someone asks you to review their pull request     | [judge-it](skills/engineering/judge-it/SKILL.md)         | Approve or request changes, posted once you agree                  |
| The same mistake happened again                   | [learn-it](skills/engineering/learn-it/SKILL.md)         | A check that stops the next agent from making it                   |

The agent picks a skill up from what you say; you can also call each by name.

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

`equip-it install` installs the native agent adapters together with the skills.
For local development, link them from a checkout instead. Link the skills
first: agents route to repository skills at runtime, and `link-agents.sh`
installs adapters only.

```bash
./scripts/link-skills.sh --dry-run
./scripts/link-skills.sh
./scripts/link-agents.sh --dry-run
./scripts/link-agents.sh
```

Claude Code and OpenCode receive live symlinks. Codex agents are copied; rerun the
linker after a Codex adapter changes.

- **[review-it](agents/review-it/codex.toml):** a fresh reviewer that inspects a
  change or pull-request diff, may run shell checks, and reports findings
  without edits.

Agent sources can define other roles later. When a source or preloaded skill
changes, run `pnpm generate` and keep the generated adapters with it. See the
[agent catalog](agents/README.md) for the source and adapter layout.

## License

Released under the [MIT License](LICENSE).

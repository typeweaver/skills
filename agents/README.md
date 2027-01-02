# Agents

Thin agent adapters provide execution context around the reusable skills. They
must not duplicate skill procedures.

## review-it

A fresh, read-only subagent that loads the `review-it` skill and returns its
findings to the orchestrating agent.

- [Codex adapter](review-it/codex.toml)
- [Claude Code adapter](review-it/claude.md)
- [OpenCode adapter](review-it/opencode.md)

## Preloaded skills

`agents/<name>/agent.yaml` declares `preload`, a top-level list of repository
skill names the agent must have at session start. Use it for any skill the
agent needs as startup context. An ordinary on-demand skill that the agent can discover and
activate from task context stays on the Skill tool. The generator resolves each
name from its canonical `skills/<bucket>/<name>/SKILL.md` and inlines the body
into every adapter as startup context:

- The YAML frontmatter is removed and `BEGIN`/`END preloaded skill` markers wrap
  the body.
- An unknown or repeated name or a `preload` that is not a list fails
  generation.
- A preloaded skill must be link-free, because a link cannot resolve from
  inside an adapter. Generation rejects link-like syntax anywhere in the body,
  including fenced and inline code examples: an inline link or image marker
  `](`, a Markdown reference-definition line, an HTML `href` or `src`
  attribute, and a `<scheme:...>` or `<user@example.com>` autolink. Absolute
  links are rejected too; preloaded workflow instructions need none.

The inline preload is only the startup context. An agent routes to other
repository skills at runtime, so the repository skills must be installed too.
`equip-it install` rejects `--skills none` when an agent is selected, and
`./scripts/link-skills.sh` must run before `./scripts/link-agents.sh`; the
agent linker installs adapters only and never the skills they route to.

To add a different role later, define its source in a new `agents/<name>/`
directory and list only the skills it needs at startup. Run `pnpm generate`
after changing an agent source or a preloaded skill; keep the generated
adapters with their source. Other skills remain available on demand.

## Install

`npx equip-it install` installs the agent adapters together with the skills.
For local development, link them from a checkout instead. Link the skills
first, because agents route to them at runtime and the agent linker installs
adapters only:

```bash
git clone https://github.com/typeweaver/skills.git
cd skills
./scripts/link-skills.sh --dry-run
./scripts/link-skills.sh
./scripts/link-agents.sh --dry-run
./scripts/link-agents.sh
```

The linker preserves existing entries unless replacement is explicitly
requested. Claude Code and OpenCode use live symlinks that follow the checkout.
Codex profiles and custom agents are managed copies; rerun the linker after
changing one or pulling updates. Restart an active harness session after
adding or changing agents.

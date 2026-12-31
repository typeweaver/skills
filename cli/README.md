# equip-it

Skill your agents: a filesystem-safe installer for the opinionated engineering
skills and native agent adapters in this repository.

## Install

Run the guided installer:

```bash
npx equip-it install
```

It detects harnesses, lets you select skills and agents, and asks whether
harness-specific skill projections should be symlinks or copies when relevant.

For automation, select every consumer explicitly and skip prompts:

```bash
npx equip-it install \
  --claude-code --codex --opencode --kiro \
  --skills all --agents all --yes
```

`--yes` only skips prompts. It never enables `--force`. Only `install` prompts;
`update` and `uninstall` accept `--yes` for consistency and ignore it.

## Skill layout

Skills are installed once into `~/.agents/skills`. By default, Claude Code and
Kiro receive directory symlinks to that canonical copy. Codex and OpenCode read
the canonical location directly.

Use `--copy` when every harness should receive an independent skill directory:

```bash
npx equip-it install --claude-code --kiro --skills all --agents none --copy
```

If the operating system does not permit directory symlinks, the command rolls
back and asks you to rerun it with `--copy`. It never changes the planned mode
silently.

Agent adapters are always copied into each harness's native configuration
location. Kiro receives skills only.

Agents route to repository skills at runtime, so selecting an agent requires
the skills too. `install` rejects `--skills none` when any agent is selected;
use `--skills all` or name the skills the agent needs.

## Commands

| Command     | Purpose                                                        |
| ----------- | -------------------------------------------------------------- |
| `install`   | Add the selected skills, agents, and harness consumers         |
| `update`    | Refresh the installed components; add new skills to a full set |
| `doctor`    | Inspect roots, receipt, transaction state, and installed files |
| `uninstall` | Remove the complete installation or an explicit subset         |

Every filesystem lifecycle command supports `--dry-run`. `install` and `uninstall` also
accept comma-separated names through `--skills` and `--agents`; use `all` or
`none` for an explicit whole-category selection.

## Existing files and `--force`

The installer plans the complete command before changing the filesystem.

- Missing destinations are created.
- Exact package content and exact expected symlinks are adopted during an
  explicit install. This makes an existing `skills.sh` installation easy to
  take over without rewriting it.
- Foreign or locally modified content stops the entire command before any
  mutation.
- `--force` resolves those conflicts by replacing the complete selected skill
  or agent component. Replaced content is not retained in a backup store.
- Changing an installed skill between symlink and copy mode also requires
  `--force`.

`--force` is intentionally destructive inside the selected component boundary.
It does not weaken path containment: a symlinked harness root, state root, or
ancestor is always rejected. If the selected component itself is a symlink,
the installer unlinks only that symlink and never changes its target.

Preview a takeover before accepting that boundary:

```bash
npx equip-it install --claude-code --skills all --agents none --force --dry-run
npx equip-it install --claude-code --skills all --agents none --force
```

## Updates

`update` requires a valid Receipt v2 and preserves the recorded harness
consumers and skill projection mode.

An installation that took every skill follows the catalog: `update` also
installs the skills a newer package adds, for the harnesses that hold every
installed skill. That is an installation made with
`--skills all`, or with every skill selected in the guided install. Installing
further skills by name keeps it; uninstalling a skill from its last harness
ends it, and `install --skills all` starts it again. An installation made by
0.3.0, which did not record the selection, counts when it holds every skill of
that release.

`update` never takes over a target it does not own: a new skill whose folder
already exists is left out, with or without `--force`, and is listed as not
installed. The next `update` tries again.
`equip-it install --skills <name> --force` takes the folder over.

An installation of named skills keeps its selection. `update` lists the bundled
skills it lacks; add them with `equip-it install`. New agents are never added
by `update`.

An update replaces files that still match the previously installed hashes and
removes obsolete managed files. Local modifications are conflicts; pass
`--force` to discard them for the affected selected component.

## Uninstall

With no selection flags, `uninstall` removes the complete recorded
installation:

```bash
npx equip-it uninstall --dry-run
npx equip-it uninstall
```

A scoped uninstall can remove selected components or only selected harness
consumers. It requires a valid receipt so that remaining consumers stay intact:

```bash
npx equip-it uninstall --claude-code --skills commit-it
```

Modified managed files stop uninstall unless `--force` is supplied. If the
receipt is missing, a full uninstall removes only artifacts that exactly match
the current package; `--force` may remove conflicting package-named components.
After a successful full uninstall, the receipt and temporary transaction state
are removed. There is no persistent cache or backup store.

## Crash safety

Mutations use an exclusive lock, same-filesystem temporary backups, a journal,
and an atomic receipt replacement. A failed command rolls back its changes. A
later mutating command recovers an interrupted transaction before planning new
work; `doctor` reports pending recovery without modifying anything.

## Source

Skills, agents, and this CLI live in
[typeweaver/skills](https://github.com/typeweaver/skills). Published packages
bundle their content at pack time, including the license, so installation does
not fetch repository files at runtime.

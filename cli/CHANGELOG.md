# equip-it

## 0.7.0

### Minor Changes

- 3bd54c2: `critique-it` now also looks at loading and error states and at phone width, and does the main job with the keyboard alone. It measures accessibility against WCAG 2.2 AA. It checks that every action gets a response, that mistakes are cheap, and that a page departs from a known pattern only where that is better. Each finding says whether it is a fact or a recommendation. Asked for a complete audit, the critic goes through a full rule set with sources that ships with the skill.

## 0.6.0

### Minor Changes

- d1bf12f: Reduce the suite to nine skills that go only as deep as a change deserves.

  - `shape-it` starts when a feature or an idea could be built in more than one good way. It researches how the problem is solved well today, decides by the project's own principles and goals, looks for the approach that leaves the better system behind, not the smallest change, and builds nothing on an open decision before the user agrees. It records new principles, goals, and rejected ideas once the user agrees.
  - `prototype-it` ships a start page that shows every variant live, switches all of them between states at once, and opens each full screen with a bar to change variant and state.
  - `critique-it` is new: a fresh agent judges an interface from the screen before the user sees it.
  - `learn-it` is new: after a bug fix or a repeated correction it changes the project so that the next agent cannot make the mistake, through structure, types, or static analysis first, and with a test only for behavior no static check can see. It can also go through a project's past mistakes.
  - `brief-it` fits on half a page with a small picture.
  - `submit-it`, the new name for `pitch-it`, posts such a briefing as a comment on the pull requests it opens, unless the description is already that short.
  - `review-it` decides for itself how many reviewers a change deserves, none for a small and obvious one, prefers another provider and the harness's own review command, and ends by saying whether that review was enough.
  - `judge-it` chooses its reviewers the same way and does not ask again when the user already allowed posting on a pull request.

  Remove `aim-it`, `craft-it`, `defer-it`, `drive-it`, `frontend-architecture`, `own-it`, `plan-it`, `polish-it`, `prune-it`, `refactor-it`, and the `aurelius-drive` agent. `update` removes them from an existing installation.

## 0.5.0

### Minor Changes

- 210f050: Add `polish-it`: it makes a working user interface feel finished with the design-engineering skills of `emilkowalski/skills`, offers once to install them when they are missing, and reports each change with its before and after. `prototype-it` uses the same skills for interface prototypes when they are installed, and `plan-it` plans the means to check a result where the executor could not check it itself.

## 0.4.0

### Minor Changes

- f2d8147: `brief-it` replaces `summarize-it`: a briefing for the person responsible for the work, with what to expect, how it works at system level, each decision with its options and who made it, and debt and risk, written as bullets and shown in the most visual form the environment offers.
- d1035d0: `shape-it` becomes a working session in which the agent researches first, brings its own ideas, and asks only what research cannot answer. `plan-it` lists each decision with its options and who made it, names the debt the plan takes on, and keeps the plan out of the repository's history where the executing agent can read it again. `own-it` reports the decisions it made for the user in the same form.
- f2d8147: `defer-it` replaces `to-issues` and records one thing: technical debt taken on knowingly, as GitHub issues that state the decision behind it, what it costs while it stays, and what paying it back takes. It no longer records features or writes issue files into the repository.
- d65331c: `drive-it` starts at the first phase whose result does not exist yet and no longer reopens a settled outcome or plan with questions. Its plan briefing lists the decisions, the debt the plan takes on, the delivery, and where a review runs, by default once at the end of the whole plan. It writes decisions into the plan as they are taken, and no longer adopts a persona or offers scaffolding.
- 5ff203b: Replace `nextjs-feature-architecture` with `frontend-architecture`. The skill now teaches how to cut any React application into routes, composition, features, platform, domain, and a UI kit: one owner for every rule, features that meet only through owned channels, and boundaries a tool checks. It covers building a new app, migrating a legacy one in small steps, and reviewing a change, and it adds each heavier mechanism only when its problem appears. The Next.js App Router guidance remains as a reference that is read for a Next.js app, and a second reference covers apps on TanStack Router.
- ab955e9: Add `judge-it`: it reviews a pull request, tells the user whether to approve it or request changes, and asks once before it posts the review there, with required changes as inline comments on the exact lines and optional follow-ups as one list in the review body.
- f2d8147: `pitch-it` replaces `create-pull-request`: it writes a pull request description a reviewer can decide from without reading the code, with what the change does, why, how it works one level above the code, the decisions with their options, the proof, what happens on merge, and risk and debt, in plain language for a reader outside the specialty.
- 63840e6: Add `prototype-it`, which builds several throwaway prototypes in different directions with parallel subagents, so the user can react to them and settle a direction.
- 63840e6: Add `prune-it`, a cleanup sweep that finds and removes what a codebase carries without needing it, such as justifying comments, dead and duplicated code, needless safeguards and layers, and stale docs and rules, without changing behavior.
- d1035d0: Add `refactor-it` for a large refactoring in one sweep: it first checks that the tests can prove behavior survived and that the work happens where a broken state in between harms no one, then rebuilds the structure across everything it reaches without a gate on each step, and runs the full verification and one review at the end.
- d1035d0: Remove the persona skills and the scaffold step: the seven `ask-*` skills, `aurelius`, and `scaffold-it`. The `aurelius-drive` agent now preloads `drive-it` alone, and the `review-it` agent no longer loads an Expert lens. `update` removes these skills from an existing installation.
- f2d8147: Rename `conventional-commit` to `commit-it` and `define-goal` to `aim-it`, and remove `pr-review-loop`.
- 4ab3fea: Rework `review-it` into the independent review of a change before it is delivered: a fresh reviewer on another model family and harness where one is reachable, an optional number of reviewers with different perspectives, and one answer, merge or wait. It publishes nothing. The fixed report template, the severity rubric, and the review handoff contract are removed.
- 7b6149e: `update` now follows the catalog for an installation that took every skill, made with `--skills all` or with every skill selected in the guided install: it installs the skills a newer package adds, unless a folder of that name already exists. An installation of named skills keeps its selection, and `update` lists the bundled skills it lacks.

  This release renames, removes, and adds skills. A successful `update` removes a skill that no longer exists under its name. An installation made by 0.3.0 that holds every skill of that release gets the new and renamed ones with the same `update`. Any other installation, including one made by an earlier release, adds them with `equip-it install --skills all` or by name. If you have agents and every installed skill was renamed or removed, `update` stops: install the new skills first, then run `equip-it update`.

- c24943a: Rework `craft-it` around its standing rules: build what was agreed as well as it can be built, with the agreement and not the effort deciding how far the solution goes; stay on the outcome; run a check where its result can change the next decision, with the full verification once per result that ships on its own; write no comments by default and never a justification. `plan-it` gives each step its cheapest proving check and names where the full verification runs.

### Patch Changes

- ec8b80f: Close contradictions between the workflow skills: the author of a change no longer settles a review dispute in its own favor, a large change is split among reviewers by area, the full verification runs once per result that ships on its own, and `craft-it` asks what failure the existing checks miss before it adds a check, rule, or step.

## 0.3.0

### Minor Changes

- 1579822: Add `own-it`, a user-only skill that finishes agreed work autonomously: it asks blocking questions up front, treats workflow approvals as given, delivers stacked pull requests, and reports done work, the user's choices, and blocked parts.

### Patch Changes

- 8c2dcf7: Break skill text into one clause per line, with no line over 120 characters.

## 0.2.1

### Patch Changes

- b8b5426: Help agents choose reliable owners for App Router features and reviews, including shallow URL updates, separate browser and server cache invalidation, and version-sensitive APIs.
- 7b69f27: Help users discuss refactoring, migration, and technical debt directly with the Martin Fowler lens while keeping each proposed step deployable and its tradeoff clear.
- 165a049: Help agents judge abstractions through client-visible contracts and substitutability while keeping automatic lens selection and source attribution bounded.
- eb48560: Make the Linus Torvalds lens a direct, first-person review of data structures, regressions, and reviewable patches while keeping its workflow and attribution boundaries.
- 643bbd7: Keep deferred issues limited to work the current change does not need, and make local versus published outcomes explicit.
- 222c911: Committing with this skill now ends at verified commits with Git hooks enabled.
  Pushing, tagging, and opening pull requests stay in their separately authorized workflows.
- 88e01be: Give agents goals with checkable outcomes, source-backed constraints, and a clear handoff when the work is done or blocked.
- 396e0b5: Help users choose a concrete next step through Kent Beck's feedback lens while keeping TDD conditional and automatic lens selection bounded.
- ce69c5b: Make Donald Knuth's lens a first-person discussion of correctness, data representation, and measured cost, with a clear boundary for when the agent selects it itself.
- 6bf5fd2: Make plans easier for another agent to execute by keeping decisions, runnable completion checks, and a clear approval handoff.
- 63f98c0: Help agents use the John Ousterhout Expert lens to choose a module boundary from concrete change and caller costs, while preserving the active workflow and skipping self-selected analysis that would not change a decision.
- Simplify the reviewer agent's tool permissions. Allow OpenCode shell commands
  and subagent delegation while retaining the shared no-edit instruction.
- 0f682c0: Keep the established verdict, finding, and validation format in review reports, with a concrete assignment and evidence contract for independent reviewers.
- b1eb700: Help agents use the Rich Hickey Expert lens to separate concerns, values, identity, state, and time in a concrete design choice while preserving the active workflow and skipping self-selected analysis that would not change a decision.
- a956cce: Help reviewers judge a finished pull request from a predictable, brief description, verified results, and only the comments that clarify a real decision or reading order.
- f835441: Keep pull request review feedback and required checks moving while preserving the human merge boundary, safe branch updates, and an accurate handoff when watching is unavailable.
- 00bc4a3: Make scaffold-it's file tree and pending tests easier to review while keeping its contract-decision gate and human approval before implementation.

## 0.2.0

### Minor Changes

- 7e656c4: Let `drive-it` start from an existing plan, implementation, review, or delivery
  phase and skip activating Aurelius when it is already loaded.
- 1483bef: Focus the bundled skill set on the core engineering workflow. Rename
  `challenge-me` to `shape-it` and `brief-me` to `summarize-it`, remove six
  specialist skills, and update the retained agent adapters to use the new names.

## 0.1.2

### Patch Changes

- 4cfbb42: Give every `ask-*` lens at least three observable tells so it names a symptom in the material instead of restating its principles.
- 275840c: Give every `ask-*` skill a testable invocation rule in its description, keep the
  opening-sentence criterion conditional on the agent selecting the lens itself,
  and delete the template's no-op voice lines, restated principles, and duplicated
  sources footers.
- aef5dd7: Add a semantic `preload` field to agent sources and inline each canonical
  `SKILL.md` body into every generated adapter as startup context. `aurelius-drive`
  now loads `aurelius` and the user-only `drive-it` from selection on Claude Code,
  OpenCode, and Codex, and `drive-it` calls `aurelius` only when it is not already
  loaded. Because agents route to other repository skills at runtime, `install`
  now rejects `--skills none` when an agent is selected, and `update` and `doctor`
  flag a legacy agent-only receipt. Generation fails on unknown, duplicate,
  link-bearing, or autolinked preload skills, and Codex `developer_instructions`
  is serialized as a valid TOML basic string.
- 2a00d28: Sharpen the aurelius skill: decision rules instead of evaluative gates, and no design rules owned by craft-it or the ask-* skills.
- ef486d3: `brief-me` now starts from the reader's context, offers a re-pitch when an
  explanation did not land, picks the smallest view that makes the state clear,
  and carries tells for filler and for a dropped inconvenient fact, a rule to
  reference plans, issues, commits, and diffs by path, and a redaction rule. The
  per-item bounds carry the length contract on their own, so the global word
  number is gone and the stop after the view stays.
- f9244c1: Revise `challenge-me`: define consequential once as the only stopping test (the frontier is empty), give weak answers their tell, put an unnamed risk on the frontier when it is consequential, and describe the skill in the user's words, with a trigger that no longer overlaps `aurelius`.
- efbb0a9: Print expected outcomes such as conflicts, missing receipts, and adapter drift
  as plain messages without a stack trace, accept `--yes` on `update` and
  `uninstall` for consistency, and ship a minified bundle.
- 11a9b9e: Collapse `comment-it` onto the deletion test and reserve it for explicit comment
  writing, revision, audit, and specialized directive decisions; `craft-it`
  continues to own routine implementation comments and routes exceptional
  suppression decisions to `comment-it`.
- 12e9159: Revise `conventional-commit`: give the split and breaking-change rules their tests, turn the secrets prohibition into a pre-stage check that withholds the file, bound the scope lookup to the last 20 log subjects, read the commit back after making it, and loop the process until every change is committed or reported as withheld.
- 12223e3: Give `craft-it` the comment rules that decide at implementation time: keep a comment only when deleting it loses information the code cannot express, prefer a rename, type, or test over a comment, and put suppressions on the triggering line with the rule and its removal condition.
- 5071652: Revise `craft-it`: replace generic design bullets with observable tells, use one term for the agreed outcome, report pre-existing defects as follow-ups instead of fixing them unasked, and route an unexplained defect to `debug-it` and a standalone document to `document-it`.
- a8a139b: Revise `create-pull-request`: give the review-focus and reading-order comments their conditions, add a pre-push secrets check with stop-and-report, keep the reviewer deferral an orchestrating workflow relies on, guard the comments and the reviewer question on an update, and drop the workflow routing.
- 14a5b89: Add the `debug-it` skill: diagnose a defect by building a command that goes red
  on the reported symptom before any hypothesis, then land a regression test.
- 9483ef6: Revise `define-goal`: make the ask-or-infer decision a two-readings test, state the blocked condition once as goal content in the shared wording, define the source once, and give the outcome, evidence, and invention rules their tells.
- af158bf: Revise `document-it`: place each document by an explicit fallback order, record
  architecturally significant Decisions as maintainable ADRs, keep facts
  authoritative without removing needed local context, and update the repository's
  native documentation navigation so developers and agents can find the document.
- 958431c: Add the `document-it` skill: write or rewrite a standalone document that names
  its reader, keeps one document type, answers the reader's listed questions
  answer-first, passes a fresh-reader test, and carries the shared redaction rule.
- 63beedb: Route `drive-it` through the Skill tool and replace its evaluative wording with
  the severity, expert-lens, and blocked rules the skills it calls already define.
  Split the interrupt duty from the blocked precondition so the rule is no longer
  circular, and name an output for every phase the resume rule covers.
  Add the optional Scaffold step: when a milestone adds or moves modules, public
  functions, or dependencies, `scaffold-it` lays out the structure for one
  approval before `craft-it` builds on it.
- 72c646e: Add `guard-it`, a setup skill that wires strict compiler, type-aware lint, dead-code, boundary, and supply-chain checks into CI.
- bb986dd: Add `name-it`, a skill that sharpens a project's domain language and persists
  settled terms in root `GLOSSARY.md`.
- c26f474: Rewrite `nextjs-feature-architecture` as a six-step procedure with one
  reference file per step, replace its adjective-gated rules with observable
  conditions, and give each concept a single name and a single source of truth.
- 9ee40af: Revise `nextjs-feature-architecture`: shallow-routing and mutation-transport rules, sharper cookie and static-shell guidance, a review output contract, and a shorter body.
- 856df6e: Revise `plan-it`: a tell for workflow steps, decisions recorded where alternatives existed, a runnable `Done when` check ending every step, tracer-bullet milestones, and the redaction rule in the wording the other skills share.
- d94adaf: Revise `pr-review-loop`: define blocked once in the shared wording, give the
  Agree/Unsure/Disagree branches and the merge-ready checklist their tests,
  discover the branch-update convention instead of hard-coding merge, and add a
  redaction gate for what the loop publishes. Reconcile the two stop conditions
  so the harness handback is an explicit terminal state, say what one pass over a
  red required check does, route the Agree path through `conventional-commit`,
  and name the object the branch update merges in.
- e35c5bb: Route retrospective instruction improvements through `drive-it` so `retro-it`
  remains focused on analysis while approved findings proceed through the normal
  review, commit, and pull-request workflow.
- eda683b: Add `retro-it`, a read-only skill that traces every correction in a finished
  session to its cause and proposes the exact instruction change for an
  orchestrator or user to apply.
- b270608: Let the `review-it` agent invoke `ask-*` skills while preserving each harness's
  read-only boundary. OpenCode denies unlisted tools and shell checks, Claude uses
  read and search tools only, and handoffs include the patch when a reviewer
  cannot resolve it safely.
- d95f89f: Revise `review-it`: severities defined by diff-visible tells, findings that quote the changed line and name the failure, expert lenses invoked through their `ask-*` skills, and delegation moved to the handoff reference.
- 045c0e9: Add `scaffold-it`: lay out the files, public signatures, and pending test cases of a planned change and report them as a tree for structure approval before implementation. `craft-it` starts from existing `@scaffold` files.
- 1e9c5af: `to-issues` records each outcome in exactly one place: the authorized tracker,
  or local files when no tracker is authorized, never both. An outcome an existing
  record already covers is not a second record. It also records an item only when
  the current change is correct without it, splits records by the outcome that
  could be closed on its own, writes a local mirror only where the repository
  documents one, and keeps secrets out of a record. Publishing to a tracker needs
  explicit authorization for that action, and the report says when nothing was
  published. The description, the catalog one-liners, and the packaged prompt now
  name that single destination.

## 0.1.1

### Patch Changes

- d1957a5: Ship the CLI as a single bundled file with no runtime dependencies, so
  `npx equip-it` no longer depends on how the consumer's package manager
  resolves the effect packages.
- 658a04d: Fix the crash on startup when installed with npm or npx. The exact `effect`
  pin conflicted with the peer ranges of `@effect/platform-node`'s transitive
  packages, so npm nested a second `effect` copy and the two runtimes could not
  share scopes. The effect packages now use compatible ranges, and the package
  smoke test installs with npm and asserts a single `effect` copy.

## 0.1.0

### Minor Changes

- c644a54: Add `comment-it`, a compact source-comment skill that preserves durable
  rationale and contracts while removing narration, change history, and stale
  commentary.
- cc1ce2a: Initial release: guided installer for Typeweaver Skills. Detects Claude Code,
  Codex, OpenCode, and Kiro, installs bundled skills and agents with
  transactional conflict-safe semantics, and supports `install`, `update`,
  `doctor`, `uninstall`, and `generate` — interactively for humans and
  flag-driven for automation. Exact existing content is adopted; replacing or
  removing conflicting selected components requires explicit `--force`.

### Patch Changes

- db408ea: Keep the Next.js feature architecture an ownership model with evolutionary
  growth, explicit feature and domain dependency direction, correct Cache
  Components invalidation and refresh semantics, and optional scenarios that
  start from a composition root.

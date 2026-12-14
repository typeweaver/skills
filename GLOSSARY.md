# Typeweaver Skills

Opinionated software-engineering skills and thin agent adapters for coding
agents.

## Language

**Skill**:
A document an agent runs that changes what the agent does.
_Avoid_: prompt, playbook, command

**Model-invoked**:
A skill the agent may discover from task context.
_Avoid_: implicit, auto-invoked

**User-only**:
A skill that starts only by an explicit human command, encoded for every
supported harness.
_Avoid_: user-invoked

**No-op**:
A skill sentence the agent would follow if the sentence were deleted.
_Avoid_: filler, redundancy

**Shared understanding**:
The outcome, scope, approach, and reach of the solution that the user stated
or confirmed, usually after `shape-it`.
_Avoid_: recap, notes, takeaways

**Glossary**:
The project's canonical domain language in root `GLOSSARY.md`: what a thing
is, rejected synonyms, and relationships.
_Avoid_: CONTEXT.md, spec, ubiquitous-language document

**Orchestrator**:
A skill that coordinates other skills by name without copying their rules.
_Avoid_: workflow engine, meta-skill

**Harness**:
The agent runtime that loads skills and, where supported, adapters: Claude
Code, Codex, OpenCode, or Kiro.
_Avoid_: IDE, platform, tool

**Adapter**:
A harness-specific representation of an agent, used where the harness supports
custom agents.
_Avoid_: wrapper, shim

**Decision**:
A choice a competent engineer could have made differently. It is reported as
what was to decide, the options, the choice, the reason, and who made it.
_Avoid_: rationale, justification, note

**Accepted debt**:
Something left worse than it should be that the user approved knowingly,
usually with a plan, recorded as an issue with `to-issues`.
_Avoid_: TODO, backlog item, tech-debt ticket

## Relationships

- A **Skill** is **Model-invoked** or **User-only**
- An **Orchestrator** is a **User-only** **Skill**
- `drive-it` is the **Orchestrator** in this repository
- The **Glossary** defines terms used by **Skills**; it does not hold their
  procedures
- A **Harness** loads **Skills** and may load **Adapters**

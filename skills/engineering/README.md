# Engineering

Use a skill on its own for one job. `drive-it` is the only orchestrator: it
calls other skills to carry an outcome across the full workflow. It and `own-it`
start only when the user invokes them. The other skills can be discovered from
task context or invoked explicitly.

## Core workflow

| Need                                                                                  | Skill                                                 |
| ------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Take an idea to a production-ready pull request, or pick up the workflow at any phase | [drive-it](./drive-it/SKILL.md)                       |
| Finish agreed work without waiting for the user                                       | [own-it](./own-it/SKILL.md)                           |
| Think an unsettled idea through with the user                                         | [shape-it](./shape-it/SKILL.md)                       |
| Find a direction by reacting to throwaway prototypes                                  | [prototype-it](./prototype-it/SKILL.md)               |
| Understand what to expect from a piece of work and how it works                       | [summarize-it](./summarize-it/SKILL.md)               |
| Turn a settled direction into steps                                                   | [plan-it](./plan-it/SKILL.md)                         |
| Give an agent one bounded objective                                                   | [define-goal](./define-goal/SKILL.md)                 |
| Implement an agreed code change                                                       | [craft-it](./craft-it/SKILL.md)                       |
| Refactor a large part of a codebase in one sweep                                      | [refactor-it](./refactor-it/SKILL.md)                 |
| Get an independent review of a change before it is delivered                          | [review-it](./review-it/SKILL.md)                     |
| Learn whether to approve a pull request, and post the review                          | [review-pull-request](./review-pull-request/SKILL.md) |
| Remove what a codebase carries without needing it                                     | [prune-it](./prune-it/SKILL.md)                       |
| Split and describe commits                                                            | [conventional-commit](./conventional-commit/SKILL.md) |
| Open or update a pull request                                                         | [create-pull-request](./create-pull-request/SKILL.md) |
| Address PR feedback and checks                                                        | [pr-review-loop](./pr-review-loop/SKILL.md)           |
| Record knowingly accepted technical debt                                              | [to-issues](./to-issues/SKILL.md)                     |

## Specialized

- [frontend-architecture](./frontend-architecture/SKILL.md) — Cut a React
  application into features with one owner for every rule and boundaries a tool
  checks; Next.js App Router is one case of it.

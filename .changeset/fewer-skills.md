---
"equip-it": minor
---

Reduce the suite to nine skills that go only as deep as a change deserves.

- `shape-it` starts when a feature or an idea could be built in more than one good way. It researches how the problem is solved well today, decides by the project's own principles and goals, looks for the approach that leaves the better system behind, not the smallest change, and builds nothing on an open decision before the user agrees. It records new principles, goals, and rejected ideas once the user agrees.
- `prototype-it` ships a start page that shows every variant live, switches all of them between states at once, and opens each full screen with a bar to change variant and state.
- `critique-it` is new: a fresh agent judges an interface from the screen before the user sees it.
- `learn-it` is new: after a bug fix or a repeated correction it changes the project so that the next agent cannot make the mistake, through structure, types, or static analysis first, and with a test only for behavior no static check can see. It can also go through a project's past mistakes.
- `brief-it` fits on half a page with a small picture.
- `submit-it`, the new name for `pitch-it`, posts such a briefing as a comment on the pull requests it opens, unless the description is already that short.
- `review-it` decides for itself how many reviewers a change deserves, none for a small and obvious one, prefers another provider and the harness's own review command, and ends by saying whether that review was enough.
- `judge-it` chooses its reviewers the same way and does not ask again when the user already allowed posting on a pull request.

Remove `aim-it`, `craft-it`, `defer-it`, `drive-it`, `frontend-architecture`, `own-it`, `plan-it`, `polish-it`, `prune-it`, `refactor-it`, and the `aurelius-drive` agent. `update` removes them from an existing installation.

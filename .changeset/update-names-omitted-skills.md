---
"equip-it": minor
---

`update` now lists the bundled skills an installation does not have.

This release renames, removes, and adds skills. `update` removes a skill that no longer exists under its name and does not add new names: after updating, run `equip-it install --skills all` once, or name the skills you want. `drive-it` calls `brief-it`, `commit-it`, `pitch-it`, `defer-it`, `prune-it`, `prototype-it`, and `refactor-it`, none of which an earlier installation has.

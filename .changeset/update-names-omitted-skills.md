---
"equip-it": minor
---

`update` now follows the catalog for an installation made with `--skills all`: it installs the skills a newer package adds. An installation of named skills keeps its selection, and `update` lists the bundled skills it lacks.

This release renames, removes, and adds skills. A successful `update` removes a skill that no longer exists under its name. An installation from 0.3.0 that holds all of its skills gets the new and renamed ones with the same `update`; any other installation adds them with `equip-it install --skills all` or by name. If you have agents and every installed skill was renamed or removed, `update` stops: install the new skills first, then run `equip-it update`.

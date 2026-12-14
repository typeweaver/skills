---
"equip-it": minor
---

`update` now follows the catalog for an installation that took every skill, made with `--skills all` or with every skill selected in the guided install: it installs the skills a newer package adds, unless a folder of that name already exists. An installation of named skills keeps its selection, and `update` lists the bundled skills it lacks.

This release renames, removes, and adds skills. A successful `update` removes a skill that no longer exists under its name. An installation made by 0.3.0 that holds every skill of that release gets the new and renamed ones with the same `update`. Any other installation, including one made by an earlier release, adds them with `equip-it install --skills all` or by name. If you have agents and every installed skill was renamed or removed, `update` stops: install the new skills first, then run `equip-it update`.

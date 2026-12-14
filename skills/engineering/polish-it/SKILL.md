---
name: polish-it
description: Make a working user interface feel finished, with the design-engineering skills of `emilkowalski/skills`,
  covering worst-case data, layout stability, phone behavior, motion, and the small details.
  Use when asked to polish a screen, a flow, or a whole app, or once the direction of a prototype is built.
  Not for deciding what to build, and not for changing behavior or structure.
---

# Polish It

Make an interface that already works feel finished.
The craft comes from the design-engineering skills in `emilkowalski/skills`;
this skill makes sure they are there and puts them to work.

## Get the skills

Check that these are installed:
`ask-emil`, `emil-design-eng`, `break-ui`, `fix-layout-shift`, `mobile-native`, and `review-animations`.
If one is missing, ask the user once whether to install them, with the command:

```bash
npx skills@latest add emilkowalski/skills
```

Run it only on their word; it fetches and installs code from the network.
If it cannot run here, say which skills are missing and stop.

Some of these skills start only on a user's command.
Read such a skill's `SKILL.md` and follow it.

## Polish

Settle the scope if it is open: one screen, one flow, or the whole app.
Judge the interface where it runs, at phone and desktop width, not from its code.

For a full pass, use the skills in this order, and apply what each one finds before the next:

1. `break-ui`, for worst-case data.
2. `fix-layout-shift`, for anything that jumps while loading or after a click.
3. `mobile-native`, for how it feels on a phone.
4. `review-animations`, for the motion.
5. `emil-design-eng`, for the details that remain.

For a narrower wish, let `ask-emil` name the skill that fits.

Behavior and structure stay as they are.
A fix that would change what the product does, or a design decision the user has not made, goes in the report.

## Report

Report in bullets:

- what changed, each with its before and after, as a picture or recording where your environment can make one;
- what needs a real device or the user's own eye;
- what you left for a decision.

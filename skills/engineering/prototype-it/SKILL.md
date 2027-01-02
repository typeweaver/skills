---
name: prototype-it
description: Build clickable throwaway variants to compare.
  Use when the user wants prototypes, mockups, or variants, or cannot yet say how something should look, feel, or flow.
---

# Prototype It

Help the user find what they want by showing it.

## Variants

- Build three, or as many as the user asked for; one when you refine a chosen direction.
- Each bets on a different idea of how the job is done.
  A different color, font, or spacing is not a different idea, unless the look is the question.
- Decide on the ideas first, then have one subagent build each, in parallel and without seeing the others.
  Give them all the same task, demo data, and switches, and tell them what the user liked and rejected before.
- Each looks like the finished product: it imitates the product's real components and uses its real wording.
  The main job works from start to finish, and nothing that looks clickable is dead.
- Behind the surface it is fake, and it does only what was asked for.

## Start page

For anything with an interface, copy the [assets](assets/) into a new folder outside the product's code.
Fill in only [setup.js](assets/setup.js), with the variants and the switches.
[index.html](assets/index.html) then previews all variants live and applies each switch to all of them,
and [bar.js](assets/bar.js) adds the bar that changes variant and state in full screen.

- Each variant lives in `<id>/index.html` and loads `../setup.js`, then `../bar.js`.
  It reads the switches from its URL parameters and keeps them in links to its own pages.
- One switch is always the amount of data: the first visit, a normal day, far too much.
  Add one for each role or situation that sees something different.
- Everything opens with a double click, without a server or the network.

Before the user sees it, click through every variant with every switch, fix what is broken,
and run the `critique-it` skill on each.
If a variant's idea turns out to be weak, replace it instead of polishing it.

## The user's reaction

- Say how to open it, what each variant bets on, and which one you would choose.
- The user's reaction is the specification.
  Record what they praised and rejected, and why.
  Put it where the project keeps its decisions, or in a notes file beside the start page if there is no such place.
- Build the next round from that, with fewer variants, in a new folder that links to the earlier one.
- When the direction is clear, state it, list what was only faked, and have the user confirm it.
  The real thing is built from that direction, not from the prototype's code.

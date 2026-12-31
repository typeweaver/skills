---
name: prototype-it
description: Build several clickable, throwaway prototypes in different directions behind one start page,
  so the user can compare and react instead of specify.
  Use when the user asks for prototypes, mockups, or variants,
  or cannot yet say how something should look, feel, or flow.
  Takes an optional number of variants ("prototype it 5").
  Not for production code.
---

# Prototype It

Help the user find what they want by showing it.

## Variants

- Build three, or the number the user gave; one when you refine a chosen direction.
- Each bets on a different idea of how the job is done.
  A different colour, type, or spacing is not a different idea, unless the look is the question.
- Decide the ideas first, then let one subagent build each in parallel, without seeing the others.
  Give all of them the same task, demo data, and switches, and what the user liked and rejected before.
- Each looks like the finished product, with its real components and wording.
  The main job works from beginning to end, and nothing that looks clickable is dead.
- Behind the surface it is fake, and it has only the functions that were asked for.

## Start page

For anything with an interface, copy the [assets](assets/) into a new folder outside the product's code.
Fill in only [setup.js](assets/setup.js), with the variants and the switches.
[index.html](assets/index.html) then previews all variants live and switches them together,
and [bar.js](assets/bar.js) adds the bar that changes variant and state in full screen.

- Each variant lives in `<id>/index.html` and loads `../setup.js`, then `../bar.js`.
  It reads the switches from its URL parameters and keeps them in links to its own pages.
- One switch is always the amount of data: the first visit, a usual day, far too much.
  Add one for each role or situation that sees something different.
- Everything opens with a double click, without a server or the network.

Before the user sees it, click through every variant with every switch, repair what is broken,
and run the `critique-it` skill on each.
Replace a variant whose idea turns out weak instead of polishing it.

## React

- Say how to open it, what each variant bets on, and which one you would choose.
- The user's reaction is the specification.
  Keep what they praised and rejected, and why, where the project keeps its decisions.
- Build the next round from that, with fewer variants, in a new folder linked to the earlier one.
- When the direction is clear, state it with what was only faked, and have the user confirm it.
  The real thing is built from that direction, not from the prototype's code.

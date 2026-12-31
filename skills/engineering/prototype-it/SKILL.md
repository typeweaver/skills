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

Build three variants unless the user gave another number, and one when you refine a direction the user chose.
Each bets on a different idea about how the job is done: what leads the page, how it is laid out, how it is operated.
Two variants that differ only in colour, type, or spacing are one, unless the look itself is the question.

Decide the ideas yourself before anything is built, so that they do not converge,
and let one subagent build each, in parallel, without seeing the others.
Give every builder the same task, the same demo data, the same switches, what the user has already liked and rejected,
and its own idea to take far.

A variant looks like the finished product: its real components, tokens, and wording, or one deliberate look
where the product has none yet.
Everything that looks clickable does something, and the main job can be done from beginning to end.
Behind the surface it is fake: no tests, no backend, no production paths.
Give each variant the functions that were asked for; put an idea beyond them beside it as a note.

## One start page

For anything with an interface, copy the files in [assets](assets/) into a new folder outside the product's code:

- [setup.js](assets/setup.js) describes the variants and the switches. It is the only one you fill in.
- [index.html](assets/index.html) is the start page.
  It shows a live preview of every variant with its idea, strength, and weakness,
  and changing a switch changes all of them at once.
- [bar.js](assets/bar.js) is the small bar at the bottom of an opened variant,
  which moves between the variants and switches states without going back.

Each variant lives in `<id>/index.html`, loads `../setup.js` and then `../bar.js`,
reads the switches from its URL parameters when it loads, and keeps them in links to its own further pages.
Everything opens from disk with a double click, without a server or the network.

Choose the switches for what could break or change the design:
always one for the amount of data, from the very first visit through the usual day to far too much,
and one for each role or situation that sees something different.
Every variant answers every switch.

## Before the user sees it

Click through every variant with every switch in a browser and repair what is dead, broken, or cut off.
Then run the `critique-it` skill on each.
Replace a variant whose idea turns out weak instead of polishing it.

## React

Tell the user how to open the start page, what each variant bets on, and which one you would choose and why.
Ask what they like and what they do not, per variant.

Their reaction is the specification.
Write down what they praised and rejected, and why, where the project keeps such decisions;
the next builder and the next critic start from it.
Build the next round from what they kept, rejected, and combined, with fewer variants each time,
in a new folder, with the earlier round linked from the start page.
Stop when the direction is clear.

Then state that direction in a few sentences, with what the prototypes only faked and is still open,
and have the user confirm it.
Nothing from a prototype moves into the product; the real thing is built properly, from the confirmed direction.
Remove the prototypes once it is built, unless the user wants to keep them.

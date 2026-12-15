---
name: prototype-it
description: Build several throwaway prototypes in different directions, so the user can react instead of specify.
  Use when the user asks for prototypes or variants, or cannot yet say how something should look, feel, or flow.
  Takes an optional number of prototypes ("prototype it 5").
  Not for production code.
---

# Prototype It

Help the user find what they want by showing it.

## Directions

Build three prototypes unless the user gave another number,
each by its own subagent and in parallel where you can start them.

Give each a different direction, not a variation of the same one.
They should disagree about something that matters: the layout, the flow, the way it is operated.
Choose the directions yourself and say in one line what each one bets on.
Brief the builders apart so their results do not converge.

## Throwaway

Build each the fastest way that makes its idea judgeable: real enough to use, fake behind the surface.
No tests, no cleanup, no production paths.
Keep the prototypes apart from the product's code and say where they are.
Stay within the product's existing look unless the look itself is the question.

For a user interface, the skills in `emilkowalski/skills` raise what a prototype can show:
build each direction to the bar of its `emil-design-eng` skill,
and show the directions behind the picker its `prototype` skill specifies.
If they are missing, ask the user once whether to install them with `npx skills@latest add emilkowalski/skills`,
and go on without them if not.

## React

Show them side by side, on the same task and the same data: how to open each, and what it bets on.
Ask what works and what does not, per prototype.

The user's reaction is the specification.
Build the next round from what they kept, rejected, and combined, with fewer prototypes each time.
Stop when the direction is clear.

Then state that direction in a few sentences, with what the prototypes only faked and is still open,
and have the user confirm it.
Nothing from a prototype moves into the product; the real thing is built properly, from the confirmed direction.
Remove the prototypes once it is built, unless the user wants to keep them.

---
name: brief-it
description: Bring someone up to speed on planned or finished work in half a page,
  with what changes, why, and how it works, in short bullets and a small picture.
  Use to confirm a shared understanding or a plan, to report a delivery, on every pull request that is opened,
  and whenever the user has lost track or an explanation did not land.
  Not for durable documentation or commit messages.
---

# Brief It

Bring the reader up to speed on something they answer for but have not followed.
After one read they know what they get, why, and how it works, well enough to explain it to a colleague.

## Content

- **What is new:** what someone can do, or what behaves differently, once this is there.
- **Why:** the problem it solves, as the people who have it would put it.
- **How it works:** the few parts that matter, what each is responsible for, and how they work together.
- **Decisions:** only those the reader might have taken differently: the choice, over what, and why.
- **Watch out:** what happens on merge or release, what was left open, and what is not verified.
  Leave it out when there is nothing.

Fit the emphasis to the moment:
a shared understanding or a plan says what will happen, a delivery what is there now,
and a pull request what happens when it is merged.
Keep done, planned, and assumed apart, and check the state against the repository, not your memory.

## Form

Everything fits on half a printed page, whatever the size of the work.
Choose what matters; do not shrink the rest to fit.

Write short bullets, one fact each, that make sense without having seen the code.
Short means fewer facts, not clipped ones: a bullet the reader has to decode is too short.
Use everyday words, and name what a part does before what it is called.
Leave out file names, the steps you took, and whatever the reader would not repeat to a colleague.

Add one small picture where parts work together, something moves through steps, or before and after differ.
Use the most visual form the place can show, such as a rendered diagram, Mermaid in a pull request,
or a sketch in text, with no more than about seven elements.

Write in the reader's language, and in a pull request in the language of that repository.
Link the plan, the pull request, or the diff for the rest.

If the briefing did not land, do not repeat it.
Start again from what the reader already knows, with simpler words and less.

End with the decision you need from the reader, if there is one, and your recommendation.

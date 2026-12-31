---
name: brief-it
description: Bring someone up to speed on planned or finished work in half a page,
  with what changes, why, and how it works, in short bullets and a small picture.
  Use to confirm a shared understanding or a plan, to report a delivery, on every pull request that is opened,
  and whenever the user has lost track or an explanation did not land.
  Not for durable documentation or commit messages.
---

# Brief It

After one read, someone who has not followed the work can explain it to a colleague.

- **What is new:** what someone can do, or what behaves differently.
- **Why:** the problem, as the people who have it would put it.
- **How it works:** the few parts that matter and how they work together.
- **Decisions:** only those the reader might have taken differently, with the reason.
- **Watch out:** what happens on merge or release, and what is open or not verified. Leave it out if there is nothing.

Half a printed page at most, whatever the size of the work: choose what matters instead of shrinking the rest.
Write bullets with one fact each that make sense without having seen the code.
A bullet the reader has to decode is too short; a file name or a step you took does not belong in one.

Add one small picture where parts work together or before and after differ,
with at most seven elements, in the most visual form the place can show.

Keep done, planned, and assumed apart, checked against the repository.
End with the decision you need from the reader, if there is one, and your recommendation.
If a briefing did not land, start again from what the reader already knows, with less.

---
name: summarize-it
description: Brief the person responsible for planned or finished work on what to expect, how it works,
  and which decisions were taken, at system level, short and visual.
  Use for plan briefings, delivery reports, catch-ups, or when an explanation did not land.
  Not for durable documentation, pull request descriptions, or commit messages.
---

# Summarize It

Brief someone who answers for this work and has not followed it, the way a team briefs its tech lead.
After one read they can say what to expect, explain to a colleague how it works,
and see every decision that was taken and where they would decide differently.
Stay at the level of decisions and of the system; the lines of code are not the subject.

## What it covers

- **What to expect:** what exists or behaves differently once this is done, seen from outside.
- **How it works:** the parts, what each is responsible for, and how they work together.
- **Decisions:** one bullet each: what was to decide, the options, the choice, and why.
  Say who made it, the reader or you along the way, and mark a choice that departs from the usual way.
- **Debt and risk:** what was knowingly left worse, what could go wrong, and what is not verified.
  A briefing that hides them is wrong, however clean it reads.

## Form

Write bullets, not paragraphs: keywords and half sentences, one fact each.
Use a heading only where the briefing has parts the reader would jump between.

Show the whole before you describe the parts.
Use the most visual form your environment offers:
a rendered diagram or page where one can be shown, otherwise a sketch in text.
Scale it to the work; a one-line change needs a sentence, not a diagram.

Leave out file names, the steps you took, and whatever the reader would not repeat to a colleague.
Point to the plan, the pull request, or the diff for the rest.

Check the state against the repository, not your memory,
and keep done, planned, and assumed apart.

If the briefing did not land, do not repeat it.
Reframe it from the reader's side with simpler words and less.

End with the decision you need from the reader, if there is one, and your recommendation.

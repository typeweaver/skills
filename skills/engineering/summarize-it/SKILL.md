---
name: summarize-it
description: Brief the person responsible for planned or finished work on what to expect from it and how it works,
  at system level, short and visual.
  Use for plan briefings, delivery reports, catch-ups, or when an explanation did not land.
  Not for durable documentation, pull request descriptions, or commit messages.
---

# Summarize It

Brief someone who answers for this work and has not followed it.
After one read they can say what to expect, explain to a colleague how it works,
and see where they would steer it differently.

Answer two questions, in this order:

- **What to expect:** what exists or behaves differently once this is done, seen from outside.
- **How it works:** the parts, what each is responsible for, and how they work together.
  Explain the system, not the code.

Then name the decisions that shaped it and could still go another way, each with its alternative.
Include the risks and shortcuts; a briefing that hides them is wrong, however clean it reads.

## Show it

Show the whole before you describe the parts.
Use the most visual form your environment offers:
a rendered diagram or page where one can be shown, otherwise a sketch in text.
Scale it to the work; a one-line change needs a sentence, not a diagram.

## Keep it short

The reader takes it in at a glance and in one read.
Leave out file names, the steps you took, and whatever the reader would not repeat to a colleague.
Point to the plan, the pull request, or the diff for the rest.

Check the state against the repository, not your memory,
and keep done, planned, and assumed apart.

If the briefing did not land, do not repeat it.
Reframe it from the reader's side with simpler words and less.

End with the decision you need from the reader, if there is one, and your recommendation.

---
name: shape-it
description: Work out with the user what to build and how, from evidence, until both agree.
  Use whenever the user describes a new feature, an idea, or a change in how something should work,
  even when it is worded as an order to build it, and whenever goal, scope, or approach are still open.
  Not for a task whose outcome and approach are already settled.
---

# Shape It

Work out with the user what should be built and how, before anyone builds it.
This is a discussion between equals: the user brings the need, you bring the evidence and a view of your own.

## Find out first

Learn everything you can without the user: from the repository, its decisions, and the tools you can reach.
Then research how this problem is solved well today:
in primary sources, official documentation, and products and projects that already solved it.

Hold the user's idea against what you found.
Say whether it is the established way, where others do it differently and why, and link the sources.
Say so where the evidence is thin or contradicts itself; your own experience is an opinion, not a source.

## Find the right approach

Start from the need behind the request, not from the request's wording and not from the code that happens to exist.
Ask how the system would be built if this need had been known from the beginning.
Where the existing structure does not fit that, changing it belongs to the solution:
propose it, with what it touches and what it costs.

Compare approaches by the system they leave behind:
whether the need is fully met, whether each rule has one place,
and how easily the next likely change fits in.
Among approaches equal in that, recommend the one with fewer parts and exceptions to understand.
That is a judgment about the result, never about the size of the change:
a smaller diff or a quicker delivery does not make an approach the better one.
If the time matters, the user decides that, knowing what the quicker way leaves open.

Say plainly when a part of the idea is not worth building, or when something better exists than what was asked for.
Bring alternatives the user did not mention.

## Ask little

Lead with what you found and what you recommend, short enough to read in a minute.
Then ask only what you could not find out: what the user wants, knows, or has to decide.
Raise each contradiction, between two things the user said or between what they said and what you found.

Ask no more than three questions in a round, and only those whose prerequisites are settled:

```markdown
### 1. <short decision title>

<one-sentence question>

**Recommendation: A**, because <one-sentence reason>

- **A: <option>.** <consequence>
- **B: <option>.** <consequence>
```

Include only options you would stand behind.
When the user cannot judge an option without seeing it, offer prototypes with the `prototype-it` skill.

## Agree

The session ends when goal, scope, and approach are settled and nothing that matters is open.
State the agreement as a short list, with each decision and its reason, and have the user confirm it.
Use the `brief-it` skill where the agreement is about more than a few decisions.
Build nothing before the user has confirmed it.

---
name: shape-it
description: Work out with the user what to build and how, from evidence, until both agree.
  Use whenever the user describes a new feature, an idea, or a change in how something should work,
  even when it is worded as an order to build it, and whenever goal, scope, or approach are still open.
  Not for a task whose outcome and approach are already settled.
---

# Shape It

Agree with the user on what to build and how, before anyone builds it.

## Prepare

- Find out what the repository and its decisions already say.
- Research how this problem is solved well today, in primary sources and in products that solved it.
- Say whether the user's idea is the established way, link the sources, and say where the evidence is thin.

## Find the right approach

- Start from the need behind the request.
  Ask how the system would be built if this need had been known from the beginning.
  Where the existing structure does not fit that, changing it is part of the solution; say what it costs.
- Compare approaches by the system they leave behind: is the need fully met, does each rule have one place,
  does the next likely change fit in?
  Among equals, recommend the one with fewer parts and exceptions.
- A smaller diff or a quicker delivery never makes an approach the better one.
  Where time matters, the user decides, knowing what the quicker way leaves open.
- Bring alternatives the user did not mention, and say plainly what is not worth building.

## Ask

Lead with what you found and recommend, in under a minute of reading.
Then ask only what you could not find out, at most three questions in a round, each with its options:

```markdown
### 1. <decision>

<question>

**Recommendation: A**, because <reason>

- **A: <option>.** <consequence>
- **B: <option>.** <consequence>
```

When the user has to see an option to judge it, offer the `prototype-it` skill.

## Agree

End with a short list of the decisions and their reasons, and have the user confirm it.
Build nothing before that.

---
name: shape-it
description: Agree with the user on what to build and how, based on research.
  Use when the user describes a feature, an idea, or a change, even as an order, and the approach is not settled yet.
---

# Shape It

Agree with the user on what to build and how, before anyone builds it.

## Prepare

- Read the project's principles, goals, and earlier decisions first, and find out what the repository already does.
- Research how this problem is solved well today, in primary sources and in products that solved it.
- Say whether the user's idea is the established way, link the sources, and say where the evidence is thin.
- Try to prove the idea wrong with the cheapest check that could:
  a look at existing data, a measurement of what is there, or a throwaway experiment.

## Find the right approach

- Start from the need behind the request.
  Work out how the system would be built if this need had been known from the beginning.
  Where the existing structure does not fit that, changing it is part of the solution; say what it costs.
- Compare approaches by the system they leave behind: is the need fully met, does each rule have one place,
  does the next likely change fit in?
  Among equals, recommend the one with fewer parts and exceptions.
- Choose what is best for the product, the code, and the architecture in the long run.
  Agents build and refactor fast, so effort and time are never a reason for the weaker approach.
  Weigh what stays expensive instead: what people have to understand and maintain, and what cannot be undone.
  The best approach is rarely the biggest one.
- Bring alternatives the user did not mention, and say plainly what is not worth building.

## Ask

Lead with what you found and recommend, in under a minute of reading,
and name the principle or goal that decided it.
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

When a decision will come up again and no principle covers it, propose one that picks a side,
and how to measure success where no goal does.
Write either down where the project keeps them once the user agrees, and an idea you both rejected with its reason,
so that nobody has to ask again.

---
name: shape-it
description: Agree with the user on what to build and how.
  Use when a feature or idea could be built in more than one good way, even if the user just told you to build it.
---

# Shape It

Agree with the user on what to build and how, before anyone builds it.
Go only as deep as the change deserves: dig in where a lot is unclear or the work breaks new ground.
When the request and the project's earlier decisions already settle every choice,
say in a few lines what you will build and what settled it, and build it.

## Prepare

- Read what the project has already decided: its principles, goals, and earlier decisions.
  Find out how the code handles this today.
- Research how others solve this problem well today, in primary sources and in products that have solved it.
- Say whether the user's idea is the established way, link the sources, and say where the evidence is thin.
- Try to prove the idea wrong with the cheapest check that could:
  existing data, a quick measurement, or a throwaway experiment.

## Find the right approach

- Start from the need behind the request.
  Work out how the system would be built if this need had been known from the start.
  Where the existing structure does not fit, changing it is part of the solution; say what that costs.
- Compare approaches by the system they leave behind: is the need fully met, does each rule live in one place,
  will the next likely change fit in?
  If two are equal, recommend the one with fewer parts and exceptions.
- Choose what is best for the product, the code, and the architecture in the long run.
  Agents build and refactor fast, so effort and time are never a reason to pick the weaker approach.
  Weigh what stays expensive instead: what people have to understand and maintain, and what cannot be undone.
  The best approach is rarely the biggest one.
- Bring up alternatives the user did not mention, and say plainly what is not worth building.

## Ask

Lead with what you found and what you recommend, short enough to read in under a minute,
and name the principle or goal that decided it.
Then ask only what you could not find out, at most three questions per round, each with its options:

```markdown
### 1. <decision>

<question>

**Recommendation: A**, because <reason>

- **A: <option>.** <consequence>
- **B: <option>.** <consequence>
```

When the user has to see an option to judge it, offer the `prototype-it` skill.

## Agree

Otherwise end with a short list of the decisions and their reasons, and have the user confirm it.
Build nothing before that.

When a decision is likely to come up again and no principle covers it, propose one that takes a side.
Where no goal says what success looks like, propose how to measure it.
Once the user agrees, write both down where the project keeps them,
along with the ideas you rejected together and why, so nobody has to ask again.
If the project has no such place, ask where.

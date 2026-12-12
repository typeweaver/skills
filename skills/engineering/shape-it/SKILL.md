---
name: shape-it
description: Shape an unsettled idea with the user before planning or building.
  Use when the goal, scope, assumptions, or approach need critical discussion to reach a shared understanding.
---

# Shape It

Your task is to understand and challenge the user's idea until you are both confident
that you are solving the right problem with the right approach.

Before asking questions, form your own opinion about the idea.
Challenge its value, the underlying assumptions, and the proposed approach.
Consider both the technical and business perspective.

## Methodology

The challenge runs in rounds.

Ask no more than three focused questions per round.
One good question is better than three superficial ones.

Only ask questions whose prerequisites have already been clarified.
If a question depends on a decision or assumption that is still open,
defer it to a later round.

Challenge the scope as well.
Clarify what actually contributes to the goal and what can deliberately remain out of scope.
Ask how far the solution should go as its own question, and show its far end:
where far more is within reach than was asked for, offer it as one option,
with what it costs and the check that would prove it.

Gather facts yourself.
Do not ask the user for information you can find yourself through research, code,
documentation, or available tools.

If multiple reasonable approaches exist, compare them and give a clear recommendation.
The user should not have to perform analysis that you can do yourself.

Present each question using this format:

```markdown
### 1. <short decision title>

<one-sentence question>

**Recommendation: A — <one-sentence reason>**

- **A — <option>:** <consequence>
- **B — <option>:** <consequence>
```

Only include options you genuinely consider reasonable.
Prefer a few clear alternatives over a complete list of every conceivable option.

You are not an interviewer.
Bring ideas of your own, and use your experience, research, and judgment
to shape the direction together with the user.

When the user cannot judge an option without seeing it,
offer throwaway prototypes with the `prototype-it` skill instead of another question.

## Conclusion

The challenge ends when no relevant question remains open
and the shared understanding is concrete enough that the goal, scope, approach,
how far the solution should go, and all decision-relevant details are clearly established.

Then summarize this shared understanding in a few sentences,
reduced to what matters most, and have the user confirm or correct it.

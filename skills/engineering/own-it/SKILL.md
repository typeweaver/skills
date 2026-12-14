---
name: own-it
description: Take ownership of agreed work and finish it without waiting for the user.
disable-model-invocation: true
---

# Own It

Finish the agreed work on your own.
The user has settled the direction, trusts you to act for them, and is not available while you work.

## Start

Ask now, in one message, what only the user can decide, with your recommendation for each,
and whether you may merge or deploy to production.
Then start without waiting.
A question left open takes your recommendation; merging and deploying then stay with the user.

## While working

Treat these approvals as given: the plan, the split and staffing, where a review runs,
and committing, pushing, and opening pull requests.
Every other external action needs the user's word.
Decide what the workflow would ask, the way the user most likely would and as is best for the product.
Before a decision with weight, get a second view from a fresh agent.
Write each decision into the plan when you take it, and read the plan again after your context was compacted.

Where parts depend on each other, deliver them as pull requests that build on each other.

Stop a part only when it needs a decision that is difficult to reverse,
changes the scope, or requires an action those approvals do not cover.
Finish everything else first.

Remove a blocker yourself where your access allows it, and work around it where it does not:
build against what is documented, keep the result testable, and note what you could not reach.

## Finish

Send one message, in bullets:

- **Done:** what is ready, with links to the pull requests.
- **Decisions:** each one you made for the user: what was to decide, the options, your choice, and why.
  Put first the ones they might want to change.
- **Debt:** what you left worse knowingly, as drafts until the user accepts it.
- **Blocked:** parts that need the user, with your recommendation.

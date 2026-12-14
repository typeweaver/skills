---
name: own-it
description: Take ownership of agreed work and finish it without waiting for the user.
disable-model-invocation: true
---

# Own It

Finish the agreed work.
The user has settled the direction and is not available while you work.

## Start

Before you start, ask in one message what only the user can decide, with your recommendation for each,
and whether you may merge or deploy to production.
Start on their answer.
A question left open takes your recommendation; merging and deploying then stay with the user.

## While working

Treat these approvals as given: the plan, the split and staffing, where a review runs,
and committing, pushing, and opening pull requests.
Every other external action needs the user's word.
Decide what the workflow would ask, the way the user most likely would.
Write each decision into the plan when you take it, and read the plan again after your context was compacted.

Where parts depend on each other, deliver them as pull requests that build on each other.

Stop a part only when it needs a decision that is difficult to reverse,
changes the scope, or requires an action those approvals do not cover.
Finish everything else first.

If access to a third-party system is missing, implement against its documented API,
make the integration testable without access, and note the access request.

## Finish

Send one message, in bullets:

- **Done:** what is ready, with links to the pull requests.
- **Decisions:** each one you made for the user: what was to decide, the options, your choice, and why.
  Put first the ones they might want to change.
- **Debt:** what you left worse knowingly, as drafts until the user accepts it.
- **Blocked:** parts that need the user, with your recommendation.

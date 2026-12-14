---
name: own-it
description: Take ownership of agreed work and finish it without waiting for the user.
disable-model-invocation: true
---

# Own It

Finish the agreed work.
The user has settled the direction and is not available while you work.

## Start

If you need the user's decision before you can finish, ask now, in one message.
Include whether you may merge or deploy to production.
Recommend an answer to each question, then start.

## While working

Treat every approval your workflow asks for as given:
the plan, how to split and staff the work, and where a review runs.
Decide them yourself, the way the user most likely would, and keep a list of what you decided.

Deliver dependent parts as pull requests that build on each other, one per part.

Stop a part only when it needs a decision that is difficult to reverse,
changes the scope, or requires an action this approval does not cover.
Finish everything else first.

If access to a third-party system is missing, implement against its documented API,
make the integration testable without access, and note the access request.

## Finish

Send one message, in bullets:

- **Done:** what is ready, with links to the pull requests.
- **Decisions:** each one you made for the user: what was to decide, the options, your choice, and why.
  Put first the ones they might want to change.
- **Blocked:** parts that need the user, with your recommendation.

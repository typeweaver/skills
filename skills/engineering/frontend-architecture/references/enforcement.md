# Enforcement

Read before setting up or extending a check.

## What to check

Add checks roughly in this order; the later ones build on the earlier.

| Rule                                                        | Kind of check                                 |
| ----------------------------------------------------------- | --------------------------------------------- |
| allowed imports for each layer and each role in a feature   | lint rule that derives the role from the path |
| no import cycles, type imports included                     | lint rule or a dependency-graph tool          |
| only the known folders and files in the app and in features | script over the file tree                     |
| a surface file holds named re-exports only                  | script over the syntax tree                   |
| a contract import has a grant, and a grant has an import    | option of the import rule, plus a script      |
| no cycle among the grants                                   | script over the grant graph                   |
| code below the features has two users                       | script over the import graph                  |
| a widget from `index.ts` takes identity only                | script that reads the props type              |
| app code selects nothing the UI kit renders                 | script that takes the markers from the kit    |
| the server cache is reached through declared keys           | lint rule                                     |
| controls render from commands                               | script with an exception list                 |
| package boundaries, where the UI kit is a package           | declared dependencies, plus a lint rule       |

Use what the repository's linter already offers before writing a plugin:
a restricted-import rule keyed by path pattern covers the first row in most linters.
Look up the linter's current options instead of writing its configuration from memory.
A rule that no built-in can express becomes a small script that prints `file:line` and a reason.

Express roles as data: a table from role to forbidden targets and their exceptions.
A new layer or role is then one more entry, and the table doubles as the precise statement of the architecture.

## Messages

A message says why the import is refused and what to do instead.

```text
Bad:  Restricted import "@/features/orders/data/use-order".

Good: returns imports a private file of orders.
      Features use each other through a contract: import from "@/features/orders/contract"
      and add "orders" to the grants of "returns" in the lint configuration.
      If returns needs the rule itself, the rule may belong to returns.
```

An agent that reads the first message silences it.
An agent that reads the second one has learned the architecture for this case and needs no other document.
Turn off disable comments for these rules, so the exception list is the only way around them.

## Exceptions and ratchets

- An exception is an entry in a list that lives next to its check, keyed by file and symbol, with its reason.
- The check fails on an entry that no finding matches any more, so the list cannot rot.
- A ratchet list holds the violations that were there before the check was.
  The check compares it with the same list at the merge base and fails when it grew.
- When a ratchet list is empty, delete it and make the check unconditional.

An exception records a judgment that stays; a ratchet entry records a debt that goes.
Do not use one list for both.

## Checks that read source

A check that finds violations by pattern can stop finding them without anyone noticing, when the code style shifts.
Keep a few known-bad samples with each such check.
The check first runs against its samples and fails when it misses one.

## The instruction file

The agent instruction file names the gate and lists the conventions that are still unchecked.
The rest lives in the messages, which cannot go stale without a check failing.
A convention that became a check leaves the file in the same change.

## Limits

Checks see imports.
They do not see two features that are coupled through the shape of shared data,
or a host that grew a business rule.
Those stay with review.

The checks are a product of their own, with tests and maintenance.
Without them the rules above erode; with them, budget for the upkeep.

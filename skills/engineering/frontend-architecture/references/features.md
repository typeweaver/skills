# Features

Read before cutting, splitting, or merging a feature, adding a surface, or granting a dependency.

## Cut

Name a feature the way a user of the product would: "shipment tracking", "carrier rates", "returns".
A folder named after a technique (`forms`, `tables`, `hooks`) is not a feature.
A feature may have no widget at all and publish only a contract.

Let the history judge a cut.
Two features that keep appearing in the same pull requests are one feature,
or one of them depends on the other in the wrong direction.

Split when policy, permissions, freshness, or consumers change on different schedules,
and each side keeps an interface its callers can use without knowing the other side's data.
The sign of a wrong split: one side accepts and passes on values it never reads.

## Roles

| Role       | Holds                                                 | Must not import                               |
| ---------- | ----------------------------------------------------- | --------------------------------------------- |
| `logic/`   | pure functions and types                              | React, server cache, stores, platform, texts  |
| `data/`    | hooks, queries, mutations, store access, command sets | `widgets/`, `parts/`, texts, the UI kit       |
| `parts/`   | components that render props                          | `data/`, `widgets/`, stores, the server cache |
| `widgets/` | connected components                                  | another feature's files                       |
| texts      | the feature's wording, per language where translated  | everything except the translation helper      |

A part may call the platform's translation and formatting, and nothing else of the platform.

`logic` and `data` import no wording.
Where a declaration in `data` needs a label, the widget passes the words in.
The declaration can then be tested without choosing a language.

Inside a feature, files import each other by relative path and never through the feature's own `index.ts`:
that file re-exports the widgets, so going through it would import upward unnoticed.

Once the roles are folders, let a check refuse any other entry in a feature folder.
A new folder name then takes a decision instead of a habit.

## Surfaces

A surface file contains named re-exports and nothing else: no logic, no `export *`.

- `index.ts` re-exports components declared in `widgets/`, and their types.
- `contract.ts` re-exports from `logic/` and `data/`, never from `parts/`.
  A hook that another feature needs and that only a widget can provide is the single exception from `widgets/`;
  keep such hooks in one folder there so the exception has an address.
- `contribution.ts` re-exports one object; see [composition](composition.md).
- `testing.ts`, beside the three, re-exports helpers for the tests of other features. Only tests import it.

Most features need `index.ts` alone; each other surface appears with its first consumer.
A surface that nothing outside the feature imports has no reader; delete it.
These files are the only barrels, and no import reaches past them.

When a contract grows, split it by purpose into `contracts/<name>.ts`.
A consumer then asks for `orders/pricing` instead of all of `orders`,
and its grant says what it actually uses.

## Widget props

A widget from `index.ts` takes what the address identifies and nothing else:
`<ShipmentTimeline shipmentId={id} />`.
It reads its own data and owns its own loading, empty, and failure states.

A prop that configures (`mode`, `compact`, `columns`, a list of rows) moves a decision of the feature into the page.
Make it a second widget, or let the feature decide.

Two additions are legitimate, and both come from a host:
a slot that the host fills with another feature's widget,
and a callback through which the host connects the widget to a feature it must not know.

## Grants

```json
{
  "grants": {
    "returns": ["orders/pricing", "shipments"],
    "invoicing": ["orders/pricing"]
  }
}
```

- A feature that is not listed imports no other feature.
- The import rule refuses a contract import without a grant, and its message names the missing entry.
- A second check refuses a grant that no import uses.
- A third check reads the grants as a graph and refuses a cycle.
  A cycle that has to stay for now is a listed exception with its reason and the event that will end it.

Adding a grant is a design decision that shows up in the diff.
Before adding one, ask whether the rule belongs to the consumer after all,
or whether both features need something that belongs below them.

## Below the features

Code moves to `domain/`, `platform/`, or `state/` only when two features use it.
A search decoder that a route and a feature both need counts as used twice and lives beside navigation.
Let a script decide this from the import graph:
an export of a shared folder with a single using feature goes back into that feature.
Follow the uses through the shared folder's own files, so that a helper of a helper counts for its real user.

Treat a shared folder like a contract: features read it through its index,
and where there are many such folders, through a grant.

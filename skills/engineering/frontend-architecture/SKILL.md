---
name: frontend-architecture
description: Cut a React application into routes, composition, features, platform, domain, and a UI kit,
  with one owner for every rule and boundaries a tool checks.
  Use when building or restructuring a React app, placing a page, feature, component, or shared module,
  connecting features, migrating a legacy React codebase, or reviewing a change against these boundaries.
  Not for styling, performance tuning, or debugging one component.
---

# Frontend Architecture

Cut the application so that a change to one capability can be predicted without knowing the rest.

- A business rule lives in one feature, and that feature answers for it.
- A feature reaches another only through what that one publishes; composition alone sees several.
- Dependencies run downward, from the page to the domain, and never back.
- Each of these is a check in the gate, not a paragraph in a guide.

A boundary holds only where a tool refuses the import that crosses it.

This holds for any router, state library, and server cache.
For a Next.js App Router app, also read [Next.js](references/nextjs.md).
For an app on TanStack Router, also read [TanStack Router](references/tanstack-router.md).

## Layers

| Layer                 | Owns                                                                                     | May import                                      |
| --------------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `routes/`             | the address: path, parameters, decoding of the search, which host                        | one host, the router, its search decoder        |
| `composition/<page>/` | a host: one page put together from features, their wiring, its missing and failed states | feature surfaces, UI kit, all below             |
| `features/<name>/`    | one capability a user would name: its rules, reads and writes, texts, components         | own files, granted contracts, UI kit, all below |
| `state/`              | client state that several features read and write; absent until that exists              | platform, domain                                |
| `platform/`           | infrastructure without business rules: API client, cache, navigation, search decoding    | domain                                          |
| `domain/`             | domain types and pure functions that two features share                                  | nothing                                         |
| UI kit                | components and page shells that draw from props alone                                    | React; no app code, router, cache, or store     |

The names are defaults: where a repository already names a role, keep its name and apply the role's rule.
The UI kit is a folder or a package; a `components/ui` folder that obeys the row above is one.

A catch-all folder such as `components/`, `hooks/`, `lib/`, `utils/`, or `shared/` has no owner,
so nothing goes there.
Ask what a component knows: nothing about the domain makes it UI kit, anything makes it its feature's.
Code below the features needs two features that use it today; an expected second user does not count.

## Place a file

The table gives the layer. Inside a feature the path gives the role:

- `logic/`: pure functions and types. No React, no IO, no texts.
- `data/`: hooks, queries, mutations, store access. No components.
- `parts/`: components that render their props. No data access.
- `widgets/`: connected components that read `data` and render `parts`.

A widget may import all three, `data` and `parts` import `logic`, and nothing imports a widget.
A feature's texts stay with it, in a folder of their own where the app is translated.
While a role is one file, keep it a file; the roles hold from the first line.

A feature publishes through three kinds of surface, each a list of named re-exports:

- `index.ts`: its widgets, for hosts.
  A widget fetches its own data and takes what the address identifies, such as an id.
  It takes no configuration and no data; where a host joins two features it may fill a slot or a callback.
- `contract.ts`: what other features may use: types, pure functions, hooks, cache keys.
  Never a component.
- `contribution.ts`: widgets together with invisible companions, for a shell with slots. Most features have none.

A feature imports another only through that contract, and the lint configuration must grant it: `consumer -> owner`.
An unused grant fails as well, so the grants never claim a dependency the code has dropped.
Two features that grant each other are one feature, or one direction is wrong.

Read [features](references/features.md) before cutting, splitting, or merging a feature,
adding a surface, or granting a dependency.
Read [composition](references/composition.md) before adding a page, a shell, or a slot,
and when a route file or a host grows.

## Connect features

Six channels connect features, and every one has an owner.
Anything else is a leak: a field read out of another feature's store, a command or event found by its string name.

- **Address.** The route declares path and search parameters once.
  Features read them typed and change them by navigating.
- **Placement.** The host puts widgets into the slots of a shell; a feature never knows where it stands.
- **Server state.** The feature that owns a resource declares its cache key and fetcher once
  and publishes them in its contract. Nobody else spells the key.
- **Notification.** "This happened", for a receiver the sender must not know: the host passes a callback.
- **Shared state.** A slice changes only through its own actions;
  others read it through functions its owner publishes.
- **Command.** An action that a button, a menu, a shortcut, and a palette all trigger is declared once;
  others refer to it by a typed token from the owner's contract.

Give a value one owner before adding a store:
the address for what a copied link must restore, the server cache for server data,
component state for one interaction, a feature's own store for what only its widgets share.
Two writers for one value is an unfinished design.

Read [channels](references/channels.md) before one feature reads from, reacts to, or triggers another.

## Enforce

When you build or restructure an app this way, the checks are part of the task: set them up with the structure.
In other work, extend an existing check in the same change that adds a boundary,
and propose a new one with what it costs per run instead of adding it.
They run in the gate every change passes.

- Start with import roles: a file's path gives its role, and each role lists what it may import.
  Then forbid import cycles, type imports included, and check folder structure, surfaces, and grants.
- Write each error message for the agent that will hit it: why the import is refused and where the code belongs.
- Exceptions are data: a list next to the check in which every entry states its reason.
  The check fails on an entry it no longer needs.
- Violations that predate a check go into a ratchet list that can only get shorter; a new violation fails at once.
- Once a tool checks a convention, delete it from the agent instruction file.

When a check refuses your import, move the code to its owner.
Add a grant or an exception only for a dependency you intend, and name it in your report.

Read [enforcement](references/enforcement.md) before setting up or extending a check.

## Scale

Each mechanism costs: checks are code to maintain, placement hides who renders a widget,
and every dependency becomes a configuration entry.
Add one when its problem is in front of you, and leave it out until then.

| When                                                                   | Add                                    |
| ---------------------------------------------------------------------- | -------------------------------------- |
| always                                                                 | features, import-role lint             |
| a host places a feature's widgets                                      | `index.ts`                             |
| a route file holds more than its address, or a page joins features     | a host under `composition/`            |
| a feature needs something of another                                   | `contract.ts` and a grant              |
| pages share a layout                                                   | a shell with named slots in the UI kit |
| a widget needs invisible companions, or slots change by view or device | contributions and a slot table         |
| one action has several triggers                                        | commands with tokens                   |
| several features read and write the same client state                  | `state/` with slices                   |
| violations exist that one change cannot remove                         | ratchet lists                          |

Until a page has a host, its route file is the host and follows the host's rules.

## Work

Read first how the repository is cut today: its folders, its import rules, its agent instruction file.

In a new app, start with the first row and add the checks on the first day, when they cost least.

In an app that is cut another way, place new code by these roles as far as the existing structure allows.
Do not restructure what the task did not ask for; say what you would move and what it would buy.

In a legacy app, read [migration](references/migration.md) before moving a file.
Measure, install the checks with ratchets, move without changing behavior, bring each rule to its owner,
and only then make the checks final.
Keep moves and changes in separate steps.

In a review, report and leave the code alone.
For each finding give the file and import line, the rule it breaks, the owner the code belongs to,
and what the next change pays if it stays.
Keep what the change introduced apart from debt that was already there.
Where a check would have caught the finding, name the check to add.

Stay within the requested scope: change the boundary the task needs and leave neighboring pages alone.

## Finish

Name the layer and role of every file you added or moved, and the owning feature of every rule you touched.
For each dependency between features, name its channel and its grant.
Say which check now enforces what you added,
and which mechanisms you left out together with the problem that would call for them.

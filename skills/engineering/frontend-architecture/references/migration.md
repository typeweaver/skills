# Migration

Read before moving a file in a legacy React app.

The migration is a series of small steps.
Each leaves the app working, unless the work was agreed as one sweep with the `refactor-it` skill.
How the steps are delivered, each through the gate or together on an integration branch, is agreed with the work.

## Measure

Take every figure once before the first move.

| Figure                                                    | How                                    | Direction     |
| --------------------------------------------------------- | -------------------------------------- | ------------- |
| import cycles                                             | findings of the cycle rule             | to zero       |
| imports into a feature that bypass its surfaces           | findings of the import rule            | to zero       |
| size of catch-all folders                                 | lines, tests excluded                  | down          |
| catch-all exports that a single feature uses              | script over the import graph           | to zero       |
| size of the route files                                   | lines                                  | a few a route |
| string lookups of commands, events, or foreign store keys | search                                 | to zero       |
| share of pull requests that touch two or more features    | changed files by feature, from history | down          |
| length of the ratchet lists                               | entries                                | never up      |

The same history shows which folders change together.
Those pairs are the first candidates for one feature.

## Order

Three things are fixed: measuring comes first, the checks come second, and making them final comes last.
Everything between may run page by page, in the order the app's pain suggests.

1. **Measure.**
2. **Install the checks with ratchets.** Import roles, cycles, folder structure, surfaces.
   Every existing violation goes into a ratchet list; a new one fails from this day on.
3. **Lay the skeleton.** Create the layer folders and move infrastructure without domain knowledge into `platform/`.
4. **Thin the routes.** Take one page and move what its route file contains, unchanged, into a host.
   One page per step.
5. **Cut features.** Move files by capability into `features/<name>/`, with an `index.ts` for what pages use today.
   Sort a feature into roles only after it has arrived in its folder.
6. **Bring rules to their owners.** Move one business rule, with its tests, out of a host, a route,
   or a catch-all folder into the feature that owns it.
   A catch-all export with one user moves to that user.
7. **Contracts and grants.** Turn each import between features into an import from a contract, and record the grant.
   The first grant list simply describes the app as found.
   It gets shorter whenever a rule reaches its owner or a two-way dependency loses one direction.
8. **Shell, contributions, commands.** Introduce each only on the page that shows its problem;
   see the table under Scale in the skill.
9. **Make the checks final.** A check whose ratchet list is empty loses the list.

## Stay shippable

- A step moves code or changes it, never both.
  A pure move changes no behavior and is quick to review; a mixed one hides the change in the move.
- A test travels with the code it tests.
- The page tests stay untouched from the first step to the last.
  Where a page has none, write them before step 4 reaches that page.
- Do not add a compatibility re-export at the old path; update the importers in the same step.

## A step as a task

Take on, or hand out, one step at a time.
State what it achieves, which paths it may touch, which figure it moves, and which checks must pass.
Give it an end that can be observed:
"the ratchet list for route imports is empty", "the returns page has a host".
The result reports the figure before and after.

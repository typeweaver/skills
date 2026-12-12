# Composition

Read before adding a page, a shell, or a slot, and when a route file or a host grows.

## Route files

A route file addresses and hands over.

| In a route file                                            | Not in a route file                       |
| ---------------------------------------------------------- | ----------------------------------------- |
| the path and its parameters                                | a hook or a condition                     |
| the decoder that validates the search                      | markup, apart from naming the host        |
| the import of one host, lazy where the router allows       | data loading, apart from fetching a chunk |
| the value whose change restarts the page, where one exists | an import of a feature or a store         |

A child route that only switches the view of its parent's page renders nothing.
At most it loads the slot assignment of that view.

The search decoder is needed by the route and by features, and features cannot import routes.
Keep it below the features, beside navigation.

Track the total line count of the route files; it should stay at a few lines a route.

## Hosts

Each page has one host, in `composition/<page>/`.
Knowledge of more than one feature is confined to it.

- It imports features through their surfaces alone.
- Whether the page's subject exists is a question for the feature that owns it.
  The host asks through that feature's contract and renders a small page of its own
  for "missing", "removed", "forbidden", and "failed", built from that feature's widgets.
- It connects a feature that reports something to the feature that must react, by passing a function.
  The reporter has no idea who receives it.
- A decision that spans features, such as which widget holds a region for this view, selection, and device,
  is a pure function in `composition/`. Features read its result and never compute it a second time.

A host contains no business rule.
A condition on domain data in a host is a rule looking for its feature.

```tsx
// composition/shipments/shipments-page.tsx
export const ShipmentsPage = () => (
  <ListShell actions={<AccountMenu />} side={<CarrierNotices />}>
    <ShipmentSearch />
    <ShipmentList />
  </ListShell>
);
```

Widgets from three features, no props, no rule: the page decides position and nothing else.

## Shells and slots

A shell is a component of the UI kit that lays out a page and takes its content as named slots.
It imports no feature, and features do not import it; they meet in the host.
Wrap each slot in its own error boundary in the host, so one failing widget leaves the page standing.

The UI kit's markup is private.
App code does not select by a class name or data attribute the kit renders;
when the app needs such a fact, the kit exports a function that answers it.

On a page with many slots, write the assignment as one table in one file:

```tsx
// composition/dispatch/dispatch-slots.tsx
const SIDEBAR = {
  map: { route: from(routing, "summary"), costs: from(rates, "quote"), notes: from(handover, "notes") },
  list: { route: from(routing, "summary"), costs: null, notes: from(handover, "notes") },
} satisfies Record<View, Record<Tab, Slotted | null>>;
```

- One file answers who stands where.
- The type refuses a view or a tab that someone forgot.
- Two features that share a slot are joined here, not in either feature.

## Contributions

A widget sometimes needs companions that render nothing:
a registration of commands, a guard against leaving with unsaved work, a subscription.
Placing the widget without them is a bug that no type catches.

A contribution ties a feature's widgets to those companions, its roots:

```ts
// features/routing/widgets/contribution.ts
export const routing = {
  name: "routing",
  widgets: { summary: RouteSummary, map: RouteMap },
  roots: { page: [RoutingCommands], aroundShell: [UnsavedRouteGuard] },
} satisfies Contribution;
```

- The host takes widgets only out of a contribution (`from(routing, "map")`)
  and mounts the roots of every contribution it took one from.
- Roots are grouped by how long they live: with the page, with one view,
  or around the shell for a root that must survive the shell's error boundary.
- A view that loads lazily brings its contributions in its own chunk.

Use contributions on the page that needs them.
A page whose widgets stand alone imports them from `index.ts`.

## Tests

A feature's tests live in its folder and need no other feature.
The places where features meet are tested as whole pages: render the route with its real host and everything it mounts.
Keep these page tests unchanged through a migration; they are what tells you a move changed nothing.
Where views bring their own roots, one composition test shows that they mount and unmount with the view.

## Cost

Every change to a large page touches its slot table, so that file is contended.
Finding out why a widget is on screen now takes three hops: contribution, table, shell.
A page with many slots repays both; a page with two does not.

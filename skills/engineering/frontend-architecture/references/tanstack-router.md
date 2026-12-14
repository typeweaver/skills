# TanStack Router

Read for a client-rendered React app with TanStack Router, together with the skill.

Check version-sensitive options against the installed version before relying on them:
route options, the bundler plugin's settings, and how a loader hands a query to the query client.
If you cannot verify one, say so.

## Layers

- The files in the routes directory are the route files, and the plugin generates the route tree from them.
  Never edit the generated tree, and exclude it from the import rules as generated code.
- A route file declares its path, `validateSearch`, and one host as its `component`.
  It holds no hook and no markup, and imports no feature and no store.
- With `autoCodeSplitting` the plugin splits the component off, so a plain import of the host is enough.
  Do not export the host or any other route property from the route file; an exported one stays in the main bundle.
  Without that option, load the host lazily yourself.
- A layout route renders a shell from the UI kit around an `Outlet`.
  Only route files and hosts render an `Outlet`; a feature never does.
- A child route that only switches the view of its parent's page renders nothing of its own.

## Address

- `validateSearch` is the one decoder of a route's search.
  It lives below the features, beside navigation, because the route and the features both need it.
- Let it default and normalize what a user could have typed instead of throwing:
  a decoder that throws replaces the page with the route's error component.
- A widget reads the address through `getRouteApi` with the route's id, typed by the registered router.
  It never imports the route file; that import would run upward.
- Change the search with `Link` or `useNavigate` and a function of the previous search, inside a named helper
  that also owns dependent resets. Never build a URL as a string.
- Carry a parameter across links with a search middleware on the route, not by repeating it at every link.
- `remountDeps` names the identity at which the page starts over, such as the id of its subject.
  Without it, component state survives a change of that parameter.

## Server state

The router's loader cache and a query cache are two caches.
Where the app has a query cache, it owns server data, and a widget reads through its feature's query options.

- A route loader fetches no data of its own and holds no rule.
- Where a page must start a read before it renders, the host exports that preload,
  built from query options in the features' contracts, and the route's loader calls it.
  The route still imports one host and no feature.
- Create the query client once and pass it through the router's context.
- List in `loaderDeps` the search values a loader depends on, and nothing else.

## Loading and failure

- A route's `pendingComponent`, `errorComponent`, and `notFoundComponent` answer for the page as a whole:
  a chunk that failed to load, an address that matches nothing.
- A region inside the page gets its boundary from the host, one per slot,
  so one failing widget leaves the rest standing.
- Whether the page's subject exists is the owning feature's answer, shown by the host.
  A feature does not throw the router's not-found error.

## Checks

- The import-role rule names the routes directory as `routes/` and allows it one host, the router,
  and its search decoder.
- The total line count of the route files is a figure to track; it stays at a few lines a route.

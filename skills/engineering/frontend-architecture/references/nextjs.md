# Next.js

Read for a Next.js App Router app, together with the skill.

Check version-sensitive APIs against the installed Next.js version before relying on them:
request APIs, the props of `error.tsx`, and every cache primitive named below.
If you cannot verify one, say so.

## Layers

- The files under `app/` are the route files: `page`, `layout`, `route`, `loading`, `error`, `not-found`.
  A page parses its request contract and renders one host; it imports no feature internals.
- A layout owns only what stays mounted and unchanged across all of its child routes.
  What differs between two child routes belongs to their hosts.
- `composition/`, `features/`, `platform/`, and `domain/` live beside `app/`.
- The route owns the request contract: `params`, `searchParams`, cookies, headers, locale.
  Parse, validate, normalize, and default each value before a rule or a cache key uses it.
  Resolve it at the narrowest boundary that needs it, so a static shell is not blocked by an `await` at the page top.

## Two runtimes in one feature

A feature now has a server side and a client side, and the roles split with it.

- A **feature operation** is the server-side entry of one use case, in `data/`.
  It owns authorization, orchestration, mapping, and its cache contract, and imports `server-only`.
- Hosts and widgets are Server Components until an interaction needs the browser.
  Put `"use client"` on the smallest component that needs it; everything it imports joins the client bundle.
- A surface never mixes runtimes.
  When a consumer of `index.ts` or `contract.ts` would pull the wrong runtime into its graph,
  split the surface by runtime, for example `contracts/server.ts` and `contracts/client.ts`.
- Mark server modules with `server-only` and browser modules with `client-only`.
  The build then refuses the wrong import; this is a check that costs one line.
- Only serializable values cross from server to client: a view model, never a storage or vendor object.
- A host hands server-rendered widgets to a client provider as `children` or slots, so they stay on the server.

## Reads and writes

- A Server Component reads by calling a feature operation.
  It does not read through a Server Function and does not fetch its own Route Handler.
- A Client Component mutates through a Server Function by default.
- A browser read needs a transport the browser can call:
  a Route Handler that delegates to the feature operation.
  Route Handlers also serve webhooks, callbacks, non-HTML responses, and external consumers.
- Keep an existing HTTP mutation transport when a browser query cache owns reconciliation.
- Validate and authorize inside every Server Function and Route Handler.
  A parsed input is not a trusted caller.
- Two server reads run in sequence only when the second needs a value from the first.

## Two caches

The server cache and a browser query cache are separate copies with separate invalidation.
Invalidating the browser query cache never refreshes a Server Component.

- Name for each cached operation what identifies an entry, how stale it may be, who invalidates it,
  and how users or tenants stay apart. Keep that policy beside the operation.
- Find out whether the app uses Cache Components, and never assume earlier `fetch` caching defaults.
- Invalidating data and making the current page show it are two steps.
  In a Server Action, `updateTag` gives read-your-own-writes,
  and `refresh()` reruns the current route without invalidating anything; neither works anywhere else.
  `revalidateTag` takes a profile: `"max"` for stale-while-revalidate,
  `{ expire: 0 }` to expire at once from a Route Handler. Its form without a profile is deprecated.
  Use `revalidatePath` when the path is the scope.
- The feature that owns a resource owns both invalidation paths; no other feature spells its tags or keys.
- Use a browser query cache only for a browser lifecycle the server cannot give:
  polling, refetch on focus, optimistic updates shared by widgets, offline.
  Create its client per request during server rendering, never as a module global.

## Address

- A shallow update through `history.pushState` or `history.replaceState` changes client hooks only.
  Server Components and `searchParams` do not render again; navigate when the server must see the change.
- Never set or delete a cookie during render. Do it in a Server Function or a Route Handler.

## Loading and failure

- Give a region its own Suspense boundary only when it has its own read and can appear before or after its siblings.
- A fallback has the shape of what it replaces and belongs to the feature that owns the widget.
- Empty results, denied access, rejected writes, and known dependency failures are outcomes the feature models.
  Render an empty result in place, and return a rejected write to its form.
  Use `notFound()` for a subject that does not exist, and `redirect()` where leaving the page is the outcome.
  `forbidden()` and `unauthorized()` are experimental; use them only where the app has enabled them.
- Error boundaries are for what nobody expected.
- Key a boundary on the identity of its subject, not on a value that changes how the same subject is shown.

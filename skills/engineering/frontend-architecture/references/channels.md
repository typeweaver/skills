# Channels

Read before one feature reads from, reacts to, or triggers another.

Pick the channel by what crosses the boundary.
Each channel has one owner, and the other side reaches it through something typed that the owner publishes.

| What crosses                          | Channel      | Owner                       | The other side reaches it through   |
| ------------------------------------- | ------------ | --------------------------- | ----------------------------------- |
| what a copied link must restore       | address      | the route                   | typed search and navigation helpers |
| a visible widget in a page            | placement    | the host                    | nothing; the feature is placed      |
| data from the server                  | server state | the feature of the resource | key and fetcher from its contract   |
| "this happened"                       | notification | the host                    | a callback the host passes          |
| client state several features work on | shared state | the slice                   | read functions and actions          |
| an action with several triggers       | command      | the declaring feature       | a token from its contract           |

## Address

Put a value into the address when a copied link or the Back button must restore it.
Declare the search parameters once, with a decoder that validates, normalizes, and fills defaults.
Features change them through named navigation helpers that also own dependent resets,
such as returning to the first page when a filter changes.
Typing, hovering, and an unfinished form stay in component state until they are confirmed.

## Server state

The owner of a resource declares its cache key and fetcher once.
Everyone else imports them from the owner's contract; the key is never written as a literal a second time.
A key that carries its data type makes every read and write through the cache client typed as well.
A lint rule can refuse any cache access that does not go through a declared key.

A resource that most features read, such as the signed-in account or the record a whole page is about,
has no feature as its natural owner.
Declare its key and fetcher once below the features, beside the API client,
instead of in whichever feature needed it first.

After a write, the writer refreshes its own keys.
When another feature's data is stale as a result, that is a notification, not a second invalidation in the writer.

## Notification

```tsx
// composition/returns/returns-page.tsx
export const ReturnsPage = ({ orderId }: { orderId: string }) => {
  const cache = useCacheClient();
  return <ReturnForm orderId={orderId} onAccepted={() => refreshOrderTotals(cache, orderId)} />;
};
```

`ReturnForm` comes from one feature's `index.ts` and `refreshOrderTotals` from another feature's contract.
Neither feature imports the other, and the connection can be read in one file.
Avoid a global event bus: it replaces this line with a string that no compiler follows.

## Shared state

Reach for shared state last.
State that only the widgets of one feature share is that feature's own store,
scoped to the record it belongs to, and no field of a global store.

When several features do work on the same client state, such as a selection that several panels act on:

- Cut the state into slices. Each slice exposes actions, and nothing else writes to it.
- An update that touches two slices is applied in one step, so no reader sees it half done.
- Features subscribe with selectors to the part they use; handing a feature the whole state is refused.
- The layer holds no markup; a component belongs to the feature that shows the state.

## Commands

Commands pay off when an action appears in more than one place:
a button and a shortcut, a menu and a palette, several controls on one page.
Without that, an `onClick` in a widget is enough.

- A feature declares its commands together:
  what they watch in the state, and a pure function from that to the commands with their labels and availability.
- The declaration issues one token per command.
  Other features import the token from the owner's contract and never look a command up by a string,
  so renaming a command breaks the build at every user.
- Using a token while its owner is not mounted is reported, not ignored.
- A control receives a command and renders from it, without a click handler of its own.
  Button, palette entry, and shortcut then agree on whether the action is available, and on the reason when it is not.
- Only the palette and the keyboard dispatcher may enumerate all commands.

A control that is not a command, such as a color picker or the trigger of a popover,
is an entry in the exception list of the check that enforces the rule, with its reason.

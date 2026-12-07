# Components

How aperia-ds5 builds a component: what an app composes, what the library keeps, and where behavior lives. It serves the purpose in [`principles.md`](principles.md); names and shapes an app imports are in [`public-api.md`](public-api.md).

## Conventions

- **Few components.** A component is added or kept only when many apps need it and it is Aperia-specific or hard to get right. What shadcn covers ships no component; an Aperia composition of parts is a recipe or a docs example. Pattern components (`ListToolbar`, `SortControl`, `ListPager`, `SortableList`, `FileDrop`, `ReasonTooltip`, `SheetForm`, `MoneyInput`, `FilePicker`, the app shell) are the exception; add one only when every app needs it or its behavior is hard to get right. Do not `shadcn add` a removed component back without a real use in an app.
- **shadcn code is changed in place**, each change marked `// Aperia:`.
- **Apps use components as shipped**, adjusting only through props and `className` (layout, not a new look). A look lives in the component's classes, not in `data-slot` CSS, so `className` still overrides it through `cn()`.
- **Fixes go in the component**, so plain usage works in every app; never patch an example or ask apps to add classes.
- **Edges are `ring-[0.5px]`, no border**; focus and invalid are `inset-ring-1` plus a 3px `ring` halo, so nothing shifts. Toggle `outline`, Badge, Input OTP slots and the Switch track keep a border.
- **Tokens are shadcn's names with Aperia's values**, no extra brand token. Apps set only their chart palette and their own status colors.
- **React 19 style:** `ref` is a prop; no `forwardRef`.

## The levels

Four levels, from the frame in: the shell holds pages, a page is built from patterns, and a pattern is built from compounds and controls. The ends are closed, so the frame and the smallest pieces look the same in every app; the middle is open, so apps can arrange it.

```
Shell        the frame of every page        closed, with slots
 └ Pattern   one part of a page             open: parts, with props as the shortcut
    ├ Compound  a root and its parts        open: behavior through context
    └ Control   one piece users operate     closed: props only
```

| Level | Components | Shape |
|---|---|---|
| Shell | `AppMain`, `AppPane`, `AppPaneHeader`, `AppPaneContent`, the phone bar | Closed. The arrangement is fixed, and content goes in through slots, such as `topBar`, `phoneBar`, and the three `AppPaneHeader` slots. |
| Pattern | `PageHeader`, `ListToolbar` | Open. The parts are exported, and the props stay as the shortcut the docs show first. |
| Compound | The shadcn set, such as `Sheet`, `Dialog`, `Card`, `Tabs`, `Select`, `Field`, `Breadcrumb` | Open. A root and named parts, with behavior shared through context. |
| Control | `Button`, `SortControl`, `ListPager`, `MoneyInput`, `FilePicker` | Closed. One piece, set by props, with `className`, `ref`, and the native props passed on. |

The test between the last two: a component with parts an app arranges is a compound; one piece is a control. A new component takes the level that fits it.

### Why the shell is closed

Every app gets the same frame, and the library keeps room for features built into it, such as a split view. A slot the apps outgrow is widened in the library, never worked around in an app.

### Why page patterns are open

Pages differ more than shells do, and a pattern closed by props grows a prop for every new need. The props stay the documented way, and the parts cover the arrangements the props cannot.

## Principles

1. **Parts first.** A component is a root and named parts. The parts own the look, so `className` on a part adjusts layout and never restyles it.
2. **Behavior lives in the root and reaches the parts through context.** A part works at any depth inside its root. The library never checks a child's element type or position, and never clones the app's children. Cloning its own child for `asChild` is fine.
3. **Layout that depends on what a component holds is CSS.** A root styles itself with `:has([data-slot=…])`, which works at any depth and on the first frame. Context carries behavior, not layout.
4. **Props are shortcuts over the parts.** A shortcut renders the same exported parts, so a hand-built version looks the same. A root takes its props or its parts as children, never both: the types refuse it and the root throws. Mixing would put a part written by hand and one rendered from a prop in an order no one wrote, and screen readers and Tab follow that order. The parts' written order is checked by `aperia-ds5/part-order`.
5. **One thing, one component.** Behavior added to a component attaches to it through a part that registers with its root, never through a second component beside it.
6. **Controls stay closed** while nothing inside them is something an app would place differently. When an app needs to arrange its insides, it becomes a compound.
7. **Open late, never close.** Export a part only when an app needs that arrangement. Closing an open part, or wrapping open parts in a new one, breaks apps.
8. **A root carries only its own behavior.** What one part needs comes with that part, so an app that does not use the part does not load it. A `Sheet` imports no `AlertDialog`; the `SheetForm` that asks about unsaved changes does.
9. **Built-in behavior is a default, not a lock.** The library builds a behavior on a public hook that apps use too, so an app can turn it off, add its own beside it, or replace it. `SheetForm`'s unsaved-changes check is registered through `useBeforeClose`; `guard={false}` turns it off, and an app adds a check, such as for a running upload, through the same hook.

How a component names its moments and props is in [`public-api.md`, Moments and props](public-api.md#moments-and-props).

## Rules for every component

- A part outside its root throws an error that names the root, such as "SheetForm must be inside a Sheet".
- `asChild` is the one way to swap a part's element. The element spreads the props it gets, takes the `ref`, and stays focusable when the part was.
- A context value is memoized. A context read by many parts, such as a list's rows, is split by how often it changes.
- A part that reads context is a client component. Content an app renders on the server passes in as `children`.
- The component keeps its own responsive layout, so a composed version still works on a phone.
- The parts of a list pattern share one state model, the one in `aperia-ds5/list`.
- Every `outline` variant, on `Button` and on any other component that has one, sits on the `control` fill, since a border alone would fade into the page.

## Kept on purpose

- **The panel body.** `SheetContent`, `DialogContent`, and `AlertDialogContent` read one level of their children to put what sits between the header and the footer in a body that scrolls. Apps then write shadcn's markup as it is, with no body part to learn, and a `SheetForm` inside the app's own component is found by CSS. An explicit `SheetBody` and `DialogBody` was weighed and turned down: every panel in every app would change, for a limit no app has hit. When an app needs its own scroller, such as a chat or a long virtual list, the panels get an opt-out (`body={false}`), not before. The two files that read children disable `no-children-api` and say why.

## Checks

- `aperia/no-children-api` fails `Children.*`, `cloneElement`, and an element's `type` compared with a component, in `components/`. The library's own element swap (`asChild`, a `render` prop) disables it on that line and says why.
- `aperia-ds5/part-order` checks the written order of an open pattern's parts, backed by a behavior test of the rendered order, since lint reads one file at a time.
- `aperia/prop-not-forwarded` (a warning) flags a prop a component takes out of its props and uses only for appearance, never passing it to the element behind `{...props}`, such as `orientation` that never reached Radix, which left keyboard arrows wrong.
- `aperia/motion-reduce` (a warning) flags a looping animation (`animate-spin`, `animate-pulse`) with no `motion-reduce:` class beside it.
- `aperia/no-hand-built-control` flags a raw `<button>`, `<input>`, `<textarea>`, `<select>`, a link or span drawn as a button or badge, or an element with a control's `role`, in the library's code, examples and stories, where a component ships.
- `aperia/list-pager-in-card-footer` flags a `ListPager` with no `CardFooter` around it in the same JSX, since the pager is the footer of the card that holds the list.
- `aperia-ds5/control-in-field`, `aperia-ds5/split-container-step` and `aperia-ds5/toggle-group-required` also run in apps: a radio or checkbox sits in a `Field` or `Label`; a page's split changes at the page column's container step (`@min-page-lg:`), not the window's `lg:`; and a single `ToggleGroup` that keeps one option on uses `required` rather than a hand-written guard.

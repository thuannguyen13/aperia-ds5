# Component Model

How aperia-ds5 builds a component: what an app composes, what the library keeps, and where behavior lives. It is the owner's and the agents' guideline for adding, changing and reviewing components, and is not published. The public pages distill it into guidance written for their readers, never by copying it. The dated decision is in [`decisions.md`](decisions.md), under Component model.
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
4. **Props are shortcuts over the parts.** A shortcut renders the same exported parts, so a hand-built version looks the same. A piece is set one way: passing it as a prop and as a part is an error in the types and at runtime.
5. **One thing, one component.** Behavior added to a component attaches to it through a part that registers with its root, never through a second component beside it.
6. **Controls stay closed** while nothing inside them is something an app would place differently. When an app needs to arrange its insides, it becomes a compound.
7. **Open late, never close.** Export a part only when an app needs that arrangement. Closing an open part, or wrapping open parts in a new one, breaks apps.

## Rules for every component

- A part outside its root throws an error that names the root, such as "SheetForm must be inside a Sheet".
- `asChild` is the one way to swap a part's element. The element spreads the props it gets, takes the `ref`, and stays focusable when the part was.
- A context value is memoized. A context read by many parts, such as a list's rows, is split by how often it changes.
- A part that reads context is a client component. Content an app renders on the server passes in as `children`.
- The component keeps its own responsive layout, so a composed version still works on a phone.
- The parts of a list pattern share one state model, the one in `aperia-ds5/list`.

## Checks

- `react-children-api` (planned) fails `child.type ===`, `cloneElement`, and `Children` in `components/ui` outside `asChild`.
- A part-order rule for each open pattern (planned), in `eslint-config/index.mjs`, backed by a behavior test of the rendered order, since lint reads one file at a time.
- A deprecated component or prop gets an entry in `DEPRECATED` in `eslint-config/index.mjs` naming its replacement.

## What it changes

- `FormSheet` becomes a deprecated alias of `Sheet`. `SheetForm` registers its unsaved-changes guard with the `Sheet` it sits in, and `SheetContent` lays it out through `:has([data-slot=sheet-form])`.
- `SheetContent`, the dialog's content parts, `Sidebar`, and `AppMain` stop checking their children's types.
- `PageHeader` and `ListToolbar` export their parts beside their props.

## Sources

The research behind this, 2026-12-03:
- React on `Children` and `cloneElement`: https://react.dev/reference/react/Children, https://react.dev/reference/react/cloneElement
- Primer's ADRs on children as API, deprecating props, and parts beside props: https://github.com/primer/react/tree/main/contributor-docs/adrs (004, 019, 024, 026)
- Chakra UI v3's move to compound components: https://chakra-ui.com/blog/announcing-v3
- MUI's slots and their limits: https://mui.com/material-ui/customization/overriding-component-structure/
- React Aria's context-based slots: https://react-aria.adobe.com/customization
- Atlassian's navigation system, replacing page layout: https://atlassian.design/components/navigation-system/migration-guide
- Shopify's Page and IndexFilters after Polaris React: https://shopify.dev/docs/apps/build/app-home/migrate-from-polaris-react/page
- Shopify's save bar, a guard on the form: https://shopify.dev/docs/api/app-home/latest/app-bridge-web-components/save-bar

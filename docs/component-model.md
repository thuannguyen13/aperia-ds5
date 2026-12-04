# Component Model

How aperia-ds5 builds a component: what an app composes, what the library keeps, and where behavior lives. It is the owner's and the agents' guideline for adding, changing and reviewing components, and is not published. The public pages distill it into guidance written for their readers, never by copying it. The dated decision is in [`decisions.md`](decisions.md), under Component model.
## Purpose

The library is a toolkit, not a fence. It gives app builders speed, convenience and consistency, and never stops them from building what a case needs: a hammer is made for nails, and still opens a wall or cracks a shell. App users get patterns that feel the same everywhere and still fit each scenario.

- **Prebuilt, not required.** Every pattern ships ready to use, and its parts stay available, so an app that needs its own piece, such as its own filter, builds it from the parts and the guidance.
- **Guidance over prevention.** The docs say how a piece should behave, so a piece an app builds still feels like the rest.
- **A guard stops only what breaks.** A runtime error or a lint error is for a result that is broken: a bug, a lost accessibility, two settings that contradict. A different choice an app makes on purpose gets guidance, not a block.
- **The look is the exception.** A control's size, a Radix part used in place of the library's component, a native date input, and a deprecated import are app lint errors on purpose, though the result still works. They keep every app looking the same and moving off what is going away, which is what the library is for. The parts and the layout stay open; only the look of a control is held. (Owner, 2026-12-04, after weighing them as warnings.)

Every principle below serves this purpose; one that only restricts is replaced (see Changing the model).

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
10. **Moments share names across the library.** A component names its moments for the user's flow, and the same moment has the same name everywhere. Temporary surfaces (sheet, dialog, alert dialog, popover, menu, tooltip, toast) share one lifecycle: open, opened, before close, closed. A close carries one of a shared list of reasons, `"cancel"`, `"close-button"`, `"escape"`, and `"outside"`, extended only when a surface needs another. A component offers only the moments it has.

## Rules for every component

- A part outside its root throws an error that names the root, such as "SheetForm must be inside a Sheet".
- `asChild` is the one way to swap a part's element. The element spreads the props it gets, takes the `ref`, and stays focusable when the part was.
- A context value is memoized. A context read by many parts, such as a list's rows, is split by how often it changes.
- A part that reads context is a client component. Content an app renders on the server passes in as `children`.
- The component keeps its own responsive layout, so a composed version still works on a phone.
- The parts of a list pattern share one state model, the one in `aperia-ds5/list`.
- A moment has one name. `on<Moment>` is the prop for the component's owner, and `use<Moment>` is the hook for parts inside it, such as `onBeforeClose` and `useBeforeClose`. A state change is `on<Thing>Change`, as Radix names them: `onOpenChange`, `onValueChange`, `onCheckedChange`. A moment that can be stopped is named `Before<Moment>`, and its check returns false to stop it.

### Known exceptions

Kept as they are, since renaming them breaks apps. New components do not copy them:
- `SortControl`, `FilePicker`, and `MoneyInput` take a plain `onChange` for their value, where the rule above says `onValueChange`.

## Checks

- `aperia/no-children-api` fails `Children.*`, `cloneElement`, and an element's `type` compared with a component, in `components/`. The library's own element swap (`asChild`, a `render` prop) disables it on that line and says why.
- A part-order rule for each open pattern (planned), in `eslint-config/index.mjs`, backed by a behavior test of the rendered order, since lint reads one file at a time.
- A deprecated component or prop gets an entry in `DEPRECATED` in `eslint-config/index.mjs` naming its replacement.

## What it changes

- Done: `SheetContent` lays out a `SheetForm` at any depth through `:has([data-slot=sheet-form])`. `Sheet` and `Dialog` run the checks registered with `useBeforeClose`, and their `onBeforeClose`; `SheetForm` registers its unsaved-changes check there. `FormSheet` is deprecated.
- Done: `SidebarMenuItem` finds a `SidebarTrigger` with CSS, `AppMain` hides the top bar beside a phone bar with CSS instead of cloning it, and `CommandItem` cuts a bare span's text with CSS.
- Kept on purpose: the panel body. `SheetContent`, `DialogContent`, and `AlertDialogContent` read one level of their children to put what sits between the header and the footer in a body that scrolls. Apps then write shadcn's markup as it is, with no body part to learn, and a `SheetForm` inside the app's own component is found by CSS. An explicit `SheetBody` and `DialogBody` was weighed and turned down: every panel in every app would change, for a limit no app has hit. When an app needs its own scroller, such as a chat or a long virtual list, the panels get an opt-out (`body={false}`), not before. The two files that read children disable `no-children-api` and say why.
- Done: `PageHeader` exports `PageHeaderMedia`, `PageHeaderTitle`, `PageHeaderSubtitle`, `PageHeaderActions`, `PageHeaderMenu` and `PageHeaderProperties`. Its grid places each part, as shadcn's `CardHeader` does, so it reads no children and finds a part inside the app's own component; the props render the same parts.
- Done: `ListToolbar` exports `ListToolbarSearch`, `ListToolbarFilters`, `ListToolbarEnd`, `ListToolbarSort` and `ListToolbarActions`. It renders its parts once for the wide row and once for each phone row, each part in its form for that place, so each row's markup is in the order it shows; an app's own controls render in each and keep their state outside.

## Changing the model

The model and its principles can change, and a principle can be replaced, but only by one that gives better guidance. A replacement shows what the old rule got wrong, with a real case or research. It covers every case the old rule did, and it is as easy to apply. Being conservative keeps the library steady, and a better rule gives it a better foundation, so neither "it has always been this way" nor "it is new" is a reason on its own. A replacement lands with its dated entry in [`decisions.md`](decisions.md).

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

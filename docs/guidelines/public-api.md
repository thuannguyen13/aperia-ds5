# API

Names and shapes of everything an app imports from aperia-ds5: components' moments and props, subpaths, helpers, and how a name is retired.

## Moments and props

- **Moments share names across the library.** A component names its moments for the user's flow, and the same moment has the same name everywhere. Temporary surfaces (sheet, dialog, alert dialog, popover, menu, tooltip, toast) share one lifecycle: open, opened, before close, closed. A close carries one of a shared list of reasons, `"cancel"`, `"close-button"`, `"escape"`, and `"outside"`, extended only when a surface needs another. A component offers only the moments it has.
- **A moment has one name.** `on<Moment>` is the prop for the component's owner, and `use<Moment>` is the hook for parts inside it, such as `onBeforeClose` and `useBeforeClose`.
- **A state change is `on<Thing>Change`**, as Radix names them: `onOpenChange`, `onValueChange`, `onCheckedChange`.
- **A moment that can be stopped is named `Before<Moment>`**, and its check returns false to stop it.

### Known exceptions

Kept as they are, since renaming them breaks apps or parts from the source they come from. New components do not copy them:
- `SortControl`, `FilePicker`, and `MoneyInput` take a plain `onChange` for their value, where the rule above says `onValueChange`.
- `cn` and `toast` have one-word names, where [Names](#names) asks for a verb and its object, because shadcn and Sonner name them so. Some older helpers with longer names say what they return instead, such as `dayOf` and `fileSize`.

## Names

- **A helper's name says what it does**, as a verb and its object, such as `formatRelativeTime` or `formatDate`. Never name it for a word in its result, such as `ago` for "3d ago", since the name then says nothing outside a call and is hard to search for. Lint fails a new export with a one-word name; a longer name that is still unclear is for review.
- **Shell parts** keep shadcn-style names (`TopBar`); the `App` prefix marks Aperia's packaged shell parts (`AppMain`, `AppPane`). A shell part ships only when it holds behavior: `SidebarSearch` and `SidebarNotifications` (`components/ui/sidebar/sidebar-entries.tsx`), `TopBarSearch`.
- Names users see, such as an `aria-label` or a default button text, are in Title Case, as the Copy page sets.

## Peers

`react` and `react-dom` (`^19.0.0`), `recharts` and `@tanstack/react-table` are peer dependencies (and dev dependencies), never `dependencies`. A second copy in the app breaks silently: React hooks fail with "Invalid hook call", recharts loses its context (tooltips and axes), and TanStack column types stop matching.

## Subpaths

An app imports components from `aperia-ds5` and a few areas from their own subpath:
- `aperia-ds5/chart` re-exports all of recharts beside the chart parts and their chrome. `aperia-ds5/data-table` re-exports all of `@tanstack/react-table` beside `DataTable` and its parts.
- Neither goes in the root barrel: recharts exports `Label` and `Tooltip`, TanStack a `Table` type, and a star export loses to an explicit one, so `import { Label } from "aperia-ds5"` would silently become the form label.
- `aperia-ds5/chart`'s chrome lives in `components/ui/chart/chart-defaults.tsx`, kept out of `chart.tsx` because that file is refreshed from shadcn and diffed.
- `aperia-ds5/format` holds how dates, times, money and counts are written; `aperia-ds5/list` the list state model (search, filters, sort, paging), server-safe for a page that sorts before rendering; `aperia-ds5/utils` holds `cn`.

## Retiring a name

- A name that changes or goes away is deprecated first: it keeps working, and its replacement ships beside it. It is removed only in a later middle version on 0.x (the first number from 1.0), never in a patch.
- The deprecated helpers `ago`, `initials`, `listed`, `matches`, `money`, `openable`, `percent`, `plural`, and `today` keep their one-word names until they are removed. The lint rule for [Names](#names) lists them, so delete a name there when its helper goes.
- Every deprecated component, prop or export has an entry in `DEPRECATED` in `eslint-app/index.mjs` naming its replacement, with a test in `eslint-app/config.test.mjs`. Apps see it as a lint error (the look's exception in [`principles.md`](principles.md)).
- A removed export moves to `REMOVED` in the same file, with what replaces it, and to the changelog's Removed table under `### Changed`.
- A prop goes the same way. It is deprecated first: it keeps working, its JSDoc says what replaces it, and the changelog's Changed list says so. It is removed only in a later middle version on 0.x (the first number from 1.0), as an entry marked `**Breaking: …**` that names what the app deletes. In the same change, `ds5Syntax` in `eslint-app/index.mjs`, the `no-restricted-syntax` options apps spread into their own config, gets a selector for the prop on the components that had it (`noun` on `ListPager`, `ListToolbar` and `DataTable`, `starts` on a sort field) and a message that says what to do, with its test in `eslint-app/config.test.mjs`. Apps then see each leftover as a lint error.

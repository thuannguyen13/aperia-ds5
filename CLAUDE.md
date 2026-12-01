# CLAUDE.md

## Architecture

### UI components (shadcn/ui)
All shadcn components live under `components/ui/<name>/<name>.tsx` and are re-exported from `components/ui/index.ts`. When adding a new shadcn component, follow this structure — move the generated file into its own subfolder and add its export to the barrel.

Code Connect templates (`<kebab-name>.figma.ts` files) live alongside their component in the same subfolder.

A shadcn component's folder keeps its `index.ts` (`export * from "./<name>"`), even when nothing in the repo imports it: shadcn code imports `@/components/ui/<name>` (the `ui` alias in `components.json`), and the folder's `index.ts` is what makes that path resolve, so a refreshed or newly added shadcn component works without rewriting its imports. The root barrel imports each component's file directly.

### Charts

Charts are imported from the `aperia-ds5/chart` subpath, not the root barrel:

```ts
import { BarChart, Bar, XAxis, ChartContainer, ChartGrid, ChartTip, chartAxisProps, CHART_MARGIN } from "aperia-ds5/chart"
```

The subpath re-exports all of recharts alongside the DS5 chart components and the house chrome, so a chart needs one import line. The recharts primitives cannot go in the root barrel: recharts exports `Label` and `Tooltip`, which collide with the DS5 components of those names, and a star export loses to an explicit one, so `import { Label } from "aperia-ds5"` would silently resolve to the form label.

The root barrel exports no chart parts (removed in 0.4.0): every chart import, `ChartContainer` and `ChartConfig` included, comes from `aperia-ds5/chart`.

`recharts` is a **peer** dependency. It passes chart state through React context, so the app and DS5 must resolve one copy: two copies break tooltips and axes with no error. Keep it out of `dependencies`.

The chrome (`CHART_AXIS`, `CHART_MARGIN`, `ChartGrid`, `ChartTip`, `chartAxisProps`) lives in `components/ui/chart/chart-defaults.tsx`, beside `chart.tsx` rather than inside it, because `chart.tsx` is refreshed with `--overwrite` and diffed.

### Data table

`DataTable` is imported from the `aperia-ds5/data-table` subpath, which re-exports all of `@tanstack/react-table` beside `DataTable` and the parts it is built from: `useDataTable`, `DataTableToolbar`, `DataTableContent`, `DataTableViewOptions`, `DataTablePagination`, `dataTableFeatures` and `dataTableDefaultColumn`. TanStack exports a `Table` type, so it stays out of the root barrel for the same reason recharts does.

Use `DataTable` by default. Build from the parts only for a different layout, actions on selected rows, or state the app owns (server paging): the "Build your own" docs page beside the DataTable stories shows both. `DataTable` must stay built only from those exported parts, so a hand-built table looks the same. `DataTable` is the list pattern packaged (decided 2026-11-24): `DataTableToolbar` is `ListToolbar` driven by the table's state (search, filters, `SortControl`, actions, and the Columns menu in its slot when `columnsMenu` is set; it is off by default since 2026-11-25, because it only shows and hides columns), headings sort by default (`headingSort`, on since 2026-11-30, reversing the 2026-11-25 default of off): a heading and Sort set one sort, so each shows the other's change, and a heading cycles ascending, then descending, then the list's own order, for every column and with or without a Sort button (one cycle, 2026-11-30; Sort's Default order also returns it); Sort and the headings have no per-column first direction (decided 2026-11-30: `starts` was removed, `sortDescFirst: false` in `dataTableDefaultColumn`): a column picked in Sort from Default order starts ascending, and switching columns keeps the direction; Sort and the headings are two places to set one sort over the same columns: every column that can sort (`getCanSort()`; `enableSorting: false` opts one out), listed by `dataTableSortFields`, and `sort` only renames or reorders, never a subset (owner, 2026-11-30); with no Sort button (no `sort`), every column that can sort sorts from its heading; with a Sort button an unsorted heading shows ⇅ only on hover and keyboard focus (never on touch), with none it shows ⇅ at rest, and a sorted heading always shows its arrow; `headingSort={false}` keeps headings plain, and the footer is `ListPager`. The toolbar sits `py-4` on the page, and the table in a headerless `Card` (decided 2026-11-27: a group of items sits in a Card; Figma's Content slot has the same fill, edge, shadow and corners). The pager (`ListPager`: count left, pages centered, Rows per Page right) is that card's `CardFooter`, through `DataTableContent`'s `footer` (decided 2026-11-30: a card whose content is a list holds its pager in its footer; any other card's footer holds at most a line about the card). The Figma Data Table node (`18719:212930`) still puts the footer outside the card; the owner updates Figma. The count always names the rows items (decided 2026-11-30): `ListPager`, `ListToolbar` and the data table parts take no `noun`, the empty state is "No Items" unless `empty.title` sets another, and the app lint config flags a leftover `noun`. A `DataTable` with no rows at all shows only its empty state (no toolbar, headings or footer) in its Card; `empty` sets the title, line, icon and actions, and `isDataTableEmpty` lets hand-built tables do the same (decided 2026-11-28).

shadcn ships Data Table as a guide, not a registry component, so `components/ui/data-table/data-table.tsx` is DS-owned code built from that guide (TanStack Table v9, `useTable` with `tableFeatures`). There is nothing to refresh with `shadcn add`. `@tanstack/react-table` is a **peer** dependency like `recharts`: consumer column definitions are typed against the app's copy, so both must resolve one.

### Panel bodies and long text

Dialog, Alert Dialog and Sheet share an internal body helper, `components/ui/dialog/content-parts.tsx` (not exported): it caps the panel's height and scrolls only what sits between header and footer. Sheet's opt-out context is `components/ui/sheet/own-body.ts`, set by `SheetForm`, the phone sidebar and `ListToolbar`'s filter sheet, which own their scrollers. Which long text is cut with "…" and which wraps in full is one rule, the long-text rule on Screen Sizes (`docs/design-language/pages/foundations/screen-sizes.md`); `Badge` and `ItemTitle` share `lib/end-with-ellipsis.tsx`. `TableCell` and the menus' items use it too: plain text in a cell is capped at 20rem and ends in "…", unless the cell's own unprefixed `whitespace-*`, `truncate` or `max-w-*` takes it over (`ownsText` in `table.tsx`), and `*:max-w-*` or a column's `meta.cellClassName` widens it. Menus (`DropdownMenu`, `Select`) fit their items through `lib/menu-fit.tsx`. Sheet takes its first focus from `focusFirstControl` in `content-parts.tsx`; a sheet floats with a margin from `sm` up (`FLOATING` in `sheet.tsx`, `FLUSH` for the phone sidebar), is `sm:max-w-xl` wide by default and has a divider under `SheetHeader`. Sheet pushes back the sheet below the top one (2026-11-30): a module store in `sheet.tsx` keeps the open sheets in order across portals, a sheet with another open over it takes `data-stacked`, and from `sm` up a left or right one moves 16px from its side and scales to 0.98 (`motion-safe`); top and bottom sheets stay, and the phone sidebar (`FLUSH`) is left out.

### Aperia patterns

aperia-ds5 ships building components and only the patterns every Aperia app has: `ListToolbar` (filters and list
search), `SortControl`, `ListPager` (a list's count and pages), `SortableList` and `FileDrop` (drag and drop), `ReasonTooltip` (why something
cannot be used), `aperia-ds5/format` (dates, times, money), and the app shell. It also ships a few
pieces with behavior that is easy to get wrong: `SheetForm`,
`MoneyInput` and `FilePicker`. Each lives under
`components/ui/<name>/`, exported from the root barrel (decided 2026-11-23). A pattern component has no card in the Components index (decided 2026-11-24): its stories are titled "Pattern Components/<Name>", tagged `!dev`, and shown on its pattern page's Code tab through `PatternCode` (ListToolbar on Filters, ReasonTooltip on Disabled With a Reason, and so on; the mapping is in each pattern page's `.mdx`). `RelativeTime` was removed and has no page or guidance (decided 2026-11-29), because the library ships only what every app needs; apps format a relative time with `ago()`.

Everything else an app can put together from plain components is a recipe, not a component: the design page that owns it
shows the parts and classes, and the app builds it (titled card, stat tile, people stack, timeline, detail rows, empty
and money values, scroll table, group row, icon button, form section, length count, list skeleton, the
⌘K search dialog). Be very careful adding a new pattern component: add one only when every app needs it, or when its
behavior is hard to get right. The docs' live examples render the recipes from `docs/design-language/recipes/`, which
is not part of the package. `IconButton` stays private (ListToolbar and SortControl use it).

The library keeps fewer components (decided 2026-11-25), with shadcn as the reference. A component is added or kept only when many apps need it and it is Aperia-specific or hard to get right. When shadcn covers a need, the library ships no component for it, and an Aperia composition of shadcn parts is a docs example or recipe. shadcn's code is changed in place and each change is marked `// Aperia:`. The library ships through npm only. The chat components stay.
- `DatePicker` (shadcn's Date Picker composition, single and range, YYYY-MM-DD values, today in the library's Chicago day) replaced `DayRangeFields`.
- `AlertDialog` carries what `ConfirmDialog` did: an async action, an error line and focus return.
- `FieldNote` is internal like `IconButton`.
- The picker family (`EntityPicker`, `PickField`, `DraftField`, `AddOption`) was removed. A record picker is `Combobox`, a short list is `Field` with `Select`, and adding a record from a picker is `Combobox` with an Add row that opens `SheetForm` (Combobox's page shows it). `Combobox` carries the fixes that make it work inside a Sheet or Dialog.
- Nine components no Aperia app used were removed (decided 2026-11-29): Aspect Ratio, Carousel, Context Menu, Direction, Drawer, Menubar, Navigation Menu, Native Select and Resizable. Button Group, Pagination, Slider, Input OTP and Calendar stay. Do not add one back with `shadcn add` without a real use in an app; the CHANGELOG (0.4.0, Removed) and the app lint config (`eslint-config/index.mjs`) name what replaces each.

### Shell zones

The shell has five zones (decided 2026-11-25): App Shell, Sidebar, Top Bar, Main Content, and Pane. An app has a sidebar, a top bar, or both. Main Content holds one pane, or several side by side for a split view. The shell's zoning stops at the pane: what is inside a pane belongs to the kind of view it holds. A page is the one pane layout defined so far, with a pane header (the bar with the breadcrumb, called "top bar" before this decision, `AppHeader` in code), the page column (`AppContent`), and the page header (`PageHeader`). In code the zones are the app's own sidebar (a `Sidebar` built from its parts, in the app's `components/layout/app-sidebar.tsx`), `TopBar`, `AppMain` and `AppPane`; `SidebarInset` still works as one pane for apps on 0.3.0. In Figma they are the layers of the App Shell component (`30513:3115`, Style Guide page). In the docs, each subject has one page (decided 2026-11-25): App Shell (Foundations, Layout) for the zones, Sidebar (Components, Navigation) for the sidebar's own parts, and Page Layout for the inside of a pane that holds a page. The shell's spacing follows the App Shell component and its example instances on Figma's Style Guide page (sidebar with top bar `30579:6630`; the sidebar-alone example `30579:7475` was later removed from the file), measured 2026-11-25: shell padding and every gap 8px; the sidebar's header, the top bar and the pane header one band, 48px tall at every input (4px around a 40px row, decided 2026-11-30 so a larger logo fits, reversing the 40px band of 2026-11-25; the header's trigger, Search and the entries stay 32px with a mouse and 40px on touch, centered in the row): the logo row's center on the breadcrumb row's center; the first menu entry 12px under the sidebar's header, with no divider there; menu entries the sidebar's full width. Below md (decided 2026-11-30, the phone bar) `AppMain` shows a navy phone bar above the pane: a `TopBar` with `SidebarTrigger` at its start when a `Sidebar` is mounted (`hasSidebar` in `SidebarProvider`), then `phoneBar` (`TopBar` parts: `TopBarContent` left, `TopBarEnd` right), falling back to `topBar` or the trigger alone; the page runs edge to edge under the bar with rounded top corners only (`AppPane` `max-md:rounded-t-xl`, no `AppMain` padding below md; option C, the owner's choice to maximize a small screen), `AppContent` pads 16px below md (20px from md), and the bar is `max-md:pl-1 max-md:pr-2` so the trigger's icon, the back link and the page all start 16px from the edge; `AppHeader` holds no trigger inside `AppMain` and below md shows the breadcrumb's way back (`BreadcrumbTrail`: `BreadcrumbBack` to the nearest parent, after a "More pages" ellipsis menu of the higher levels). These are the pointer-device sizes (a mouse or a trackpad). On a touch screen (`pointer: coarse`, decided 2026-11-30, then set to option A the same day after 44px read too spaced) the shell's controls are touch targets of 40px, with 4px between entries (a 44px step: `SidebarMenu` takes `pointer-coarse:gap-1`, while with a mouse the entries touch), and its bands 48px, 4px around a 40px row: the sidebar's header, the pane header and the top bar, `SidebarTrigger` (40px square), default-size `SidebarMenuButton` (40px tall; the collapsed rail keeps 32px) and `TopBarSearch`; icons stay 16px, the account row and `lg` stay, and the shell's tooltips hide (`SHELL_TIP` in `sidebar.tsx`). The component holds the spec itself, so an instance needs no overrides; Figma matches (2026-11-30): the `6. Shell` collection's `shell/band` is 48px and `shell/row` 40px in both modes, and the pane header is 4px around its 40px row. The library has no ready-made top navigation yet: an app with a top bar alone builds it in `TopBar`'s parts. The sidebar and the top bar are building blocks built the same way (decided 2026-11-25): shadcn's `SidebarHeader`, `SidebarContent` and `SidebarFooter` carry the Aperia look (band, full-width entries, the two edges; the full-width layout only in the open `inset` sidebar, the rail, phone sheet and other variants keep shadcn's 8px sides), so every app's `variant="inset"` sidebar matches. The library ships no ready-made sidebar (removed 2026-11-26): each app builds its own from the parts, and `docs/design-language/recipes/app-sidebar.tsx` shows a full one. `SidebarSearch` and `SidebarNotifications` (`components/ui/sidebar/sidebar-entries.tsx`) and `TopBarSearch` ship because they hold behavior (the ⌘K shortcut, the unread count on the rail). shadcn's `SidebarTrigger` carries the toggle's label ("Open sidebar" / "Close sidebar"), is 32px where shadcn's is 28, and in `SidebarHeader` takes an entry's look (decided 2026-11-26). A `SidebarMenuItem` that holds a `SidebarTrigger` lays out the header row, so the logo button and the trigger need no layout classes. `TopBar` has `TopBarStart`, `TopBarContent` and `TopBarEnd`, with the same jobs left to right (logo; pages or Search; Notifications and account). The account is a recipe, not a component (`AppAccount` removed 2026-11-30): the app builds it from the parts, in the sidebar's `SidebarFooter` (a row built like shadcn's `NavUser`, `SidebarMenuButton size="lg"`, which hugs it since 2026-11-30: 52px tall with a text detail, never under 48px) or `TopBarEnd` (the picture alone), opening one `DropdownMenu`; `docs/design-language/recipes/account-menu.tsx` shows both. Its detail is the line under the name, one line of text, such as the email or the role (decided 2026-11-26; a role `Badge` there was dropped 2026-11-30, so the row is always 52px). Building blocks keep shadcn-style names (`TopBar`); the `App` prefix marks Aperia's packaged shell parts.

### Tests

`npm run test:behavior` checks each component's `## Behavior` sentences against its stories (`tests/behavior/<dir>.spec.ts`, titles are the sentences, an unfixed bug is a `test.fail` tagged `@known-bug`), `npm run test:a11y` runs axe on every story against `tests/a11y/baseline.json`, and `.githooks/pre-push` (on through `npm install` or `npm run hooks`) runs lint, typecheck, the docs checks and the behavior tests before each push; the README's Tests section has the rest.

## Figma Code Connect
Templates are Code Connect v2 parserless files: `components/ui/<dir>/<kebab-name>.figma.ts`, one per Figma component, named after the code component it connects (`select-item.figma.ts`). When two templates connect the same code component to different Figma nodes, name them after the Figma component (`badge.figma.ts`, `badge-number.figma.ts`). `figma.config.json` includes `components/**/*.figma.ts` and excludes `components/ui/icon/**`, which publishes on its own through `npm run publish:icons`. Do not write `.figma.tsx` files or `figma.connect()`: that is the v1 parser format this repo migrated away from.

**Before writing any `.figma.ts` template, always:**
1. Fetch the shadcn component docs (e.g. `https://ui.shadcn.com/docs/components/<name>`) to confirm available props and their exact names/types.
2. Call `get_context_for_code_connect` with the Figma node ID to get all component properties, variants, and descendants. Property names are case sensitive and some carry a `#id` suffix (`Items#21418:3`); copy them exactly.
3. Read the component source (`<name>.tsx`) to verify the props interface.
4. Cross-reference all three sources before writing the template.

**File shape.** The header comments are read by tooling: `// url=` is the Figma node the template attaches to (`scripts/check-coverage.mjs` reads it too), `// component=` is the code component name Dev Mode shows.

Every template follows that shape; `components/ui/alert/alert.figma.ts` is a complete one.

**Template API** (full reference in the `figma:figma-code-connect` skill):
- `figma.selectedInstance.getString`, `getBoolean`, `getEnum(name, map)` read TEXT, BOOLEAN and VARIANT properties. `getEnum` must map every value: an unmapped one renders `undefined`.
- `getInstanceSwap(name)?.executeTemplate().example` renders an INSTANCE_SWAP through the swapped component's own template. `findInstance(layer)` reaches a nested instance by layer name and returns an error handle when missing, so check `.type !== "ERROR"` first; `findText(layer)` does the same for text layers.
- `figma.properties.children(["Layer"])` renders named child instances through their templates; `figma.properties.slot(name)` renders a SLOT property.
- `figma.helpers.react.renderProp(name, value)` and `renderChildren(value)` print a prop or children and drop `undefined`.
- Interpolate template results inside `figma.code`. Joining them with `+` or `.join()` prints `[object Object]`.

**One template per Figma node.** When variants need different snippet structure (`Type=Default` vs `Type=Box`), branch inside that node's template on `figma.selectedInstance.getPropertyValue("Type")`, assign each branch to one `template` object, end with an `else` so every variant renders, and `export default template` once. Extend the existing branches instead of adding a second template for a node: two mappings on one node are what produced duplicate Dev Mode sidebar entries under v1.

**Publish command:** `npm run cc:publish`. It passes `--skip-validation` because the Figma API response for this file exceeds the CLI's validation buffer. `npm run cc:publish -- --dry-run` lists every template that would publish and uploads nothing; run it after any template change.

**IMPORTANT: always ask before publishing.** Never run a real publish (`cc:publish`, `publish:icons`, or `npx figma connect publish` without `--dry-run`) on your own. Show the planned `.figma.ts` changes and the dry run output first, then wait for explicit approval.

**Comments in snippets.** Everything inside `figma.code` appears verbatim in the Dev Mode snippet panel, so a `{/* ... */}` JSX comment there reaches developers. Use it for placement hints for sub-components or non-obvious composition context. Ordinary `//` comments outside `figma.code` are not shown.

## Design tokens
Tokens are hand-authored in `styles/base.css` as CSS custom properties. There is no token build step: change a token by editing `base.css`.

## What this library is for

Aperia's internal React component library (shadcn/ui + Tailwind v4 + Radix), published as an npm
package from `dist/` and consumed by other Aperia products — notably `../aperia-ask-nanci`. It is
the single source of truth for UI across those apps: consumers import from `"aperia-ds5"` directly
and must never wrap or re-export a component locally.

The library targets React 19: `react` and `react-dom` are peer dependencies (`^19.0.0`) and dev dependencies, never `dependencies`, because a second React copy in the consumer breaks every hook with "Invalid hook call". Components use the React 19 style from current shadcn (`ref` as a prop, no `forwardRef`).

## Design language and agent skill (0.3.0)

`base.css` and the component classes carry the shared Aperia look that used to live in Sales Portal's `globals.css` (`data-slot` overrides). Every token is shadcn's, with Aperia's value: there's no extra brand token (the sidebar navy is `--sidebar` itself, decided 2026-11-23 for simplicity). Apps set only their chart palette and their own status colors. The primary `#0058cc` is shared in both modes (decided 2026-11-19, final).

- Put a look in the component's classes, not in `data-slot` CSS, so an app's `className` can still override it through `cn()`. `base.css` keeps only tokens, the `surface` and `control` utilities, base element rules and panel motion (unlayered, keyed on `data-slot`).
- Edges are `ring-[0.5px]` with no border; focus and invalid are `inset-ring-1` plus a 3px `ring` halo, so nothing shifts. Exceptions keep a border: Toggle `outline` (the joined toggle group relies on it), Badge, Input OTP slots, Switch track.
- Left in Sales Portal for now (not in Figma yet, or app-specific): the segmented toggle-group track, read-only fields (`data-readonly`), the sidebar fine-tuning (separator width, rail timing, menu text clip), destructive button colors in Dark, the chart focus outline, `.plain`, and its status and access-level colors.
- `plugins/aperia-ds5/skills/design/SKILL.md` (`aperia-ds5:design`: plugin `aperia-ds5`, skill `design`) is the design skill for coding agents, and the skill's only file (decided 2026-11-29): what only agents need, and how to read the pages live. The pages live in `docs/design-language/pages/` (moved out of the plugin 2026-11-29), and agents fetch them from the docs site, which Vercel deploys from `main` (`https://aperia-ds5.vercel.app/llms.txt`, `llms-full.txt` and `/llms/<path>.md`, written by `scripts/llms-txt.mjs`), so a page change reaches every app with the deploy; `llms.txt` states `package.json`'s version, which the skill compares with the app's. `SKILL.md` links each page by its hosted URL, on the base in `SITE_URL` (`scripts/lib/site-map.mjs`), and `npm run check:docs` holds every link to a real page. The skill is a Claude Code plugin in this repo's marketplace (`.claude-plugin/marketplace.json`, marketplace `aperia`), which apps enable in `.claude/settings.json` (README, Agent skill); the npm package ships `SKILL.md` and the plugin manifest (`files`), no page, for Codex and Cursor. The plugin has no `version`, so every commit to `main` reaches apps: keep `main`'s skill and pages true to the latest ds5 release. Change them in the same change as the code they describe; they must never contradict `base.css` or a component. Run `claude plugin validate .` and `claude plugin validate plugins/aperia-ds5` after changing the skill. The pages are the design-language documentation, and the one source of truth for it: values live only in `styles/base.css` (pages name tokens; Storybook shows the values live), rules live on exactly one page, and this file and the README link to the pages rather than restate them. The pages are written for non-technical readers (designers, POs, PMs) first and agents second.
  Before writing or changing a docs page (`docs/design-language/pages/`, `SKILL.md`, the rest of `docs/design-language/`, `site.ts`), read `docs/design-language/CLAUDE.md`: it says where each page lives and how Storybook renders it, and points at `docs/design-language/page-template.md`, the one standard for every page.
  The deployed docs show every page in full (decided 2026-11-30): a page the owner has not reviewed is marked Preview, by its state in `docs/design-language/review.json`, in Storybook and in `llms.txt`. The states, the owner's notes and the Status page show only on the dev server. `docs/design-language/CLAUDE.md` (The review list, the gate and the Status page) says how to mark a page reviewed.

**Docs and skill structure (decided 2026-11-25, rollout done 2026-11-26).** Each kind of content has one home and one reader:

| Content | Lives where | Read by |
|---|---|---|
| Principles and rules | Shared topic files in the skill | Agents, and people in Storybook |
| Order of work, checklists, the "need → component" table | `SKILL.md` | Agents only |
| Component usage, examples, props | Generated from code (stories and prop types) | Developers in Storybook, agents as Markdown |
| Anatomy, live states, token values | Storybook only | People |

A statement both readers need lives once in the shared file; a statement only one reader needs lives on that reader's side; nothing is written twice. The skill does not restate styling. Docs state principles ("what every app shares" and "what the app decides") before rules, and a rule exists only to prevent a real mistake. A lead, which is also a component's Storybook description, only says concisely what the subject is; where another component fits goes in `## When not to use` and the cases it is for in `## When to use`, on the Overview tab (decided 2026-11-26). Agents read guidance live from the docs site, and check the app's installed version against it. Each component has one file, `docs/design-language/pages/components/<dir>.md` (decided 2026-11-26). Above the marker line sit its title, its lead (the only copy; `site.ts` reads it) and any guidance. Below it, `node scripts/component-docs.mjs` writes Usage, Examples and Props from the stories and prop types; never edit below the marker, and `--check` fails on a stale or hand-edited part. Storybook renders the component's page from the file, with the developer layout on its Code tab wherever the file has a generated part. A component whose guidance is on a pattern page names it in `site.ts` (`pattern`). Apps use components as shipped and adjust them only with `className` and the component's props. Every guidance page follows `docs/design-language/page-template.md`.

- A page's optional `## Reference`, after Rules, holds lookup tables such as Copy's element wordings, and is as binding as rules (decided 2026-11-26).
- Row actions are owned by the row-actions rule on Data Table (decided 2026-11-26; Data Table since the Tables page was folded into it on 2026-11-30): by default in the row's More actions menu, with up to 2 frequent ones beside it; a row with 2 actions or fewer shows them directly; a destructive action is always confirmed. Confirmations and Delete links it.
- The pattern pages Details, History, People and Pictures, Cards and Tiles, and Selecting Rows were removed as too feature-specific (decided 2026-11-29). Their guidance that applies generally now lives on Card, Item, Avatar, Hover Card, Table, and Data Table. Their recipes (detail rows, timeline, people stack, stat tile, selection bar) stay as code for the Example screens, with no page.
- The Tables pattern page was folded into Data Table and Table, and removed (decided 2026-11-30). Data Table is the home of all table guidance and is for every list of records, even a short one; Table is the building block for the rare simple table, a few rows read as a whole. List Toolbar, Filters, Sort, Paging and Reordering stay as pattern pages for any list.
- A page with a component shows the real component in its Anatomy and examples; a wireframe is only for a page with no component: Page Layout, App Shell, and Screen Sizes (decided 2026-11-29).
- `docs/design-language/pattern-components.json` maps each pattern component's folder to its name and its pattern page. `component-docs`, `check-docs`, `llms-txt` and `SkillDoc` read it, so a pattern component's file links its pattern page and a link to the file opens that page.

## Every mistake becomes a check

Encode a correction in the same change that makes it, with a passing and a failing test, and a message that says what to do instead:
- Code: ESLint. `eslint.config.mjs` wires the rules, a custom rule lives in `eslint-rules/` with its cases in `eslint-rules/rules.test.mjs` (`npm run test:lint`), and a rule apps need goes in `eslint-config/index.mjs`, tested in `eslint-config/config.test.mjs`; a custom rule it uses ships through package.json `files`.
- Pages: `scripts/check-docs.mjs`, with its cases in `scripts/check-docs.test.mjs` (`npm run test:docs`). A check with findings on today's pages starts as a warning in `CORRECTION_LEVEL` and turns to an error once they are fixed.
- What only shows when a component runs: a behavior test in `tests/behavior/`.
- A correction a machine cannot check reliably gets no rule; say so. The pre-push hook runs every check.

## Figma library reference

### Two libraries: Enhanced is live, the original is frozen (2026-11-19)

The design audit lands in a duplicate of the library, not in place, because Ask Nanci production uses the original Figma library and Figma has no version pinning: a publish there reaches its new files and offers updates to its existing ones.

- **Live: Aperia Shadcn Library (Enhanced)**, key `uXivJU4N3R0LWu0mbimHWt`
  (`https://www.figma.com/design/uXivJU4N3R0LWu0mbimHWt/Aperia-Shadcn-Library--Enhanced-?node-id=`). All Figma work and every Code Connect template from here on targets this file. The code release that matches it is 0.3.0.
- **Frozen: Aperia Shadcn Library (original)**, key `XERddNbyfcDl7jAmRDbgqt`. It matches 0.2.x, which Ask Nanci production runs from a copy in its own repo. Do not edit, publish or unpublish it, and do not publish Code Connect to it. If Ask Nanci production needs a fix there, make the same fix in Enhanced and note it.
- **Code Connect points at Enhanced** (repointed 2026-11-19 for 0.3.0): every `// url=` header, story link and script names `uXivJU4N3R0LWu0mbimHWt`. Accordion, Combobox List and Select Menu point at the single components that replaced their sets. The mappings already published to the original stay there, and they match 0.2.x. Publishing still needs approval (above).
- **Keep Enhanced swappable.** Ask Nanci will later move to Enhanced with Figma's Swap library, which matches by name. Add tokens and variant values freely, but do not rename or delete existing ones; record any rename the audit forces (old → new) in the 0.3.0 release notes. A product that needs its own look (for example Ask Nanci keeping a blue primary) gets a variable mode, not a second library. Once no file uses the original, unpublish and archive it, and give Enhanced the plain name.

### The audit in Enhanced: Sales Portal is the source (2026-11-19)

Enhanced now carries the design audit (Figma file `chnRsxcMfjWOmSpd7LdueI`), with Sales Portal's shipped styling as the source of truth: `../aperia-sale-portal/app/globals.css` plus its `data-slot` overrides. Titan is left out; it is based on Sales Portal. 0.3.0 moves that styling into this library, so Sales Portal can delete its overrides.

**One styling model, expressible in both code and Figma.** Each property is built the same way on both sides, so Figma, Dev Mode and Code Connect describe what the code renders:

| Property | Code | Figma |
|---|---|---|
| Color | CSS variable | Variable of the same name |
| Derived color | `color-mix(in oklab, var(--x) N%, transparent)` | Alias of `x` at N% opacity |
| Edge | `ring-[0.5px]`, no border | Stroke bound to `border-width/default` (0.5), Outside, not in layout |
| Elevation | Shadow tokens | Effect styles with the same values |
| State | Variant changing tokens | Variant changing bindings |

- Never store a computed value in Figma. A color code derives from another token is an alias (plus opacity) in Figma; a literal in code (hex or oklch) is that literal. Each changed or new variable's description holds its code source.
- Mix with `transparent`, not into a surface. A see-through mix composites the same in the browser and Figma on every surface; `color-mix(..., var(--card))` cannot be expressed in Figma. Sales Portal's `--border` and `--input` mix into `var(--card)`; ds5's mix into `transparent`.
- No transparent `border` under a ring. Sales Portal keeps a 1px transparent border on controls, which shifts their text 1px and has no Figma equivalent; ds5 controls have no such border, and focus and error use the ring alone.
- Before calling a token reuse or merge safe, trace every place it renders in Sales Portal (library classes, `globals.css` overrides, app components) and list the visible effects with file:line.

**Tokens.** Values follow Sales Portal (surfaces, muted text, destructive, sidebar), except `primary`: #0058cc in both modes, white text on it in Dark (decided 2026-11-19; in code since 0.3.0). In Light, the sidebar is the navy #002f67: code sets `--sidebar` and `--sidebar-primary-foreground` to it directly (no `--brand` since 2026-11-23). Figma still routes them through a hidden `colors/brand` variable; set the two sidebar variables to the value and retire `colors/brand` there too (pending approval). New tokens, kept to what no existing token covers:

| Token | Light / Dark | Why it exists |
|---|---|---|
| `control` | `var(--card)` / `oklch(0.31 0.006 286)` | Fill of controls and chosen items. Dark needs a step between `card` and `popover` so fields show on cards and inside popovers |
| `overlay` | black 10% / black 50% | Dim behind dialog and sheet, no blur. A 10% dim disappears in Dark |
| `--default-border-width` | 0.5px | Every border and divider |
| shadow colors | `foreground` 2% and 5% / black 20% and 30% | Shadows that deepen in Dark; hidden from publishing in Figma |

Merged or dropped instead of added: `border-strong` folded into `input` (`foreground` at 16%, the edge of every control); `sheet` dropped (dialog and sheet use `background`); the access-level colors stay in Sales Portal; so do the status colors (`--color-status-*`) and the amber warning alert (decided 2026-11-19: apps color the ds5 `Badge` and `Alert` through `className`, so colors are per project, not shared; Figma's Badge and Alert keep only their original variants).

**Recipes.** Ship as utilities here, used by the components:
- `surface`: `card` fill, `border` edge, `shadow-sm`, `rounded-xl`. Card, and tables and empty states on a page.
- `control`: `control` fill, `input` edge, `shadow-sm`. Every control has the fill (white in Light): input, textarea, select trigger, input group, combobox chips, checkbox, radio, outline button, outline toggle, Input OTP slot, the chosen tab. Sales Portal's rule leaves out the outline toggle and the OTP slot (transparent there); ds5 includes them. A pressed toggle keeps `bg-muted`.
- Choice cards (Checkbox, Radio and Switch with Type=Box; code: `FieldLabel` wrapping a `Field`): `control` fill under the card in every state, `border` edge; checked adds `primary` 5% (Dark 10%) on top and a `primary` 30% (Dark 20%) edge. Figma stacks two fills; code needs one opaque mix, `color-mix(in oklab, var(--primary) 5%, var(--control))`, since CSS can't stack two background colors. ds5's FieldLabel has the control recipe (`bg-control ring-[0.5px] ring-input shadow-sm`) when it wraps a `Field`. Figma stacks the selected edge too (`input`, then `primary` 30% on top); code: `ring-[color-mix(in_oklab,var(--primary)_30%,var(--input))]`, which composites the same.
- Panels (dialog, alert dialog, sheet): `background` fill, `border` edge, `shadow-lg`, `overlay` dim.
- Shadows have four steps (resting `sm`, menu `md`, panel `lg`, dragging `xl`); `md`, `lg` and `xl` each include `sm`.

**Figma has no props the code lacks** (decided 2026-11-19). Every variant property maps to a ds5 prop or a real state; looks the code gets from context (Dark mode, a project's own colors) stay out of the components. Removed: menu `Color=Inverted` and `Appearance=Translucent` (Combobox List, ContextMenu, DropdownMenu Menu, Select Menu are now single components; Inverted is Dark mode on the frame) and item `State=Hover (Translucent)`, plus their only tokens `custom/popover\70` and `custom/foreground\10`. The original (production) library gets the same removal by hand; everything else stays name-compatible so Swap library keeps working.
Also removed as not in code: Badge `Variant=Verified` (a shadcn demo: secondary + icon + `bg-blue-500`; use any variant with Show Left Icon and color per project) and `custom/blue-500 dark:blue-600`; Accordion `Variant=Border` (Accordion is now a single component); ButtonGroup `Variant` (only `Orientation` left; the Buttons inside carry the variant, as in code); Toggle Group `Type=Fill` (`w-full` by className). Kept because they map to code: Toggle Group `Type` (`spacing` 0 vs >0; note ds5 defaults `spacing` to 2, Figma's default is joined), Alert Dialog `Destructive` (`AlertDialogAction variant`), Kbd `Background=Primary` (the in-tooltip look ds5 applies by context).

**Outline variants have a fill** (decided 2026-11-19): every `outline` variant sits on `control` (white in Light) so it doesn't fade into the page: Button, Toggle, Badge and Badge Number. Done in code (0.3.0): Badge `outline` gets `bg-control` (Sales Portal's control rule only matches `button`/`a`, and the badge is a `span`); Toggle `outline` gets the control recipe.

**Component changes.** Card title semibold. Disabled fields: Light keeps full opacity with `foreground` 4% fill and muted text at 70%; Dark is `control` at 50% opacity. Icons stay at Lucide's default stroke in code (strokeWidth 2 on the 24 grid, about 1.33px at 16px). In Figma every Lucide icon vector is bound to `stroke-width/stroke-[1-25]` (1.25, decided 2026-11-19); Figma does not scale a stroke when an instance is resized, so the bound value is what renders at every size.

**Done in Figma (2026-11-19):** 0.5px edges of surfaces, controls and panels sit Outside (dividers such as footer top lines stay Inside); focus and invalid states of controls use `focus/control` and `focus/control-destructive` (shadow-sm plus the halo; `focus/default` stays for non-controls such as primary buttons and tabs); Button and Toggle at default, lg, icon and icon-lg sizes are `rounded-lg` (10px), xs and sm sizes `rounded-md`, as in code; the switch thumb is white in both modes with the control edge and shadow-sm (done in code (0.3.0): thumb `bg-white`, not `--card`/`bg-background`, which turned it dark in Dark).

**Variable pickers (2026-11-25):** designers pick colors from `3. Mode` (the Light/Dark tokens, `base/*`) and `1. TailwindCSS`. Every color in `2. Theme` (the fixed `-light`/`-dark` halves Mode aliases, and the shadow colors) has no scope, so it shows in no picker: a Theme color would not switch with the mode. Only Theme's colors are hidden (decided 2026-11-25): its typography, radius, border width, container, breakpoint and shadow-size variables stay pickable, because picking one directly gives the same value code uses. Give a new Theme color no scope too. The elevation effect styles (`shadow/sm`, `md`, `lg`, `xl`) and `focus/control`, `focus/control-destructive` carry descriptions naming the surfaces each is for, from the Elevation page.

**Sidebar and account row (2026-11-26, revised 2026-11-30):** the shell's sidebar is the `Sidebar` component set (`30513:3122`, Sidebar page `5143:200`; it was named `Sidebar / AppSidebar` in the file and published as `Sidebar`). Its footer holds the account row: a `Sidebar / SidebarMenuButton` `Type=Big Icon` instance named `Account` (exposed), with `Media` set to MediaAsset `Type=Avatar`, the name in `Text`, and the email or the role as text in the `Detail` slot, whose default is text (`Subtitle` shows it; a role Badge there was dropped 2026-11-30); collapsed, it is Big Icon `Collapsed=True` with the Avatar. Big Icon matches code's `SidebarMenuButton size="lg"`: name 14px/20px Medium, detail 12px/16px with no gap, at least 48px tall and 52px with a detail. Slots inside nested instances work (tested 2026-11-30), so the row needs no component of its own: the `Account` set (`30602:1157`) is deprecated (kept for swapping), as is `Sidebar / AccountDropdown`; code has no `AppAccount` (removed 2026-11-30), and the account row is a recipe (`docs/design-language/recipes/account-menu.tsx`, shown on the Sidebar page). The header's trigger is `Sidebar / Header Button` (32px, sidebar-accent hover); the logo stays a frame, because the kit button's 16px icon spot cannot hold the 24px mark. Code Connect: `components/ui/sidebar/sidebar.figma.ts` prints the parts composition, with the footer row through `sidebar-menu-button.figma.ts`.

**Item muted fill (2026-11-19):** ds5's Item `muted` and Card footer are `bg-muted/50`, but the Figma Item Muted used full `muted` (too dark). Added `custom/muted\50` (muted @50, both modes) and bound Item Muted to it.

**Avatar shape (2026-11-22):** the Avatar set has `Shape` (Circle / Square), code's `shape` prop. Square corners bind `border-radius/rounded-lg` at xl, lg and default, `rounded-md` at sm and `rounded-sm` at xs, as in code. Existing variants became `Shape=Circle`, so placed avatars don't change.

**Sheet (2026-11-30):** the Sheet set (`220:4633`) matches `sheet.tsx`: a 1280×800px screen per `Position`, the panel floating 16px in, 576px wide (`max-w-xl`) on the right and left, `rounded-xl`, 0.5px border Outside, `shadow/lg`, a 56px header and the footer each with a divider, the close button the ghost `icon-sm` Button at top 14px / right 12px, and the footer's buttons in a row at its end, Cancel then the action. The panel's width is a cap, as in code: it fills the screen between its 16px margins up to `max-width/max-w-xl`. Figma cannot override a nested max width in an instance, so a wider sheet is a detached instance with the panel's max width bound to `max-w-2xl` or wider (the set's description says so); in code it is `className="sm:max-w-2xl"`.

**Shell sizes and touch (2026-12-01):** the shell binds to the Tailwind variables only. On a pointer device, sidebar entries and the sidebar trigger are 32px (`height/h-8`, `width/w-8`); every band (the sidebar header, the pane header, the top bar, the phone bar) is 48px (`height/h-12`) around a 40px row (`height/h-10`), with no gap between entries (`spacing/0`). There is no touch mode or touch collection (a `6. Shell` Pointer/Touch collection was tried and removed the same day): touch sizes live in the `Mobile=True` variants of `Sidebar` and `App Shell` as instance bindings (entries and the trigger 40px, a 4px gap, phone-bar buttons 40px). The md+ touch case (a tablet or touch laptop, where code's `pointer-coarse:` applies) is a docs note only; Figma does not draw it.

**Not done yet in Figma:** the toggle group track, and table header without hover.

**Known gaps carried from the original library:** `destructive-foreground` (Figma `#fef2f2`, code `#fafafa`), `secondary` in Dark (`#262626` vs `#27272a`), no `chart-6` mode variable, and the Input OTP slot fill pointing at `background` where code uses `control`.

Page IDs for component pages are in `PAGES` in `scripts/check-coverage.mjs`. The other pages are Documentation `580:9181`, Assets `43:396`, Style Guide `21275:5`, Blocks (Official) `477:11332`, Academy `18159:2277`, Plugin `18489:152194`, Components `580:9180`, Lucide Icons `1:433`, Utility Components `40:153`, Date Picker `244:2898` and Typography `22:1400`. Pass a page ID to `get_metadata` for its component node IDs; `get_metadata` without a node ID lists only some of the 72 pages, and `use_figma` returning `figma.root.children` gives the live list. The IDs were read from the original library; expect the same IDs in Enhanced.

Mapped nodes are the `// url=` headers: `grep -h '^// url=' components/ui/*/*.figma.ts`. A node listed there needs only a shadcn refresh, not a new template.

## Refreshing a component from shadcn

`npx shadcn@latest add <name> --overwrite` writes to `components/ui/<name>.tsx` — the **wrong**
location. Diff it against `components/ui/<name>/<name>.tsx`, update the correct file if it differs,
then delete the stray. Code Connect examples import via `import { X } from "aperia-ds5"`.

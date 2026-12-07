# Decisions

The owner's dated decisions, with a one-line reason, so `CLAUDE.md` and the docs pages hold only the current rules. Newest first within each area. A decision a later one reversed says so.

## Branches and releases

- **2026-12-04** A release to try before it is official is a beta: `0.5.0-beta.1`, `beta.2` and so on, published under npm's `beta` tag (`npm i aperia-ds5@beta`), then `0.5.0` on `latest`. `exp` stays for experiments, under `experimental`. Why: the owner found "beta" clearer than "rc" for testing the next release.
- **2026-12-03** Branches are named for the change, not the release: `main` (the latest release), `dev` (where finished work lands) and short `feat/`, `fix/`, `docs/` and `chore/` branches from `dev`; long experiments on `exp/<name>`. Releases are planned by picking from `dev`. Replaces `feat/vX.Y.Z` per release (`feat/v0.5.0` became `dev`). Why: easier to manage, and a release no longer waits on unfinished work such as the split view. The pre-push hook checks the names (`scripts/check-branch.mjs`).
- **2026-12-03** On 0.x, a breaking change bumps the middle number and a patch holds fixes only. Why: 0.4.2 removed `noun` and `starts` in a patch, which apps on `^0.4.0` took without asking. `scripts/check-release.mjs` fails a release whose changelog lists a Breaking change on a patch step, and runs before every `npm publish`.

## Library guidelines

- **2026-12-04** The app lint rules that hold the look stay errors: `no-size-override`, `button-size-in-context`, a direct `@radix-ui` import, a native date input, and a deprecated import. Weighed as warnings under "a guard stops only what breaks" and kept, because a consistent look is the library's job; the component model names them as the exception. Other choices an app makes on purpose (`lone-toolbar-actions`, `record-event-labels`) stay warnings.
- **2026-12-04** The library's purpose: a toolkit, not a fence. Speed, convenience and consistency for app builders, never restriction; patterns that feel the same for app users and still fit each scenario. Patterns ship prebuilt with their parts open, so an app can build its own piece, such as a filter, under the guidance. A runtime or lint error only stops a broken result. Why: the owner chose open ListToolbar parts over a toolbar closed for consistency.
- **2026-12-03** Panels keep finding their scrolling body by reading one level of their children, so apps write shadcn's markup (header, content, footer) with no body part. An explicit `SheetBody` and `DialogBody` was turned down. Why: it would change every panel in every app for a limit no app has hit, and the case that did break (a `SheetForm` in the app's own component) is fixed with CSS. An opt-out for an app's own scroller comes when an app needs one.
- **2026-12-03** Components follow one model ([`guidelines/components.md`](guidelines/components.md)), in four levels, Shell, Pattern, Compound and Control, closed at the ends and open in the middle: the shell (`AppMain`, `AppPane`, `AppPaneHeader`, `AppPaneContent`) stays closed with slots; page patterns (`PageHeader`, `ListToolbar`) export their parts beside their props; behavior reaches parts through context, never by checking a child's type; one thing is one component, so `FormSheet` is to become a deprecated alias of `Sheet`, with `SheetForm` registering its guard. Why: a form one component deep in a plain `Sheet` broke Sales Portal's layout, and research on Primer, Chakra, MUI, React Aria, Atlassian and Shopify found every system moving shells toward closed and page patterns toward parts, with none shipping a form-specific sheet. The page is the owner's and agents' guideline for building components; public pages distill it. Sources, read 2026-12-03: React on [`Children`](https://react.dev/reference/react/Children) and [`cloneElement`](https://react.dev/reference/react/cloneElement); Primer's ADRs on children as API, deprecating props and parts beside props (https://github.com/primer/react/tree/main/contributor-docs/adrs: 004, 019, 024, 026); Chakra UI v3's move to compound components (https://chakra-ui.com/blog/announcing-v3); MUI's slots and their limits (https://mui.com/material-ui/customization/overriding-component-structure/); React Aria's context-based slots (https://react-aria.adobe.com/customization); Atlassian's navigation system, replacing page layout (https://atlassian.design/components/navigation-system/migration-guide); Shopify's Page and IndexFilters after Polaris React (https://shopify.dev/docs/apps/build/app-home/migrate-from-polaris-react/page); Shopify's save bar, a guard on the form (https://shopify.dev/docs/api/app-home/latest/app-bridge-web-components/save-bar).

## Library scope

- **2026-11-30** The account is a recipe, not a component: `AppAccount` removed; apps build it from `SidebarMenuButton size="lg"` or an `Avatar` in `TopBarEnd`, opening one `DropdownMenu` (`docs/design-language/recipes/account-menu.tsx`). Why: plain parts cover it. A role `Badge` in its detail line was dropped the same day, so the row is always 52px.
- **2026-11-29** Nine components no Aperia app used were removed: Aspect Ratio, Carousel, Context Menu, Direction, Drawer, Menubar, Navigation Menu, Native Select and Resizable. Button Group, Pagination, Slider, Input OTP and Calendar stay. Why: the library ships only what apps use. The CHANGELOG (0.4.0, Removed) and `eslint-config/index.mjs` name each replacement.
- **2026-11-29** `RelativeTime` removed, with no page or guidance; apps write a relative time with `ago()`. Why: the library ships only what every app needs.
- **2026-11-26** The library ships no ready-made sidebar; each app builds its own from the parts (`docs/design-language/recipes/app-sidebar.tsx`). Why: the parts carry the look, and apps differ in their entries.
- **2026-11-25** The library keeps fewer components, with shadcn as the reference: added or kept only when many apps need it and it is Aperia-specific or hard to get right. What shadcn covers ships as a docs example or recipe. Shipped through npm only; the chat components stay. Consequences: `DatePicker` replaced `DayRangeFields`; `AlertDialog` took over `ConfirmDialog` (async action, error line, focus return); `FieldNote` is internal; the picker family (`EntityPicker`, `PickField`, `DraftField`, `AddOption`) was removed for `Combobox`, `Field` with `Select`, and `Combobox` with an Add row that opens `SheetForm`.
- **2026-11-24** A pattern component has no card in the Components index; its stories are "Pattern Components/<Name>", tagged `!dev`, shown on its pattern page's Code tab. Why: its guidance is the pattern page.
- **2026-11-23** The patterns every Aperia app has ship in the library, under `components/ui/<name>/`, from the root barrel. Why: one structure for every app.

## Exports

- **0.4.0** The root barrel exports no chart parts; every chart import, `ChartContainer` and `ChartConfig` included, comes from `aperia-ds5/chart`. Why: recharts' `Label` and `Tooltip` collide with DS5's.

## Lists and data table

- **2026-11-30** Headings sort by default (`headingSort` on), reversing the 2026-11-25 default of off. Why: users expect a table to sort from its headings.
- **2026-11-30** One sort cycle: a heading goes ascending, descending, then the list's own order, for every column, with or without a Sort button. No per-column first direction (`starts` removed, `sortDescFirst: false`). Why: one predictable cycle.
- **2026-11-30** Sort and the headings list the same columns, every one that can sort; `sort` only renames or reorders, never a subset. Why: two places that set one sort must agree.
- **2026-11-30** The count always says items: `ListPager`, `ListToolbar` and the data table parts take no `noun`, and the app lint config flags a leftover one. Why: one wording in every list.
- **2026-11-30** A card whose content is a list holds its pager in its footer; any other card's footer holds at most a line about the card. Why: the pager belongs to the list it pages.
- **2026-11-30** The Tables pattern page was folded into Data Table and Table. Data Table holds all table guidance and is for every list of records, even a short one; Table is for a few rows read as a whole.
- **2026-11-28** A `DataTable` with no rows at all shows only its empty state in its card; `isDataTableEmpty` lets hand-built tables do the same. Why: headings and a pager over nothing say nothing.
- **2026-11-27** The table sits in a headerless `Card`, the toolbar on the page above it. Why: a group of items sits in a card.
- **2026-11-26** Row actions sit in the row's More actions menu, with up to 2 frequent ones beside it; a row with 2 or fewer shows them directly; a destructive action is always confirmed. Owned by the row-actions rule on Data Table.
- **2026-11-25** The Columns menu is off by default. Why: it only shows and hides columns.
- **2026-11-24** `DataTable` is the list pattern packaged: its toolbar is `ListToolbar` driven by the table's state, its footer `ListPager`.

## Shell

- **2026-12-04** An action goes at the end of the nearest row that heads what it changes (list toolbar, tabs row, card or section title, page header), never on a row alone; one that still makes sense with every list gone goes in the page header. A control that changes the whole page, such as a date range, sits among the page header's actions (reversing the row of its own under the header). A section's heading holds its action like a card's title. Add Another in a form is a ghost button after the last row it adds. A list toolbar of actions alone is an app lint warning (`aperia-ds5/lone-toolbar-actions`), not an error, since it still works.
- **2026-12-01** Figma's shell binds to the Tailwind variables only; touch sizes live in the `Mobile=True` variants. A `6. Shell` Pointer/Touch collection was tried and removed the same day.
- **2026-11-30** Every band (sidebar header, top bar, pane header, phone bar) is 48px, 4px around a 40px row, reversing the 40px band of 2026-11-25. Why: a larger logo fits.
- **2026-11-30** On a touch screen the shell's controls are 40px with 4px between entries (option A, after 44px read too spaced); icons stay 16px and the shell's tooltips hide (`pointer-coarse:`, `SHELL_TIP` in `sidebar.tsx`).
- **2026-11-30** Below the medium width, `AppMain` shows a phone bar above the pane, and the page runs edge to edge under it with rounded top corners only (option C: `AppPane` `max-md:rounded-t-xl`, the trigger shown when `hasSidebar` in `SidebarProvider`). Why: it uses a small screen fully.
- **2026-11-26** `SidebarTrigger` is 32px (shadcn's is 28), carries the "Open Sidebar" / "Close Sidebar" label (Title Case since 2026-12-02), and takes an entry's look in `SidebarHeader`. The account's detail is one line of text, such as the email or the role.
- **2026-11-25** The shell has five zones: App Shell, Sidebar, Top Bar, Main Content and Pane. The zoning stops at the pane; a page is the one pane layout defined so far. The bar with the breadcrumb, called "top bar" before, is the pane header (`AppHeader`). In code: the app's own `Sidebar`, `TopBar`, `AppMain`, `AppPane`; `SidebarInset` still works as one pane for apps on 0.3.0.
- **2026-12-03** The pane's parts are named for the pane, keeping one pattern for every shell part: `App` plus the shortest name that says what it is. `AppHeader` becomes `AppPaneHeader` and `AppContent` becomes `AppPaneContent`; `AppMain` and `AppPane` stay. A split view has several panes, so a header or a column named for the whole app was wrong. The old names stay as deprecated aliases, flagged by the app lint config.
- **2026-12-03** The pane header is a container with three slots (`AppPaneHeaderStart`, `AppPaneHeaderContent`, `AppPaneHeaderEnd`), as `TopBar` is, beside `AppPaneContent` rather than around it. The breadcrumb is optional and the app's: built from the shipped `Breadcrumb` parts, with the page's title as its last crumb. Three slots rather than one, so both bars share one model and the slots carry the layout (the content shrinks, the end never does). The deprecated `AppHeader` keeps 0.4's built-in breadcrumb.
- **2026-11-25** Each shell subject has one docs page: App Shell for the zones, Sidebar for its parts, Page Layout for the inside of a pane that holds a page.
- **2026-11-25** The sidebar and the top bar are building blocks built the same way; shadcn's `SidebarHeader`, `SidebarContent` and `SidebarFooter` carry the Aperia look in the open `inset` sidebar.

## Panels

- **2026-12-04** A sheet's header holds one action that changes how the sheet is shown, such as Open in Split View, in `SheetAction` just before the ×: a small ghost button with an icon and a label, as tall as the ×. Why: Titan's case sheet needed it, and the footer is for the sheet's own work. Every other button stays in the footer. On a touch screen the × now starts 4px higher, so it stays centered on the title's line.
- **2026-11-30** A sheet with another open over it is pushed back: from `sm` up a left or right one moves 16px from its side and scales to 0.98 (`data-stacked`, from a module store in `sheet.tsx` that orders the open sheets across portals). Top and bottom sheets and the phone sidebar (`FLUSH`) stay.

## Design language and tokens

- **2026-12-04** A record shows who added and last changed it as two properties, Created and Updated, last in its details, Created first; each holds the date and time, then the person, written by `recordEvent` in `aperia-ds5/format`. Why: every app has them, and who and when are one fact, so two rows say what four did. They are labels, not messages: a toast still says "Case created." An app's own business event, such as a case opened in VisionWeb, keeps its name. Other labels are an app lint warning (`aperia-ds5/record-event-labels`).
- **2026-12-02** A field in error keeps its label and help text neutral; only the control's border and the error under it are red. Why: Color's "Keep each color for what it marks" gives red only to what is in error, and a principle stays hard to bend rather than gaining an exception for labels. Reverses shadcn's red label (`field.tsx`); a behavior test holds it.
- **2026-12-02** A control's name, such as an `aria-label`, a tooltip that names an action, or a menu choice, is in Title Case: "More Actions", "Open Sidebar", "Default Order". Where a decision and the Copy page differ, the Copy page wins. Why: one copy convention for every app. ESLint `aperia/name-title-case` checks the code and `check-docs` the pages' code samples.
- **2026-12-02** Whether a negative figure is red is the app's choice. ds5 sets the format (parentheses for money, a minus for any other number) and offers the destructive color; recipes take `markNegative`. Reverses the stat tile's red default (49bc936). Why: the library gives tools and standards, not an app's business rules.
- **2026-11-23** No brand token: the sidebar navy is `--sidebar` itself. Why: simplicity.
- **2026-11-19** The primary `#0058cc` is shared in both modes, with white text on it in Dark. Final.
- **2026-11-19** Sales Portal's shipped styling is the source of the 0.3.0 look; Titan is left out. Values follow Sales Portal except `primary`.
- **2026-11-19** Status colors, access-level colors and the amber warning alert stay in the apps, which color `Badge` and `Alert` through `className`. Why: colors are per project.
- **2026-11-19** Every `outline` variant sits on the `control` fill. Why: it would fade into the page.
- **2026-11-19** Figma has no props the code lacks.
- **2026-11-19** Code Connect points at Enhanced from 0.3.0; the original file stays frozen for Ask Nanci production.

## Docs and the agent skill

- **2026-12-06** No credit to another design system in the docs pages, `SKILL.md`, the README or the changelog; research sources in decisions and guidelines stay. Why: the owner's rule of 2026-11-24 that the decisions are ours, now checked on pages (`reference-credit`).
- **2026-12-06** A rule heading is an imperative of 6 words or fewer that starts with a verb. The owner set the 6; it is a warning until the owner rewrites the longer headings.
- **2026-12-01** A rule heading is short, with its condition in the text; the Do and Don't show exactly what the heading says.
- **2026-11-30** The deployed docs show every page in full and mark a page the owner has not reviewed Preview; the review states, notes and the Status page show only on the dev server.
- **2026-11-29** "Users", not "people", for an app's users; padding, border and border radius as the shared terms.
- **2026-11-29** The six writing standards, the house style and three levels (structure, house style, editorial) replaced 33 numbered rules; a long sentence is a warning, not an error.
- **2026-11-29** Anatomy only on a page whose subject has parts users need to name; a page about a rule, a scale or a convention has none.
- **2026-11-29** Principles lead with a bold decision and its consequence; a Foundations principle names no token, value or UI element, and a pattern page may name its own parts. A principle holds for the subject in general, never for one scenario or one app's feature.
- **2026-11-29** A Foundations lead states the shared constraint first and may name the base of a scale, such as a 4px grid. A spec table shows the token alone, with no name beside it and no For column.
- **2026-11-29** Principles and a "Choosing a …" row are defaults an app may depart from with a reason; Rules are not open to exceptions.
- **2026-11-29** The owner reviews every page.
- **2026-11-29** `SKILL.md` is the skill's only file; the pages moved out of the plugin to `docs/design-language/pages/`, and agents read them from the docs site. Why: a page change reaches every app with the deploy.
- **2026-11-29** The pattern pages Details, History, People and Pictures, Cards and Tiles, and Selecting Rows were removed as too feature-specific; their general guidance is on Card, Item, Avatar, Hover Card, Table and Data Table, and their recipes stay as code for the Example screens.
- **2026-11-29** A page with a component draws the real component in its Anatomy and examples; a wireframe only on Page Layout, App Shell and Screen Sizes.
- **2026-11-28** Rules have no numbers; another page names a rule in words.
- **2026-11-28** A count that decides a choice is a number, and only the owner sets one.
- **2026-11-28** Behavior added, under up to three headings: Layout and sizing, Interaction, States and feedback.
- **2026-11-28** A lead states the subject's purpose and its value to users, and rules out no valid use.
- **2026-11-26** Each component has one file, `pages/components/<dir>.md`, with guidance above the marker and generated Usage, Examples and Props below. Page-template.md is the only standard.
- **2026-11-26** A lead only describes; alternatives go in When not to use, fit in When to use. `## Reference` holds lookup tables after Rules, as binding as rules.
- **2026-11-26** Styles joined Foundations.
- **2026-11-25** Docs and skill structure: each kind of content has one home and one reader. Principles and rules on the pages (agents and people); order of work, checklists and the need → component table in `SKILL.md` (agents); usage, examples and props generated from code; anatomy, live states and token values in Storybook only (people). Rollout done 2026-11-26.
- **2026-11-24** The docs' goal: one source of truth that helps people design and code an Aperia app with the same spirit, principles and consistency. Quality and fast lookup before quantity.
- **2026-11-24** The pages sit in five sections, the same in `pages/` and the Storybook sidebar. A whole page, such as a list page, is an Example, not a pattern.

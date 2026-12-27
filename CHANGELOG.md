# Changelog

## [Unreleased]

### New

- **Lint (app config):** a warning, `aperia-ds5/type-scale`, for text off the type scale, such as `text-[11px]`, and for `uppercase` or `tracking-wide`, in any `className`. Use a step such as `text-xs`, and write the text in Title Case (Typography).
- **Filters, is empty and is not empty:** a filter field with `nullable: true` offers "is empty" and "is not empty" in advanced filters, after its other ways to compare, for every kind of column but yes or no. Neither takes a value (`values: []`), so a row under either leaves Value empty, and a phone's step shows Operator alone. Blank means no value, text with only spaces, no choices, or a day that cannot be read; 0 is a value. `OPERATORS` lists both for every type but boolean, so an app that builds its own filter from it shows them only on a column that can be blank.
- **`SheetAction`:** an action that changes how a sheet is shown, such as Open in Split View, in `SheetHeader` just before the ×, as a ghost `size="sm"` button with an icon and a label. The app lint rule `button-size-in-context` allows that small button there.
- **Created and Updated:** a record shows who added and last changed it as two properties, Created and Updated, each written by `recordEvent(moment, by)` from `aperia-ds5/format`, such as "11/03/2026 02:05 PM CST · Dana Whitfield". The app lint warning `aperia-ds5/record-event-labels` flags Created By, Last Updated and the like.
- **Lint (app config):** a warning, `aperia-ds5/lone-toolbar-actions`, for a `ListToolbar` that holds only actions: put them at the end of the card's title row or the tabs row.
- **List toolbar parts:** `ListToolbar` takes its parts as children in place of its props: `ListToolbarSearch`, `ListToolbarFilters` (or the app's own filter), and `ListToolbarEnd` holding the app's controls, `ListToolbarSort` and `ListToolbarActions`. They lay out exactly as the props do and work inside the app's own components. An element the app hides on a phone with its classes stays hidden there with the part in it. A toolbar takes props or parts, not both; `aperia-ds5/part-order` checks their order.
- **Page header parts:** `PageHeader` takes its parts as children in place of its props: `PageHeaderMedia`, `PageHeaderTitle`, `PageHeaderSubtitle`, `PageHeaderActions`, `PageHeaderMenu` and `PageHeaderProperties` (with `PageProperty`). They lay out exactly as the props do and work inside the app's own components. A header takes props or parts, not both. `aperia-ds5/part-order` flags parts written out of the header's order, which screen readers and Tab follow.
- **Before close:** `useBeforeClose(check)`, in any part inside a `Sheet` or `Dialog`, checks before a close users ask for (Cancel, the ×, Escape or a click outside) and hears how they asked: `"cancel"`, `"close-button"`, `"escape"` or `"outside"`. Return false to keep it open. `Sheet` and `Dialog` take the same check as `onBeforeClose`. A close the app makes itself, by setting `open` to false, is not checked.
- **SheetForm in any sheet:** a `SheetForm` checks for unsaved changes in the `Sheet` it sits in, at any depth, such as inside the app's own form component: a close waits while the save runs, and asks with Unsaved Changes once something was typed. `guard={false}` turns it off.
- **Lint (app config):** `aperia-ds5/eslint` exports `ds5Syntax` and `ds5Imports`, the options of its `no-restricted-syntax` and `no-restricted-imports`. An app that sets either rule itself replaced aperia-ds5's options for those files, so `DatePicker` and the removed-prop checks went silent; spread these into the app's own (For Developers, Set up the lint rules).
- **Design pages in the package:** each version of aperia-ds5 ships its own design pages as Markdown in `node_modules/aperia-ds5/dist/docs/`, the index `llms.txt` and every page it lists, so an app on a beta reads the guidance for that beta. The design skill has agents read this copy first, and the docs site only when the installed version has none. Run `npx aperia-ds5 init` again to point the app's CLAUDE.md and AGENTS.md at the installed copy.

### Changed

- **Deprecated `money`:** the function in `aperia-ds5/format` that writes "$1,250" is now `formatCurrency`, with the same result. It takes a new `currency` option, which is `"USD"` by default and has no other value yet. `money` still works; `aperia-ds5/eslint` names the new one.
- **Deprecated `ago`:** the function in `aperia-ds5/format` that writes "3d ago" is now `formatRelativeTime`, with the same arguments and the same result. `ago` still works; `aperia-ds5/eslint` names the new one. The lint also flags `import * as` from `aperia-ds5/format`, since that takes in the old names: import the functions by name.
- **Deprecated helper names:** six more helpers have a name that says what they do, with the same arguments and the same result. In `aperia-ds5/format`, `today` is now `getToday`, `percent` is `formatPercent`, `plural` is `formatCount`, `listed` is `formatList` and `initials` is `getInitials`. In `aperia-ds5`, `matches` is `matchesSearch`. The old names still work; `aperia-ds5/eslint` names the new ones.
- **Disabled fields in Dark:** a disabled Input, Textarea, Select, Combobox, Date Picker or Input Group has no fill in Dark, only its border and muted text, so it sits behind the enabled fields as it does in Light, at full strength. It was the enabled fill at half strength, which is darker than a popover, so a disabled field in the Filters popover read as a hole. The new token `--control-disabled` holds the fill: a 4% gray tint in Light, none in Dark. In both themes the placeholder and the icon of a disabled Select and Date Picker, and the chips of a disabled Combobox, now dim with the field's text; they stayed at full strength. Those chips also stand apart from the field in Light, where they had its gray.
- **Grouping:** a set that users read or work on together, such as rows in a form that users add to and remove, sits on a titled card in any sheet, not only in a wider one. The sections of a form's own fields still take a divider or space and a heading, with no card. Surfaces and Elevation holds the rule, under its new principle "Things users use together look like one group".
- **Filters on numbers and amounts compare in words:** the Operator select reads is, is not, greater than or equals, less than or equals, and on a column that can be blank is empty and is not empty, in place of =, ≠, >, ≥, <, ≤. Greater than and less than (`gt`, `lt`) are no longer offered; a saved filter or a page address that uses either still filters, and its select and chip read greater than or less than. For a strict comparison, add a second row, such as is not 700. The stored values (`eq`, `gte` and the rest) are unchanged. App tests that find an operator or a chip by its old symbol, such as `≥`, must update to the new words. The desktop Operator column is 188px wide, up from 160px, so no label ends in "…".
- **Day filters:** a row's day that does not start with YYYY-MM-DD, or an invalid `Date`, now passes no day filter, as a missing day did; it was compared as text.
- **Tabs:** a row of tabs wider than its container, such as two long labels in a card on a phone, stays inside the container and scrolls its tabs sideways, with no scrollbar. The selected tab scrolls into view when the page opens and as users select it. A row that fits looks as before. The line variant's underline sits 2px higher, inside the row.
- **Placement:** one rule places every control, not only actions: a date range or a switch between layouts goes at the end of the nearest row that heads what it changes, such as a card's title or the tabs row, and a control that sets a scope stays out of the list toolbar. Overview adds what to do when no rule covers a case.
- **Menus:** a label over a group of choices is regular weight, no longer medium, in Dropdown Menu, Command and Sort, as Select's already was. Its size and muted color still set it apart.
- **Filters and Sort:** the Filter popover has no title, since its button names it; a screen reader still hears it as Filters. The Sort menu labels its directions Direction, as it labels its columns Sort By, and the phone's Sort sheet is titled Sort with the same two labels. Until a filter row has its column, its Operator and Value are disabled selects with the reason "Pick a column first.", not blank boxes.
- **Records open on their own page:** a record opens from a link on its own page, and Back returns to the list. Split view, several `AppPane`s side by side, is experimental and only from the medium width; render one pane on a phone. The App Shell rule "Show a record's details in a pane beside its list" is now "Show split-view details in a pane".
- **Phone bar and the phone sidebar:** below the medium width, the phone bar and the open sidebar's header are 56px tall, 8px around their 40px row, so the logo and the buttons no longer sit against the screen's top. From the medium width both stay 48px, on the pane header's line.
- **Agent skill:** when the app's aperia-ds5 is newer than the docs site, such as a beta, the skill reads the changelog shipped in the package (`node_modules/aperia-ds5/CHANGELOG.md`) before following a page. The package now includes `CHANGELOG.md`.
- **Where an action goes:** at the end of the nearest row that heads what it changes, never on a row alone (App Shell, Tabs, Button, Page Header). A control that changes the whole page, such as a date range, now sits among the page header's actions.
- **Sort on a phone:** in the list's own order, the sheet's disabled direction has no line under it; a tap on it opens "Pick a column to choose a direction." in a tooltip, as other disabled controls do.
- **Page header on a phone:** in a narrow header, the page's buttons keep their order, with the primary action last, as on a wide screen and as a list toolbar's actions on a phone, and take equal widths. The primary used to come first.
- **List toolbar on a phone:** the search, Filter and Sort come first, then the app's control, then the list's actions in a full-width row of equal buttons. The actions used to sit above the search. Each row is read in the order it shows.
- **Deprecated `FormSheet`:** build a form sheet as a `Sheet` with `SheetContent`, a `SheetHeader` holding the `SheetTitle`, and the `SheetForm` under it. `FormSheet` still works; `aperia-ds5/eslint` names the replacement.
- **Pane header:** `AppPaneHeader` is the pane's bar with three slots, as `TopBar` has: `AppPaneHeaderStart`, `AppPaneHeaderContent` and `AppPaneHeaderEnd`. It sits beside `AppPaneContent` in `AppPane`, no longer around it, and it builds no breadcrumb: the app puts its own, from the `Breadcrumb` parts, in `AppPaneHeaderContent`, with the page's title as the last crumb (Page Layout shows it). A pane that is not a page may have no header. The deprecated `AppHeader` keeps 0.4's behavior (`crumbs`, `fallback`, `end`, the page inside it), and `PageCrumb` works only inside it.
- **Shell names:** `AppHeader` is now `AppPaneHeader`, and `AppContent` is now `AppPaneContent`, since each heads or holds one pane and a split view has several. Every shell part keeps the `App` prefix: `AppMain`, `AppPane`, `AppPaneHeader`, `AppPaneContent`. The old names still work and are deprecated; `aperia-ds5/eslint` names the new one.
- **Versions:** on 0.x, a change that breaks an app comes only with a new middle number (0.5.0), never in a patch, so `^0.5.0` takes fixes only. 0.4.2 removed `noun` and `starts` in a patch; a check now stops that before publishing.
- **Names in Title Case**, as the Copy page sets: "More Actions" (`RecordActions`), "Open Sidebar" and "Close Sidebar" (`SidebarTrigger`), "Default Order" (`SortControl`), "More Pages" (`Breadcrumb`, `Pagination`), "Go to Previous Page" and "Go to Next Page" (`Pagination`). A test or a query that finds these by name needs the new case.
- **Field:** a field in error keeps its label and help text in the normal text color; the control's border and the error under it stay red. Labels were red.
- **Money and Numbers:** whether a negative figure is red is the app's choice. A negative amount is still in parentheses.

### Fixed

- **Sheet and Dialog:** when the app closes or replaces a sheet or a dialog, or swaps its form, while Unsaved Changes or another check before close waits, Unsaved Changes goes with it, a late answer does nothing, and the next close works as usual. The sheet could ignore Cancel, the ×, Escape and a click outside from then on, a late answer could close the sheet that took its place, and a dialog left Unsaved Changes on the screen. What users type, or a save they start, in a dialog while a check waits now counts: the dialog asks about the text, or waits for the save to end, where it closed at once. A check turned off while it waits, such as when an upload ends, no longer blocks the next close. While `pending`, a dialog's checks no longer run, as every close is ignored then. The Close button of a `DialogFooter` with `showCloseButton` always tells the checks `cancel`; it could say `outside`.
- **List toolbar parts:** an app can import `ListToolbarSearch`, `ListToolbarFilters`, `ListToolbarEnd`, `ListToolbarSort` and `ListToolbarActions` from `aperia-ds5`. The betas listed these parts under New, but the package did not export them.
- **Lint (app config):** `aperia-ds5/record-event-labels` also flags a label with the event first, such as Created Date, Created At, Updated Date, Updated At, Last Updated Date and Modified Date, and Date Updated and Date Modified. It caught only Date Created in that order. Text that starts a sentence going on in a value or an element, such as "Created at <strong>Qualification</strong>" in an activity entry, is not a label and passes.
- **Filter choice counts:** a choice's count stays whole on one line beside a long name, which ends in "…". A three-digit count could wrap, such as 102 as "10" over "2". This holds in the checkbox and radio lists and the simple filter's select.
- **Sort:** the Sort menu stays in place as users pick a column with a longer name. It lined up with the button's right edge, so with Sort at the left of its row, such as beside Filter, the menu moved as the button's label grew. It now lines up with the edge of the button that stays put, with nothing for the app to set.
- **Filters:** with a mouse, each choice in a filter's list of choices has its box and words in the middle of its 32px row. They sat at the row's top, with the space below them, because a field keeps its box beside a label's first line.
- **Card:** a header's description runs the header's whole width, under its action too. With an action it stayed in the column beside the action, so in a narrow card, such as on a phone, it wrapped onto several lines while the room under the action stayed empty.
- **Sheet:** a `SheetForm` that the app puts in its own form component, inside a plain `Sheet` under its `SheetHeader`, takes the sheet's padding once and keeps its footer at the bottom while the fields scroll. The sheet found the form only as a direct `<form>` holding a `SheetFooter`, so it padded the fields twice (32px) and the footer scrolled away with them. It now finds the form by its `data-slot`, inside any component.
- **Chart:** `chartAxisProps` sizes a y-axis to its longest label (`width: "auto"`), so the labels start on the card's content edge, in line with the title. Recharts kept a fixed 60px, which left an empty strip before short labels such as 999. An axis that sets `width` after the spread keeps it.
- **Table:** a column pinned to the end whose cells are all empty, such as an actions column where no row has an action, is not drawn, heading included. It showed a blank 32px strip with its divider. Applies to `DataTable` and a hand-built `Table`.
- **Data Table:** in a titled list card (a plain `Card` holding `DataTableToolbar` and `DataTableContent card={false}`), the title, the toolbar, the headings and the pager sit 16px apart by the card's gap alone. The toolbar no longer adds 16px above and below (it read about 32px), and the pager drops its divider, fill and padding there. The toolbar takes the card's side line. An app that followed the old docs removes `gap-0 py-0` from that `Card` and `className="px-4 pt-0 pb-4"` from the toolbar; with them, the toolbar sits on the headings. A list one wrapper deeper, such as a tab's body, keeps its look.
- **ReasonTooltip:** around a single control (a Checkbox, Switch, RadioGroupItem or Button), such as the box of a horizontal `Field`, its trigger hugs the control, so the label stays beside the box; it took the row's width and pushed the label to the middle. A disabled button in a row of buttons, such as a sheet's footer or a page header's actions, now keeps its place beside the others; it drifted to the row's start. Where the buttons stretch, as in a sheet's footer stacked on a phone, the disabled button stretches with them. Around a row or an item it still fills the row.
- **Lint:** `aperia-ds5/control-in-field` no longer flags a Checkbox or RadioGroupItem in its `Field` when a `ReasonTooltip`, `Tooltip`, `TooltipTrigger`, `HoverCard` or `HoverCardTrigger` sits between them. A control with no Field around it is still flagged.
- **Button:** the primary button darkens under the pointer as a button too, not only as a link.
- **Filters:** a column's list of choices in the filter popover has a menu's rows (32px, 36px on touch, no space between them) in a menu's padding, so no box sits on the list's edge and is cut. The list is as wide as its longest choice, up to 320px, where a longer choice ends in "…"; `maxWidth: false` on the field lets it grow, never past the screen.
- **Page Header:** `media` sits in a fixed 48px box and scales to fit it, so the title starts at the same place with any picture or logo.
- **Table:** a pinned cell (`pinned="end"`, Data Table's actions column) fades with its row on hover; it no longer lags behind.
- **Combobox:** a disabled chips field (`<Combobox multiple disabled>`) looks disabled, as `Input` and `Select` do, and dims its label; it kept the white fill, so its chips looked editable. It also stays in the Tab order, as a single combobox does, so a keyboard reaches it and hears its reason.
- **Select:** a list under a select wider than 320px opens at the select's width from its first frame; it drew 320px wide, then grew and slid sideways while it opened (full-width selects in a sheet, every select on a phone).
- **Page Header:** wraps by its own width, not the screen's: in a pane narrower than 640px, such as a details pane beside a page, its actions move to a row under the title and its properties to two columns, as on a phone. The title was cut short beside the actions. In that row, a button in a `ReasonTooltip` takes its share like the others; it kept its own width.
- **Sidebar:** on the collapsed rail, the account row (`SidebarMenuButton size="lg"`) is the rail's 32 square with its picture centered under the entries; a 40 avatar sat 4px to the right.

## 0.4.2

### New

- **A table's actions column stays at the right edge.** When a table is wider than its box and scrolls sideways, the row's actions column and its heading stay pinned at the right (`position: sticky`), on an opaque fill that follows the row (its fill under the pointer, an open menu, selected). A divider shows on the column's left only while content scrolls under it, not at the right end or when the table fits. `DataTable` pins a column whose id is `actions`, or one with `meta: { pinned: "end" }`, with nothing for apps to add; on `Table`, put `pinned="end"` on the column's `TableHead` and `TableCell`s. A heading now hugs only an icon button (or a checkbox, or nothing), not a sorting heading's button with words, so sortable columns keep their room and the actions column is as narrow as its button (it had grown past 100). A column with `pinned="end"` always hugs what it holds (`w-px` unless the app sets a width), so the row's actions sit at its end and a data column takes the table's spare width. The divider runs alongside the body rows only, from the line under the headings down; the pinned heading stays opaque with no divider.
- **`DataTableContent` takes `card={false}`** to leave out its own card, so its headings, rows and footer sit in a card the app draws, such as a titled card with the toolbar under its title, with no box in a box.
- **Lint (app config):** `aperia-ds5/control-in-field` (a radio or checkbox sits in a `Field` or `Label`), `aperia-ds5/no-size-override` (no type size, height, padding or box size in `className` on `Button`, `Toggle`, `ToggleGroupItem`, `Badge`, `Input`, `SelectTrigger`, `TabsTrigger`; use `size`), `aperia-ds5/button-size-in-context` (no `sm`/`xs` `Button` or `sm` `Toggle` in a popover, dialog, sheet, card header or footer, `Field`, `ListToolbar`, alert action or empty state). They can flag existing code.

### Changed

- **Breaking: `noun` removed** from `ListPager`, `ListToolbar`, `DataTable`, `DataTableToolbar`, `DataTableContent` and `DataTablePagination`. Counts say "items"; an empty `DataTable` reads "No Items" unless `empty.title` is set. Delete `noun` and any `NOUN` constant; lint flags leftovers.
- **Breaking: `starts` removed** from `SortOption`, `SortField` and `dataTableSortFields`. Every sort starts ascending, and switching columns keeps the direction. Delete `starts`; lint flags leftovers.
- **Touch (`pointer: coarse`):** controls look 36px and take taps on 40px (invisible `::after`); `Button`, `Toggle`, `SelectTrigger`, `Input`, `InputGroup`, `DatePicker`, `Combobox`, `CommandInput`, `Calendar` and `Pagination` follow, and `RecordLink` gets a 40px tap band with no row growth. A mouse is unchanged. See [Screen Sizes](https://aperia-ds5.vercel.app/llms/foundations/screen-sizes.md).
- **Text fields:** `text-sm pointer-coarse:text-base` (14px with a mouse, 16px on touch at every width) on `Input`, `Textarea`, `Combobox`, `CommandInput` and `MoneyInput`, so iOS stops zooming into them.
- **Option rows** (checkbox, radio or switch with its label, `Accordion` heading): 36px on touch, flush (were 44px). Radio and checkbox groups sit 4px apart with a mouse and flush on touch; remove a `gap-*` you added.
- **Lists:** `DropdownMenuContent`, `SelectContent`, `ComboboxList` and `CommandList` show at most 10 rows, then scroll (`--list-row`, 2rem, 2.25rem on touch). Menu rows are 32px with a mouse (were 28px) and 36px on touch. `Select` has no scroll arrows; `SelectScrollUpButton` and `SelectScrollDownButton` are still exported.
- **Sort:** `SortControl` is a `DropdownMenu` (Sort By, Default order, columns, Ascending and Descending) that applies each pick at once, and below `sm` a bottom sheet with Apply Sort. Props are unchanged. See [Sort](https://aperia-ds5.vercel.app/llms/patterns/sort.md).
- **Headings:** one sort cycle with or without a Sort button (own direction, the other, then the list's order); in a right-aligned column the sort icon sits before the text.
- **Filters:** the phone's Filters sheet works on a draft (Apply Filters, Clear All) and drops the count line, so `shown` and `total` on `ListToolbar` are ignored; delete them. Choices are `Checkbox` rows (search above more than 8), yes or no is a `RadioGroup`, the phone's operator is a `Select`, the Filter count is a `Badge`, and the popover's Add Filter and Clear All are the default size. See [Filters](https://aperia-ds5.vercel.app/llms/patterns/filters.md).
- **Table:** cells have 16px at each side (were 8px), and a `Card` no longer pads a table's first and last cells. A row with a `RecordLink` is 37px tall.
- **Card:** the title sits 16px from every side (12px in `size="sm"`) with no count beside it; a header with an action is 56px (44px small).
- **Shell:** `SidebarHeader`, `TopBar` and `AppHeader` are 48px at every input (were 40px with a mouse). The sidebar's logo has no hover or press fill, and the breadcrumb is the shipped `Breadcrumb` in `text-sm`.
- **`DatePicker`:** the Clear button is the default size (was `sm`).
- **Docs:** [Data Table](https://aperia-ds5.vercel.app/llms/components/data-table.md) gains the rule "Leave out the divider under a list's title". A list that shares the page with other sections takes a card title, built with `DataTableContent card={false}`.
- **Docs:** For Developers explains the agent skill: what `aperia-ds5:design` holds, the setup, and how it updates.

### Fixed

- Dialogs, sheets and popovers stay above the software keyboard on iPad and iPhone Safari, and the typed field scrolls into view. Set `interactive-widget=resizes-content` in the viewport meta for Android. See [For Developers](https://aperia-ds5.vercel.app/llms/get-started/for-developers.md).
- A scroll that reaches the end of a tall `PopoverContent` no longer scrolls the page behind it.
- A blocked menu item's reason (`BlockedMenuItem`, such as Delete in `RecordActions`) opens above the item, not off the screen's edge.

## 0.4.1

### New

- **Stacked sheets:** a left or right `Sheet` opened over another pushes the lower one back (`data-stacked`) from `sm` up. No app CSS needed; drop your own rule.
- **Phone bar:** below `md`, `AppMain` shows a `TopBar` in the shell's navy above the pane, with `SidebarTrigger` at its start. New `AppMain` prop `phoneBar` takes `TopBarContent` and `TopBarEnd`; without it the bar is `topBar` or the trigger alone. See [App Shell](https://aperia-ds5.vercel.app/llms/foundations/app-shell.md).
- **`BreadcrumbBack` and `BreadcrumbTrail`:** below `md` a page with `crumbs` shows a way back ("‹ Prospects") and a More pages menu for the levels above it. `AppHeader` uses them; its crumbs collapse below `md` (was `sm`).
- **Touch (`pointer: coarse`) in the shell:** sidebar entries and `TopBarSearch` are 40px with 4px between entries, and the sidebar header, `AppHeader` and `TopBar` are 48px. A mouse keeps 32px and 40px. Shell tooltips stay hidden on touch.

### Changed

- **Breaking: `AppAccount`, `AppAccountProps` and `AppUser` removed.** Build the row from Sidebar parts: a `SidebarMenuButton size="lg"` with an `Avatar` and a one-line detail as a `DropdownMenu` trigger in `SidebarFooter`, the `Avatar` alone in `TopBarEnd`. Lint flags the import. See [Sidebar](https://aperia-ds5.vercel.app/llms/components/sidebar.md).
- **Phone page:** below `md` the page runs edge to edge under the bar with rounded top corners, `AppContent` pads 16px (was 20px), and only the pane scrolls. `AppHeader` no longer holds the sidebar trigger in `AppMain`; its `sidebar` prop is deprecated.
- **`SidebarMenuButton size="lg"`** grows with its content (`min-h-12`), so a two-line row is 52px with no height class. `SidebarMenuBadge` and `SidebarMenuAction` stay centered at every height.

### Fixed

- The phone sidebar was 3/4 of the screen; it is 288px wide, as `SIDEBAR_WIDTH_MOBILE` sets.

## 0.4.0

### New

- `DatePicker` (and `type DayRange`) for one day or a span (`mode="range"`): controlled YYYY-MM-DD values, MM/DD/YYYY display, a calendar with month and year lists, and today in Chicago time. See [Date Picker](https://aperia-ds5.vercel.app/llms/components/date-picker.md).
- `RecordLink`, from `aperia-ds5` and `aperia-ds5/data-table`: a link or button in the Link color for anything clickable in a table cell, such as a record's name or a "+2" preview. See [Table](https://aperia-ds5.vercel.app/llms/components/table.md).
- **Rows per Page** in a list's footer: users show 25, 50, 75 or 100 records a page. The count sits left, the pages in the middle, Rows per Page right; picking a size returns to page 1. Hidden on a phone and on a list of one page of 25.
- **`ListPager`** takes `onPageSizeChange` (Rows per Page shows once it is passed), `pageSizes` (25, 50, 75, 100 by default) and `rowsPerPage` (`false` hides it). `href` gets the page size as its second argument.
- **`DataTable` and `DataTablePagination`** show Rows per Page with no code; a table whose app owns the paging gets the size through `onPaginationChange`. `rowsPerPage={false}` hides it.
- **`readPaging`, `pagingAddress` and `PAGE_SIZES`** in `aperia-ds5/list` and the root entry read and write the page and size in the address (`?page=4&size=50`). `DataTable` does not write the address; see [Paging](https://aperia-ds5.vercel.app/llms/patterns/paging.md).
- **`dataTableSortFields(table, overrides?)`** in `aperia-ds5/data-table`, for a hand-built table to pass to both `DataTableToolbar` and `DataTableContent`. `DataTable`'s and `DataTableContent`'s `sort` also take `true`: Sort with each column named by its heading.
- **`DataTable`'s empty state:** a table with no rows at all shows only its empty state in its Card (no toolbar, headings or footer). The title is "No [Items]" from `noun`; the new `empty` prop sets `icon`, `title`, `description` and `actions`. A hand-built table uses `isDataTableEmpty(table)` and the `DataTableEmptyState` type.
- **`DataTable` search** matches the text a cell shows as well as its stored value, ignoring case, accents, punctuation and surrounding spaces. A column whose cell shows other text takes `meta: { searchText }`; a table on `useTable` passes `globalFilterFn: dataTableSearch<Row>()`.
- **`meta: { align: "right" }`** on a `DataTable` column right-aligns its heading and cells.
- **`NoResults`** takes `by` (`"search"`, `"filters"`, `"both"`) and reads "Modify your criteria and search again." Clear Filters shows only with filters. `DataTable` passes `by` itself.
- **`Dialog`** takes `dirty` (asks Unsaved Changes before any close) and `pending` (ignores every close, hides the ×, disables the footer). Drop `showCloseButton={false}` and `onOpenChange` wrappers used for this.
- **`DialogContent`** takes `size`: `"default"` (384px), `"lg"` (672px) or `"xl"` (1152px). No existing dialog changes.
- **Shell zones:** App Shell, Sidebar, Top Bar, Main Content and Pane. New parts: `AppMain`, `AppPane` (one pane; several make a split view), `TopBar` with `TopBarStart`, `TopBarContent` and `TopBarEnd`, `TopBarSearch`, and `AppAccount` (the account menu, removed in 0.4.1). `AppHeader` (the pane header) gains `end` and `sidebar={false}`. `SidebarInset` around `AppHeader` still works. See [App Shell](https://aperia-ds5.vercel.app/llms/foundations/app-shell.md).
- **`DatePicker`** takes `min` and `max` (YYYY-MM-DD).
- **`ToggleGroup`** takes `required` to keep one option on; an app's `next && setValue(next)` guard can go.
- **`RadioGroup`** takes `orientation="horizontal"`; drop the `flex` and `gap` classes on the row.

### Changed

The library keeps fewer components: where shadcn covers a need, apps use shadcn's component or composition. An app that imports a removed component gets a lint error from `aperia-ds5/eslint` naming the replacement.

| Removed | Use instead |
| --- | --- |
| `EmptyState` | `Empty` with `EmptyHeader`, `EmptyMedia`, `EmptyTitle`, `EmptyDescription` and `EmptyContent` |
| `ImagePicker`, `ImagePreview`, `IMAGE_FORMATS`, `resizeImage`, `ImageFormat` | `FilePicker` with `max={1}` and `accept="image/*"` |
| `ConfirmDialog` | `AlertDialog` with its parts |
| `SheetDelete` | A destructive `Button` in `AlertDialogTrigger`, in `SheetForm`'s `start` |
| `DayRangeFields` | `DatePicker` with `mode="range"` |
| `useFieldNote`, `describedBy` | `FieldDescription`, with its `id` in the field's `aria-describedby` |
| `EntityPicker`, `EntityItem`, `EntityGroup`, `EntityPicture` | `Combobox` (`ComboboxChips` for several records) |
| `PickField`, `DraftField`, `SAVED` | `Field` with `Select` |
| `AddOption`, `useAdded`, `useAdding`, `useRefusedDraft`, `PickerAdd`, `DraftAdd`, `Drafting`, `PickerRefusal` | An Add item at the end of the `Combobox` list that opens `SheetForm` |
| `keepScroll`, `useEscapeClosesList` | Nothing: `Combobox` works in a Sheet or Dialog by itself |
| `AppSidebar`, `AppNavItem`, `AppNavGroup` | The app's own `components/layout/app-sidebar.tsx`, built from the Sidebar parts |
| `SidebarToggle` | shadcn's `SidebarTrigger`, which carries its label |
| `AppSidebarSearch`, `AppSidebarNotifications`, `AppTopBarSearch` | Renamed `SidebarSearch`, `SidebarNotifications`, `TopBarSearch` |
| `AppUser.role` | `AppAccount`'s `detail` (0.4.1 removes `AppAccount` too) |
| `RelativeTime` | `ago()` from `aperia-ds5/format`, in the app's own markup |
| `AspectRatio` | Tailwind's `aspect-*` class on the picture or its box, such as `aspect-video` |
| `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`, `useCarousel`, `CarouselApi` | A row in a `ScrollArea` that scrolls sideways (`ScrollBar orientation="horizontal"`) |
| `ContextMenu` and its parts | A `DropdownMenu` on the row's or the record's More Actions button |
| `DirectionProvider`, `useDirection` | Nothing: every Aperia app runs left to right |
| `Drawer` and its parts | `Sheet` (`side="bottom"` for a panel from the bottom edge) |
| `Menubar` and its parts | A `DropdownMenu` for each menu, on a `Button` |
| `NavigationMenu`, its parts, `navigationMenuTriggerStyle` | The app's `Sidebar`, or its own links in `TopBarContent` for a top bar alone |
| `NativeSelect`, `NativeSelectOption`, `NativeSelectOptGroup` | `Select` in a `Field` |
| `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle` | Several `AppPane`s side by side in `AppMain` (a split view) |

- **Breaking: `EmptyState`:** build it from the `Empty` parts; its `icon` becomes `<EmptyMedia variant="icon">`. `NoResults` is unchanged. See [Empty States](https://aperia-ds5.vercel.app/llms/foundations/empty-states.md).
- **Breaking: `ImagePicker`:** use `FilePicker` with `max={1}` and `accept="image/*"`; an image shows as a 40px thumbnail and uploads as picked. To resize, copy `resizeImage` from 0.3.0 into the app and call it in `upload`. See [Files and Images](https://aperia-ds5.vercel.app/llms/patterns/files-and-images.md).
- **Breaking: `ConfirmDialog`, `SheetDelete`:** use `AlertDialog`; pass `variant="destructive"` on `AlertDialogAction` for a removal (it is primary by default). A sheet's Delete goes in `SheetForm`'s `start`, inside `ReasonTooltip` when blocked. See [Confirmations and Delete](https://aperia-ds5.vercel.app/llms/patterns/confirmations-and-delete.md).
- **Breaking: `DayRangeFields`:** use `<DatePicker mode="range" value={{ from, to }} onChange={...} />`, with the same YYYY-MM-DD values. Users pick days in a calendar; an open start can no longer be picked, so use an "is before" filter.
- **Breaking: `useFieldNote`, `describedBy`:** write a disabled field's reason as its `FieldDescription` and put its `id` in the field's `aria-describedby`. `FieldNote` is internal.
- **Breaking: Picker family** (`EntityPicker`, `PickField`, `DraftField`, `AddOption` and helpers): a record picker is `Combobox`, a short list is `Field` with `Select`, and adding a record is an Add item at the end of the `Combobox` list that opens a `SheetForm`. See [Combobox](https://aperia-ds5.vercel.app/llms/components/combobox.md). `matches`, `startsWith` and `matchRange` are unchanged. Not carried over: the "Added. It cannot be picked here." note, the automatic "no Add inside Add", `DraftField`'s "Added. Edit it on its own page.", and the "Nothing matches." line; build them in the app if needed.
- **Breaking: `AppSidebar`:** write the app's own `components/layout/app-sidebar.tsx` from the Sidebar parts. See [Sidebar](https://aperia-ds5.vercel.app/llms/components/sidebar.md).
- **Breaking: `AppAccount` (removed in 0.4.1):** `AppUser` has no `role`; pass the line under the name as `detail`, text or an element: `user={{ name }} detail={<Badge variant="secondary">{role}</Badge>}` or `detail={email}`.
- **Breaking: `SidebarToggle`:** replace `<SidebarToggle rail />` with `<SidebarTrigger />`. It is 32px, says "Open sidebar" or "Close sidebar", and takes an entry's look in `SidebarHeader`.
- **Breaking: Renames:** `AppSidebarSearch` → `SidebarSearch`, `AppSidebarNotifications` → `SidebarNotifications`, `AppTopBarSearch` → `TopBarSearch`, still from `"aperia-ds5"`.
- **Breaking: Nine unused components removed** (`AspectRatio`, `Carousel`, `ContextMenu`, `DirectionProvider`, `Drawer`, `Menubar`, `NavigationMenu`, `NativeSelect`, `Resizable`), with `RelativeTime`. The packages `vaul`, `embla-carousel-react` and `react-resizable-panels` are no longer dependencies.
- **Breaking: Chart parts left the root barrel:** import `ChartContainer`, `ChartTooltip`, `ChartTooltipContent`, `ChartLegend`, `ChartLegendContent`, `ChartStyle` and `ChartConfig` from `aperia-ds5/chart`, beside recharts.
- **Breaking: `DataTableFilter`, `DataTableColumnHeader`, `filterColumn`, `filterPlaceholder` removed:** pass `search={{ placeholder, column }}` to `DataTable` (or `DataTableToolbar` in a hand-built table), and make each heading its text (`header: "Merchant"`); headings sort by default.
- **Breaking: `SheetForm`'s `ready` removed:** Save stays enabled and checks the form when pressed. Delete the prop and check in `onSubmit` with `form.check(schema, draft)`, which returns the values or null with each field's message shown. See [Errors and Validation](https://aperia-ds5.vercel.app/llms/foundations/errors-and-validation.md).
- **Breaking: `AlertDialogAction` waits for a Promise:** an `onClick` that returns one keeps the dialog open until it settles. While it runs the action shows a spinner, Cancel is disabled and Escape does not close it; a rejection shows the new `error` line. Return nothing to close at once.
- **Breaking: Table rows no longer open their record on a click:** the record's name is a `RecordLink`. `opensOnClick` and `openable` are deprecated (they still work and lint flags them). To migrate, take them off the `TableRow`, wrap the name in `RecordLink` (`href`, `asChild` around a router link, or `onClick` for a sheet), and drop `font-medium`.

  ```tsx
  // before
  <TableRow {...opensOnClick(`Open ${deal.name}`, () => router.push(`/deals/${deal.id}`))}>
    <TableCell className="font-medium">{deal.name}</TableCell>
  // after
  <TableRow>
    <TableCell><RecordLink asChild><Link href={`/deals/${deal.id}`}>{deal.name}</Link></RecordLink></TableCell>
  ```

- **Breaking: `DataTable`'s `columnsMenu` is off by default.** Pass `columnsMenu` to keep the Columns menu.
- **Breaking: Sort lists every sortable column**, the same ones whose headings sort. `sort` only renames, reorders or sets `starts`, never a subset; remove a column from both with `enableSorting: false`. A field with no `starts` begins in TanStack's direction (descending for numbers).
- **Breaking: `ListToolbar`:** "Remove All" is "Clear All" (update tests that look for it), Advanced Filter shows column names without type icons, the phone's filter sheet fills the screen, and active filters show as the Filter button's count on a phone instead of chips.
- **Breaking: Panels scroll their middle.** Dialog, Alert Dialog and Sheet are never taller than the screen; only the content between header and footer scrolls. Remove your own `max-h-*` and `overflow-y-auto` wrappers, and a sheet's own padded scrolling `div` (it now gets double padding).
- **Breaking: Sheet floats** 16px from the screen's edges from `sm` up (full screen below), 576px wide by default, with a divider under `SheetHeader`. Delete `sm:max-w-xl` and `border-b` on `SheetHeader`; a `sm:max-w-*` you pass widens it.
- **Breaking: `SheetFooter`** lays its buttons in a row at its end under a divider and stacks them on a phone. Drop `flex-row justify-end border-t`; a footer that stays a column takes `flex-col`.
- **Breaking: Long text follows one rule** ([Screen Sizes](https://aperia-ds5.vercel.app/llms/foundations/screen-sizes.md)): titles (`DialogTitle`, `CardTitle`, `SheetTitle`, `PageHeader`), `Badge`, `ItemTitle` and `Breadcrumb` stay on one line ending in "…"; descriptions, field text, errors, alerts and empty states wrap in full.
- **Breaking: `ItemDescription` is one line** (shadcn's is two). Pass `line-clamp-3` for a longer message.
- **Breaking: A table cell's plain text ends in "…" at 20rem.** Widen a column with `*:max-w-*` on its cell (`*:max-w-none` for all of it) or `meta: { cellClassName }`; your own `whitespace-*`, `truncate` or `max-w-*` still wins.
- **Breaking: A `Card` with a fixed `h-*` grows** to fit taller content. Add `min-h-0` to keep the height.
- **Breaking: New defaults; delete what you passed:** `SelectContent` opens under its trigger (`position="item-aligned"` for the old look); `Accordion type="single"` is `collapsible` (`collapsible={false}` keeps one open); `PopoverContent` is `align="start"` (pass `align="end"` for a trigger at a row's end); `HoverCard` is `align="start"`, a 100ms close delay and 288px wide.
- **Breaking: A destructive `Alert` colors only its icon;** a button in `AlertAction` keeps its own colors. An app's warning Alert sets its fill on the `Alert` and its color on the icon alone.
- **Breaking: An `ItemGroup` directly in a `Card` runs edge to edge.** Move one out of `CardContent` and drop its negative margins.
- **Breaking: `Select` disabled styling keys on `data-disabled`:** change `disabled:` classes on `SelectTrigger` to `data-disabled:`.
- **Breaking: Toast:** an app's `toastOptions` merge with the library's (they replaced them). End a class in `toastOptions.classNames` with `!` to override Sonner's parts. The action button is the small Outline button.

- A table row keeps its hover fill with the arrow pointer; `[data-opens]` no longer gives a row the hand.
- Closing an `AlertDialog` returns focus to what opened it.
- `SheetForm` disables what sits in `start` while it saves, and ignores a submit from another form inside it.
- `ListToolbar` picks filter dates with `DatePicker`; a span chip reads "from 11/01/2026 to 11/30/2026", "from …" or "until …". Saved filters still match.
- A sheet opened over another sheet puts the caret at the end of the first field instead of selecting its text.
- Focus returns to what was pressed with Enter or Space, as with a click.
- `Calendar` has no fill of its own.
- `FilePicker` no longer shows "Up to N files." under a full list; a file past the limit is still refused.
- **The pager is the footer of the list's card.** A hand-built table passes `footer={<DataTablePagination table={table} />}` to `DataTableContent` instead of rendering the pager under it; a list built from `Card` and `Table` puts `ListPager` in a `CardFooter`.
- **`DataTable`'s headings sort by default** (`headingSort`); `headingSort={false}` keeps them plain. A heading and Sort set one sort. With no `sort`, every sortable column sorts from its heading and a third press restores the list's order. See [Data Table](https://aperia-ds5.vercel.app/llms/components/data-table.md).
- **The sort icon:** with a Sort button, ⇅ shows on an unsorted heading only on hover and keyboard focus (never on touch); with none it shows at rest. A sorted heading always shows its arrow.
- **`noun` is optional on `ListPager` and `DataTable`:** without it the count reads "3 items" and the empty title "No Items".
- **Unsaved Changes:** the close confirmation in `FormSheet`, `SheetForm` and a `dirty` Dialog reads "Unsaved Changes" / "You have unsaved changes. Do you want to discard your changes?" (was "Discard Changes?").
- **`SheetForm`'s Cancel is `outline`** (was `ghost`).
- **Sidebar:** shadcn's sidebar parts carry the Aperia look, so a sidebar built from them matches. The current page and subpage take the `sidebar-primary` fill (was `sidebar-accent`). The sidebar header, top bar and pane header are one 40px band (were 56px); the sidebar has no dividers, and menu entries run its full width.
- **Menus fit their items:** `DropdownMenu` and `Select` grow from the trigger's width to 20rem or the screen. A `min-w-*` you pass wins.
- **The component does it; delete it from your code:** `aria-describedby={undefined}` on `SheetContent` and `DialogContent`; `data-invalid` on a `Field` whose control has `aria-invalid`; `role="listitem"` on an `Item` in an `ItemGroup`; `w-px` on a checkbox or button column; `p-0` on a `Popover` holding a `Command` or `ItemGroup`; `flex-row` on `EmptyContent`; hover overrides on `Badge`; touch-size classes on option rows.
- **Option rows are 44px on a touch screen** (a checkbox, radio or switch with its label, choice cards, and the `Accordion` trigger). A mouse sees no change.

- **Removed:** the full-screen review dialog on phones. A phone shows the default dialog, top-aligned.
- **Docs:** Button holds all button guidance (Buttons and Actions folded in); Banner Alerts folded into Alert; Pickers and Switches in a Grid folded into Combobox and Data Table. Every component page shows its options and Choosing rules.
- **Six pattern pages removed:** Details, History, People and Pictures, Cards and Tiles, and Selecting Rows, as too feature-specific, and Tables, folded into Data Table and Table. Data Table is for every list of records, even a short one; the other pages' general rules moved to Card, Item, Avatar, Table and Data Table.
- **Docs:** Red marks only a loss that cannot be undone right away; Cancel is `outline` in every footer; a red status uses `<Badge variant="destructive">`.
- **Docs:** The agent skill reads the hosted docs (`llms.txt`); a page the owner has not reviewed yet is marked Preview.
- **Figma:** The 14 sample sidebars are removed; replace a placed one with `Sidebar` (Swap library finds no match). New `Account` component for its footer, and `Avatar` `Size=2xs` (16px).
- **Figma:** `2. Theme` colors no longer show in pickers; pick from `3. Mode` or `1. TailwindCSS`.

### Fixed

- **`Combobox`** in a Sheet or Dialog: its list takes clicks and scroll, and Escape closes the list first and keeps the pick.
- A disabled `Select` or `ComboboxInput` stays in the Tab order with `aria-disabled`, and a disabled option is reachable with the arrow keys, so its `ReasonTooltip` opens and a screen reader reads the reason.
- `Field` ties its help text and error to its control and dims its label when the control is disabled, with no `aria-describedby` or `data-disabled` from the app.
- Focus returns to what opened a `Sheet`, `Dialog` or `CommandDialog` opened from app state; after Clear Filters in `NoResults` it moves to the list's search. A sheet focuses its first control in view.
- `Combobox` kept losing its pick on Escape with the list closed; only Clear and Backspace on chips remove a pick.
- `DatePicker` emptied the field or a one-day span when the same day was picked again.
- `Calendar`'s year list stopped at the current year (now 10 years ahead), and its today followed the browser, not Chicago.
- `Textarea` ignored `rows` and grew without limit (now stops at 240px).
- `Progress` did not announce its value and slid out of place outside 0 to `max`.
- `Popover`, `HoverCard` and `DropdownMenu` could run off the screen; they stay 8px from its edges and scroll inside. `PopoverTitle` and `PopoverDescription` name and describe a popover.
- `InputGroup` looked disabled when only a button in it was; clicking an addon now focuses a `textarea` too.
- `Checkbox` `indeterminate` showed no dash; `ScrollArea` did not shrink in a flex column; `Tooltip` needed a provider.
- Sidebar `outline` entries were hard to read in Light; a phone sidebar's entries touched the sheet's edges.
- `Command` items now end in "…" on one line, and a screen reader reads `CommandEmpty`.
- `Alert` with one line beside its icon was 2px too tall; a long title now wraps before a wide action.
- `AlertDialog`'s long consequence scrolls with the footer in view, and an app's `sm:max-w-*` sets its width.
- A sheet no longer scrolls a wide table sideways on open, and a `Card` in a sheet keeps its full height.

## 0.3.0

The shared Aperia look moves into the library, from Sales Portal's `globals.css`, and matches the Figma library "Aperia Shadcn Library (Enhanced)". An app now sets only its status and chart colors.

### Upgrade an app

1. `npm install aperia-ds5@0.3.0`.
2. In `globals.css`, keep `@import "tailwindcss"`, `@import "aperia-ds5/base.css"` and the `@source` line. Delete every override of a shared token and every `[data-slot=…]` rule the library now covers (below). Keep only the app's status and chart colors: copy `plugins/aperia-ds5/skills/design/assets/brand.example.css`.
3. Run `npx aperia-ds5 init` in the app and commit what it writes: it enables the `aperia-ds5:design` skill for Claude Code, adds the lines to `CLAUDE.md` and `AGENTS.md`, and removes rc.1's `.claude/skills/aperia-app-design` link. Each teammate installs the plugin once: README, Agent skill.
4. Compare the app before and after in Light, Dark and at phone width.

### Breaking since rc.2: DataTable is a list

`DataTable` is now built from the list's own parts: `ListToolbar` (through the new `DataTableToolbar`), `Table`, and `ListPager`. Its toolbar is the one every list has: the search and the filters on the left; the slot with the Columns menu, Sort, and the list's actions on the right. Column headings no longer sort; Sort does.

Migrate a table:

1. Write each heading as plain text: `header: "Merchant"`. `DataTableColumnHeader` still renders, as plain text, and is deprecated.
2. Move sorting to Sort: `sort={[{ value: "volume", label: "Volume", starts: "desc" }]}`, each `value` a column's id.
3. Replace `filterColumn` and `filterPlaceholder` with `search={{ placeholder: "Search merchants" }}`, which looks in every column, or `search={{ placeholder, column: "email" }}` for one column. The old props still work, deprecated.
4. Add filters with `filters={{ fields }}` (`FilterField`, each `id` a column's id; `form: "simple"` for fixed controls). They are stored in TanStack's `columnFilters` as `{ type, rules }`.
5. Put the list's buttons in `actions` and any other control in `children` (the toolbar's slot, before the Columns menu). `columnsMenu` shows the Columns menu, which is off by default from 0.4.0.
6. A hand-built table puts `DataTableToolbar` where its own toolbar was, in place of `DataTableFilter` (deprecated) and `DataTableViewOptions`, which now sits in the toolbar's slot. A table on TanStack's `useTable` that filters its own rows passes `defaultColumn: dataTableDefaultColumn<Row>()`.

### Changed

- **SheetForm** `ready` is deprecated. A save button stays enabled and the form is checked on save, so pressing it shows what is missing (Errors and Validation). `ready={false}` still disables the button.
- **Tokens** (`base.css`): Sales Portal's values. Page `oklch(0.975 0.002 286)`, cards white, darker muted and muted text (`#66666e`), destructive `#c10007` / `#ff8a8c`, accent equals muted, Dark surfaces on hue 286.
- **Primary** is `#0058cc` in both modes, white text. The Light sidebar is the navy `#002f67`, set on `--sidebar` itself.
- **One sidebar, shadcn's tokens** (rc.2): there's no `--brand` token any more. `--sidebar` and `--sidebar-primary-foreground` hold the navy themselves, and in Light `--sidebar-accent`, `--sidebar-border` and `--sidebar-ring` are white at 8%, 15% and 60% over it. Every app has the same sidebar: delete `--brand` and any `--sidebar-*` from the app's CSS (Titan's `#002454` goes). On the navy the steps shift slightly (hover `#0d3f7f` → `#144073`).
- `--border` and `--input` are foreground at 12% and 16% mixed with `transparent`, so they composite the same on every surface. Every border and divider is 0.5px (`--default-border-width`).
- **Shadows**: `shadow-sm` is two soft shadows that deepen in Dark; `md`, `lg` and `xl` include it.
- **Controls** (input, textarea, select, native select, input group, combobox chips, checkbox, radio, outline button, outline toggle, OTP slot, active tab, attachment): `control` fill (white in Light), 0.5px `input` edge, `shadow-sm`. No transparent border: focus and invalid are a 1px inner ring plus the 3px halo, so text no longer shifts. 40px tall below 640px.
- **Attachment** (rc.2): the control recipe instead of a 0.5px border on `card`. Idle draws a dashed outline with no shadow; error turns the edge destructive; focus is the control's inner ring plus halo.
- **Titled card recipe** (skill, rc.2): each part owns its space. The card has no gap or vertical padding; the header is 56px (12px around its 2rem row), a table follows it directly, and padded content brings its own (`<CardContent className="pb-4">`). A collapsed card is just its header, with no padding added back. An app with a copy re-copies it, drops `className="pb-0"` / `"pb-3"` from its cards, and moves padding onto the content.
- **Avatar** (rc.2), from Sales Portal's `EntityAvatar`:
  - `shape="square"` for companies, products and teams (default `circle`, so existing avatars don't change). The root owns the radius (`rounded-lg`, `md` at `sm`, `sm` at `xs`) and the inner line, image and fallback inherit it. Drop any `rounded-*` classes that squared one by hand.
  - Sizes `xs` (20px) and `xl` (48px), matching the Figma Avatar; Code Connect maps every size one-to-one and renders `shape` from Figma's `Shape` property.
  - `AvatarImage` is a plain `img` over the fallback: the initials show at once, the picture fades in once loaded and the initials go, and a picture that fails leaves them. Give a logo `className="bg-white object-contain"`.
  - `colors={{ fill, text }}` colors the fallback inline (the app picks them, for example by record id); `empty` draws a dashed outline for no one.
  - **Behavior change:** an avatar is hidden from screen readers unless it has `label`, which makes it `role="img"` with that name. One beside its name needs nothing; one standing alone needs `label` (an `alt` on `AvatarImage` no longer names it).
- **Disabled fields**: Light keeps full opacity with a 4% foreground fill and muted text; Dark fades to 50%.
- **Card**: 0.5px edge plus `shadow-sm`; title semibold.
- **Panels**: dialogs, alert dialogs, sheets and drawers use `background`, a 0.5px edge and `shadow-lg`. One overlay, black 10% / 50%, no blur. They open over 220ms and close over 150ms; dialogs scale from 97%; reduced motion only fades.
- **Sheet** (right side): floats 16px from the window, `rounded-xl`, 56px header, full screen below 640px. Its header and footer keep their height when the content scrolls.
- **Menus and popovers**: 0.5px `border` edge instead of `ring-foreground/10`.
- **Switch** thumb is white in both modes with the control edge.
- **Outline badge** has the control fill. **Ghost button** hovers with a 5% (Dark 10%) tint of the text color.
- **Choice cards** (`FieldLabel` around a `Field`): control fill and edge; checked mixes 5% primary into the fill and 30% into the edge (Dark 10% and 20%).
- Separators are 0.5px. Avatars draw a 10% inner line instead of a blended border. Table header rows don't hover. Command items use `rounded-md`. Chart tooltips sit on `card`.
- Pointer cursor on everything clickable, including menu items and options. Number fields have no spin arrows.

### Added

- **Errors and Validation** (docs, Foundations › States): where each error shows, when a form is checked, the words of every field and form error, preventing errors in the control, and trimming spaces.
- Tokens `--control`, `--overlay`, `--ghost-hover`, `--shadow-color`, `--shadow-depth`, `--shadow-base`, `--panel-in`, `--panel-out`, `--rail-duration`, `--rail-ease`; utilities `bg-control`, `bg-overlay`.
- Utilities `surface` and `control` for app markup.
- `aperia-ds5:design`, the design language for coding agents. From rc.2 it's the `design` skill of the `aperia-ds5` Claude Code plugin in this repo's marketplace (`.claude-plugin/marketplace.json`, `plugins/aperia-ds5`), updated by merging to `main` with no library release; the npm package keeps a copy under `plugins/` for Codex and Cursor. rc.1 shipped it as `skills/aperia-app-design`, linked into `.claude/skills/`.
- **App shell** (rc.2), ported from Sales Portal, so no app's agent rebuilds it: `AppSidebar` (brand, `AppSidebarSearch` with ⌘K, pages, `AppSidebarNotifications`, account menu), `AppHeader` (sidebar toggle and breadcrumb only), `PageHeader` (title that fills the last crumb, subtitle, actions, `properties`), `PageCrumb`, `PageProperty`, `RecordActions` (header buttons that fold into More actions below lg) and `BlockedMenuItem`. Routes, the router's `link` and the user come in as props; nothing imports Next.js. Stories: UI/App Shell.
- **One structure for every app** (rc.2): every Aperia app has the same sidebar and primary; an app sets only its status and chart colors. `brand.example.css` holds just those.
- **Patterns every app has ship in aperia-ds5; the rest are recipes.** The library ships building components and only the patterns every app needs, ported from Sales Portal. Anything an app can put together from plain components is a recipe on its design page instead (the card header, stat tile, people stack, history timeline, detail rows, empty value, money value, scroll table, group row, flag switch, icon button, form section, length count, a list page's loading shape, and the ⌘K search dialog). Apps build those themselves from the page's recipe.
  - Lists: `ListToolbar`, a list's one toolbar (scope slot, search, filters, count, Sort). Filters use one model (`FilterField`, `FilterRule`, `filterRows`) in two forms. Advanced filters are a Filter button that counts the filters on and opens them in a popover as rows of Column, Operator and Value (the default; a row's column changes in place, one column can hold several filters, and Add Filter adds empty rows at any time), with Add Filter and Remove All always shown. Simple filters (`form: "simple"`) are fixed controls, one click to pick, for a list with four filters or fewer, each a pick-list, yes or no, or a date. On a phone they become a Filters button with a sheet and clearable chips. `NoResults` ships beside it. `SortControl` with `sortRows` and `UNSORTED` (one Sort per list; empty values sort lowest; `size="sm"` in a card's header, before Add). `DayRangeFields`. The pure sort and filter helpers are also in `aperia-ds5/list` for server pages.
  - `EmptyState`, which the skill used to have apps copy in from `assets/components` (gone).
  - `ReasonTooltip` (why something cannot be used), `useFieldNote` and `describedBy`.
  - Drag and drop: `SortableList` and `SortableRow` (adds `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`), `FileDrop`, `FilePicker` (built on `Attachment`) with `fileSize` and `fileRefusal`, `ImagePicker` and `ImagePreview`.
  - `aperia-ds5/format`: `formatDate` (09/22/2026), `formatMoment` (with the zone), `ago` ("3d ago"), `dayRangeLabel`, `money`, `percent`, `plural`, `listed`, `initials` and day helpers, in Dallas time by default. `RelativeTime` ("3d ago", the full date on hover).
  - Sheets and confirms: `FormSheet` and `SheetForm` (errors beside their fields, a save spinner, Discard Changes? before closing a typed form), `useSheetForm`, `useSheet`, `combineForms`, `SheetDelete` (its own confirm, a reason when it cannot delete), `ConfirmDialog` (named by its action, returns focus), and the focus helpers `returnFocus`, `useReturnFocus`, `OpenerReturnsFocus`, `keepScroll`, `useEscapeClosesList`.
  - Inputs and pickers: `MoneyInput` and `MoneyField`, `EntityPicker` (records with their `Avatar`, search, reasons, Add from inside the picker), `PickField`, `DraftField`, `AddOption`, `draftKey`, and `useAdded`, `useAdding`, `useRefusedDraft` so one record form works on its page and from a picker.
- **UI copy follows the UI Style Guide V4.3** (rc.2): no contractions in UI text (`IN_USE_DELETE` reads "This item is in use and cannot be deleted."), `money()` writes a negative in parentheses ("($125.50)") and shows cents only when the amount has them ("$1,250", "$12.50"; `cents: true` or `false` forces one form, and `MoneyValue` follows it), and `listed()` uses the serial comma ("Acme, Globex, and Initech"). The design skill's Foundations › Copy page is now the one source for UI copy.
- `AppContent` and `FullWidth` (rc.2), from Sales Portal's layout: the page's scroll and column inside `AppHeader`, 20px around it, centered up to 1440px, 20px between the page's sections; `<FullWidth />` lets a board fill the pane. The skill gains DS4's spacing system (Foundations, Spacing). Found in the blind test, where agents copied the README's bare `p-5` wrapper and stacked the title, search and table with no space.
- Skill (rc.2), from the blind test: content in a card starts on the title's line, a part with its own padding takes an equal negative margin to stay on it (`<Item className="-mx-3">`), and indents only show hierarchy.
- `opensOnClick` and `openable` (rc.2): props that make a `TableRow` open its record; `[data-opens]` gets the pointer.
- Skill (rc.2): the shell components replace the shell prose; rules against internal labels (MVP, Demo Data), color as the only signal, Show / Hide buttons (the titled card collapses by its title) and a line between a card's header and its table; a screenshot review in `SKILL.md`.
- **Design language docs** (rc.2), written for designers, POs and PMs first and agents second, and the one source of truth: the skill's pages are what Storybook's Design Language section shows and what agents read.
  - **Foundations:** Color (with what an app can change, replacing Brand Slots), Typography, Spacing, Border and Radius, Elevation, Motion, Sizes, Icons, Copy and Message Templates (the one source for UI copy, built on the UI Style Guide V4.3). Values are shown live from `base.css`, never copied into the text.
  - **Patterns:** one page each for how things fit and behave: App Shell, Page Layout, Page Header, List Page, Filters, Sort, Tables, Loading, Empty and Missing, Record Page, Forms in Sheets, Confirmations and Delete, Pickers, Disabled With a Reason, Money and Numbers, Files and Images, Reordering, Switches in a Grid, Buttons and Actions (replacing Button Best Practices), Cards and Tiles, People and Pictures, Search, Notifications.
  - **Components:** Button, Card, Dialog, Empty State, Table.
  - **Examples:** screens apps build from the patterns, each with a before / after: List Page, Record Page, Status Change With a Reason, Notes, Board, Line Items, Import, Date Range, Task Checklist, Roles and Permissions, Option List, Audit Log, Funnel Chart, Global Search and Notifications.
  - Every page: what it is, when to use it, what's available, how it looks and behaves, rules as Do / Don't, when you can do it differently, works with, then In code. The old references, Brand Slots, Drifts and Best Practices pages are gone; their rules moved to these pages, and each mistake is a Don't on its page.
- Controls keep one size on every screen: the default is 32px and an icon button 28px, on a phone too. The phone-only 40px heights are gone from `Button`, `Input`, `InputGroup`, `SelectTrigger`, the icon button recipe, `RecordActions` and the top bar's sidebar button. A phone changes a page's layout, not a control's size.
- `ListToolbar` holds only the list's own controls: the search and filters on the left; then Sort and `actions` (the list's buttons, such as Import and Add Prospect, primary last) on the right. **Breaking:** `start` is gone, and `children` is now a slot before Sort for a control only one app needs, such as a board's Board / Table switch. A control that picks the list's scope, such as a report date or a saved view, is the app's own, outside the toolbar; a list's Add moves from `PageHeader`'s `actions` to the toolbar's `actions`. The toolbar shows no count; `shown`, `total` and `noun` now feed the phone's Filter sheet only.
- `ItemGroup`: plain items (the default variant) sit flush, spaced by their own padding, so a list of people or records reads as one list; outline and muted items keep a 10px gap. An app that set `gap-0` on a plain group can drop it.
- Docs: Shape and Edges is now Border and Radius (`styles/border-and-radius.md`).
- Docs: Empty and Missing and Empty State are now one page, Empty States (Foundations › States), by case: a missing value, an empty container (card, list, or page), and no matches. The empty state's specs are on its Code tab.
- Docs: a load failure's empty state is titled "Failed to Load", with no item name and no line; its action is Try Again, or a way home.
- Docs: decision tables for the choices people get wrong: a sheet, a dialog, or a page of its own (Forms in Sheets); simple or advanced filters (Filters); a toast, an alert, or a message on the field (Message Templates); a table on the page, a table in a card, or a list (Tables).
- Docs: Scaffold (Foundations › Layout) names the screen's regions (the sidebar, the top bar, the page column, and a sheet) and holds the "Where each thing goes" table, one place and one owner page for each kind of thing on a screen.
- Docs: Dashboard and Settings Page join List Page and Record Page as the four standard screens in Examples, each shown in the app shell at desktop and phone width side by side.
- Docs: every page has one structure (after rc.2). Anatomy comes first, under the lead, on every component and pattern page and on a Foundations or Styles page whose subject has parts (35 pages): a live drawing of the real component in its place on a screen, a panel or a menu drawn open, with a numbered marker on each part and a list that says what kind of thing each part is. When to use and What is available show only where a page has something to say there. "When you can do it differently" and "Works with" are gone: an exception sits with the behavior or the rule it changes, and a link in the sentence that needs it.
- Docs: rules are numbered and cited by page and number, such as "Sort 2" (after rc.2). Each rule is a statement with its reason, with a Do and a Don't only where they add a concrete case. A rule that repeated another page's rule is removed, and that page links to the owner.
- Docs: every live example has a caption that says what it shows, and every page shows the Overview, Guidelines and Code tabs (after rc.2).
- Docs: a token named in a sentence is a small chip with the token's name and a mark of its kind; its value shows on hover (after rc.2). A color keeps a live swatch.
- Docs: live States (default, hover, focus, pressed, disabled) on Button, Card, Dialog and Table.
- Docs: every component's home lists the pages that use it (Used in), generated from the pages' In code sections and live examples.
- `npm run check:docs` checks the design skill's pages for structure, rules, live examples, writing-standard slips, repeated rules and broken links. It fails on a rule with no number or no statement, and on a retired section.
- Docs: Typography shows the whole type scale and the four weights, measured live, then the step and weight each role in an Aperia app uses.
- `SortControl` is one button that opens a panel: "Default order" and the fields as a list of choices, then Ascending and Descending once a field is picked. The button reads "Sort", or "Sort: \<field\>" with an arrow for the direction. The separate direction arrow is gone, and `iconOnly` draws it as an icon with a dot while sorted, which `ListToolbar` uses on a phone in place of its own sort menu.
- `PopoverContent` and `HoverCardContent` pad and space their content at 12px, on the 4px grid (shadcn's default was 10px). The Insets table on Spacing lists every container's inset: the page 20px, a card, sheet or dialog 16px, a small card, popover or hover card 12px.
- Spacing: controls in a row are spaced box to box, and an icon button at a row's end lets its padding reach past the edge so its icon lines up. The filter popover follows both.
- Docs, new pages:
  - Screen Sizes (Foundations › Layout): the phone, tablet and desktop widths, what each region and shared part does at each, and a path for adapting something new. Every pattern page now says what it does on a phone.
  - Surfaces and Layers (Styles, first): which fill each part sits on (page, surface, control, panel), how parts group (a line between groups runs edge to edge; a line stopped at the inset is only for rows of a list), how one element leads, the row states, and five steps for styling something no page shows.
  - Saving and Feedback (Foundations › States): what saves at once and what waits for its button, the working state, what confirms a save, Undo, and what a closing sheet does with typed input.
  - Disabled With a Reason now says when to leave an action out (a role can never take it), disable it with its reason, or show a record read-only.
- Docs: new pattern pages Selecting Rows (Lists), and Charts, Status and Banner Alerts (Content), with live examples, and two recipes, the selection bar and the status dot. The chart rules moved from Dashboard and Funnel Chart to Charts, and "Use status color only for state" moved from Color to Status.
- Docs: the Search pattern is now Global Search, so it is not confused with a list's own search in its toolbar; the example is now Global Search and Notifications.
- New `ListPager`: the footer under a list, with its count ("6 merchants", or "26–50 of 312 merchants") and, once the rows run past one page (25 rows, `PAGE_SIZE`), Previous, the page numbers ("1 … 6 7 8 … 13") and Next, built from `Pagination`. `pageRows` and `pageCount` in `aperia-ds5/list` cut the rows on the server or the client. `DataTable`'s footer is now `ListPager` (pass its `noun`), replacing shadcn's "0 of 6 row(s) selected." text. New pattern page: Paging.
- Docs: the Saved Views example and the report date are removed, as one app's needs rather than shared guidance; Date Range covers a dashboard's range and a list's days filter. Toolbar buttons no longer carry a muted label inside them.
- `ListToolbar` on a phone: the list's actions first, then one row of the search with Filter and Sort as icon buttons (Sort opens a menu), and under it the filters that are on as chips on one line that scrolls sideways. The Filter sheet opens on one line per filter, a tap opens that filter alone (its ways to compare as toggles, then its value), Add Filter picks a column first, and the header holds the count, Clear All, and the close button. A filter's row ends with × to remove it.
- From the 0.3.0 blind test (five fresh agents, one brief each, on Next.js 16):
  - `RelativeTime` reads the clock only in the browser, so it works in a server component and a prerendered page with no `Suspense` (Next.js 16 refused a clock read during prerender and failed the build). An unseen stand-in holds its place until then, and it now stays current while the page is open. `ago()` takes an optional time to count from.
  - `icon` on `EmptyState`, the sidebar's items, `AppSidebarNotifications` and `RecordActions` also takes an element (`icon={<InboxIcon />}`), which a server component can pass; a component (`icon={InboxIcon}`) still works. New type `IconProp`.
  - `SheetForm`'s `also` messages may leave a field out (`draft.email ? { email: "…" } : {}` now type-checks).
  - The skill's screenshot review says how to take the screenshots (headless Chrome, Dark through the system setting) and, when no browser can run, to say the review did not run and hand its checks to the user.
- **Docs in six sections** (0.3.0): Get Started, Foundations, Styles, Components, Patterns and Examples, each opening on an index of cards built from the pages' leads. Foundations now holds the rules across every screen (Accessibility, new; Layout; Content Design; States, with Loading, Empty and Missing, and Disabled With a Reason moved from Patterns), and Styles holds the visual values (Color, Typography, Border and Radius, Elevation, Motion, Icons). Every component has one home under Components, grouped by purpose: its guidance, live examples and props on one page. Pages show their sections in Overview, Guidelines and Code tabs, with an "On this page" for the tab in view. Get Started adds For Designers, For Developers and a changelog page. The skill's folders follow the same sections (`styles/` is new, and five pages moved), so links to a moved page's old path need updating. Story titles moved from "UI/" to `Components/<Group>/`, which changes their Storybook links. The Components index lists building blocks only: each pattern's components (ListToolbar, SortControl, SortableList, SheetForm, SheetDelete, ConfirmDialog, the pickers, the file pickers, MoneyInput, RelativeTime, ReasonTooltip, FieldNote, EmptyState) are on that pattern's page, in its Code tab, and Empty State's guidance sits in Foundations beside Empty and Missing. Patterns are UI patterns only: the List Page and Record Page patterns are gone (whole pages stay as Examples), and their content moved to List Toolbar, Details and History (new) and Cards and Tiles (the page of cards).
- Skill (rc.2), from Sales Portal's blind test: a missing value is an em dash (—), not `-` (UI Style Guide V4.3, p.11); phone numbers, emails and websites read as plain text in the body color, links only where tapping does something (`tel:`, `mailto:`, the website), underlined on hover.
- `npx aperia-ds5 init` (rc.2): sets an app up for coding agents (plugin settings, `CLAUDE.md`, `AGENTS.md`), adding only what is missing. The package description, README and type definitions tell agents to run it and read the skill.
- Storybook renders in Inter, the font Aperia apps set through `--font-sans`, instead of Storybook's own Nunito Sans (rc.2).
- **Font** (after rc.2): `--font-sans` defaults to Inter (`"Inter Variable", Inter`), then the system sans serif, and `body` uses it. The library loads no font file: an app that wants Inter loads it, through `next/font/google` with `variable: "--font-sans"` on `<html>`, or `@fontsource-variable/inter` imported once. An app's own `--font-sans` still wins. The old `--font-sans: var(--font-sans)` referred to itself, so an app that set nothing got the system font, never Inter.
- **Link color and focus line in Dark** (after rc.2): new token `--link` (`text-link`), primary in Light and `oklch(0.74 0.13 259.33)` (#78ABFC) in Dark, at least 4.5:1 on Dark's background, card, control, popover and muted. The Link button and badge variants and the hover color of links in Field, Item and Empty use it. Dark `--ring` is `oklch(0.65 0.16 259.33)` (#508DEF), at least 3:1 on the same fills. Primary stays `#0058cc` as a fill.
- **Named widths** (after rc.2): `--container-page-md` (48rem) and `--container-page-lg` (60rem) for a page's sections (`@min-page-md:grid-cols-4`), `--container-popover-sm` (16rem, so Sort's Ascending and Descending fit their labels) for Sort and a filter's value picker, and `--container-popover-lg` (24rem) for a wide panel such as Notifications (`w-popover-lg`).
- Button and Toggle `sm` text is `text-xs` (was `text-[0.8rem]`).
- **Toasts** (after rc.2): `Toaster` sits at the top right, and on a phone spans the top, 16px from each side. It shows three toasts at most. New `toast` from `aperia-ds5` (sonner's, with a close button on any toast that stays until it is closed; `toast.error` stays until closed by default) and `toastNotification` (a new notification in the same stack; past three, one toast reads "4 more new notifications."). Import `toast` from `aperia-ds5` instead of `sonner`.
- **Tap to explain** (after rc.2): `ReasonTooltip`, `BlockedMenuItem`, a blocked `RecordActions` button or `SheetDelete`, a disabled `IconButton`'s reason, and `RelativeTime`'s exact time open on a tap on a touch screen. A tap elsewhere closes them.
- **ConfirmDialog working state** (after rc.2): `onConfirm` may return a Promise. While it runs, the action shows a spinner beside its label, Cancel is disabled, and the dialog stays open. A rejected Promise keeps the dialog open with a red line above the buttons (`error`, "Delete Contact failed. Try again." by default). `pending` shows the same state for an action the app tracks. `SheetDelete`'s `onDelete` may return a Promise too.
- **RecordActions** (after rc.2): three actions or fewer are buttons; with four or more, the first two stay buttons and the rest, Delete included, go into More actions. Below 1024px every action folds into More actions, as before.
- **CommandDialog** (after rc.2): 576px wide from `sm`; on a phone it fills the screen.
- **Sidebar dividers** (after rc.3): the two dividers in the sidebar stop at the sidebar's padding on both sides, in line with the menu items. They ran from the left inset across the right padding to the sidebar's edge.

### Not in the library

Status colors, the amber warning alert and access-level colors stay in each app (style `Badge` and `Alert` through `className`). Sales Portal also keeps, for now: the segmented toggle-group track, read-only fields, stacked sheets, sidebar fine-tuning, destructive button colors in Dark.

### Figma

Code Connect points at "Aperia Shadcn Library (Enhanced)" (`uXivJU4N3R0LWu0mbimHWt`). Removed from the Figma library because the code has no such prop (Swap library keeps working for everything else): menu `Color=Inverted` and `Appearance=Translucent`, item `State=Hover (Translucent)`, Badge `Variant=Verified`, Alert `Variant=Warning`, Accordion `Variant=Border`, ButtonGroup `Variant`, Toggle Group `Type=Fill`, and the status-color variables.

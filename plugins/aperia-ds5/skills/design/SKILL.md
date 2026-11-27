---
name: design
description: The shared design language of Aperia's internal apps built on aperia-ds5 (shadcn/ui on Tailwind v4): its look, motion, layout patterns and UI copy, one structure for every app (the same sidebar, primary, shell and patterns), each app keeping only its logo, name, font loading, and its chart, status and avatar colors. Use whenever building, changing or reviewing any screen, component, page or style in an Aperia app, before writing the UI, and again before calling a UI change done.
---

# Aperia App Design

Every Aperia app shares one structure and one design language, built on shadcn/ui. Apps differ in their features, not
their look. This skill holds the order of work, the need → component table, and the review. The rules live on the
pages it links, and the components render the look. Where a page and a shadcn default differ, the page wins.

**Version.** This skill is written for aperia-ds5 0.3.x. First read `version` in the app's
`node_modules/aperia-ds5/package.json`. When the app has an older version, or a component this skill names, such as
`AppMain`, is not exported, tell the user to upgrade aperia-ds5 before you follow the component guidance.

## Spirit

- **Recognizably Aperia.** Every app has the same shell, patterns, and copy ([App Shell](foundations/app-shell.md)).
- **Calm and dense.** Content is the loudest thing on screen, and the primary blue marks the main action
  ([Color](foundations/color.md) 1).
- **One way to do each thing.** The same concept gets the same control, and each action has one place
  ([App Shell](foundations/app-shell.md) 6).
- **Nothing moves unexpectedly** ([Loading](foundations/loading.md) 1, [Empty States](foundations/empty-states.md) 2).
- **Say only what people need to act** ([Copy](foundations/copy.md) 5).
- **Alignment is the taste** ([Page Layout](foundations/page-layout.md) 6).

The pages hold principles, not strict laws, and [Overview](overview.md) says how binding each section is. When no page
covers a case, choose what keeps the spirit.

## What the app owns

- Its logo and product name.
- Its status, chart, and avatar colors, in a brand file modeled on [brand.example.css](assets/brand.example.css)
  ([Color](foundations/color.md), The app decides).
- Loading the Inter font ([For Developers](get-started/for-developers.md)).
- Its sidebar, `components/layout/app-sidebar.tsx`, built from the Sidebar parts ([Sidebar](components/sidebar.md)).
- Its roles and permissions, and every page's The app decides.
- The recipes it builds once from plain components, as each page's Composition shows, such as the titled card.

Everything else comes from aperia-ds5 ([Color](foundations/color.md) 3).

## Where to read

Read the pages from the app's installed copy, `node_modules/aperia-ds5/plugins/aperia-ds5/skills/design/`, so they
match the app's version. Every link here is relative to that folder.

- **A component** has one file, `components/<dir>.md`, named after its folder in aperia-ds5. It holds the lead and any
  guidance, then Usage, Examples, and Props generated from the code. A file whose guidance is on another page links it.
- **A guidance page** has Principles, The app decides, Rules, and Composition, which names the components and recipes.
- **A rule** is cited by page and number, such as Page Layout 5.
- **Values** live only in `aperia-ds5/base.css`.

[The pages](#the-pages) lists every page with its lead, and every component file.

## Order of work

1. **Check the app's CSS and font.** `aperia-ds5/base.css` comes after Tailwind, then the brand file, and nothing else
   restyles a token or a `data-slot`. The app loads Inter.
2. **Check the shell.** The app wires one shell in its layout ([App Shell](foundations/app-shell.md) 1).
3. **Find the sibling.** Find where the app already shows the same concept, such as an empty list, a delete, or a
   status, and use that pattern. If two differ, propose one and convert both.
4. **Pick the component** from the table below. For anything else, build from plain components as the owner page's
   Composition shows. When every app needs a component the library lacks, raise it on aperia-ds5.
5. **Read the component's file and its guidance page**, then place it where
   [App Shell](foundations/app-shell.md), Choosing a place, says.
6. **Write the copy** by [Copy](foundations/copy.md) and [Message Templates](foundations/copy-templates.md).
7. **Measure alignment** in the browser with `getBoundingClientRect`.
8. **Run the screenshot review and the review checklist.**

## Need → component

| Need | Use |
|---|---|
| The frame of every screen | `SidebarProvider` around the app's sidebar and [`AppMain`](components/app-shell.md), which holds one `AppPane` or several |
| The navigation down the left edge | The app's `app-sidebar.tsx`, a [`Sidebar`](components/sidebar.md) built from its parts, with `SidebarTrigger` |
| Search and Notifications | `SidebarSearch` and `SidebarNotifications`, or [`TopBarSearch`](components/top-bar.md) in the top bar, never both |
| Controls for every page, or the pages of an app with no sidebar | `TopBar` in `AppMain`'s `topBar` ([App Shell](foundations/app-shell.md) 4) |
| The account and its menu | `AppAccount`, with the email or a role [`Badge`](components/badge.md) as its `detail` |
| The pane header and the page column | `AppHeader` around `AppContent` ([Page Layout](foundations/page-layout.md)) |
| A page's title, facts, and actions | `PageHeader`, with `RecordActions` on a record's page ([Page Header](patterns/page-header.md)) |
| A list page's table | [`DataTable`](components/data-table.md), or its parts for another layout, actions on selected rows, or server paging |
| Search, filters, Sort, and actions above another list | [`ListToolbar`](components/list-toolbar.md) and [`SortControl`](components/sort-control.md) |
| A list's count and pages | [`ListPager`](components/list-pager.md) |
| Any other table | [`Table`](components/table.md), each row opening its record with `opensOnClick` |
| A row's actions | A More actions [`DropdownMenu`](components/dropdown-menu.md) ([Tables](patterns/tables.md) 3) |
| Rows people order by hand | [`SortableList`](components/sortable-list.md) |
| Adding or editing a record | [`FormSheet`](components/sheet-form.md) around `SheetForm` |
| A label with its control and messages | [`Field`](components/field.md) with `FieldLabel` ([Forms in Sheets](patterns/forms-in-sheets.md)) |
| Up to 10 options that are not records | [`Select`](components/select.md) |
| A record, or more than 10 options | [`Combobox`](components/combobox.md) |
| A yes or no | [`Checkbox`](components/checkbox.md) saved with its form, or a [`Switch`](components/switch.md) that applies at once |
| A day or a span of days | [`DatePicker`](components/date-picker.md) |
| An amount of money | [`MoneyInput`](components/money-input.md) |
| Files on a form, or a file the app reads itself | [`FilePicker`](components/file-picker.md), or [`FileDrop`](components/file-drop.md) |
| Confirming a delete | [`AlertDialog`](components/alert-dialog.md) ([Confirmations and Delete](patterns/confirmations-and-delete.md)) |
| A search or a review of many rows | [`Dialog`](components/dialog.md) |
| Something that cannot be used now | The control, disabled, inside [`ReasonTooltip`](components/reason-tooltip.md) |
| A group of items people scan or act on | [`Card`](components/card.md), with a header only when nothing else names the group (Card 6) |
| Nothing to show | The [`Empty`](components/empty.md) parts, or `NoResults` when a search or filters match nothing |
| A message about the whole page | [`Alert`](components/alert.md) |
| A record's state | [`Badge`](components/badge.md) |
| A finished action | `toast`, through one [`Toaster`](components/sonner.md) |
| A picture of a person or a record | [`Avatar`](components/avatar.md) |
| How long ago | [`RelativeTime`](components/relative-time.md) |
| Dates, times, and amounts as text | `aperia-ds5/format` |
| A page or a card that loads | [`Skeleton`](components/skeleton.md), or a [`Spinner`](components/spinner.md) in a working button |
| A chart | [`ChartContainer`](components/chart.md) from `aperia-ds5/chart` |
| An icon-only button | The Icon Button example on [`Button`](components/button.md) |

## Invariants

1. **Use the components as shipped.** Import them from `aperia-ds5` and adjust them only with `className` and their
   props. Never wrap, copy, or restyle them with `data-slot` CSS. A look that is wrong everywhere is fixed in
   aperia-ds5.
2. **Pick a token, never a value** ([Color](foundations/color.md) 2).
3. **Build each recipe once** in the app and reuse it. aperia-ds5 ships no recipes.
4. **Never rebuild a library pattern**, such as a card header, an empty state, a list toolbar, Sort, a pager, a form
   sheet, a confirmation, a picker, a money field, or "3d ago".

## Screenshot review

Run the app and take a screenshot of every screen you changed, in Light, in Dark, and 390 wide. Use Playwright or
Chrome headless (`--headless=new --screenshot=out.png --window-size=1440,1000 <url>`, adding
`--blink-settings=preferredColorScheme=0` for Dark). Check each screenshot against the review checklist, fix what
fails, and look again. If no browser can run, do not call the screen done: say that the review did not run, and list
the checklist for the user.

## Review checklist

Each line is a failure a reviewer can see. A screen is done when none of them shows.

- [ ] A sidebar, a top bar, or a pane is built inside a page ([App Shell](foundations/app-shell.md) 1).
- [ ] The pane header holds a title, a status, filters, or a button (Page Layout 8).
- [ ] A page opens without its page header, or names itself twice (Page Layout 1,
      [Page Header](patterns/page-header.md) 1).
- [ ] A card's list scrolls on its own, or a list shows more than 10 items with no View All (Page Layout 5).
- [ ] A table's first column or a list's pictures start past the card title's line (Page Layout 6).
- [ ] One action shows in two places, such as Add in the page header and the list toolbar (App Shell 6).
- [ ] The page scrolls sideways 390 wide ([Screen Sizes](foundations/screen-sizes.md) 2).
- [ ] A list has a toolbar built by hand ([List Toolbar](patterns/list-toolbar.md) 1).
- [ ] A row has an Open button, or an icon button for every action ([Table](components/table.md) 1,
      [Tables](patterns/tables.md) 3).
- [ ] A list or card with nothing in it shows bare text ([Empty States](foundations/empty-states.md) 1).
- [ ] A card draws its own header, has Show and Hide buttons, or repeats the page's or panel's title ([Card](components/card.md) 1, 2, 6).
- [ ] A card sits inside another card ([Card](components/card.md), When not to use).
- [ ] Status color sits on a tile's number, a row, or a switch ([Status](patterns/status.md) 4).
- [ ] Something differs from its neighbors by color alone ([Accessibility](foundations/accessibility.md) 1).
- [ ] A picture has a frame, or a company's picture is a circle
      ([People and Pictures](patterns/people-and-pictures.md) 1, 2).
- [ ] A record's form opens in a dialog ([Dialog](components/dialog.md) 1).
- [ ] A field turns red while people type, the save button waits for a valid form, or a refused form closes
      ([Errors and Validation](foundations/errors-and-validation.md) 1, 2, 6).
- [ ] A switch or a pick has a Save button ([Saving and Feedback](foundations/saving-and-feedback.md) 1).
- [ ] A delete runs with no confirmation, or its action is not destructive
      ([Confirmations and Delete](patterns/confirmations-and-delete.md) 1, 2).
- [ ] A disabled control gives no reason, or an action a role can never take shows disabled
      ([Disabled With a Reason](foundations/disabled-with-a-reason.md) 1, 5).
- [ ] A Select holds records or more than 10 options ([Combobox](components/combobox.md), Choosing a picker).
- [ ] An amount is shortened, such as $1.8M, or typed in a plain input
      ([Money and Numbers](foundations/money-and-numbers.md) 1, 2).
- [ ] An area has two primary buttons ([Buttons and Actions](patterns/buttons-and-actions.md) 1).
- [ ] An icon-only button has no tooltip, or a state shows as a button ([Button](components/button.md) 1, 2).
- [ ] A title or a button is not in Title Case, or a sentence is ([Copy](foundations/copy.md) 1).
- [ ] Text explains the app, has a contraction, or shows a label such as MVP (Copy 5, 9, and its Reference).
- [ ] App CSS sets a shared token or restyles a component (Color 3).
- [ ] A focus line is gone, or an action cannot be reached with the keyboard (Accessibility 2, 3).

## The pages

<!-- skill-pages:start. Generated by scripts/skill-pages.mjs from docs/design-language/site.ts and each page's lead. Edit the pages, then run the script. -->

### Get Started

- [Overview](overview.md). Aperia's design language is the shared set of foundations, patterns, components, and examples that every Aperia screen is built from.
- [For Designers](get-started/for-designers.md). Designers work from the Aperia Figma library, whose components and variables match the code in aperia-ds5.
- [For Developers](get-started/for-developers.md). Developers install aperia-ds5 in an app, import its styles once, and build every screen from its components.

### Foundations

- [Accessibility](foundations/accessibility.md). Accessibility lets people use every screen with a keyboard, a screen reader, or a touch screen, and with reduced motion turned on.

#### Layout

- [App Shell](foundations/app-shell.md). An app shell frames every screen after sign-in with a sidebar, a top bar, or both, and main content, which holds the panes.
- [Page Layout](foundations/page-layout.md). Page layout places a page's sections in the page column, the area under the pane header that scrolls.
- [Screen Sizes](foundations/screen-sizes.md). Screen sizes set where each part of a screen goes at phone, tablet, and desktop widths, so every task works on every device.

#### Visual

- [Color](foundations/color.md). Color gives each part of a screen its fill, text, border, or dim by role, in Light and in Dark.
- [Typography](foundations/typography.md). Typography sets the font, size, and weight of every heading, label, and line of text, from one scale.
- [Spacing and Sizes](foundations/spacing-and-sizes.md). Spacing and sizes put parts the same distance apart and give controls the same heights on every screen.
- [Surfaces and Elevation](foundations/surfaces-and-elevation.md). Surfaces and elevation set the fill, border, corner, and shadow of each part of a screen.
- [Motion](foundations/motion.md). Motion sets how dialogs, sheets, and the sidebar move, and how a list that changes while people type settles.
- [Icons](foundations/icons.md). Icons are line symbols from one shared set, Lucide, in code and in Figma.

#### Content Design

- [Copy](foundations/copy.md). Copy rules make every piece of text in an Aperia app read in one voice and one format, following Aperia's User Interface Style Guide V4.3.
- [Message Templates](foundations/copy-templates.md). Message templates give each message an app shows the same words every time it asks, warns, refuses, fails, succeeds, or has nothing to show.
- [Money and Numbers](foundations/money-and-numbers.md). Amounts, counts, and percentages are written one way on every screen, so people read and compare figures the same way in fields, tables, and tiles.

#### States

- [Loading](foundations/loading.md). A loading state shows the shape of a page or a card in placeholder blocks while its data arrives.
- [Saving and Feedback](foundations/saving-and-feedback.md). Saving and feedback decide when each change is saved and how the app tells people that it went through or failed.
- [Errors and Validation](foundations/errors-and-validation.md). Errors and validation tell people what went wrong, in the place they were working, so they can fix it.
- [Empty States](foundations/empty-states.md). An empty state tells people that a list, a card, or a page has nothing in it, and what they can do about it.
- [Disabled With a Reason](foundations/disabled-with-a-reason.md). A disabled control tells people why it cannot be used right now.

### Components

- Actions: [Button](components/button.md), [Button Group](components/button-group.md), [Toggle](components/toggle.md), [Toggle Group](components/toggle-group.md), [Dropdown Menu](components/dropdown-menu.md), [Context Menu](components/context-menu.md), [Menubar](components/menubar.md).
- Communication: [Alert](components/alert.md), [Badge](components/badge.md), [Toast](components/sonner.md), [Tooltip](components/tooltip.md), [Hover Card](components/hover-card.md), [Progress](components/progress.md), [Spinner](components/spinner.md), [Skeleton](components/skeleton.md), [Empty](components/empty.md), [Kbd](components/kbd.md).
- Containment: [Card](components/card.md), [Item](components/item.md), [Dialog](components/dialog.md), [Alert Dialog](components/alert-dialog.md), [Sheet](components/sheet.md), [Drawer](components/drawer.md), [Popover](components/popover.md), [Accordion](components/accordion.md), [Collapsible](components/collapsible.md), [Tabs](components/tabs.md).
- Navigation: [App Shell](components/app-shell.md), [Sidebar](components/sidebar.md), [Top Bar](components/top-bar.md), [Breadcrumb](components/breadcrumb.md), [Navigation Menu](components/navigation-menu.md), [Pagination](components/pagination.md), [Command](components/command.md).
- Selection: [Checkbox](components/checkbox.md), [Radio Group](components/radio-group.md), [Switch](components/switch.md), [Select](components/select.md), [Native Select](components/native-select.md), [Combobox](components/combobox.md), [Slider](components/slider.md), [Calendar](components/calendar.md), [Date Picker](components/date-picker.md).
- Text Inputs: [Input](components/input.md), [Input Group](components/input-group.md), [Input OTP](components/input-otp.md), [Textarea](components/textarea.md), [Field](components/field.md), [Label](components/label.md).
- Files and Media: [Avatar](components/avatar.md), [Attachment](components/attachment.md), [Carousel](components/carousel.md), [Aspect Ratio](components/aspect-ratio.md).
- Lists and Tables: [Table](components/table.md), [Data Table](components/data-table.md).
- Charts: [Chart](components/chart.md).
- Chat: [Message](components/message.md), [Bubble](components/bubble.md), [Marker](components/marker.md).
- Layout: [Separator](components/separator.md), [Scroll Area](components/scroll-area.md), [Resizable](components/resizable.md), [Direction](components/direction.md).
- Pattern components: [List Toolbar](components/list-toolbar.md), [Sort Control](components/sort-control.md), [List Pager](components/list-pager.md), [Sortable List](components/sortable-list.md), [File Drop](components/file-drop.md), [File Picker](components/file-picker.md), [Reason Tooltip](components/reason-tooltip.md), [Relative Time](components/relative-time.md), [Sheet Form](components/sheet-form.md), [Money Input](components/money-input.md).

### Patterns

#### Navigation

- [Global Search](patterns/global-search.md). Global search finds a record of any kind from one dialog that opens with ⌘K.
- [Notifications](patterns/notifications.md). Notifications tell people about changes to their records, in a panel that opens from the sidebar and in a toast for each new one.

#### Content

- [Page Header](patterns/page-header.md). A page header opens every page with its title, its key facts, and its actions.
- [Banner Alerts](patterns/banner-alerts.md). A banner alert tells people about a state of the whole page, such as a closed record or an outage, until that state ends.
- [Cards and Tiles](patterns/cards-and-tiles.md). Cards group a page's related content under titles, and tiles show the numbers people check at a glance.
- [Charts](patterns/charts.md). Charts show how numbers change over time or compare across groups.
- [Details](patterns/details.md). Details show the facts that describe one record, such as its owner, stage, phone number, and start date, as labels with their values.
- [Status](patterns/status.md). Status shows which state a record is in, such as Draft, Active, or Overdue.
- [History](patterns/history.md). History shows what happened to a record, such as a stage change, a new note, or a finished task, newest first.
- [People and Pictures](patterns/people-and-pictures.md). A picture beside a record's name tells people which person, company, product, or team the record is.

#### Lists

- [List Toolbar](patterns/list-toolbar.md). A list toolbar is the one row above a list with its search, filters, Sort, and actions.
- [Filters](patterns/filters.md). Filters let people narrow a list to the rows that match the values they set on its columns.
- [Sort](patterns/sort.md). Sort lets people put a list in the order they need, by choosing a column and a direction.
- [Paging](patterns/paging.md). Paging shows how many records a list holds and splits a long list into pages, in a footer under the list.
- [Tables](patterns/tables.md). Tables let people scan and compare records by their columns, on a list page or inside a card.
- [Selecting Rows](patterns/selecting-rows.md). Selecting rows lets people tick several records in a table and act on all of them at once, such as Export Selected or Delete Selected.
- [Reordering](patterns/reordering.md). Reordering lets people set the order of a list's rows by hand, with a grip on each row.

#### Editing

- [Buttons and Actions](patterns/buttons-and-actions.md). Each action sits in a set place and takes a set button type, so people find the same action in the same place everywhere.
- [Forms in Sheets](patterns/forms-in-sheets.md). A form in a sheet adds or edits a record without leaving the page.
- [Confirmations and Delete](patterns/confirmations-and-delete.md). A confirmation asks people to approve a change that cannot be undone, such as deleting a record, before the app makes it.
- [Files and Images](patterns/files-and-images.md). Files and images let people attach files to a record and set its logo or picture, by dropping or choosing them.

### Examples

#### Apps

- [Titan and Sales Portal](examples/titan-and-sales-portal.md). This example shows what aperia-ds5 changes in two Aperia apps, Titan and Sales Portal, on three screens of each.

<!-- skill-pages:end -->

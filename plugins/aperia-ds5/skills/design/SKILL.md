---
name: design
description: The shared design language of Aperia's internal apps built on aperia-ds5 (shadcn/ui on Tailwind v4): its look, motion, layout patterns and UI copy, one structure for every app (the same sidebar, primary, shell and patterns), each app keeping only its logo, name, font loading, and its chart, status and avatar colors. Use whenever building, changing or reviewing any screen, component, page or style in an Aperia app, before writing the UI, and again before calling a UI change done.
---

# Aperia App Design

Every Aperia app shares one structure and one design language, built on shadcn/ui. Apps differ in their features, not their look. This skill holds the order of work, the need → component table, and the review. The rules live on the design pages, which come with the installed aperia-ds5, and the components render the look. Where a page and a shadcn default differ, the page wins.

## Read the pages

The pages are Markdown, and the aperia-ds5 package ships the pages of its own version, so they describe the components the app has installed.

1. Read the index, `node_modules/aperia-ds5/dist/docs/llms.txt`, first. It lists every page with a one-line description, and its line `aperia-ds5 version: <version>` names the version the pages describe.
2. Read only the pages the task needs. Each page sits beside the index at the path its entry links, such as `node_modules/aperia-ds5/dist/docs/llms/components/button.md`.
3. Follow a page's links as you need them. Pages link to each other by relative path, which resolves against the page's own file, so `../patterns/paging.md` in `llms/components/list-pager.md` is `llms/patterns/paging.md`.

This skill links each page by its URL on the docs site, and a page's path after `/llms/` is the same path under `node_modules/aperia-ds5/dist/docs/llms/`, so read the installed copy of each page it links.

Read each page whole. Never work from a summary of a page with Rules, Behavior, or Reference, because a summary drops rules.

**When the installed copy is missing**, as on an older version of aperia-ds5, read the pages from the docs site instead, in the same order, `https://aperia-ds5.vercel.app/llms.txt` first and then the pages the task needs. `https://aperia-ds5.vercel.app/llms-full.txt` holds every page in one file, and it is large, so fetch it only when your context can hold it. With a shell, fetch a page with `curl -sL <url>`. With only a web-fetch tool, ask the tool for the page's full text, word for word. The site describes the last release, so compare its index's version with `version` in the app's `node_modules/aperia-ds5/package.json`. When the app's version is older, a page may name a component or a prop the app does not have yet, so check what exists in the installed types, `node_modules/aperia-ds5/dist/*.d.ts`, and tell the user to upgrade aperia-ds5 before you follow guidance that depends on something missing. When the app's version is newer, such as a beta, read the Unreleased section of `node_modules/aperia-ds5/CHANGELOG.md` before you follow a page that it says has changed.

**Preview.** A page whose entry ends with "Preview." is not reviewed yet, and its guidance may still change. Follow it, and where two pages disagree, follow the one that is not marked Preview. A page whose entry ends with "Preview, usage only." has no written guidance: use that component as its usage and props show, and invent no rules for it.

**When neither the installed copy nor the site can be read**, tell the user that the design pages could not be read, and do not guess their rules. The installed types and components still show how to use each component.

## Purpose

The design language serves Aperia's enterprise apps in finance and AI, where users work in dense, information-heavy screens. It makes complex information easier to digest without taking away any of its value or making the work slower or harder. Every Aperia app shares the same interaction patterns, element placement, and expectations: a person who knows one app finds the search, the filters, and a record's actions in the same places in the next one. The pages are guardrails with good and bad examples, not a cage. Each app keeps room for its own use cases, which each page names under The app decides.

## Spirit

- **Recognizably Aperia.** Every app has the same shell, patterns, and copy ([App Shell](https://aperia-ds5.vercel.app/llms/foundations/app-shell.md)).
- **Calm and dense.** Content is the loudest thing on screen, and the primary blue marks the main action ([Color](https://aperia-ds5.vercel.app/llms/foundations/color.md)).
- **One way to do each thing.** The same concept gets the same control, and each action and control has one place ([App Shell](https://aperia-ds5.vercel.app/llms/foundations/app-shell.md)).
- **Nothing moves unexpectedly** ([Loading](https://aperia-ds5.vercel.app/llms/foundations/loading.md), [Empty States](https://aperia-ds5.vercel.app/llms/foundations/empty-states.md)).
- **Say only what users need to act** ([Copy](https://aperia-ds5.vercel.app/llms/foundations/copy.md)).
- **Alignment is the taste** ([Spacing and Sizes](https://aperia-ds5.vercel.app/llms/foundations/spacing-and-sizes.md)).

The pages hold principles, not strict laws, and [How binding each section is](#how-binding-each-section-is) says which sections an app must follow. When no page covers a case, follow the steps on [Overview](https://aperia-ds5.vercel.app/llms/overview.md), and say in the change which page the choice came from.

## What the app owns

- Its logo and product name.
- Its status and chart colors, in the app's own CSS imported after `aperia-ds5/base.css`, and its avatar colors ([Color](https://aperia-ds5.vercel.app/llms/foundations/color.md)).
- Loading the Inter font ([For Developers](https://aperia-ds5.vercel.app/llms/get-started/for-developers.md)).
- Its sidebar, `components/layout/app-sidebar.tsx`, built from the Sidebar parts ([Sidebar](https://aperia-ds5.vercel.app/llms/components/sidebar.md)).
- Its roles and permissions, and every page's The app decides.
- The recipes it builds once from plain components, as each page's Composition shows, such as the titled card.

Everything else comes from aperia-ds5 ([Color](https://aperia-ds5.vercel.app/llms/foundations/color.md)).

## How the pages are built

- **A component** has one page, `components/<dir>.md`, named after its folder in aperia-ds5, such as [Button](https://aperia-ds5.vercel.app/llms/components/button.md). It holds the lead and any guidance, then Usage, Examples, and Props generated from the code. A component whose guidance is on a pattern page links that page.
- **A rule** lives on one page, and other pages link to it. When a line here links a page, read that page's Rules.
- **Values**, such as colors, border radius, shadows, and timings, live only in `aperia-ds5/base.css`.

### A page's sections

A page opens with its title and a lead, then has only the sections it has something to say in, in this order:

| Section | What it holds |
|---|---|
| When to use | When a component is the right choice, then real cases of it |
| When not to use | What separates each close alternative from the component, with a link to it |
| Principles | What every Aperia app shares: a decision in bold, then what it protects for users |
| Behavior | What the component does by itself, in its layout and sizing, in how users work it, and in each state |
| The app decides | What each app chooses for itself, such as which pages its sidebar lists |
| Options | Every variant and size of a component, with what each is for |
| Choosing a … | Which option fits which case, with the reason |
| Rules | The mistakes to avoid, each with a reason when readers would ask why, and a Do and a Don't |
| Reference | Tables to look things up in, such as the words of each message |
| Composition | Which components and recipes to use and how they combine |

### How binding each section is

- Principles and Rules make an app recognizably Aperia. Every app follows them.
- Behavior is what the library does, the same in every app.
- When to use and When not to use say where a component fits. A bullet of When not to use names the component that fits instead.
- Options says what each option is for. A row of a "Choosing a …" table is the default.
- Reference is as binding as Rules.
- The app decides belongs to the app.

## Order of work

1. **Read the index**, as [Read the pages](#read-the-pages) says.
2. **Check the app's CSS and font.** `aperia-ds5/base.css` comes after Tailwind, then the app's own CSS, and nothing else restyles a token or a `data-slot`. The app loads Inter.
3. **Check the shell.** The app wires one shell in its layout ([App Shell](https://aperia-ds5.vercel.app/llms/foundations/app-shell.md)).
4. **Find the sibling.** Find where the app already shows the same concept, such as an empty list, a delete, or a status, and use that pattern. If two differ, propose one and convert both.
5. **Pick the component** from the table below. For anything else, build from plain components as the owner page's Composition shows. When every app needs a component the library lacks, raise it on aperia-ds5.
6. **Read the component's page and its guidance page**, then place it where [App Shell](https://aperia-ds5.vercel.app/llms/foundations/app-shell.md) says.
7. **Write the copy** by [Copy](https://aperia-ds5.vercel.app/llms/foundations/copy.md) and [Message Templates](https://aperia-ds5.vercel.app/llms/foundations/copy-templates.md). Read the screen first: learn what the element does, who sees it, and what happens after, such as what a button saves ("Save Changes" for an edit, "Add Contact" for a new record), never naming it from another form's text alone. Then take the words from the message's template or the element's row under By element, then apply the mechanics: punctuation, abbreviations, dates, money, phone numbers, and plurals.
8. **Measure alignment** in the browser with `getBoundingClientRect`.
9. **Run the screenshot review and the review checklist.**

## Need → component

| Need | Use |
|---|---|
| The frame of every screen | `SidebarProvider` around the app's sidebar and [`AppMain`](https://aperia-ds5.vercel.app/llms/components/app-shell.md), which holds one `AppPane` or several |
| The navigation down the left edge | The app's `app-sidebar.tsx`, a [`Sidebar`](https://aperia-ds5.vercel.app/llms/components/sidebar.md) built from its parts, with `SidebarTrigger` |
| Search and Notifications | `SidebarSearch` and `SidebarNotifications`, or [`TopBarSearch`](https://aperia-ds5.vercel.app/llms/components/top-bar.md) in the top bar, never both |
| The app-wide search | A [`CommandDialog`](https://aperia-ds5.vercel.app/llms/components/command.md) ([Global Search](https://aperia-ds5.vercel.app/llms/patterns/global-search.md)) |
| Controls for every page, or the pages of an app with no sidebar | `TopBar` in `AppMain`'s `topBar` ([App Shell](https://aperia-ds5.vercel.app/llms/foundations/app-shell.md)) |
| The account and its menu | The account recipe on [Sidebar](https://aperia-ds5.vercel.app/llms/components/sidebar.md): `SidebarMenuButton size="lg"` with an `Avatar`, the name, and one line of text (the email or the role), in a `DropdownMenu` |
| The page column, and a pane header for the app's own needs | `AppPaneContent` in `AppPane`; `AppPaneHeader` above it only when the app needs one, such as a breadcrumb from the `Breadcrumb` parts in `AppPaneHeaderContent` ([Page Layout](https://aperia-ds5.vercel.app/llms/foundations/page-layout.md)) |
| A page's title, facts, and actions | `PageHeader`, with `RecordActions` on a record's page ([Page Header](https://aperia-ds5.vercel.app/llms/patterns/page-header.md)) |
| A list page's table | [`DataTable`](https://aperia-ds5.vercel.app/llms/components/data-table.md), or its parts for another layout, actions on selected rows, or server paging |
| Search, filters, Sort, and actions above another list | [`ListToolbar`](https://aperia-ds5.vercel.app/llms/components/list-toolbar.md) and [`SortControl`](https://aperia-ds5.vercel.app/llms/components/sort-control.md) |
| A list's count and pages | [`ListPager`](https://aperia-ds5.vercel.app/llms/components/list-pager.md) |
| Any other table | [`Table`](https://aperia-ds5.vercel.app/llms/components/table.md), with the record's name in a `RecordLink` |
| A row's actions | A More Actions [`DropdownMenu`](https://aperia-ds5.vercel.app/llms/components/dropdown-menu.md) ([Data Table](https://aperia-ds5.vercel.app/llms/components/data-table.md)) |
| Rows users order by hand | [`SortableList`](https://aperia-ds5.vercel.app/llms/components/sortable-list.md) |
| Adding or editing a record | [`SheetForm`](https://aperia-ds5.vercel.app/llms/components/sheet-form.md) in a `Sheet` |
| A label with its control and messages | [`Field`](https://aperia-ds5.vercel.app/llms/components/field.md) with `FieldLabel` ([Forms in Sheets](https://aperia-ds5.vercel.app/llms/patterns/forms-in-sheets.md)) |
| Up to 10 options that are not records | [`Select`](https://aperia-ds5.vercel.app/llms/components/select.md) |
| A record, or more than 10 options | [`Combobox`](https://aperia-ds5.vercel.app/llms/components/combobox.md) |
| A yes or no | [`Checkbox`](https://aperia-ds5.vercel.app/llms/components/checkbox.md) saved with its form, or a [`Switch`](https://aperia-ds5.vercel.app/llms/components/switch.md) that applies at once |
| A day or a span of days | [`DatePicker`](https://aperia-ds5.vercel.app/llms/components/date-picker.md) |
| An amount of money | [`MoneyInput`](https://aperia-ds5.vercel.app/llms/components/money-input.md) |
| Files on a form, or a file the app reads itself | [`FilePicker`](https://aperia-ds5.vercel.app/llms/components/file-picker.md), or [`FileDrop`](https://aperia-ds5.vercel.app/llms/components/file-drop.md) |
| Confirming a delete | [`AlertDialog`](https://aperia-ds5.vercel.app/llms/components/alert-dialog.md) ([Confirmations and Delete](https://aperia-ds5.vercel.app/llms/patterns/confirmations-and-delete.md)) |
| A task users work through over the page, such as a review of many rows or a step with a few fields | [`Dialog`](https://aperia-ds5.vercel.app/llms/components/dialog.md) |
| Something that cannot be used now | The control, disabled, inside [`ReasonTooltip`](https://aperia-ds5.vercel.app/llms/components/reason-tooltip.md) |
| A group of items users scan or act on | [`Card`](https://aperia-ds5.vercel.app/llms/components/card.md), with a header only when nothing else names the group |
| Nothing to show | The [`Empty`](https://aperia-ds5.vercel.app/llms/components/empty.md) parts, or `NoResults` when a search or filters match nothing |
| A message about the page or form users work in | [`Alert`](https://aperia-ds5.vercel.app/llms/components/alert.md) |
| A record's state | [`Badge`](https://aperia-ds5.vercel.app/llms/components/badge.md) |
| A finished action | `toast`, through one [`Toaster`](https://aperia-ds5.vercel.app/llms/components/sonner.md) |
| A picture of a person or a record | [`Avatar`](https://aperia-ds5.vercel.app/llms/components/avatar.md) |
| Dates, times, and amounts as text | `aperia-ds5/format` |
| A page or a card that loads | [`Skeleton`](https://aperia-ds5.vercel.app/llms/components/skeleton.md), or a [`Spinner`](https://aperia-ds5.vercel.app/llms/components/spinner.md) in a working button |
| A chart | [`ChartContainer`](https://aperia-ds5.vercel.app/llms/components/chart.md) from `aperia-ds5/chart` |
| An icon-only button | The Icon Button example on [`Button`](https://aperia-ds5.vercel.app/llms/components/button.md) |

## Invariants

1. **Use the components as shipped.** Import them from `aperia-ds5` and adjust them only with `className` and their props. Never wrap, copy, or restyle them with `data-slot` CSS. A look that is wrong everywhere is fixed in aperia-ds5.
2. **Pick a token, never a value** ([Color](https://aperia-ds5.vercel.app/llms/foundations/color.md)).
3. **Build each recipe once** in the app and reuse it. aperia-ds5 ships no recipes.
4. **Never rebuild a library pattern**, such as a card header, an empty state, a list toolbar, Sort, a pager, a form sheet, a confirmation, a picker, a money field, or "3d ago".
5. **Do not clip a wrapper that holds surfaces,** so their borders and shadows show. In code, put no `overflow-hidden` on a wrapper around cards or tables, and pad a wrapper that must scroll by the shadow's reach, such as `p-1`. In Figma, turn off Clip content on such frames. A surface that clips its own content, such as a table inside its card, is fine.

## Screenshot review

Run the app and take a screenshot of every screen you changed, in Light, in Dark, and on a phone: 390px wide with touch emulated. Sizes key on the pointer, not the width, so a 390 window with a mouse still shows desktop sizes. Use Playwright, with `hasTouch: true` and `isMobile: true` in the phone's context, or Chrome headless (`--headless=new --screenshot=out.png --window-size=1440,1000 <url>`, adding `--blink-settings=preferredColorScheme=0` for Dark), which emulates no touch. Check each screenshot against the review checklist, fix what fails, and look again. If no browser can run, do not call the screen done: say that the review did not run, and list the checklist for the user.

## Review checklist

Each line is a failure a reviewer can see. A screen is done when none of them shows.

- [ ] A sidebar, a top bar, or a pane is built inside a page ([App Shell](https://aperia-ds5.vercel.app/llms/foundations/app-shell.md)).
- [ ] The pane header holds a title, a status, filters, or a button ([Page Layout](https://aperia-ds5.vercel.app/llms/foundations/page-layout.md)).
- [ ] A page opens without its page header, or names itself twice ([Page Layout](https://aperia-ds5.vercel.app/llms/foundations/page-layout.md), [Page Header](https://aperia-ds5.vercel.app/llms/patterns/page-header.md)).
- [ ] A card's list scrolls on its own, or a list shows more than 10 items with no View All ([Page Layout](https://aperia-ds5.vercel.app/llms/foundations/page-layout.md)).
- [ ] A table or a list in a card stops short of the card's edges, or a list's text starts past the card title's line ([Card](https://aperia-ds5.vercel.app/llms/components/card.md)).
- [ ] One action shows in two places, such as Add in the page header and the list toolbar ([App Shell](https://aperia-ds5.vercel.app/llms/foundations/app-shell.md)).
- [ ] The page scrolls sideways 390px wide ([Screen Sizes](https://aperia-ds5.vercel.app/llms/foundations/screen-sizes.md)).
- [ ] On a touch screen, a control the app built looks under 36px, takes taps on less than 40px, or sits less than 4px from the next one. Touch sizes follow the device's main pointer (`pointer: coarse`), so review with a coarse pointer emulated, not only a narrow window ([Accessibility](https://aperia-ds5.vercel.app/llms/foundations/accessibility.md)).
- [ ] A list has a toolbar built by hand ([List Toolbar](https://aperia-ds5.vercel.app/llms/patterns/list-toolbar.md)).
- [ ] A row has an Open button, or an icon button for every action ([Data Table](https://aperia-ds5.vercel.app/llms/components/data-table.md)).
- [ ] A row opens on a click, a record's name is plain text, or something users can click in a cell is not in the Link color ([Data Table](https://aperia-ds5.vercel.app/llms/components/data-table.md)).
- [ ] A list or card with nothing in it shows bare text ([Empty States](https://aperia-ds5.vercel.app/llms/foundations/empty-states.md)).
- [ ] A card draws its own header, has Show and Hide buttons, or repeats the page's or panel's title ([Card](https://aperia-ds5.vercel.app/llms/components/card.md)).
- [ ] A card sits inside another card ([Card](https://aperia-ds5.vercel.app/llms/components/card.md)).
- [ ] Status color sits on a card, a row, a tile's number, or a switch ([Status](https://aperia-ds5.vercel.app/llms/patterns/status.md)).
- [ ] Something differs from its neighbors by color alone ([Accessibility](https://aperia-ds5.vercel.app/llms/foundations/accessibility.md)).
- [ ] A picture has a frame, or a company's picture is a circle ([Avatar](https://aperia-ds5.vercel.app/llms/components/avatar.md)).
- [ ] A record's form opens in a dialog instead of a sheet ([Forms in Sheets](https://aperia-ds5.vercel.app/llms/patterns/forms-in-sheets.md)).
- [ ] A field turns red while users type, the save button waits for a valid form, or a refused form closes ([Errors and Validation](https://aperia-ds5.vercel.app/llms/foundations/errors-and-validation.md)).
- [ ] A switch or a pick has a Save button ([Saving and Feedback](https://aperia-ds5.vercel.app/llms/foundations/saving-and-feedback.md)).
- [ ] A delete runs with no confirmation, or its action is not destructive ([Confirmations and Delete](https://aperia-ds5.vercel.app/llms/patterns/confirmations-and-delete.md)).
- [ ] A disabled control gives no reason, or an action a role can never take shows disabled ([Disabled With a Reason](https://aperia-ds5.vercel.app/llms/foundations/disabled-with-a-reason.md)).
- [ ] A Select holds records or more than 10 options ([Select](https://aperia-ds5.vercel.app/llms/components/select.md)).
- [ ] An amount is shortened, such as $1.8M, or typed in a plain input ([Money and Numbers](https://aperia-ds5.vercel.app/llms/foundations/money-and-numbers.md)).
- [ ] An area has two primary buttons ([Button](https://aperia-ds5.vercel.app/llms/components/button.md)).
- [ ] An icon-only button has no tooltip, or a state shows as a button ([Button](https://aperia-ds5.vercel.app/llms/components/button.md)).
- [ ] A title or a button is not in Title Case, or a sentence is ([Copy](https://aperia-ds5.vercel.app/llms/foundations/copy.md)).
- [ ] Text explains the app, has a contraction, or shows a label such as MVP ([Copy](https://aperia-ds5.vercel.app/llms/foundations/copy.md)).
- [ ] A control is hand-built where a library component exists, or a library component's size or type is overridden with `className` instead of its `size` prop ([For Developers](https://aperia-ds5.vercel.app/llms/get-started/for-developers.md)).
- [ ] App CSS sets a shared token or restyles a component ([Color](https://aperia-ds5.vercel.app/llms/foundations/color.md)).
- [ ] A focus line is gone, or an action cannot be reached with the keyboard ([Accessibility](https://aperia-ds5.vercel.app/llms/foundations/accessibility.md)).

# Page Header

A page header tells users which page they are on and puts the page's key facts and actions within reach.

## Principles

- **The page names itself first.** The title leads the header, with a record's picture and subtitle, when it has them, around it, so users know at a glance where they are.
- **A record's key facts sit under its title.** A row of properties, each a small label over its value, gives users the facts before they scroll.
- **Actions end the title's line.** A control that changes the whole page comes first, then the page's actions with its primary action last, then a record's actions, so users find them in the same place on every page.

## Behavior

### Layout and sizing

- The title stays on one line and ends in "…" when it is too long. It takes the width the picture and the buttons leave. See the long-text rule on [Screen Sizes](../foundations/screen-sizes.md).
- Below 640px wide, as on a phone, the page's actions leave the title's line and share a row under it, each the same width, in the same order with the primary action last. The record's More Actions button stays on the title's line, and the properties sit in two columns.
- From the desktop width up, a record shows up to three actions as buttons. With four or more, the first two stay buttons and the other actions go into More Actions.
- Below the desktop width, which includes a tablet and a phone, every record action goes into More Actions.

### Interaction

- The More Actions menu lists Edit first, then the record's other actions. A divider sets apart the actions that end the record's work, then Delete last.
- Escape closes the menu and puts focus back on More Actions.
- A blocked action keeps its place, as a button or in the menu, and gives its reason. Choosing a blocked item does nothing, and the menu stays open. See [Disabled With a Reason](../foundations/disabled-with-a-reason.md).
- A screen reader hears the title as the page's heading.

## The app decides

- Which parts a page's header has.
- Which actions a page has, and which one is primary.
- Whether a control changes the whole page, such as a date range on a dashboard.
- Which properties a record shows, and in which order.
- Which facts the subtitle holds after the record's kind and number.
- Which actions a record has besides Edit and Delete.

## Rules

### Name the page once

Write the page's name only in its page header's title, which also fills the last crumb of the breadcrumb. See [Page Layout](../foundations/page-layout.md) for the breadcrumb. A page may skip the page header when its content already shows the record's name as a heading, and its breadcrumb still ends with that name.

- **Do:** Put the page's name in the title, such as "Prospects" on the list.
- **Don't:** Repeat the name as a heading in the pane header, at the top of the first card, or beside the title.

### Keep the header to the page's name, actions, and facts

Put tiles, toolbars, tabs, and cards after the page header. A list's filters go in its [list toolbar](list-toolbar.md). A control that changes everything the page shows, such as a date range, sits among the header's actions, before the buttons. See the rule on giving each action one place on [App Shell](../foundations/app-shell.md).

- **Do:** Put a control that changes the whole page among the header's actions, such as a date range.
- **Don't:** Put a filter for one list in the header, such as a stage filter over a list of prospects.

### Start a record's subtitle with its kind and number

Write the record's kind and its number first, then the record it belongs to. Users then know what they are looking at and where it sits.

- **Do:** Write the kind with the number, such as "Opportunity #659".
- **Don't:** Show the number alone, such as "#659".

## Composition

- [`PageHeader`](../components/app-shell.md) is the page header. Its props cover most pages. A header the props cannot describe, such as a subtitle built in the app's own component, is written with its parts instead. They go in the order the header shows them, which is `PageHeaderMedia`, `PageHeaderTitle`, `PageHeaderSubtitle`, `PageHeaderActions`, `PageHeaderMenu`, and `PageHeaderProperties` holding `PageProperty` items. A header takes its props or its parts, never both. A record that sits under another record sets its `parents`, so the breadcrumb shows the parent record's page.
- A page that names its record in its content renders `PageCrumb` in place of `PageHeader`.
- `media` takes an [`Avatar`](../components/avatar.md) of size `xl`, in the shape that Avatar's rule on circles and squares gives.
- `actions` holds buttons in the order that [Button](../components/button.md) sets for a row of buttons, after a control that changes the whole page, such as a [`DatePicker`](../components/date-picker.md) with `mode="range"`.
- `menu` takes `RecordActions`, which sets Edit with `onEdit`, the record's other actions with `actions`, and Delete with `onDelete`. A false item in `actions` is left out. An action blocked on this record keeps its place and gives its reason, through `deleteBlocked` or an action's `blocked`. An action that the person's role can never take is left out. See [Disabled With a Reason](../foundations/disabled-with-a-reason.md).
- Delete asks for a confirmation before it removes the record. See [Confirmations and Delete](confirmations-and-delete.md).
- Users go in the subtitle or in a property as a group of avatars. See [Avatar](../components/avatar.md).

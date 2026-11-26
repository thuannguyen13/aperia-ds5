# Page Header

A page header opens every page with its title, its key facts, and its actions. See [Page Layout](../foundations/page-layout.md) for the breadcrumb that its title fills.

## Principles

- A page header's title is a heading, with an optional picture before it and a subtitle under it.
- A row of properties, each a label over its value, sits under the title.
- A record's subtitle shows its parent record after its kind and number, then stacks of pictures such as its products and sales reps.
- Actions sit at the end of the title's line, with the page's primary action last.
- A record's actions follow the page's actions. On a phone, every record action sits in one More actions (…) menu.

## The app decides

- Which parts a page's header has.
- Which actions a page has, and which one is primary.
- Which properties a record shows, and in which order.

## Rules

### 1. Name the page once

Write the page's name only in its page header's title. A page may skip the page header when its content already shows the record's name as a heading, and its breadcrumb still ends with that name.

- **Don't:** Put the title in the pane header and again on the page, or repeat it on the first card.

### 2. Keep the header to the page's name, actions, and facts

Put tiles, toolbars, tabs, and cards after the page header. A list's filters and actions go in its [list toolbar](list-toolbar.md), never in the header's actions. A dashboard's date range is a control on its own row under the header.

- **Don't:** Put a filter in the header, such as a label over a field.

### 3. Lead a record's subtitle with its kind and number

Write it as "Opportunity #659", so people know what they are looking at.

- **Don't:** Write "Opportunity #659" in a table's column. Write "659".

## Composition

- [`PageHeader`](../components/app-shell.md) is the page header. A record that sits under another record sets its `parents`, so the breadcrumb shows the parent record's page.
- A page that names its record in its content renders `PageCrumb` in place of `PageHeader`.
- `media` takes an [`Avatar`](../components/avatar.md) of size `xl`. See [People and Pictures](people-and-pictures.md) for its shape.
- `actions` holds buttons in the order of [Buttons and Actions](buttons-and-actions.md).
- `menu` takes `RecordActions`. An action blocked on this record keeps its place and gives its reason, through `deleteBlocked` or an action's `blocked`. An action that the person's role can never take is left out. See [Disabled With a Reason](../foundations/disabled-with-a-reason.md).
- People go in the subtitle or in a property as the people stack. See [People and Pictures](people-and-pictures.md).

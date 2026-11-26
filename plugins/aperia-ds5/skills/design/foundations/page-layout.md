# Page Layout

Page layout places a page's sections in the page column, the area under the pane header that scrolls. See
[App Shell](app-shell.md) for the zones around the pane that holds the page.

## Principles

- The pane header shows where people are. Its breadcrumb starts with the page's section and ends with the page's title.
- The breadcrumb follows where a page sits, not how people reached it. A record that belongs to another record shows
  the parent record's page in its trail.
- A page's sections stack in the page column in the order of the page's work, with the same space between each pair.
- The page column is centered and narrows with the window. On a phone, every page has one column.

## The app decides

- Which sections a page has after its page header, such as a row of tiles, a list toolbar, a table, or cards.
- Which layout each page uses. The layouts under Choosing a layout are recommended, not required.
- Which controls belong to the whole pane, at the end of the pane header.

## Choosing a layout

Any layout may start with a row of tiles under the page header, for numbers that people check at a glance.

| Layout | Fits |
|---|---|
| One column, centered | Most pages, such as a list page or a settings page |
| Main column and side column | A record's page with related records or people, such as Contacts |
| Full width | A board, or a table wider than the centered column |

See [Cards and Tiles](../patterns/cards-and-tiles.md) for the order of the cards in each column.

## Rules

### 1. Start every page with its page header

A page's first section is its page header, which holds the page's title, so people see which page they are on before
anything else. See [Page Header](../patterns/page-header.md) 1 for the one case where a page may skip it.

- **Do:** Put the page header above a board's toolbar, so the board has its title.
- **Don't:** Open a page with a toolbar, tiles, or a card, or leave a page without a title.

### 4. Put the page's own work in the main column

The main column holds the page's own content and its work. The side column holds related records and people, so people
read the work first and find the context beside it.

- **Do:** Put Details and Tasks in the main column and Contacts in the side column.
- **Don't:** Add a side column for cards that are the page's own work.

### 5. Keep one scroll

The page scrolls as one, so the mouse wheel always moves the page. A part with a scroll of its own catches the wheel.

- **Do:** Show a long list's latest entries, and open every entry in a sheet with View All.
- **Don't:** Put a box on the page that scrolls on its own.

### 6. Put content on its title's line

Everything in a card starts on the line where the card's title starts, so edges line up down the page. A row that
highlights under the pointer keeps its text on the line, and its highlight reaches past it. An indent past the line
shows a hierarchy and nothing else.

- **Do:** Indent a reply under its comment, or a field under the checkbox that reveals it.
- **Don't:** Let a part's own padding push a table's first column or a list's pictures a few pixels past the title.

### 8. Keep a page's own content out of the pane header

A page's title, status, filters, and actions stay on the page, so the pane header shows only where people are and looks
the same from page to page.

- **Do:** Show "Prospects / Northwind Payments" in the pane header.
- **Don't:** Put a page's title, status chips, filters, or buttons in the pane header.

## Composition

- `AppHeader` is the pane header, and `AppContent` inside it is the page column. Each section of a page is a direct
  child of `AppContent`, with no margin of its own.
- `PageHeader` is the first section, and its title fills the last crumb of the breadcrumb.
- `FullWidth` anywhere in a page gives the page the full width beside the sidebar.
- A row of tiles or a side column is a grid laid out by the page column's width, not the window's. See
  [Screen Sizes](screen-sizes.md) for the widths.

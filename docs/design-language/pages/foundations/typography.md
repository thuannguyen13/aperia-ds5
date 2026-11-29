# Typography

Typography gives every line of text one scale, so people can tell at a glance what is a heading, a value, or a hint.

## Principles

- Most text is SM, so a table, a form, or a card fits many rows on one screen.
- A screen reads from the largest text down, from the page title to each card's title, then the values, then their labels and hints.
- Text is set in Inter on every screen, so every Aperia app reads the same.

## Options

### Sizes

| Size | Step | For |
|---|---|---|
| `text-xs` | XS | Text beside or under other text, such as a tile's label, a timestamp, or a badge |
| `text-sm` | SM | Most text, such as sentences, values, table cells, labels, and buttons |
| `text-base` | Base | The title of a card, a sheet, or a dialog |
| `text-2xl` | 2XL | The page title and a tile's figure |
| `text-lg`, `text-xl` | LG, XL | No use on an Aperia screen |
| `text-3xl` to `text-9xl` | 3XL to 9XL | No use on an Aperia screen |

### Weights

| Weight | Name | For |
|---|---|---|
| `font-normal` | Regular | Text people read, such as sentences, values, and table cells |
| `font-medium` | Medium | Labels, controls, and names, such as a field's label, a button, and a record's name in a row |
| `font-semibold` | Semibold | Titles and figures, such as a card's title and a tile's number |
| `font-bold` | Bold | The initials in the app's own logo |

### Line heights

| Line height | With | For |
|---|---|---|
| Each size's own | Every size | One line, or a short wrap, such as a title, a label, a cell, or help text |
| `leading-5` | `text-xs` | A paragraph of small text, such as a note cut to three lines in a card |
| `leading-6` | `text-sm` | A paragraph people read in full, such as an opened note or an email |

### Figures

| Figures | Digits | For |
|---|---|---|
| `tabular-nums` | All one width | Numbers that line up in a column or change in place, such as amounts, counts, and a slider's value |
| The font's own | Each its own width | A number inside a sentence, such as "Due in 3 days" |

### Text styles

| Style | Classes | For |
|---|---|---|
| Page title | `text-2xl` `font-semibold` | The title in the page header |
| Figure | `text-2xl` `font-semibold` `tabular-nums` | The number in a tile |
| Card title | `text-base` `font-semibold` | A card's title, and a section's heading on the page |
| Panel title | `text-base` `font-medium` | The title of a sheet or a dialog, and the breadcrumb |
| Subheading | `text-sm` `font-semibold` | A heading inside a card, and a small card's title |
| Body | `text-sm` | Sentences, values, and table cells |
| Label | `text-sm` `font-medium` | A field's label, a table heading, a button, a tab, and a record's name in a row |
| Description | `text-sm` `text-muted-foreground` | A description under a title, help text under a field, and a detail row's label |
| Caption | `text-xs` `text-muted-foreground` | A tile's label and hint, a fact's label, a timestamp, and a line under a name in a table |
| Small label | `text-xs` `font-medium` | A badge, a keyboard shortcut, and a group's heading in a menu or a table |

## Choosing a text style

| Rule | Why |
|---|---|
| Use the Card title for a section's heading on the page, such as Users above a settings table. | A section on the page sits at a card's level, so it reads as one. |
| Use the Subheading for a heading inside a card, such as each block of a details card. | A heading as large as the card's title reads as a second card. |
| Use the Label for a record's name in a table row or a list's item, and the Body for the other cells. | People find a row by scanning down its names. |
| Use the Caption for a second line under a name in a table cell, such as a contact's title. | The row stays short, and the name stays first. |
| Use the Caption for a fact's label over its value, and the Description for a detail row's label beside its value. | Over a value, a small label adds little height. Beside a value, a label of the same size keeps one line. |
| Use the Description for help text under a field or above a form's section. | People must read help text whole, so it stays at the body's size. |
| Use `leading-6` for a paragraph of `text-sm` people read in full, and `leading-5` for a note in `text-xs` cut to three lines. | A size's own line height packs several lines too tightly to read. |

## Rules

### Use only the steps and weights an Aperia app uses

Set every piece of text in one of the text styles. A need they do not cover is a proposal for this page, not a size set in one place.

- **Do:** Set a label in SM and Medium, as a button's or a tab's label is.
- **Don't:** Set a label in LG or Bold, or write a size outside the scale, such as an arbitrary pixel size in a class.

### Keep the page title the largest heading

Head a section, a tab's content, or a part of a sheet in the Card title or a smaller style. A second heading as large as the page title reads as a second page.

- **Do:** Give a section under the page title the Card title style, such as Activity.
- **Don't:** Give a tab or a section its own title in `text-2xl`.

### Emphasize names, never phrases

In a sentence, such as a notification, set the names of people and records in Medium and every other word in Regular. On a dense screen, bold phrases compete with the headings.

- **Do:** Set the names in a sentence in Medium and every other word in Regular, such as the two names in "Dana Whitfield moved Northwind Payments to Proposal".
- **Don't:** Set a phrase in Semibold or every cell of a row in Medium, such as "This cannot be undone" in a confirmation.

### Show text in the case it is written in

Set no `uppercase` or wide letter spacing on a label or a heading. Capitals are slower to read, and they override the Title Case that the title-case rule on [Copy](copy.md) sets.

- **Do:** Head a group in the Small label style in the case it is written, such as "Recent Records".
- **Don't:** Set a heading in capitals with `uppercase` and `tracking-wide`, such as "RECENT RECORDS".

### Keep a changing number in tabular figures

A slider's value, a count of selected rows, and a timer change in place. The font's own digits differ in width, so the text beside the number jumps. Numbers in a table or a tile follow the line-up rule on [Money and Numbers](money-and-numbers.md).

- **Do:** Show a number that changes in place in tabular figures, so the controls beside it stay put, such as "11 selected" then "48 selected" beside Clear Selection.
- **Don't:** Show it in the font's own digits, so a control beside it moves, such as Clear Selection moving as 11 becomes 48.

## Composition

- Components set their own text, such as [`PageHeader`](../components/app-shell.md) for the page title, [`CardTitle`](../components/card.md) for a card's title, and [`Table`](../components/table.md) for its headings and cells. Restyle no component's text per app.
- Set a text style's classes only in markup the app builds, such as a tile or a block of details.
- Load Inter in the app. The library loads no font file and falls back to the device's own sans serif font. See [For Developers](../get-started/for-developers.md).
- Write titles and labels in the case and the words [Copy](copy.md) sets, amounts as [Money and Numbers](money-and-numbers.md) sets, and long text as the long-text rule on [Screen Sizes](screen-sizes.md) sets.

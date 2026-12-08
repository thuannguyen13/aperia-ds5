# Typography

Text follows one shared type scale, so titles, labels, and values keep the same size and weight across the interface.

## Principles

- **The default text size suits dense work.** It stays easy to read while showing a lot at once.
- **Size and weight establish hierarchy.** Important information stands out without competing with higher-level content.
- **Values outrank labels.** Users see the information first and the words that describe it second.
- **The same kind of text looks the same in every product.** Users learn it once and recognize it everywhere.
- **Line spacing depends on how text is read.** Lines users scan sit close; paragraphs they read through get more room.
- **Text grows with the browser's text size.** Users who need larger text can turn it up.

## Options

### Sizes

| Size |
|---|
| `text-xs` |
| `text-sm` |
| `text-base` |
| `text-lg` |
| `text-xl` |
| `text-2xl` |
| `text-3xl` |
| `text-4xl` |
| `text-5xl` |
| `text-6xl` |
| `text-7xl` |
| `text-8xl` |
| `text-9xl` |

### Weights

| Weight |
|---|
| `font-normal` |
| `font-medium` |
| `font-semibold` |
| `font-bold` |

## Choosing a size and weight

| Rule | Why |
|---|---|
| Set a card's title and a section's heading on the page, such as Users above a settings table, in Base and Semibold. | A section on the page sits at a card's level, so it reads as one. |
| Set a sheet's or a dialog's title in Base and Medium. | A panel's title names the task without competing with the page behind it. |
| Set a heading inside a card, such as each block of a details card, in SM and Semibold. | A heading as large as the card's title reads as a second card. |
| Set a record's name in a table row or a list's item in SM and Medium, and the other cells in SM and Regular. | Users find a row by scanning down its names. |
| Set a second line under a name in a table cell, such as a contact's title, in XS. | The row stays short, and the name stays first. |
| Set a fact's label over its value in XS, and a detail row's label beside its value in SM. | Over a value, a small label adds little height. Beside a value, a label of the same size keeps one line. |
| Set a label over a group of choices, such as Sort By in a menu, in a list, or in a sheet, in XS and Regular, in the muted color, starting where its choices start. | Its size and color already set it apart from the choices under it, so a heavier weight would outweigh them, and a label that starts off their edge reads as a stray line. |
| Set a tile's number larger than its label. | The number is what users came to read, and the label only names it. |
| Set help text under a field or above a form's section in SM. | Users must read help text whole, so it stays at the body's size. |
| Use `leading-6` for a paragraph of `text-sm` users read in full, and `leading-5` for a note in `text-xs` cut to three lines. | A size's own line height packs several lines too tightly to read. |

## Rules

### Use only the steps and weights an Aperia app uses

Set text in `text-xs`, `text-sm`, `text-base`, or `text-2xl`, and in `font-normal`, `font-medium`, or `font-semibold`. `font-bold` is only for the initials in the app's own logo. The sizes sit far apart, so each level reads as different and a size in between reads as a mistake. A need they do not cover is a proposal for this page, not a size set in one place.

- **Do:** Set a label in SM and Medium, as a button's or a tab's label is.
- **Don't:** Set a label in LG or Bold, write a size outside the scale, such as `text-[13px]`, or redefine a step's size in the app's CSS.

### Keep the page title the largest heading

Head a section, a tab's content, or a part of a sheet in Base or a smaller size. A second heading as large as the page title reads as a second page.

- **Do:** Put the Activity card under the page title, with Activity as the card's title.
- **Don't:** Give a tab or a section its own title in `text-2xl`.

### Emphasize names, never phrases

In a sentence, such as a notification, set the names of users, contacts, and records in Medium and every other word in Regular. On a dense screen, bold phrases compete with the headings.

- **Do:** Write "Dana Whitfield moved Northwind Payments to Proposal" with the two names in Medium.
- **Don't:** Set "This cannot be undone" in Semibold in a confirmation, or every cell of a row in Medium.

### Show text in the case it is written in

Set no `uppercase` or wide letter spacing on a label or a heading. Capitals are slower to read, and they override the Title Case that the title-case rule on [Copy](copy.md) sets.

- **Do:** Head a menu's group "Recent Records" in XS and Medium.
- **Don't:** Head it "RECENT RECORDS" with `uppercase` and `tracking-wide`.

### Keep a changing number in tabular figures

A slider's value, a count of selected rows, and a timer change in place. The font's own digits differ in width, so the text beside the number jumps. Numbers in a table or a tile follow the line-up rule on [Money and Numbers](money-and-numbers.md).

- **Do:** Show "11 selected", then "48 selected", in tabular figures, so Clear Selection stays put.
- **Don't:** Show the count in the font's own digits, so Clear Selection moves as 11 becomes 48.

## Composition

- Components set their own text, such as [`PageHeader`](../components/app-shell.md) for the page title, [`CardTitle`](../components/card.md) for a card's title, and [`Table`](../components/table.md) for its headings and cells. Restyle no component's text per app.
- Set a size's and a weight's classes only in markup the app builds, such as a tile or a block of details.
- Load Inter in the app. The library loads no font file and falls back to the device's own sans serif font. See [For Developers](../get-started/for-developers.md).
- The typeface is shared. `--font-sans` defaults to Inter, and an app changes it only when the design system team agrees. The sizes and weights are Tailwind's own, and `aperia-ds5/base.css` changes none of them.
- The sizes are in `rem`, so they grow with the browser's text size. The Value column reads them at the browser's default size.
- A value an app overrides no longer follows the library's updates.
- In Figma, set a text layer's line height to its size's line height, so spacing measured in a design matches the screen.
- Write titles and labels in the case and the words [Copy](copy.md) sets, amounts as [Money and Numbers](money-and-numbers.md) sets, and long text as the long-text rule on [Screen Sizes](screen-sizes.md) sets.

# Typography

Typography sets the font, size, and weight of every heading, label, and line of text, from one scale.

## Principles

- An Aperia app uses four steps of the type scale, XS, SM, Base, and 2XL, and three weights, Regular, Medium, and Semibold. Bold appears only in the initials of an app's own logo. Most text is SM, which keeps tables and forms compact.
- Regular is for text people read, such as body text and values. Medium is for controls and labels, such as buttons, tabs, and table headings. Semibold is for page and card titles and for figures. Dialog and sheet titles are Medium.
- The page title is the largest text on a page, in 2XL. A card title is one step below it, so a page has one top heading.
- Muted text is for labels, descriptions, and hints. Values people read use the body color.

## Rules

### 1. Use only the steps and weights an Aperia app uses

A need they do not cover is a proposal for this page, not a size set in one place.

- **Do:** Set a label in SM and Medium, as a button's or a tab's label is.
- **Don't:** Set a label in LG or Bold, or write a size outside the scale, such as `text-[13px]`.

## Composition

- Use the components' own type, such as `PageHeader` for the page title and [`CardTitle`](../components/card.md) for a card's title, and restyle no heading per app. See [Copy](copy.md) for what the words say and how they are capitalized.
- Load Inter in the app. The library loads no font file and falls back to the device's own sans serif font. See [For Developers](../get-started/for-developers.md).
- Set figures with `tabular-nums`. See [Money and Numbers](money-and-numbers.md) for why.

# Details

Details show the facts that describe one record, such as its owner, stage, phone number, and start date, as labels with their values.

## When to use

- The facts of one record, such as its owner, stage, and start date, in a details card or a page header.

## When not to use

- Many records take a [table](../components/table.md).

## Principles

- A details card holds one or more blocks of detail rows. A card with more than one block puts a heading over each, and inside a tab the tab names the block.
- A detail row is a label and its value side by side.
- A fact is a small label over its value. Facts sit in a row in a page header, or in a short row inside a card.
- A phone number, email, or website in details is a link. It calls, writes, or opens the website in a new tab.
- On a phone, each label stays beside its value, and a long value wraps in its own column. A website, an email, or an ID with no spaces breaks inside the column, so the value shows in full and never runs past the card. A long label ends in "…". See [Screen Sizes](../foundations/screen-sizes.md) 2.

## The app decides

- Which facts a record shows, and in which blocks.
- Whether a card holds one block or several.

## Choosing a form

| Form | Where it goes |
|---|---|
| Detail rows | A details card, or a block inside any card |
| Facts | A page header's properties, or a short row inside a card |

## Rules

### 1. Line the values up in one column

Every row in a block uses the same label column, so the values start at one left edge and read down as one list.

- **Do:** Build each block from detail rows, so Stage and Last Contacted give values that start at the same edge.
- **Don't:** Write a fact as "Label: value" text, or let each value start where its label ends.

### 2. Show one record's facts as details, not as a table

A table shows the facts of many records, one record to a row. See [Tables](tables.md).

- **Do:** Show an opportunity's owner and stage as detail rows in a details card.
- **Don't:** Put one record's values in a table of two columns.

## Composition

- A details card is built like every card. See [Card](../components/card.md).
- Build detail rows in the app from a description list. A block is a `section` with an optional heading over a `dl` of rows.

```tsx
<section className="flex flex-col gap-1">
  <h3 className="text-sm font-semibold">Details</h3>
  <dl className="text-sm">
    <div className="grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)] items-baseline gap-4 py-1">
      <dt className="truncate text-muted-foreground">Owner</dt>
      <dd className="min-w-0 wrap-anywhere">Maria Chen</dd>
    </div>
  </dl>
</section>
```

- A fact is [`PageProperty`](../components/app-shell.md) in a `dl`, as in a page header's properties.
- A contact value is a `tel:`, `mailto:`, or website link, with `target="_blank"` for the website and `text-link hover:underline`. In a [`Table`](../components/table.md), the same values are plain text. See [Surfaces and Elevation](../foundations/surfaces-and-elevation.md) 5 for why a link looks like one at rest.
- A missing value shows the empty value. See [Empty States](../foundations/empty-states.md), and [Money and Numbers](../foundations/money-and-numbers.md) for amounts.
- See [Page Header](page-header.md) for facts in a record's header.

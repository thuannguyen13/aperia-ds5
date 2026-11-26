# Details

Details show the facts that describe one record, such as its owner, stage, phone number, and start date, as labels with their values. For many records, use a [table](../components/table.md). See [Card](../components/card.md) for the card that holds details.

## Principles

- A details card holds one or more blocks of detail rows. A card with more than one block puts a heading over each, and inside a tab the tab names the block.
- A detail row is a label and its value side by side.
- A fact is a small label over its value. Facts sit in a row in a page header, or in a short row inside a card.
- A phone number, email, or website in details is a link. It calls, writes, or opens the website in a new tab.
- On a phone, each label stays beside its value, and a long value wraps in its own column.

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

- Build detail rows in the app from a description list. A block is a `section` with an optional heading over a `dl` of rows.

```tsx
<section className="flex flex-col gap-1">
  <h3 className="text-sm font-semibold">Details</h3>
  <dl className="text-sm">
    <div className="grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)] items-baseline gap-4 py-1">
      <dt className="text-muted-foreground">Owner</dt>
      <dd className="min-w-0">Maria Chen</dd>
    </div>
  </dl>
</section>
```

- A fact is a label over its value, in a `dl` such as a page header's properties.

```tsx
<div className="flex min-w-0 flex-col gap-1">
  <dt className="text-xs text-muted-foreground">Stage</dt>
  <dd className="flex min-h-5 items-center">Proposal</dd>
</div>
```

- A contact value is a `tel:`, `mailto:`, or website link, with `target="_blank"` for the website and `text-link hover:underline`. In a [`Table`](../components/table.md), the same values are plain text.
- A missing value shows the empty value. See [Empty States](../foundations/empty-states.md), and [Money and Numbers](../foundations/money-and-numbers.md) for amounts.
- See [Page Header](page-header.md) for facts in a record's header.

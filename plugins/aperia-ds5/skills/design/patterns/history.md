# History

History shows what happened to a record, such as a stage change, a new note, or a finished task, newest first.

## Principles

- History is a titled card on a record's page, with its items as a timeline, newest first. See [Cards and Tiles](cards-and-tiles.md) for where the card sits on a record's page.
- Each item has an icon for its kind, a sentence that says what happened, and under it when and by whom. An item the app made, such as an import, has no person.
- Under each item, the time shows as a relative time such as "3d ago". See [Copy](../foundations/copy.md) for how times are written.
- A card with no items keeps its place and holds an empty state, such as "No Activity".
- View All is an outline button at the end of the card's header. It opens every item in a sheet, in the same card the page shows, and it shows only when the history has more items than the card shows.
- A record's notes use the same card, titled Notes. Each item opens with the note's box, then says when and by whom. See [Cards and Tiles](cards-and-tiles.md) 1 for where Add sits.

## The app decides

- Which kinds of items a record's history holds, and an icon for each kind.
- Whether a record has a Notes card beside its history card.

## Options

### Times

`RelativeTime` takes a day or a moment as its `value`, and a `label` that leads the time, such as "Created 4mo ago".

| Value | Reads | For |
|---|---|---|
| Day | Today, then 3d ago, 2w ago, 4mo ago, and 1y ago. The hover shows the date. | Something with no time of day, such as a created day |
| Moment | Just now, then 5m ago and 3h ago, and as a day after that. The hover shows the date, the time, and the zone. | Something that happened at a time, such as an activity or a note |

## Rules

### 1. Show the latest items, with View All

Show the items that [Page Layout](../foundations/page-layout.md) 5 sets, newest first, and draw the sheet's items the same way as the card's. The sheet keeps the card. See [Card](../components/card.md).

- **Don't:** Let a long history scroll inside its card, or run the page on for screens.

## Composition

- Build the timeline in the app from an `ol` and [`RelativeTime`](../components/relative-time.md). Each item is an icon on a line that joins it to the next item, and the line stops at the last item. The icon starts on the card title's line, so the column is 20px wide with `pr-1.5`.

```tsx
<ol className="flex flex-col text-xs">
  <li className="flex gap-4">
    <div className="flex flex-col items-center pr-1.5">
      <span title="Stage change" className="relative flex h-5 w-3.5 shrink-0 items-center justify-center text-muted-foreground">
        <ArrowRightIcon className="size-3.5" aria-hidden />
      </span>
      {!last && <span aria-hidden className="mt-1 mb-0.5 w-px flex-1 bg-border" />}
    </div>
    <div className={cn("flex min-w-0 flex-1 flex-col items-start", !last && "pb-3")}>
      <span className="sr-only">Stage change: </span>
      <ShowMore className="text-sm leading-5 text-muted-foreground">Moved to Proposal</ShowMore>
      <div className="flex max-w-full min-w-0 items-center gap-1.5 leading-5 text-muted-foreground">
        <span className="shrink-0 first-letter:uppercase"><RelativeTime value={item.at} /></span>
        <span aria-hidden>·</span>
        <span className="shrink-0">Maria Chen</span>
      </div>
    </div>
  </li>
</ol>
```

- The kind of item is the icon's `title` on hover and an `sr-only` text that a screen reader reads first.
- A badge, such as a check on a finished task, sits over the icon's corner, out of the flow.
- In an item that opens with a box, as in notes, add `mt-2` to the icon and `-mb-1.5` to the line. The icon then centers on the box's first line.
- What happened and a note's text are each the `ShowMore` recipe from [Screen Sizes](../foundations/screen-sizes.md), so a long one shows three lines and Show More.
- Build the history card as the titled card of [`Card`](../components/card.md), with a [`Sheet`](../components/sheet.md) for View All. The card's header is titled Activity, with View All as its action. Any long list's View All sheet is built the same way.

```tsx
<Card className="gap-0 py-0">
  {/* The titled card's header. ActivityTimeline is the app's own timeline, built from the recipe above. */}
  <CardContent className="pb-4">
    {items.length === 0 ? <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon"><ClockIcon /></EmptyMedia>
          <EmptyTitle>No Activity</EmptyTitle>
        </EmptyHeader>
      </Empty> : <ActivityTimeline items={items.slice(0, 10)} />}
  </CardContent>
  <Sheet open={open} onOpenChange={setOpen}>
    <SheetContent side="right">
      <SheetHeader><SheetTitle>Activity</SheetTitle></SheetHeader>
      <Card><CardContent><ActivityTimeline items={items} /></CardContent></Card>
    </SheetContent>
  </Sheet>
</Card>
```

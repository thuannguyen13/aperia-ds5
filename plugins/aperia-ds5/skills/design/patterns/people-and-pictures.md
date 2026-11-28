# People and Pictures

A picture beside a record's name tells people which person, company, product, or team the record is.

## Principles

- A picture sits beside a record's name wherever the name shows, such as a table cell, a page header, a picker row, or a list of people. See [Files and Images](files-and-images.md) for choosing and uploading a picture.
- A person shows a photo, or else their initials. A company, product, or team shows a logo on white, or else a monogram.
- A page header that shows several people shows a stack of up to three avatars, then "+N" for the people it leaves out.
- Hovering over the stack, focusing it, or tapping it opens a card with one row for each person, with their avatar, name, and role.
- A table cell does not hold a stack. See [Table](../components/table.md) for how it shows several names.

## The app decides

- The avatar colors, a short set of fill and text pairs for initials and monograms. See [Color](../foundations/color.md).
- Which record's picture shows beside which name.

## Choosing a size

| Size | Use |
|---|---|
| `2xs` | A picture inside a chip, such as a picked record in a Combobox with several picks |
| `xs` | A picker row, or a picture inside a field, such as the picked record in a Combobox |
| `sm` | Beside a name |
| `default` | The account in the sidebar |
| `lg` | A logo thumbnail in a file picker |
| `xl` | A page header |

## Rules

### 1. Show people as circles and companies, products, and teams as squares

People tell the kind of record at a glance.

- **Do:** Show Dana Whitfield in a circle and Acme Foods in a square.
- **Don't:** Put a company in a circle, or round a circle's corners by hand to make a square.

### 2. Show a picture without a frame

Add no ring, border, or shadow to a picture. A frame added to one picture makes it differ from the same picture elsewhere.

- **Don't:** Add a ring, border, or shadow, such as a ring to mark the signed-in user.

### 3. Use one picture for a record everywhere

A record has the same picture, initials, and colors on every page and in every picker, so people recognize it anywhere.

- **Do:** Pick the colors from the record's id, so a person's initials have one color on every page.
- **Don't:** Pick the colors by position in a list or by the page, which gives one person two colors.

### 4. Show no one as no one

A blank does not look like a picture that failed to load.

- **Do:** Name the role in the words, such as "No assignee" beside an empty avatar.
- **Don't:** Leave a blank space where the picture goes.

## Composition

- An [`Avatar`](../components/avatar.md) is a picture. It takes `shape="square"` for companies, products, and teams, `colors` picked by the record's id, `empty` for no one, and `label` when no name sits beside it.
- A photo or logo is `AvatarImage`, and a logo adds `className="bg-white object-contain"`. The initials are `AvatarFallback`, written with `initials(name)` from `aperia-ds5/format`.
- The app keeps one small adapter that maps a record to its picture, with its URL, letters, and colors, and renders `Avatar`. Every page calls that adapter.
- Build the people stack in the app from [`HoverCard`](../components/hover-card.md), `AvatarGroup`, `AvatarGroupCount`, and [`Item`](../components/item.md). Each avatar comes from the app's adapter.

```tsx
<HoverCard open={open} onOpenChange={setOpen} openDelay={150} closeDelay={100}>
  <HoverCardTrigger asChild>
    <button type="button" aria-label="Sales Reps: Maria Chen (Lead), Sam Ortiz" className="flex cursor-pointer rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
      <AvatarGroup>
        {people.slice(0, 3).map((person) => <RecordAvatar key={person.id} record={person} size="sm" />)}
        {people.length > 3 && <AvatarGroupCount className="text-xs">+{people.length - 3}</AvatarGroupCount>}
      </AvatarGroup>
    </button>
  </HoverCardTrigger>
  <HoverCardContent align="start" className="w-auto max-w-[min(22rem,var(--radix-hover-card-content-available-width))] min-w-56 p-1">
    <p className="px-2 py-1.5 text-xs font-medium text-muted-foreground">Sales Reps</p>
    <ItemGroup role="list" className="gap-0 has-data-[size=xs]:gap-0">
      {people.map((person) => (
        <Item key={person.id} role="listitem" size="xs" className="gap-2.5 border-0 px-2 py-1.5">
          <ItemMedia><RecordAvatar record={person} size="sm" /></ItemMedia>
          <ItemContent className="min-w-0 gap-0">
            <ItemTitle>{person.name}</ItemTitle>
            <span className="block truncate text-xs text-muted-foreground">{[person.role, person.detail].filter(Boolean).join(" · ")}</span>
          </ItemContent>
        </Item>
      ))}
    </ItemGroup>
  </HoverCardContent>
</HoverCard>
```

- `RecordAvatar` stands for the app's adapter. The button's accessible name lists every person and their role, so nothing hides behind the hover.
- A hover card ignores touch. On a pointer down with `pointerType === "touch"`, remember whether the card was open, and on click set it to the opposite. While a touch is in progress, ignore `onOpenChange`.
- With no one, the button holds `<Avatar size="sm" empty />` and its name reads "Sales Reps: No assignee". The card shows the muted "No assignee" line in place of the list.

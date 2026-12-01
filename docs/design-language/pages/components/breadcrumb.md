# Breadcrumb

A breadcrumb shows users where a page sits in the app and takes them back up to any level above it.

## When to use

Use a breadcrumb when both of these hold:
- The page sits under other pages, such as a record under its list, and users may need to go back up to one of them.
- The trail follows where the page sits, not how users reached it, so it reads the same from every route. See
  [Page Layout](../foundations/page-layout.md).

It fits the pane header of every page in the shell. It also fits a screen outside a pane header that users open from
a list, such as a report opened from a queue.

## When not to use

- To put the breadcrumb in a page's pane header, use [`AppHeader`](app-shell.md). It builds the trail from the route
  and fills the last crumb with the page's title, so a second trail in the page repeats it.
- For views of one page that users switch between without leaving it, use [Tabs](tabs.md). A breadcrumb lists levels
  above the page, not views of it.
- For moving between the app's sections, which are not levels above the page, use the [Sidebar](sidebar.md).

## Behavior

### Layout and sizing

- The trail stays on one line and never wraps.
- When the crumbs are wider than their room, the longer crumbs give up room first, share it equally, and end in "…".
  A short crumb stays whole until the room is too small even for it. See the long-text rule on
  [Screen Sizes](../foundations/screen-sizes.md).
- A cut crumb shows its full name nowhere in the trail, not even on hover.
- On a phone, the trail shows the way back to the page above, such as ‹ Prospects.
- The way back is 40px tall on a touch screen, and its chevron sits on the content's edge.
- When levels sit above the page users go back to, an ellipsis button comes first, and its menu lists them, top first.
- A long name ends in “…” on one line.
- A page with no level above it shows its own name, with no way back.
- From the medium width, the trail shows every level.

### Interaction

- A click or Enter on a crumb opens that level's page.
- Tab moves through the link crumbs in order and then leaves the trail. The last crumb, the current page, takes no
  focus.
- A screen reader hears a navigation named "breadcrumb" that holds a list of the crumbs. It hears the last crumb as
  the current page, and as a link that is unavailable. It skips the chevrons.
- The way back has no fill and looks like a crumb's link. Its label darkens on hover and dims on press, and keyboard focus shows the focus ring.
- In the full trail, the ellipsis is a mark only. It takes no click and no focus, and a screen reader skips it, so it gives no way to
  reach the levels it stands for.

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Link crumb | The crumb in muted text, which takes full-contrast text on hover | Select it to go to its level |
| Current page | The last crumb in full-contrast text, with no link | Read it. Tab skips it. |
| Cut | The crumb ends in "…" | Nothing more, because the trail gives no way to read the rest |

## The app decides

- Which levels come before the current page.
- Whether a long trail leaves out its middle crumbs for an ellipsis.
- Whether a level with no page of its own shows as plain text.

## Rules

### On a phone, show the way back, and the levels above it in a menu

A full trail on a phone cuts every crumb to a few letters. The way back names the one page users most often return to, and the menu keeps every higher level one tap away.

- **Do:** Show ‹ Roles on Admin's page, with Settings in the ellipsis menu before it.
- **Don't:** Squeeze Settings › Roles › Admin onto a phone's line, or drop Settings with no way to reach it.

### End the trail with the current page, not a link

The last crumb names the page users are on. A link to it goes nowhere, and a screen reader offers it as a place to go.

- **Do:** Show the last crumb as plain text, such as a record's name.
- **Don't:** Link the last crumb to its own page, such as to the record's page.

## Composition

- The trail starts with the page's section and ends with the page's own name, such as Prospects, then Northwind Payments, as [Page Layout](../foundations/page-layout.md) sets.
- `Breadcrumb` holds a `BreadcrumbList`. Each crumb is a `BreadcrumbItem` with a `BreadcrumbLink`, or a
  `BreadcrumbPage` for the last, and a `BreadcrumbSeparator` sits between them.
- A link takes `asChild` around the app's router link, so a click does not reload the page.
- A long trail puts a `BreadcrumbEllipsis` in an item in place of its middle crumbs.
- `BreadcrumbTrail` goes in `Breadcrumb` around the `BreadcrumbList`, with the levels above the page as `crumbs` and the app's router link as `link`. It shows the list from the medium width and the way back below that, `BreadcrumbBack` after the ellipsis menu when levels sit above the parent.
- `BreadcrumbBack` takes `asChild` around the app's router link, as `BreadcrumbLink` does.
- The pane header's breadcrumb is built by `AppHeader` from its `crumbs`, and a crumb with no `href` shows as plain
  text. The last crumb is the page's title. See [Page Layout](../foundations/page-layout.md).

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:0e63a5533fee -->

## Usage

```tsx
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "aperia-ds5"
```

```tsx
<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="/prospects">Prospects</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Northwind Payments</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
```

## Examples

### Default

The last crumb names the current page and is not a link.

```tsx
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "aperia-ds5"

export function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/prospects">Prospects</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Northwind Payments</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
```

### With Ellipsis

An ellipsis in place of the crumbs left out.

```tsx
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
  BreadcrumbPage,
} from "aperia-ds5"

export function BreadcrumbWithEllipsis() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/policies">Policies</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Edit Policy</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
```

### Two Levels

```tsx
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "aperia-ds5"

export function BreadcrumbTwoLevels() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
```

### On A Phone

A trail that also works on a phone: from the medium width it shows every level; below that, the way back to Roles, with the levels above it in the ellipsis menu.

```tsx
import {
  Breadcrumb,
  BreadcrumbTrail,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "aperia-ds5"

export function BreadcrumbOnAPhone() {
  return (
    <Breadcrumb>
      <BreadcrumbTrail
        crumbs={[
          { label: "Settings", href: "#settings" },
          { label: "Roles", href: "#roles" },
        ]}
      >
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#settings">Settings</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#roles">Roles</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Admin</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </BreadcrumbTrail>
    </Breadcrumb>
  )
}
```

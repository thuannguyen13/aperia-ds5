# Changelog

## [Unreleased]

### Added

- **The app lint config flags a radio or checkbox outside its row** (`aperia-ds5/control-in-field`): a
  `RadioGroupItem` or `Checkbox` must sit in a `Field` (or inside one `Label` or `FieldLabel` with its words), since
  that row is what is 36 tall on a touch screen. A control alone in a `TableCell` or `TableHead`, or returned by a
  column's `header` or `cell`, is allowed (row selection, a pick made on a row). An app component that renders the
  Field around its child is flagged too; disable the rule on that line and give the reason.
- **The app lint config flags a control resized or retyped with `className`** (`aperia-ds5/no-size-override`): a
  type size (`text-xs`, `text-[13px]`…) or a height, padding or box size (`h-*`, `min-h-*`, `px-*`, `py-*`, `p-*`,
  `size-*`, with any prefix such as `sm:` or `pointer-coarse:`) on `Button`, `Toggle`, `ToggleGroupItem`, `Badge`,
  `Input`, `SelectTrigger` or `TabsTrigger`. Use the component's `size` prop, or leave it as shipped; `className` stays
  for layout (margin, width, flex, position), color, and `h-full`/`size-full` to fill a box. Classes aimed at a
  descendant (`[&_svg]:size-3`) are allowed.
- **The app lint config flags a small button or toggle beside 32 controls** (`aperia-ds5/button-size-in-context`): a
  `Button` at `sm`, `xs`, `icon-sm` or `icon-xs`, or a `Toggle`, `ToggleGroup` or `ToggleGroupItem` at `sm`, inside a popover, dialog, alert dialog, sheet or hover card, a card's header or
  footer, a `Field` or `FieldGroup`, `ListToolbar`, an alert's action or an empty state. Use the default size (`icon`
  for an icon button); the small sizes are for a dense row, and the rule allows them inside `TableCell`, `TableHead`,
  `Item`, `ItemActions`, an input group's addon or a chip. It sees only the JSX in one file, so a button in a component
  of its own, rendered in a popover elsewhere, is not checked.

### Removed (breaking)

- **`starts` on `SortOption`, `SortField` and `dataTableSortFields`'s fields.** Every sort starts ascending, numbers
  and dates too: picking a column in Sort from Default order sorts it ascending, switching to another column keeps the
  direction, and the direction changes only when users pick it. A heading's first press is ascending too, then
  descending, then the list's own order (`dataTableDefaultColumn` sets `sortDescFirst: false`, so TanStack no longer
  starts a number column descending). TypeScript flags a leftover `starts`, and the app lint config
  (`aperia-ds5/eslint`) flags it with "Sort always starts ascending; remove `starts`." Delete it from each field.
- **`noun` on `ListPager`, `ListToolbar`, `DataTable`, `DataTableToolbar`, `DataTableContent` and
  `DataTablePagination`.** The count always names the rows items: "3 items", "1–25 of 220 items", and "12 items of 40"
  in the phone's filter sheet. A data table with no rows at all is titled "No Items" unless `empty.title` sets another;
  `empty`'s title, line, icon and actions are unchanged. TypeScript flags a leftover `noun`, and the app lint config
  (`aperia-ds5/eslint`) flags it with "The count always says items; remove noun." Delete the prop and any `NOUN`
  constant.

### Changed

- **On a phone, Sort opens as a bottom sheet, as Filter does** (below `sm`, the signal `ListToolbar`'s phone row uses):
  "Sort By" with the columns as radio rows that scroll, the direction pinned under them as a two-way toggle, and Apply
  Sort in the fixed footer. Picks change a draft: Apply Sort applies it and closes, and × or Escape drops it, so
  the list keeps its sort. In the list's own order the direction is disabled, with its reason ("Pick a column to choose
  a direction.") as a line under it. From the tablet width up, Sort stays a menu that applies each pick at once.
- **Select has no scroll arrows.** Its list scrolls like every other menu, with a thin scrollbar, so its 10-row cap
  shows 10 whole options. `SelectScrollUpButton` and `SelectScrollDownButton` are still exported, for an app that
  wants them.
- **A list shows at most 10 rows, then scrolls**: past that, typing or search finds faster than scrolling. The cap
  follows the row through one token, `--list-row` in `base.css` (2rem, 2.25rem on a touch screen): 328 with a mouse and
  368 on touch, with the list's padding, and never more than the room on the screen. It applies to
  `DropdownMenuContent`, `SelectContent`, `ComboboxList` (was about 12 rows, 448 less the field) and `CommandList`
  (was a fixed 288; Global Search's results). In `SortControl` the 10 rows are the columns, with Sort By above them
  and the directions below. Popover and Hover Card keep only the room on the screen.
- **Menu rows are 32 with a mouse** (was 28), matching the 32 controls: `DropdownMenuItem`,
  `DropdownMenuCheckboxItem`, `DropdownMenuRadioItem` and `DropdownMenuSubTrigger` are `py-1.5` (was `py-1`), so every
  menu, including Sort and a record's More actions, matches the options of `Select`, `Combobox` and `Command`, which
  were already 32. On a touch screen every row is still at least 36.
- **`SortControl` is a menu** (`DropdownMenu`), no longer a panel of radio buttons and a toggle: "Sort By" with
  Default order and the columns as `DropdownMenuRadioItem`s, then Ascending and Descending as a second group, each
  checked when in use. It takes a menu's rows (at least 36 tall on touch), arrow keys and typeahead. A pick applies
  at once and keeps the menu open, so the button's label changes as users pick; Escape or a click outside closes it.
  In the list's own order, Ascending and Descending stay in place, disabled, with the reason "Pick a column to choose a
  direction." in a tooltip (Disabled With a Reason), where they used to appear only after a column was picked, so
  nothing moves on the first pick. With many columns the menu stops at the screen's height: Sort By stays at the top
  and the directions at the foot, and only the columns scroll, stopping at their end instead of moving the page. The
  props, the button's label and its name are unchanged, so apps, `ListToolbar` and `DataTableToolbar` change nothing.
- **On a touch screen (`pointer: coarse`) controls look 36 and take taps on 40,** an invisible `::after` 2 past
  their border (`TAP_AREA` in `lib/touch.ts`); a mouse keeps every size as it was. Button: every size looks at least
  36 tall and the icon sizes 36 wide, taking taps on 40; xs and icon-xs keep their 24 look and take taps on 40 (8 past
  their border); a button placed with `absolute`, `fixed` or `sticky` (a panel's ×) keeps its position. A button in a
  table cell or heading or in an item's actions keeps its mouse size and takes taps on 40, so rows do not grow, and so
  does a small button inside a field (`InputGroupButton`, a chip's remove button). Toggle and Select's trigger: 36,
  taps 40. Input, Input Group, Date Picker, Combobox's field and Command's search field: 36; the input of an Input
  Group or of Command reaches 2 past the field's border, so a tap just outside the field lands in it. Calendar: each
  day and arrow 36. Pagination: every link at least 36 wide, 4 between links. Rows in lists and menus are 36 and flush
  by choice: Select, Combobox and Command items, tabs (the track 42 around them). A checkbox or radio button alone in a
  table cell takes taps on 40 by 40 (was 40 by 32). `RecordLink`: a 40 tap band with no row growth.
  Touch sizes follow the device's main pointer, so a tablet with a keyboard or trackpad attached keeps mouse sizes, as
  a laptop does.
- **A text field's text size follows the input type, not the width:** `text-sm pointer-coarse:text-base` (14 with a
  mouse at every width, 16 on touch, placeholder included) on `Input` (and `InputGroupInput`, Combobox's input and
  `MoneyInput` through it), `Textarea`, Combobox's chips input and `CommandInput`. It was 16 below 768 wide and 14 from
  there (`md:text-sm`), so a narrow desktop window jumped to 16 and an iPad zoomed into a 14 field; Global Search was a
  fixed 14, so phones and iPads zoomed. Input OTP's own input is already above 16.
- **A row with a `RecordLink` is as tall as a row of plain text** (37; it was 39 with a mouse). The link keeps the 2
  under its text that holds the underline, and takes the same back with a margin.
- **Option rows are 36 on a touch screen, flush** (were 44): a `Label` or a horizontal `Field` around a checkbox, a
  radio button or a switch, as a menu's items are, since a full-width row is a safe target on its own. The choice
  lines up with the label's first line in the 36 row. `Accordion`'s heading floor is 36 on touch (was 44; a one-line
  heading is 42 at every input anyway). A choice card no longer pads itself on touch: its 10 around a 20 line is 40.
  The mouse is unchanged.
- **Options in a Radio Group or a list of checkboxes sit 4 apart with a mouse and flush on touch** (was 8 for a radio
  group, 12 for a `checkbox-group`), where each Field row is 36. A list of checkboxes is a `FieldGroup` with
  `data-slot="checkbox-group"`. Choice cards in either sit 12 apart with no class from the app. Remove a `gap-*` an
  app added to these groups.
- **One heading sort cycle, with or without a Sort button.** A heading sorts in its column's own direction, then the
  other, and a third press returns the list to its own order; with a Sort button, the button then reads "Sort" again.
  Sort's "Default order" still returns it too. `aria-sort` follows each step.
- **Table cells have 16 at each side** (`TableHead` `px-4`, `TableCell` `px-4 py-2`; was 8), so columns sit 32 apart.
  Row heights are unchanged. A card no longer pads a table's first and last cells itself; a small card (`size="sm"`)
  pulls them in to its 12.
- **In a right-aligned column, the sort icon sits before the heading's text,** so the text ends on the values' right
  edge, at rest, on hover and when sorted. A left-aligned column keeps the icon after its text.
- **A card's title has no count beside it** (docs and recipe). The titled card recipe loses its `figure`, and the
  examples, the Card page and its anatomy drop the count. A chart card shows its key figure in the card's
  description, under the title, as the Charts page now says.
- **The shell's bands are 48 at every input** (was 40 with a mouse, 48 on touch): `SidebarHeader`, `TopBar` and the
  pane header (`AppHeader`) are 4 around a 40 row, so a larger logo fits. The logo's entry in the sidebar's header is
  that 40 row; the header's trigger, `TopBarSearch` and the sidebar's entries stay 32 with a mouse (40 on touch),
  centered in the row. The logo row's center stays on the breadcrumb row's, and the first entry 12 under the header.
- **The logo in the sidebar's header has no fill on hover, on press or as the current page,** so a brand's mark sits
  on the sidebar's color alone. It is still a link with a pointer, and keyboard focus keeps its ring.
- **The pane header's breadcrumb is the Breadcrumb as it ships:** `AppHeader` drops its `text-base font-medium
  tracking-tight`, and `PageCrumb` and a `fallback` render as `BreadcrumbPage`, so the trail is text-sm, links muted and
  the current page in the foreground at normal weight. `BreadcrumbBack` (and the ellipsis button before it) takes
  `BreadcrumbLink`'s look: text-sm, normal weight, muted, darkening on hover; its 40 touch target, its place on the
  content's edge and its no-fill feedback are unchanged.
- **A card's title sits 16 from the card on every side** (12 in a small card), and 16 from what comes under it: content,
  a table's headings, a list of items or the header's divider. `CardTitle`'s line is 24 (20 small, was `leading-snug`);
  `CardAction` is as tall as that line and centers its button on it, so a 32 button no longer makes the header 8
  taller, and it takes the title's row alone (no empty second row). `CardHeader` puts 8 between the title and the
  action (`gap-x-2`) and keeps 4 above a description. A header with an action is 56 (44 small), as in Figma. The titled
  card recipe's header is `py-4` with no `min-h-8`, and `gap-x-2`.
- **A filter's choices are boxes to tick.** The value list of a column of choices is a group of `Checkbox` option rows
  (`Field` and `FieldLabel`), and a yes or no is a `RadioGroup` of Yes and No, in the filter builder's value panel and
  on the phone's filter step, so what is picked shows. The search above them appears only with more than 8 choices
  (`CHOICE_SEARCH_FROM`), its placeholder naming the column ("Search state"). On the phone's step the operator is a
  `Select` labeled Operator (was a row of toggle buttons), and the value sits under the label Value. The phone's simple
  filter radios use the same `Field` rows.
- **The filters' controls are the library's own.** The Filter count (desktop button and phone icon button) is a `Badge`;
  the desktop Filter button's name is its words in view plus "filters on" ("Filter 2 filters on"). A filter row's
  value in the builder is an outline `Button` (named "Stage: Proposal, Negotiation"). The phone sheet's lines are
  `Item asChild` buttons. `ListToolbar`'s `children` slot is described as an app's own control.
- **The phone's Filters sheet works on a draft, with a fixed footer.** Picks in the sheet, on its list and on a
  filter's step, change a draft; **Apply Filters** (primary, at the footer's right) gives it to the list and closes, and
  closing any other way drops it. **Clear All** (outline, at the left, dimmed with "No filters to clear.") empties the
  draft. The header keeps only the title and close, and the "N items of M" count line is gone: `shown` and `total` are
  deprecated and no longer read. A desktop's filters still apply at once. A long list of filters now scrolls in the
  sheet rather than being cut off inside its card.
- **The filter popover's Add Filter and Clear All are the default size** (32, 14px), like the controls above them; they
  were `sm` (12px).

### Fixed

- **The docs' examples and stories use the library's controls as shipped**: the Hover Card story's trigger is a link
  and its status a `Badge`, the left Sheet story's links are ghost `Button`s, the test stories' note fields are `Input`,
  and the order field on Reordering, the Notifications panel's tabs and Show More's button keep their shipped size. A
  repo lint rule (`aperia/no-hand-built-control`) now flags a raw `<button>`, `<input>`, `<textarea>` or `<select>`, an
  `<a>` drawn as a button, a pill drawn as a badge, and an element given a control's `role`, in the components,
  examples, recipes and stories.
- **`DatePicker`'s Clear button is the default size** (was `sm`), as tall as the calendar's 32 controls, with a 14px
  label. Buttons in the docs' popovers, dialogs, alerts, empty states and card headers are the default size too; the
  small sizes stay in table rows, items' actions and chips.
- **A software keyboard no longer covers a dialog or a sheet** (iPad and iPhone Safari, which open the keyboard over
  the page). `Dialog` and `AlertDialog` center in the part of the screen above the keyboard and fit there; a `Sheet`'s
  bottom edge rises to the keyboard's top, so a bottom sheet sits above it and a side sheet gets shorter; and the field
  being typed in scrolls into view inside its panel. While one is open, the panels publish the visible area on
  `<html>` as `--visible-top`, `--visible-height` and `--keyboard-inset` (`lib/visual-viewport.ts`). Popovers, menus,
  `Select` and `Combobox` already open above their trigger when the keyboard takes the room under it, and now have
  tests for it. Apps set `interactive-widget=resizes-content` in their viewport meta for Android Chrome (For
  Developers, Set the viewport); nothing else changes in an app.
- **A scroll that reaches the end of a tall popover stops there** (`PopoverContent` is `overscroll-contain`), instead
  of scrolling the page behind and carrying the popover along with its trigger.
- **Dropdown menu items are 36 tall on a touch screen, flush** (`pointer-coarse:min-h-9` on `DropdownMenuItem`,
  `DropdownMenuCheckboxItem`, `DropdownMenuRadioItem` and `DropdownMenuSubTrigger`), as Select's options are. With a
  mouse they keep their size.
- **A blocked menu item's reason opens above it** (`BlockedMenuItem`, such as a blocked Delete in `RecordActions`),
  where it opened to the left and was cut off on a phone, the menu being at the screen's right edge.

### Docs

- **For Developers explains the agent skill.** A new section says what the `aperia-ds5:design` skill holds, how an app
  and each developer set it up (`npx aperia-ds5 init`, then the plugin install and its GitHub access), how Claude Code
  and other agents use it, and how it updates with each merge to `main`.

## 0.4.1

### Added: stacked sheets

- **A sheet opened over another pushes the one underneath back.** From the tablet width up, a left or right sheet with
  another sheet open over it moves 16px away from its edge and scales to 98%, on the panel's own transition, and
  returns when the top sheet closes. Each sheet under the top one is pushed once; the offsets do not add up. A top or
  bottom sheet stays in place, a phone's full-screen sheet is not pushed, and reduced motion keeps it still. Every
  `Sheet`, `SheetForm` and the list toolbar's filter sheet does it with no CSS of the app's; the phone sidebar does
  not take part. An app that pushed sheets back in its own CSS (Sales Portal's `globals.css`) can drop that rule. The
  pushed sheet carries `data-stacked`.

### Removed

- **`AppAccount` (and `AppAccountProps`, `AppUser`):** build the account row from Sidebar parts; the Sidebar page shows
  the recipe. Its line under the name is one line of text (the email or the role), with no role `Badge`, so the row is
  always 52. In `SidebarFooter` it is a `SidebarMenuButton size="lg"` with an `Avatar`, the name over a detail and a
  `ChevronsUpDown`, as the trigger of a `DropdownMenu` that opens to the right; in `TopBarEnd`, the `Avatar` alone as
  the trigger, its menu below. The app lint config (`aperia-ds5/eslint`) flags the import with this message.

### Changed

- **`SidebarMenuButton size="lg"` hugs its content:** `h-auto min-h-12` in place of `h-12`, so a picture with two lines
  (the account row with a text detail) is 52 and needs no height class. A row that fits in 48 stays 48.
- **An entry's count and action sit centered on the entry** at every height (`SidebarMenuBadge`, `SidebarMenuAction`),
  in place of a fixed top for each size, so they stay centered on a 40 touch entry.

### Added: the phone bar

- **Below md, `AppMain` shows a phone bar above the pane:** a `TopBar` in the shell's navy, 48 on a touch screen (40
  with a pointer), with no border. Its start holds `SidebarTrigger` when the shell has a sidebar; `Sidebar` now tells
  `SidebarProvider` it is mounted (`hasSidebar`), so a top-bar-only shell needs no prop. The new `AppMain` prop
  `phoneBar` fills the rest with `TopBar` parts: `TopBarContent` at the left, right after the trigger, and `TopBarEnd`
  at the right. Without it, the phone bar is the app's `topBar` (the trigger added at its start) or the trigger alone,
  so a sidebar-only app gets a working bar with no change.
- **On a phone, the page runs edge to edge under the bar, with rounded top corners:** `AppMain` has no padding below
  md, and `AppPane` is `max-md:rounded-t-xl`, with `md:rounded-xl md:shadow-sm` from md up as before. Only the pane
  scrolls. Inside it, `AppContent` pads the page 16 below md (`max-md:p-4`, was 20) and `AppHeader` takes
  `max-md:px-4`, so the back link and the page start 16 from the screen's edge.
- **`AppHeader` no longer holds the sidebar trigger** inside `AppMain`; the phone bar does. Below md, a page with
  `crumbs` shows the breadcrumb's way back (`BreadcrumbTrail`, below), such as "‹ Prospects", and the crumbs collapse
  below md (was sm). `AppHeader`'s `sidebar` prop is deprecated; it only still hides the trigger a shell without
  `AppMain` (0.3.0's `SidebarInset`) shows in its pane header.
- `TopBar` has 4 at its start and 8 at its end below md (was 8 and 8), so the 40 trigger's icon starts 16 from the
  screen's edge, on the line of the back link and the page.

### Added: the breadcrumb's way back on a phone

- **`BreadcrumbBack`:** a link to the page above, a chevron before its name, one line ending in "…". It is 40 tall on
  a touch screen (32 with a pointer), with no fill (the label dims on hover and on press) and the focus ring, and takes
  `asChild` around the app's router link.
- **`BreadcrumbTrail`:** goes in `Breadcrumb` around the `BreadcrumbList`, with `crumbs` (the levels above the page)
  and `link`. From md up it shows the list; below md it shows `BreadcrumbBack` to the nearest crumb with a page and,
  when levels sit above that one, a 40 "More pages" ellipsis button first whose menu lists them, top first. With no
  crumb that has a page, it shows the list. `AppHeader` uses it, in place of its own back link.

### Fixed

- **The phone sidebar is 288 wide**, as `SIDEBAR_WIDTH_MOBILE` sets. The sheet's own `data-[side=left]:w-3/4` outranked
  the sidebar's width, so the panel took 3/4 of the screen (292.5 at 390).

### Added: touch targets in the shell

- **On a touch screen (`pointer: coarse`), the shell's controls are 40, with 4 between entries.** The sidebar's header,
  the pane header (`AppHeader`) and `TopBar` are 48 tall, 4 around a 40 row, up from 40. `SidebarTrigger`, in the
  sidebar's header and in the pane header, is 40 wide and tall, a `SidebarMenuButton` of the default size is 40 tall
  (Search and Notifications too), with 4 between entries (`SidebarMenu` takes `pointer-coarse:gap-1`; with a mouse the
  entries still touch), and `TopBarSearch` is 40 tall. Icons stay 16. A mouse or a trackpad keeps 32 and 40, so a laptop
  stays dense. The collapsed rail, a sub-entry, the `lg` size and the account row keep their sizes.
- **The shell's tooltips stay hidden on a touch screen**, on `SidebarTrigger` and on a rail entry's name, where each
  button keeps its `aria-label`. Other tooltips are unchanged.
- `AppHeader`'s bar carries `data-slot="app-header"`.

## 0.4.0

### Breaking: components removed

The library keeps fewer components. Where shadcn already covers a need, apps use shadcn's component or composition
instead of one of ours.

| Removed | Use instead |
| --- | --- |
| `EmptyState` | `Empty` with `EmptyHeader`, `EmptyMedia`, `EmptyTitle`, `EmptyDescription` and `EmptyContent` |
| `ImagePicker`, `ImagePreview`, `IMAGE_FORMATS`, `resizeImage`, `ImageFormat` | `FilePicker` with `max={1}` and `accept="image/*"` |
| `ConfirmDialog` | `AlertDialog` with its parts |
| `SheetDelete` | A destructive `Button` in `AlertDialogTrigger`, in `SheetForm`'s `start` |
| `DayRangeFields` | `DatePicker` with `mode="range"` |
| `useFieldNote`, `describedBy` | `FieldDescription`, with its `id` in the field's `aria-describedby` |
| `EntityPicker`, `EntityItem`, `EntityGroup`, `EntityPicture` | `Combobox` (`ComboboxChips` for several records) |
| `PickField`, `DraftField`, `SAVED` | `Field` with `Select` |
| `AddOption`, `useAdded`, `useAdding`, `useRefusedDraft`, `PickerAdd`, `DraftAdd`, `Drafting`, `PickerRefusal` | An Add item at the end of the `Combobox` list that opens `SheetForm` |
| `keepScroll`, `useEscapeClosesList` | Nothing: `Combobox` works in a Sheet or Dialog by itself |
| `AppSidebar`, `AppNavItem`, `AppNavGroup` | The app's own `components/layout/app-sidebar.tsx`, built from the Sidebar parts |
| `SidebarToggle` | shadcn's `SidebarTrigger`, which now carries its label |
| `AppSidebarSearch`, `AppSidebarNotifications`, `AppTopBarSearch` | Renamed `SidebarSearch`, `SidebarNotifications`, `TopBarSearch` |
| `AppUser.role` | `AppAccount`'s `detail` |
| `RelativeTime` | `ago()` from `aperia-ds5/format`, in the app's own markup |
| `AspectRatio` | Tailwind's `aspect-*` class on the picture or its box, such as `aspect-video` |
| `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`, `useCarousel`, `CarouselApi` | A row in a `ScrollArea` that scrolls sideways (`ScrollBar orientation="horizontal"`) |
| `ContextMenu` and its parts | A `DropdownMenu` on the row's or the record's More Actions button |
| `DirectionProvider`, `useDirection` | Nothing: every Aperia app runs left to right |
| `Drawer` and its parts | `Sheet` (`side="bottom"` for a panel from the bottom edge) |
| `Menubar` and its parts | A `DropdownMenu` for each menu, on a `Button` |
| `NavigationMenu`, its parts, `navigationMenuTriggerStyle` | The app's `Sidebar`, or its own links in `TopBarContent` for a top bar alone |
| `NativeSelect`, `NativeSelectOption`, `NativeSelectOptGroup` | `Select` in a `Field` |
| `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle` | Several `AppPane`s side by side in `AppMain` (a split view) |

None of these were imported from `aperia-ds5` by Sales Portal or Titan, which each use their own local copies, so
neither app breaks today. An app on `aperia-ds5` that used one changes as shown below.

- **Removed `EmptyState`.** Build an empty state from the `Empty` parts. The Empty States page shows the composition.
  `EmptyState`'s `icon` prop becomes an `EmptyMedia` with `variant="icon"`. `NoResults` is unchanged.

  ```tsx
  <Empty>
    <EmptyHeader>
      <EmptyMedia variant="icon"><InboxIcon /></EmptyMedia>
      <EmptyTitle>No Tasks</EmptyTitle>
    </EmptyHeader>
    <EmptyContent><Button>Add Task</Button></EmptyContent>
  </Empty>
  ```

- **Removed `ImagePicker`, `ImagePreview`, `IMAGE_FORMATS`, `resizeImage` and `ImageFormat`.** An image is a file, so a
  logo is a `FilePicker` limited to one file. A picked or saved image shows as a 40px thumbnail with its Remove button.
  The wide preview with a placeholder icon, the fixed logo, cover and email sizes, and the data URL output are gone,
  and `FilePicker` uploads the file as picked. Resizing to a fixed size is the app's own code: copy `resizeImage` from
  0.3.0-rc.3 and call it inside `upload`.

  ```tsx
  <FilePicker id="logo" label="Logo" files={files} onChange={setFiles}
    max={1} accept="image/*" hint="PNG, JPEG, WebP or SVG."
    upload={async (file) => {
      const logo = await resizeImage(file, IMAGE_FORMATS.logo) // the app's own copy
      return save(logo) // StoredFile, or a refusal string
    }}
    href={(id) => `/files/${id}`} />
  ```

- **Removed `ConfirmDialog` and `SheetDelete`.** A confirmation is `AlertDialog` with its parts. A sheet's Delete is a
  destructive `Button` in `AlertDialogTrigger`, in `SheetForm`'s `start`, inside `ReasonTooltip` when it is blocked
  (Confirmations and Delete page). `AlertDialogAction` is primary by default, so a removal passes
  `variant="destructive"`. The `pending` prop is gone. A blocked Delete is now a disabled button inside
  `ReasonTooltip`, so the focus ring is on the wrapper and the cursor is not `not-allowed`.

  ```tsx
  <AlertDialog open={open} onOpenChange={setOpen}>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Confirm Delete Contact</AlertDialogTitle>
        <AlertDialogDescription>This permanently deletes Dana Whitfield.</AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction variant="destructive" onClick={() => deleteContact(id)}>Delete</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
  ```

- **Removed `DayRangeFields`.** Use `DatePicker` with `mode="range"`, which has the same YYYY-MM-DD values and an empty
  string for an open end. Users now pick days in a calendar, with no typed date fields. An open start ("Until …") can
  no longer be picked. For that, use an "is before" filter.

  ```tsx
  // before
  <DayRangeFields label="Requested" from={from} to={to} onChange={(f, t) => set(f, t)} />
  // after: a screen reader hears "Requested 11/01/2026–11/30/2026"
  <DatePicker
    mode="range"
    aria-label="Requested"
    value={{ from, to }}
    onChange={({ from, to }) => set(from, to)}
  />
  ```

- **Removed the exports `useFieldNote` and `describedBy`.** `FieldNote` is now internal to the library, like
  `IconButton`. Write a disabled field's reason as its `FieldDescription`, with the description's `id` in the field's
  `aria-describedby`.

  ```tsx
  const noteId = useId()
  <SelectTrigger id="merchant" aria-describedby={noteId}>…</SelectTrigger>
  <FieldDescription id={noteId}>
    {disabled ? "Pick a prospect first." : "Only merchants boarded for this prospect."}
  </FieldDescription>
  ```

- **Removed the picker family: `EntityPicker`, `PickField`, `DraftField`, `SAVED`, `AddOption` and the helpers
  around them.** A record picker is shadcn's `Combobox`, and a short fixed list is a `Field` with a `Select`. The
  Combobox page shows both, and how an Add row at the end of the list opens the record's form in a `SheetForm` and picks
  the saved record. Lost with them: the note "Added. It cannot be picked here." (a saved record the list never shows
  now leaves an id the field cannot display, with no note), the automatic "no Add inside Add" (an app passes no Add
  row to pickers inside a form an Add row opened), `DraftField`'s "Added. Edit it on its own page." (an app builds a
  drafted item from `Select` and `SheetForm`), and the "Nothing matches." line (a list with an Add row always has that
  row). `useAdded` and `useAdding` are gone too: the form takes the typed name as a prop.

  A record picker, in place of `EntityPicker`:

  ```tsx
  <Combobox items={prospects} value={picked} onValueChange={(p) => onChange(p?.id ?? null)}
    itemToStringLabel={(p) => p.name} filter={(p, q) => matches(p.name, q.trim())}>
    <ComboboxInput placeholder="Find a prospect" />
    <ComboboxContent>
      <ComboboxEmpty>Nothing matches.</ComboboxEmpty>
      <ComboboxList>
        {(p) => (
          <ComboboxItem key={p.id} value={p}>
            <Avatar className="size-6"><AvatarFallback>{initials(p.name)}</AvatarFallback></Avatar>
            {p.name}
          </ComboboxItem>
        )}
      </ComboboxList>
    </ComboboxContent>
  </Combobox>
  ```

  A short fixed list, in place of `PickField`:

  ```tsx
  <Field>
    <FieldLabel htmlFor="stage">Stage</FieldLabel>
    <Select value={stage} onValueChange={setStage}>
      <SelectTrigger id="stage"><SelectValue placeholder="Pick a stage" /></SelectTrigger>
      <SelectContent>
        <SelectItem value="open">Open</SelectItem>
        <SelectItem value="won" disabled>Won</SelectItem>
      </SelectContent>
    </Select>
  </Field>
  ```

  Adding a record from a picker, in place of `add` and `AddOption`: put an Add item at the end of `items`. Picking it
  calls `details.cancel()` and opens the form in a `FormSheet` through `useSheet`. When the form saves, close the
  sheet and pick the new id. Combobox's Guidelines tab shows the whole field, about 43 lines beyond a plain picker.

  ```tsx
  const sheet = useSheet("")
  <Combobox items={[...prospects, ADD]} value={picked}
    onValueChange={(next, details) => next === ADD
      ? (details.cancel(), sheet.show(typed)) : onChange(next?.id ?? null)}
    filter={(row, q) => row === ADD || matches(row.name, q.trim())}>…</Combobox>
  <FormSheet open={sheet.open} onOpenChange={sheet.onOpenChange} title="Add Prospect">
    <ProspectForm key={sheet.key} name={sheet.record}
      onSaved={(id) => { sheet.onOpenChange(false); onChange(id) }} />
  </FormSheet>
  ```

  `matches`, `startsWith` and `matchRange` are unchanged exports (their source moved to `lib/search.ts`). `keepScroll`
  and `useEscapeClosesList` are deleted, because `Combobox` does their work now.

- **Removed `AppSidebar`** with its types `AppNavItem` and `AppNavGroup`. An app writes its own
  `components/layout/app-sidebar.tsx` from the Sidebar parts, which carry the Aperia look, so it matches every other
  Aperia app. `SidebarSearch`, `SidebarNotifications`, `SidebarTrigger` and `AppAccount` cover the parts with behavior. The Sidebar page
  shows the composition, and `docs/design-language/recipes/app-sidebar.tsx` is a full example. Sales Portal and Titan
  already have their own `app-sidebar.tsx`, so neither changes.

  ```tsx
  // components/layout/app-sidebar.tsx in the app
  <Sidebar variant="inset" collapsible="icon">
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton asChild><Link href="/"><Logo /><span>Sales Portal</span></Link></SidebarMenuButton>
          <SidebarTrigger />
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem><SidebarSearch onOpen={openSearch} /></SidebarMenuItem>
            {PAGES.map((page) => (
              <SidebarMenuItem key={page.href}>
                <SidebarMenuButton asChild isActive={pathname.startsWith(page.href)} tooltip={page.label}>
                  <Link href={page.href}><page.icon /><span>{page.label}</span></Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
    <SidebarFooter><AppAccount user={user} detail={user.email} onSignOut={signOut} /></SidebarFooter>
    <SidebarRail />
  </Sidebar>
  ```

- **Breaking: `AppAccount` takes `detail`, and `AppUser` has no `role`.** `detail` is the line under the name, in the
  sidebar row and in the menu's header: text (such as an email) or an element (such as a role `Badge`). The row
  follows shadcn's `NavUser` with no gap between the name and the line: 52 tall with a text line, 56 with a badge, 48
  with none. `user={{ name, role }}` becomes `user={{ name }} detail={<Badge variant="secondary">{role}</Badge>}`, or
  `detail={email}`.
- **Breaking: `SidebarToggle` is removed; shadcn's `SidebarTrigger` does its job.** It is named for what a click does
  ("Open sidebar" or "Close sidebar", on a phone too), has a tooltip, and in `SidebarHeader` takes an entry's look. It
  is 32px (`size="icon"`) where shadcn's is 28, in the pane header on a phone too. `<SidebarToggle rail />` becomes
  `<SidebarTrigger />`.
- **The header row lays itself out.** A `SidebarMenuItem` that holds a `SidebarTrigger` (as a direct child) lays out
  the logo's `SidebarMenuButton` and the trigger, and hides the name on the rail. Drop `size="lg"` from the logo
  button and delete its layout classes; leaving them in still works, and a plain `className` still overrides.
- **Breaking: renames.** `AppSidebarSearch` → `SidebarSearch`, `AppSidebarNotifications` → `SidebarNotifications`,
  `AppTopBarSearch` → `TopBarSearch`, each still imported from `"aperia-ds5"`.
- **Code Connect:** the Figma `Sidebar` (`30513:3122`) connects to `Sidebar` and prints the parts composition
  (`sidebar.figma.ts` replaces `app-sidebar.figma.ts`). The new Figma `Account` (`30602:1157`) connects to `AppAccount`.
  In Figma, `Sidebar / AppSidebar` is named `Sidebar` again (its published name), and the footer is an `Account`
  instance. Its `Detail` slot (with `Show Detail`) maps to `detail`, and its Hover, Active and Focused states match
  the code. `Sidebar / Header Button` is 32px and is the Sidebar's `SidebarTrigger`.
- **Removed `RelativeTime`.** Show how long ago with `ago()` from `aperia-ds5/format`, which `RelativeTime` used, in the
  app's own markup.
- **Removed nine components no Aperia app uses:** `AspectRatio`, `Carousel`, `ContextMenu`, `DirectionProvider`,
  `Drawer`, `Menubar`, `NavigationMenu`, `NativeSelect` and the `Resizable` panels, each with its parts and hooks. The
  table above names what replaces each. Sales Portal, Titan and Ask Nanci render none of them, from `aperia-ds5` or
  from a local copy. Their pages and stories are gone, and the packages only they used are no longer dependencies:
  `vaul`, `embla-carousel-react` and `react-resizable-panels`. An app that still imports one, or `RelativeTime`, gets
  a lint error from `aperia-ds5/eslint` that names what to use instead.

### Breaking: deprecated APIs removed

Sales Portal and Titan import the chart parts from the root and pass `SheetForm`'s `ready`, so both change as shown
below. No app uses the removed DataTable parts.

- **Removed the chart parts from the root barrel.** `ChartContainer`, `ChartTooltip`, `ChartTooltipContent`,
  `ChartLegend`, `ChartLegendContent`, `ChartStyle` and `ChartConfig` come only from `aperia-ds5/chart`, beside
  recharts and the house chrome. Move them to that import line.

  ```tsx
  // before
  import { CardContent, ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "aperia-ds5"
  import { Bar, BarChart, XAxis } from "recharts"
  // after
  import { CardContent } from "aperia-ds5"
  import { Bar, BarChart, XAxis, ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "aperia-ds5/chart"
  ```

- **Removed `DataTableFilter`, `DataTableColumnHeader`, and `DataTable`'s `filterColumn` and `filterPlaceholder`.**
  A hand-built table puts `DataTableToolbar` where `DataTableFilter` was, with `search`. A heading is its text, and it
  sorts by default, as the entry on `headingSort` below says.

  ```tsx
  // before
  <DataTable columns={columns} data={rows} filterColumn="email" filterPlaceholder="Search emails" />
  { accessorKey: "merchant", header: ({ column }) => <DataTableColumnHeader column={column} title="Merchant" /> }
  // after
  <DataTable columns={columns} data={rows} search={{ placeholder: "Search emails", column: "email" }} />
  { accessorKey: "merchant", header: "Merchant" }
  ```

- **Removed `SheetForm`'s `ready`.** The save button stays enabled while the save is not running, and pressing it
  checks the form, so users see what is missing (Errors and Validation). Delete the prop, and check the draft in
  `onSubmit` with `form.check(schema, draft)`, which returns the parsed values or null with each field's message
  shown. A save that must wait, such as for an upload (`isUploading(files)`), waits in `onSubmit`.

  ```tsx
  // before
  <SheetForm form={form} onSubmit={save} pending={pending} submit="Save Changes" ready={Boolean(draft.name.trim())}>
  // after
  <SheetForm
    form={form}
    onSubmit={() => {
      const values = form.check(schema, draft)
      if (values) save(values)
    }}
    pending={pending}
    submit="Save Changes"
  >
  ```

### Added and changed with the cuts

- **Added `DatePicker`** (and `type DayRange`). It is shadcn's Date Picker composition, an outline button that opens a
  `Popover` with a `Calendar`, for one day (`mode="single"`, the default) or a span of days (`mode="range"`).
  - It is controlled. Values are YYYY-MM-DD strings, with an empty string for none, and a span is `{ from, to }`. Dates
    show as MM/DD/YYYY.
  - The calendar icon is at the right end of the field, as `Select`'s chevron is, so date fields line up with other
    fields. It takes `Field`'s error, disabled and width states like a `Select`.
  - The calendar has month and year lists in its caption, shows one month below the `md` breakpoint and two above it
    for a span, and has Clear under it while there is a value.
  - A calendar marks today in the library's time zone (Chicago, as `today()` in `aperia-ds5/format`), not the
    browser's. Opening it puts focus on the picked day, or on today.
  - The trigger's name for a screen reader is its label and then the date shown, or "No date", whether the label comes
    from `aria-label`, `aria-labelledby` or a `FieldLabel`.
  - The first day picked in a span leaves the end open. A span saved with only its end keeps that end when a start on
    or before it is picked.
- **Changed: an `AlertDialogAction` whose `onClick` returns a Promise keeps the dialog open until the Promise settles.
  Before, the dialog closed at once. This changes existing dialogs.** To close at once, return nothing. While the
  Promise runs, the action shows a spinner, Cancel is disabled and Escape does not close the dialog. A rejection keeps
  the dialog open with the new `error` prop ("<label> failed. Try again.") above the buttons, and logs the cause with
  `console.error` in development. Closing the dialog for any reason drops a running action's result. Closing returns
  focus to what opened the dialog.
- **Changed: `SheetForm` disables what sits in `start` while it saves**, so a Delete there cannot be pressed during a
  save. A read-only sheet does not disable it.
- **Changed: a date span on a filter chip reads "from 11/01/2026 to 11/30/2026", "from 11/01/2026" or "until
  11/30/2026"**, in place of "is between …". Stored filter values and matching are unchanged.
- **Changed: `ListToolbar` picks every date in a filter with `DatePicker`**, in place of typed date fields. "Is
  between" takes a span, and an open start can no longer be picked. Use "is before" for that. A saved open start still
  shows and still matches.
- **Changed: `Combobox` works inside a Sheet and a Dialog.** Its list takes clicks and wheel scroll there, and Escape
  closes the list before the sheet or dialog. Escape on a closed list inside a sheet or dialog no longer clears the
  picked value, so Continue Editing returns to a form that still has its pick. On a page it no longer clears it either
  (Fixed, below).
- **Changed: a single-pick `Combobox` selects its text when it takes focus**, so typing replaces the pick.
- **Changed: `Combobox` rows are as tall as `Select`'s rows** (4px taller than before), and the list shows about 12 rows
  before it scrolls, where it showed about 8. The chip input's placeholder is muted, and after a chip the input takes
  no width until it is focused.
- **Changed: `SheetForm` ignores a submit that started in another form**, such as a form in a popover inside the sheet
  or the form of a sheet opened over it, so it no longer saves the sheet.
- **Changed: a sheet that takes focus over another sheet no longer selects the first field's text.** The caret goes to
  the end, as it does over a page.
- **Changed: focus return counts Enter and Space as presses**, as it counts a click, so a sheet opened with the keyboard
  returns focus to what was pressed, also after a confirm closed in between. A key pressed in a `Combobox`'s or
  `Command`'s own search does not count, so focus returns to what opened that popup.
- **Changed: `Calendar` has no fill of its own**, so it shows the fill of what it sits on and looks the same alone and
  in a `DatePicker`.
- **Changed: `FilePicker` no longer shows "Up to N files." under a full list**, because nothing more can be added. A
  file picked past the limit is still refused, in words that fit the limit: "Up to 5 files." or "Only one file can be
  added."

### Changed: a record opens from its name

A table row no longer opens its record on a click. The record's name is a link in the Link color, so users see what
opens the record and can open it in a new tab. A row keeps its fill under the pointer as a reading aid, with the
arrow pointer. In a cell, anything users can click is in the Link color, and everything else is plain text.

- **Added `RecordLink`,** from `aperia-ds5` beside the `Table` parts and from `aperia-ds5/data-table`. It renders an
  `<a>` with `href`, the app's router link with `asChild`, or a `<button type="button">` with `onClick` for a sheet, all
  with one look: the Link color, an underline on hover and focus, the focus ring, and text that ends in "…" past 320
  wide. Use it as well for a link to another record, a button that opens a dialog, and a preview trigger such as "+2".
- **Deprecated `opensOnClick` and `openable`.** They still work, for apps on 0.3.x, and a later release removes them.
  The rows they mark keep the arrow pointer now. The app lint config (`aperia-ds5/eslint`) flags both imports with
  what to use instead.
- **`TableRow` keeps the arrow pointer**, even over its text, and `[data-opens]` no longer gives a row the hand.
- `DataTable`'s `onRowOpen` and `rowLabel`, added during 0.4.0, are gone before release. Put a `RecordLink` in the
  name column's `cell`.

Migrate each table that opens records:

1. Take `{...opensOnClick(label, open)}` or `{...openable(label, open)}` off the `TableRow`.
2. Wrap the record's name in its cell in a `RecordLink`: `href` for the record's page (or `asChild` around the app's
   router link), or `onClick={open}` for a sheet.
3. Remove `font-medium` or any other look the name cell had to mark the row as openable.
4. Give any other clickable cell content, such as a link to another record or a "+2" preview trigger, a `RecordLink`.

```tsx
// before
<TableRow {...opensOnClick(`Open ${deal.name}`, () => router.push(`/deals/${deal.id}`))}>
  <TableCell className="font-medium">{deal.name}</TableCell>
// after
<TableRow>
  <TableCell>
    <RecordLink asChild>
      <Link href={`/deals/${deal.id}`}>{deal.name}</Link>
    </RecordLink>
  </TableCell>
```

### Added: Rows per Page

The footer under a list has Rows per Page at its right end, so users can show 25, 50, 75 or 100 records on a page. The
count stays at the left end, and the pages now sit in the middle. Picking a size goes back to page 1. Rows per Page is
hidden on a phone and on a list that fits one page of 25.

- **`ListPager`** takes `onPageSizeChange`: a hand-built list shows Rows per Page once it passes it, and until then the
  footer has no picker. It also takes `pageSizes` (25, 50, 75 and 100 by
  default) and `rowsPerPage` (`false` leaves it out). `href` gets the page size as its second argument, so each page's
  address carries it.
- **`DataTable`** and `DataTablePagination` show Rows per Page by default, with no code: a size picked there sets the
  table's `pagination` and page 1, which a table whose app owns the paging gets through `onPaginationChange`.
  `rowsPerPage={false}` leaves it out.
- **Added `readPaging`, `pagingAddress` and `PAGE_SIZES`** to `aperia-ds5/list` and the root entry. `readPaging` reads
  the page and the page size from the address (`?page=4&size=50`), and `pagingAddress` writes them back, leaving out
  page 1 and a size of 25, as the Paging page's address rule says. The app keeps the page and the size in the address
  with them and `ListPager`'s `href`; `DataTable` does not write the address (the List Pager page and the Data Table
  guide show the recipe).
- **Changed: the pager is the footer of the list's card.** `DataTable` draws its count, pages and Rows per Page as the
  table card's `CardFooter`, under a divider, and the toolbar stays on the page above the card. `DataTableContent`
  takes the new `footer` prop, and `DataTablePagination` renders a `CardFooter`, so a hand-built table passes
  `footer={<DataTablePagination table={table} />}` in place of a `DataTablePagination` under the table. A list built
  from `Card` and `Table` puts its `ListPager` in a `CardFooter` the same way. Any other card's footer holds at most a
  line about the card.
- The pager's card footer keeps the card's white, not a card footer's muted fill, and is as tall as a row
  (`bg-card py-2` on the `CardFooter`).
- **Changed: `DataTable`'s column headings sort by default** (`headingSort` is now on). A heading and the Sort button set
  one sort, and each shows the other's change. A heading sorts in its column's own direction, then in the other. A
  table with no `sort` has no Sort button, so every column that can sort sorts from its heading, and a third press
  returns the list's own order. `headingSort={false}` keeps headings plain text. `DataTableContent`'s `sort` also takes
  `true` for a table with no Sort button.
- **Changed: Sort lists every column that can sort, the same columns whose headings sort.** `DataTable`'s `sort` now
  only renames a column, moves it in Sort's menu, or sets its `starts`; a column it leaves out still follows in column
  order, so a list passed as a subset now shows every sortable column. `sort={true}` shows Sort with each column named
  by its heading. Take a column out of both with `enableSorting: false`. Added `dataTableSortFields(table, overrides?)`,
  which a hand-built table passes to both `DataTableToolbar` and `DataTableContent`. A column whose field sets no
  `starts` now starts in TanStack's direction for its values (descending for numbers), not always ascending.
- **Changed: the sort icon.** With a Sort button, an unsorted heading shows ⇅ only on hover and keyboard focus, and
  never on a touch screen, where a tap still sorts. With no Sort button, ⇅ shows at rest, muted. A sorted heading
  always shows its arrow.
- With no `noun`, `DataTable`'s empty state reads "No Items".
- **`ListPager`'s `noun` is optional.** Without one the count reads "3 items" or "1–25 of 312 items", and so does
  `DataTable`'s.

### Other changes

- **Unsaved Changes.** The confirmation that `FormSheet`, `SheetForm` and a `Dialog` with `dirty` show before closing
  typed work takes the UI Style Guide's words: the title "Unsaved Changes" (was "Discard Changes?") and the message
  "You have unsaved changes. Do you want to discard your changes?" (was "What you entered in this form is lost.").
  Continue Editing and Discard Changes stay. Delete confirmations in the docs follow the guide too: "Confirm Delete
  \<Item\>" with Cancel and Delete.
- **Combobox: With Media story.** A picture at the start of each option, and the picked one's at the start of the field.
- **NoResults** says what to change, in the UI Style Guide's words: "Modify your criteria and search again." It
  replaces "No matching results." The new `by` (`"search"`, `"filters"`, `"both"`) names what narrowed the list. A
  search alone now shows the line, where it showed the title alone. Clear Filters shows only with filters. `DataTable`
  passes `by` itself.
- **Shell zones.** The shell is now named in five zones: App Shell, Sidebar, Top Bar, Main Content, and Pane. An app
  has a sidebar, a top bar, or both. The bar with the breadcrumb, called the top bar until now, is the pane header.
  - `AppMain` lays out the top bar and main content beside the sidebar, or alone in a shell without one.
  - `TopBar` is the top bar, a bar in the sidebar color above main content, for the navigation of an app without a
    sidebar or for controls that apply to every page. It has three parts, `TopBarStart` (the logo and product name),
    `TopBarContent` (the pages, or Search) and `TopBarEnd` (Notifications and the account), with the jobs the
    sidebar's header, content and footer have. `end` is a shorthand for `TopBarEnd`.
  - `AppAccount` is the account and its menu, so an app with a top bar alone has one. In `SidebarFooter` it is a row
    with the picture, the name and its `detail` (built like shadcn's `NavUser`), and in `TopBarEnd` it is the picture
    alone.
  - The sidebar's look now lives in shadcn's sidebar parts, so a sidebar an app builds from `SidebarHeader`,
    `SidebarContent`, `SidebarGroup`, `SidebarMenuButton` and `SidebarFooter` looks like every other Aperia sidebar. An app that uses those parts directly gets the new spacing below, and the current page now inverts
    (`sidebar-primary` fill) where it took the `sidebar-accent` fill. The full-width entries, header and footer apply
    to the open `inset` sidebar through `--sidebar-gutter` on the sidebar, so an app's
    `className` on those parts still overrides their padding. The current subpage (`SidebarMenuSubButton`) inverts like
    the current page. The Sidebar stories now build an Aperia sidebar from the parts (Default, Collapsed, With Group
    Labels, With Submenus, Loading), in place of shadcn's demos of the plain, floating and right-side variants. The
    Sidebar page's Anatomy names the sidebar's own parts (header, content, group label, menu entry, footer); Search,
    Notifications and the account are described as what those parts hold. The rail, the phone's sheet and the other variants keep
    8px at each side, so entries no longer touch the sheet's edges on a phone.
  - `TopBarSearch` is Search in the top bar, a button that looks like a search field and opens the app's search
    dialog, in place of `SidebarSearch`.
  - `AppPane` is one pane, a rounded panel in main content. Several side by side make a split view.
  - `AppHeader` (the pane header) gains `end`, a slot for controls that belong to the whole pane, and
    `sidebar={false}` for a shell without a sidebar.
  - The shell's spacing follows the Figma App Shell spec, so the zones line up with or without a top bar:
    - The sidebar's header, the top bar, and the pane header are one band, 40px tall (4px around a 32px row). With a
      top bar, the logo sits on the line of the top bar's controls. Without one, it sits on the line of the
      breadcrumb. The sidebar's header was 56px.
    - The first menu entry starts 12px under the sidebar's header, so under a top bar it sits on the line of the
      breadcrumb.
    - The sidebar has no dividers: the ones under its header and above the account menu are gone.
    - Menu entries run the sidebar's width, so the current page's fill ends 8px from the pane. They sat 8px further in.
    - The sidebar's parts line up on two edges, 16px from the window and 16px from the pane. The collapse button's icon, the ⌘K hint, the
      unread count, and the account's chevron end on one line, and the account's picture starts on the line of the
      menu icons. The account button reaches the sidebar's foot, so its fill ends on the pane's bottom edge.
    - The pane header is 40.5px with its divider. It was 56px.
    - The collapsed rail keeps its buttons 16px from the window's edge, and the pane starts 8px closer to it. As the
      sidebar collapses and opens, the entries' side padding moves with its width, on `--rail-duration` and
      `--rail-ease`, which the sidebar's width now uses too, in place of 200ms linear.
  - No code breaks: `SidebarInset` around `AppHeader` still renders one pane beside the sidebar.
  - Docs: App Shell is now one page under Foundations, Layout, and takes Scaffold's place and its "Where each thing
    goes" table. The sidebar's parts and behavior have their own Sidebar page under Components, Navigation. The pane
    header moved to Page Layout. The sidebar's rules moved to Sidebar, the pane header's to Page Layout, and
    Scaffold's two rules to App Shell.

- **DataTable** A column with `meta: { align: "right" }` lines its heading and cells up at the right.

- **DataTable** `columnsMenu` is off by default. The Columns menu only shows and hides columns, with no saved view and
  no column order, so a list shows it only when it asks for it. A table that relied on the default passes
  `columnsMenu`.

- **Dialog** `size` on `DialogContent`, three widths from `sm` up, each for one kind of content: `"default"` (384px, as
  before) for a short step with a few fields, `"lg"` (672px) for a longer read or a two-column layout, and `"xl"`
  (1152px) for a table to review. On a phone every size keeps its margin on every side, and on a screen narrower than
  `lg` or `xl` the dialog stops 16px from each edge. An app's own `sm:max-w-*` on `DialogContent` still wins. No
  existing dialog changes. The Sizes story shows each one.

- **Dialog** `dirty` and `pending` on `Dialog`, the check before closing that `FormSheet` has. With `dirty`, Escape, a
  click outside, the × and a `DialogClose` such as Cancel show Unsaved Changes first, and Continue Editing returns focus
  to where it was. With `pending`, the dialog ignores every close, hides its ×, and disables its footer's buttons, so an
  app no longer passes `showCloseButton={false}` or wraps `onOpenChange` while its action runs. The action's spinner
  stays the app's. A dialog that sets neither behaves as before; in one that sets `pending`, `DialogFooter` is a
  `fieldset`. New stories: Unsaved Input and Working. Without Close Button now shows a prompt closed by Not Now, and
  says that Escape and a click outside still close it.

- **Changed: `SheetForm`'s Cancel is an `outline` button,** like every Cancel, where it was `ghost`.
- **Changed: `ListToolbar`'s Advanced Filter shows column names without type icons,** in the builder and on the phone.
  "Remove All" is now "Clear All", a plain ghost button with no icon, as on the phone's sheet. A test that looks for
  the old name changes. The phone's filter sheet fills the screen, like every sheet.

### Fixed: components that work out of the box

A stress test (long text, tall content, small screens) found cases where a component needed a class or a wrapper from
the app. The components now handle them, so plain usage works.

**Migration for apps on 0.3.x:**

- **Dialog, Alert Dialog, Sheet:** remove any `max-h-*` or `overflow-y-auto` wrapper around the content between
  header and footer, and any full-screen phone classes on a dialog. A sheet that wraps its middle in its own padded,
  scrolling `div` now gets double padding, so remove that wrapper.
- **`ItemDescription` is one line,** not shadcn's two. Pass `line-clamp-3`, or use a Show More recipe, for a message.
- **A `Card` with a fixed `h-*` and taller content now grows.** Add `min-h-0` to keep the fixed height.
- **Sheet:** delete `sm:max-w-xl` and `data-[side=right]:sm:max-w-xl` (576px is the default now) and
  `className="border-b"` on `SheetHeader` (it has the divider). A `sm:max-w-*` you pass now widens the sheet.
- **Table:** a cell's plain text ends in "…" at 20rem. To show more of a column, put `*:max-w-*` on its cell
  (`*:max-w-none` shows it whole), or `meta: { cellClassName }` on a `DataTable` column. A `whitespace-*`, `truncate` or
  `max-w-*` of your own on the cell still takes the text over.
- **Toast:** to override the look of Sonner's own parts with `toastOptions.classNames`, end each class with `!`, such as
  `size-8!`.

What changed:

- **Dialog and Alert Dialog are never taller than the screen,** with 24px above and below. The title and buttons stay in
  view, and only the content between `DialogHeader` and `DialogFooter` scrolls, with no class. This also holds when a
  lone `<form>` wraps header, fields and footer. When that middle scrolls and holds nothing focusable, Tab reaches it
  as a region named by the title. A plain Dialog opens with focus there; an Alert Dialog still opens on Cancel.
  `CommandDialog` is unchanged.
- **The full-screen review dialog on phones is removed.** A phone shows the default dialog, top-aligned.
- **Sheet has a built-in scrolling body** between `SheetHeader` and `SheetFooter`, with the padding. `SheetForm` keeps
  its own body.
- **A sheet opens without scrolling a wide table sideways,** and a `Card` keeps its full height in a sheet instead of
  shrinking to it, so the sheet's body scrolls, not the card.
- **Long text follows one rule** (the long-text rule on Screen Sizes). `DialogTitle`, `CardTitle` and `SheetTitle` are one line ending in
  "…". `Badge`, `ItemTitle` and `ItemDescription` stay on one line and end in "…", and a badge or icon beside an
  `ItemTitle` keeps its gap. `DialogDescription`, `AlertDialogTitle`, `AlertDialogDescription`, `CardDescription`,
  `SheetDescription`, field labels, descriptions and errors, alerts and empty states wrap in full. A badge is 20px
  tall. A `StatTile` figure too wide for its tile shrinks from 24px to 12px.
- **A table cell's plain text is one line and ends in "…" at 20rem** (`TableCell`, `lib/end-with-ellipsis.tsx`), so one
  long name cannot push the other columns out of the table. A `Badge`, button or other element in the cell stays whole,
  and a `colSpan` cell is left as it is. A `DataTable` column with no `cell` shows its value as plain text, so it is
  cut too.
- **Menus fit their items.** `DropdownMenu` and the `Select` list grow to fit their items, from 8rem (the trigger's
  width, for a menu under its trigger) up to 20rem or the screen, and an item's or label's text ends in "…" past that.
  A submenu with no room beside its item opens over its menu, on screen, and a `Select` list never runs past the
  screen. The shared logic is `lib/menu-fit.tsx`. A `min-w-*` an app passes wins again.
- **A page's title is one line and ends in "…"** (`PageHeader`), as every other title does.
- **Sheets float, whichever side they open from.** From `sm` up, a sheet keeps a 16px margin from the screen's edges,
  with rounded corners, and below `sm` it fills the screen. The phone sidebar stays flush. The default width is 576px.
- **A sheet's first focus goes to the first control in view,** with the caret at the end of a field, or to its scrolling
  middle when that comes first.
- **Toast:** the × sits last in the row, after the actions, and Tab reaches it first, because Sonner fixes that order. An
  app's `toastOptions` now merge with the library's, where they replaced them.

- **`DataTable` with no rows at all shows its empty state alone,** in its Card, with no toolbar, headings or footer. The
  title is "No [Items]" from `noun` ("No Items" without one), and the new `empty` prop (`icon`, `title`, `description`,
  `actions`) sets the rest. A search or filters that match nothing keep the toolbar and show No Results as before. This
  replaces the "No results." cell. `aperia-ds5/data-table` exports `isDataTableEmpty(table)` and the type
  `DataTableEmptyState`, and `DataTableContent` takes `noun` and `empty`. A table built from the parts leaves out the
  toolbar and footer when `isDataTableEmpty(table)` is true.

**More fixes from writing every component page.** The page for each component was checked against what the three apps
set by hand, and the component now does it.

Migration for apps on 0.3.x: delete these, because the component does them.

- `position="popper"` on `SelectContent` (it is the default; pass `position="item-aligned"` for the old look).
- `collapsible` on an Accordion with `type="single"` (a second press closes the open item; `collapsible={false}` keeps one open).
- `w-px` on a table column that holds only a checkbox or a button.
- `aria-describedby={undefined}` on `SheetContent` and `DialogContent` with no description.
- `align="start"` on `PopoverContent`, and the `align`, `closeDelay` and `w-72` you passed to `HoverCard`.
- `data-invalid` on a `Field` whose control has `aria-invalid`.
- `role="listitem"` on an `Item` inside an `ItemGroup`.
- `pointer-coarse:min-h-11` on an option's row (a checkbox, radio or switch with its label).
- A `flex` and `gap` class on a `RadioGroup` row: use `orientation="horizontal"`.

What changed:

- **`Item` is `role="listitem"` inside `ItemGroup`.** An `asChild` item keeps its own element's role, and a `role` you
  pass wins.
- **`DatePicker` takes `min` and `max`** (YYYY-MM-DD). The calendar disables the days outside them and its month and
  year lists stop there. `max={today()}` is a day that has passed.
- **`Field` is invalid when its control has `aria-invalid`,** so `data-invalid` is no longer needed. `data-invalid`
  still marks it, and `data-invalid={false}` keeps it plain.
- **Option labels are touch size on a touch screen.** A row with a checkbox, radio or switch is 44px tall and its
  label fills the row. A choice card is 44px or more. A mouse sees no change.
- **`PopoverContent` defaults to `align="start"`** (it was `center`), is never wider than the screen has room for, and
  has no padding when it holds a `Command` or an `ItemGroup`. It stays 8px from the screen's edges, which also moves a
  popover that opens near an edge. A trigger at the right end of a row passes `align="end"`.
- **`SheetContent` and `DialogContent` pass `aria-describedby={undefined}` themselves** when they have no
  description, so Radix does not warn.
- **`HoverCard` defaults to `align="start"`, a 100ms close delay and 288px wide,** capped at the screen.
- **`Select`'s list opens under its trigger** (`popper`). Pass `position="item-aligned"` for the old look.
- **A disabled `Select`, and an option that cannot be picked, stay in reach of the keyboard,** with no prop to add. A
  disabled select stays in the Tab order, marked `aria-disabled`, so a screen reader reads it with the reason its
  `aria-describedby` points at. It still does not open or change, and its value stays out of the form. In the open
  list, the arrow keys and typing reach a disabled `SelectItem`, marked `aria-disabled`. Enter, Space or a click on it
  picks nothing and the list stays open. A `ReasonTooltip` in it opens while the keyboard is on it, and a screen reader
  reads the reason as the option's description. Escape closes the reason first, then the list, as in a
  `BlockedMenuItem`. Typing on a closed select still skips the option. The trigger's disabled look now keys on
  `data-disabled`, so a `disabled:` class an app put on `SelectTrigger` becomes `data-disabled:`.
- **`Accordion` with `type="single"` closes the open item on a second press,** and its trigger is 44px tall on a
  touch screen.
- **`Checkbox` `indeterminate` shows a dash** in a filled box.
- **`RadioGroup` takes `orientation="horizontal"`** for a row that wraps on a narrow screen.
- **`Textarea` stops growing at `max-h-60`.**
- **A table column that holds only a checkbox or a button hugs it,** with no `w-px`.
- **`Progress` passes `value` and `max` to its root,** so a screen reader hears the amount (`aria-valuenow`), and a value
  outside 0 to `max` is drawn as 0 or full instead of sliding the bar out of place. A count past its limit needs no
  clamping in the app.
- **`ScrollArea` shrinks in a flex column.** `Tooltip` needs no provider.
- **Sidebar `outline` entries are readable in Light.**
- **`Breadcrumb` stays on one line,** and a long crumb ends in "…".
- **Clicking an `InputGroup` addon focuses a `textarea` too.**
- **ListToolbar on a phone:** filters that are on no longer show as chips. The Filter button's count badge shows how
  many, and its sheet lists and clears them.
- **`Badge`:** `ghost` and `link` change on hover only as a link does, and a destructive link badge now changes on hover in
  Dark.
- **A destructive `Alert` colors only its icon.** The title stays in the foreground color and the description in the
  muted description color, as on a default Alert, and a button in `AlertAction` keeps its own colors in every variant,
  so an outline Try Again is no longer red. Why: the color rule on Color (Keep each color for what it marks) puts a
  color only on the element that marks, here the icon that shows the alert's kind. An app's warning sets its fill on the
  `Alert` and its color on the icon alone, such as `bg-status-amber` and `text-status-amber-foreground`; the
  description no longer follows a color set on the `Alert`.
- **`EmptyContent`'s actions sit in a centered row that wraps.**
- **An `ItemGroup` straight inside a `Card` runs edge to edge,** with its text on the card's 16px line. This holds only
  when it sits right in the `Card`, not inside `CardContent`: move one in `CardContent` up a level and drop its
  negative margins.
- **`AppAccount` sizes its avatar with `size`.**
- **`Combobox` keeps its pick when Escape is pressed with the list closed,** on a page too, where Base UI emptied the
  field or removed every chip. In a sheet or dialog that Escape still closes the panel. Only the clear button, and
  Backspace on chips, remove a pick.
- **`DatePicker` keeps the picked day when it is picked again,** and closes the calendar as any pick does, where it
  emptied the field. Clear is the one way to empty a field of one day. A span, and a `Calendar` alone, are unchanged.
- **`DataTable`'s search finds a row by the text its cells show** as well as the values they store, and ignores the
  spaces around what was typed, so "$482" and "482,150" find a Volume shown as "$482,150". It reads text as every list
  search does (`matches`: capitals, accents and punctuation aside), on one column (`search.column`) too, which was
  thrown by capitals. A number is also found as `money` writes it, and a YYYY-MM-DD day or a `Date` as `formatDate`
  writes it. A column whose cell shows other text, such as a label for a stored code, takes
  `meta: { searchText: (record) => text }`. A table on `useTable` that filters its own rows passes
  `globalFilterFn: dataTableSearch<Row>()`, new in `aperia-ds5/data-table`. A search the app owns gets the text as
  typed, as before.
- **`ToggleGroup` takes `required`,** which keeps one option on in a group of one choice: pressing the option that is on
  changes nothing and sends no change. Before, nothing could keep it on, and a group on `defaultValue` could not be
  guarded at all. `ListToolbar`'s operators and `SortControl`'s direction use it in place of their own guards, with no
  change in behavior. An app's `next && setValue(next)` guard can go.
- **`DatePicker` keeps a one-day span when its day is picked again,** where the calendar emptied both ends. A pick
  never empties a span; Clear does.
- **`Calendar`'s year list reaches 10 years ahead,** as a `DatePicker`'s does, where it stopped at the current year, and
  its today is the library's day in Chicago, not the browser's. `startMonth`, `endMonth`, `today` and `timeZone` still
  set them.
- **`Textarea` starts as many lines tall as its `rows`,** up to 240, where `rows` did nothing. A `min-h-*` class still
  takes over.
- **`Field` ties its help text and error to its control and dims its label while the control is disabled,** with no
  `aria-describedby` or `data-disabled` from the app, for `Input`, `Textarea`, `Select`, `Combobox`, `DatePicker`,
  `Checkbox`, `Switch` and `RadioGroup`. A `FieldSet`'s own help text describes the group, and an `aria-describedby` the
  app sets comes first. A checkbox, radio or switch beside a label that wraps lines up with its first line, with or
  without `FieldContent`.
- **`InputGroup` looks disabled only when its control is,** not when a button in it is, and its addons dim with the
  control.
- **`Combobox`:** a long option ends in "…" on one line. A disabled option's `ReasonTooltip` opens while the keyboard is
  on the option, and a screen reader reads it as the option's description. A disabled `ComboboxInput` stays in the Tab
  order, marked `aria-disabled`, so its reason is in reach; it still opens nothing and keeps its pick.
- **`SheetFooter` puts its buttons in a row at its end, under a divider,** and stacks them on a phone with the action on
  top, as `DialogFooter` does. An app's `flex-row justify-end border-t` on it can go; a footer that stays a column takes
  `flex-col`.
- **Focus goes back to what opened a `Sheet`, `Dialog` or `CommandDialog` the app opened from its own state,** such as a
  button, a menu item or ⌘K, where it fell to the start of the page. The phone sidebar gets it back too. After Clear
  Filters in `NoResults`, focus moves to the list's search.
- **`PopoverContent` is never taller than the room on the screen,** and scrolls inside past it. A `PopoverTitle` names
  it for a screen reader and ends a long title in "…", and a `PopoverDescription` describes it. An `aria-label` the app
  passes still names it.
- **`HoverCardContent` is never taller than the room on the screen,** and its summary scrolls inside it. It and
  `DropdownMenuContent` stay 8px from the screen's edges (`collisionPadding`), where they sat flush on a phone.
- **`Command`:** an item's text ends in "…" on one line, so a truncating `span` around it can go, and a screen reader
  reads `CommandEmpty`'s line as it appears.
- **`AlertDialog`:** a consequence too long for the screen scrolls in the header, with the footer in view, and an app's
  `sm:max-w-*` replaces the size's width.
- **`Alert`:** one line of text beside the icon is no longer 2px too tall, so `gap-y-0` can go, and the action takes a
  column of its own, so a long title wraps before a wide action.
- **`Toaster`'s action button is the small Outline button** in the toast's text color, where Sonner drew it solid black.

Also delete: hover overrides on badges, the description color on a colored Alert, `flex-row` on `EmptyContent`, the
negative margins on an `ItemGroup` in a `Card`, and `p-0` on a `Popover` that holds a list.

### Docs

The design docs and the agent skill were rebuilt.

- **Button's page is the one page for buttons.** It shows every variant and size with its use (the new Options section
  of the page template), then Choosing a variant and Choosing a size. The Buttons and Actions page is folded into it, so
  its rules are now Button's, and a link to the old page opens Button.
- **Docs corrections:** an empty list's state sits in its Card and hugs its content, `FormSection`'s line matches its
  fields, and a collapsible card's chevron sits at the right edge. Dialog
  stays centered at every size, and its Composition puts long content between the header and the footer.
- **The destructive-color rule on Confirmations and Delete:** red marks only a loss that cannot be undone right away, so clearing filters or removing a tag is
  plain. Copy has a matching note.
- **Apply Template is destructive unless it offers Undo** (Confirmations and Delete).
- **Every component page shows its options, Choosing rules and Do and Don't.** The Options section, which Button
  piloted, is on all 63 pages, each with a live example, and a pattern page was checked against the same bar.
- **Banner Alerts is folded into Alert,** and a link to the old page opens Alert. Pattern components keep their
  pattern page.
- **Page tabs on a record page are the app's choice.**
- **A red state uses `<Badge variant="destructive">`** (Status and Badge). Only states that are not red use an app's
  own status colors.
- **Cancel is `outline` in every footer,** sheets included.
- **A finished action uses `toast.success` and a failure `toast.error`** in the docs and examples.
- **Show More is a recipe,** not a component (`docs/design-language/recipes/show-more.tsx`, printed in Screen Sizes'
  Composition). Long-form text shows 3 lines, then "Show More" or "Show Less" in place, only when the text is cut.
- **Card guidance:** a group keeps its card wherever it shows (page, sheet, dialog). A form's fields get no card, and a
  menu or popover holds none. The View All sheet of a record's Activity keeps the card.
- **Six pattern pages removed:** Details, History, People and Pictures, Cards and Tiles, and Selecting Rows, as too
  feature-specific, and Tables, folded into Data Table (every table rule and recipe: a record opens from its name, the
  row actions, the group row, the scroll table) and Table (the building block for a few rows read as a whole). Data
  Table is now for every list of records, even a short one. The other five pages' general rules are now on Card (lined-up values, Add in the header, and the tile rules), Item (a
  list of things that happened), Avatar (shapes, no frame, one picture everywhere, and a group of avatars), Table (the
  checkbox column), and Data Table (the count, the actions, and clearing a selection). `RelativeTime` has no page or
  guidance.
- **Anatomy shows the real component.** A page with a component draws the component itself in its Anatomy and
  examples. A wireframe is only for a page with no component: Page Layout, App Shell, and Screen Sizes.

- **One file per component.** Each component's file in the skill, `components/<dir>.md`, holds its lead and any
  guidance, then its usage, examples with code, and props, generated from its stories and prop types. Storybook renders
  the component's page from it. `reference/components/` is gone.
- **Every page in one form.** A guidance page has a lead, Principles, The app decides, an optional Choosing a …, Rules,
  an optional Reference, and Composition (`docs/design-language/page-template.md`). Anatomy, live states, and token
  values live only in Storybook, where each rule sits beside its live Do and Don't.
- **Reference section.** Lookup tables, such as Copy's element wordings and the message templates, sit in a Reference
  section after Rules and are as binding as rules.
- **Styles joined Foundations**, grouped as Layout, Visual, Content Design, and States. Spacing and Sizes is one page,
  and Surfaces and Layers, Elevation, and Border and Radius are now Surfaces and Elevation.
- **Pickers and Switches in a Grid removed.** The picker rules and examples are on Combobox, whose Choosing a picker
  sends up to 10 options that are not records to `Select`. A switch in a grid is a `Switch` with its label in a
  `Table`, and the rule on Data Table names each control in a cell by its row and its column.
- **Rules have no numbers.** A page names another page's rule in words, such as the long-text rule on Screen Sizes, and
  check-docs errors on a numbered rule and on a citation by page and number. Row actions are owned by the row-actions
  rule on Data Table.
- **check-docs checks the writing**: hedge words, contractions, sentences over 30 words, colons inside a sentence, the
  lead, the shared part names, and every rule citation against the page it cites.
- **The agent skill reads the docs site.** `SKILL.md` sends agents to `llms.txt` and the hosted pages, and compares the
  version `llms.txt` states with the app's. It holds the order of work, a need → component table that links each
  component's file, and a review checklist of failures, each linking the rule it breaks. `scripts/llms-txt.mjs` writes
  `llms.txt` from the site map and each page's lead.
- **Preview.** The docs site shows every page in full and marks a page the owner has not reviewed Preview, with a badge
  by its title and a line under its lead; `llms.txt` ends its entry with "Preview." The review states and notes, and
  the Status page, show on the dev server only.

### Figma

- **Sidebar:** the 14 sample sidebars (`Sidebar 01.` to `Sidebar 14.`) are removed. The one sidebar is
  `Sidebar` (open and collapsed), built from the sidebar parts like an app's own sidebar; the App Shell uses it. The sidebar's
  building parts (`SidebarMenuButton`, `SidebarMenuItem`, `SidebarGroup` and the rest) stay. A file that placed a
  sample sidebar keeps it, but Swap library finds no match for it: replace it with `Sidebar`. The new `Account`
  component is its footer, and `Avatar` gains `Size=2xs` (16px, for a picture inside a chip).
- **Variables:** the colors of `2. Theme` (each `-light` and `-dark` value, and the shadow colors) no longer show
  in pickers, because they do not switch with the mode. Pick colors from `3. Mode` or `1. TailwindCSS`. Layers
  that already use a Theme color keep it.
- **Effect styles:** `shadow/sm`, `shadow/md`, `shadow/lg`, `shadow/xl`, `focus/control` and
  `focus/control-destructive` describe the surfaces each is for.

## 0.3.0

The shared Aperia look moves into the library, from Sales Portal's `globals.css`, and matches the Figma library
"Aperia Shadcn Library (Enhanced)". An app now sets only its status and chart colors.

### Upgrade an app

1. `npm install aperia-ds5@0.3.0`.
2. In `globals.css`, keep `@import "tailwindcss"`, `@import "aperia-ds5/base.css"` and the `@source` line. Delete every
   override of a shared token and every `[data-slot=…]` rule the library now covers (below). Keep only the app's status and chart colors:
   copy `plugins/aperia-ds5/skills/design/assets/brand.example.css`.
3. Run `npx aperia-ds5 init` in the app and commit what it writes: it enables the `aperia-ds5:design` skill for Claude
   Code, adds the lines to `CLAUDE.md` and `AGENTS.md`, and removes rc.1's `.claude/skills/aperia-app-design` link. Each
   teammate installs the plugin once: README, Agent skill.
4. Compare the app before and after in Light, Dark and at phone width.

### Breaking since rc.2: DataTable is a list

`DataTable` is now built from the list's own parts: `ListToolbar` (through the new `DataTableToolbar`), `Table`, and
`ListPager`. Its toolbar is the one every list has: the search and the filters on the left; the slot with the Columns
menu, Sort, and the list's actions on the right. Column headings no longer sort; Sort does.

Migrate a table:

1. Write each heading as plain text: `header: "Merchant"`. `DataTableColumnHeader` still renders, as plain text, and is
   deprecated.
2. Move sorting to Sort: `sort={[{ value: "volume", label: "Volume", starts: "desc" }]}`, each `value` a column's id.
3. Replace `filterColumn` and `filterPlaceholder` with `search={{ placeholder: "Search merchants" }}`, which looks in
   every column, or `search={{ placeholder, column: "email" }}` for one column. The old props still work, deprecated.
4. Add filters with `filters={{ fields }}` (`FilterField`, each `id` a column's id; `form: "simple"` for fixed
   controls). They are stored in TanStack's `columnFilters` as `{ type, rules }`.
5. Put the list's buttons in `actions` and any other control in `children` (the toolbar's slot, before the Columns
   menu). `columnsMenu` shows the Columns menu, which is off by default from 0.4.0.
6. A hand-built table puts `DataTableToolbar` where its own toolbar was, in place of `DataTableFilter` (deprecated) and
   `DataTableViewOptions`, which now sits in the toolbar's slot. A table on TanStack's `useTable` that filters its own
   rows passes `defaultColumn: dataTableDefaultColumn<Row>()`.

### Changed

- **SheetForm** `ready` is deprecated. A save button stays enabled and the form is checked on save, so pressing it
  shows what is missing (Errors and Validation). `ready={false}` still disables the button.
- **Tokens** (`base.css`): Sales Portal's values. Page `oklch(0.975 0.002 286)`, cards white, darker muted and muted
  text (`#66666e`), destructive `#c10007` / `#ff8a8c`, accent equals muted, Dark surfaces on hue 286.
- **Primary** is `#0058cc` in both modes, white text. The Light sidebar is the navy `#002f67`, set on `--sidebar` itself.
- **One sidebar, shadcn's tokens** (rc.2): there's no `--brand` token any more. `--sidebar` and
  `--sidebar-primary-foreground` hold the navy themselves, and in Light `--sidebar-accent`, `--sidebar-border` and
  `--sidebar-ring` are white at 8%, 15% and 60% over it. Every app has the same sidebar: delete `--brand` and any
  `--sidebar-*` from the app's CSS (Titan's `#002454` goes). On the navy the steps shift slightly (hover `#0d3f7f` →
  `#144073`).
- `--border` and `--input` are foreground at 12% and 16% mixed with `transparent`, so they composite the same on every
  surface. Every border and divider is 0.5px (`--default-border-width`).
- **Shadows**: `shadow-sm` is two soft shadows that deepen in Dark; `md`, `lg` and `xl` include it.
- **Controls** (input, textarea, select, native select, input group, combobox chips, checkbox, radio, outline button,
  outline toggle, OTP slot, active tab, attachment): `control` fill (white in Light), 0.5px `input` edge, `shadow-sm`. No transparent
  border: focus and invalid are a 1px inner ring plus the 3px halo, so text no longer shifts. 40px tall below 640px.
- **Attachment** (rc.2): the control recipe instead of a 0.5px border on `card`. Idle draws a dashed outline with no
  shadow; error turns the edge destructive; focus is the control's inner ring plus halo.
- **Titled card recipe** (skill, rc.2): each part owns its space. The card has no gap or vertical padding; the
  header is 56px (12px around its 2rem row), a table follows it directly, and padded content brings its own
  (`<CardContent className="pb-4">`). A collapsed card is just its header, with no padding added back. An app with a
  copy re-copies it, drops `className="pb-0"` / `"pb-3"` from its cards, and moves padding onto the content.
- **Avatar** (rc.2), from Sales Portal's `EntityAvatar`:
  - `shape="square"` for companies, products and teams (default `circle`, so existing avatars don't change). The root
    owns the radius (`rounded-lg`, `md` at `sm`, `sm` at `xs`) and the inner line, image and fallback inherit it. Drop
    any `rounded-*` classes that squared one by hand.
  - Sizes `xs` (20px) and `xl` (48px), matching the Figma Avatar; Code Connect maps every size one-to-one and renders
    `shape` from Figma's `Shape` property.
  - `AvatarImage` is a plain `img` over the fallback: the initials show at once, the picture fades in once loaded and
    the initials go, and a picture that fails leaves them. Give a logo `className="bg-white object-contain"`.
  - `colors={{ fill, text }}` colors the fallback inline (the app picks them, for example by record id); `empty` draws
    a dashed outline for no one.
  - **Behavior change:** an avatar is hidden from screen readers unless it has `label`, which makes it `role="img"`
    with that name. One beside its name needs nothing; one standing alone needs `label` (an `alt` on `AvatarImage` no
    longer names it).
- **Disabled fields**: Light keeps full opacity with a 4% foreground fill and muted text; Dark fades to 50%.
- **Card**: 0.5px edge plus `shadow-sm`; title semibold.
- **Panels**: dialogs, alert dialogs, sheets and drawers use `background`, a 0.5px edge and `shadow-lg`. One overlay,
  black 10% / 50%, no blur. They open over 220ms and close over 150ms; dialogs scale from 97%; reduced motion only fades.
- **Sheet** (right side): floats 16px from the window, `rounded-xl`, 56px header, full screen below 640px. Its header and footer keep their height when the content scrolls.
- **Menus and popovers**: 0.5px `border` edge instead of `ring-foreground/10`.
- **Switch** thumb is white in both modes with the control edge.
- **Outline badge** has the control fill. **Ghost button** hovers with a 5% (Dark 10%) tint of the text color.
- **Choice cards** (`FieldLabel` around a `Field`): control fill and edge; checked mixes 5% primary into the fill and 30%
  into the edge (Dark 10% and 20%).
- Separators are 0.5px. Avatars draw a 10% inner line instead of a blended border. Table header rows don't hover.
  Command items use `rounded-md`. Chart tooltips sit on `card`.
- Pointer cursor on everything clickable, including menu items and options. Number fields have no spin arrows.

### Added

- **Errors and Validation** (docs, Foundations › States): where each error shows, when a form is checked, the words
  of every field and form error, preventing errors in the control, and trimming spaces.
- Tokens `--control`, `--overlay`, `--ghost-hover`, `--shadow-color`, `--shadow-depth`, `--shadow-base`,
  `--panel-in`, `--panel-out`, `--rail-duration`, `--rail-ease`; utilities `bg-control`, `bg-overlay`.
- Utilities `surface` and `control` for app markup.
- `aperia-ds5:design`, the design language for coding agents. From rc.2 it's the `design` skill of the `aperia-ds5`
  Claude Code plugin in this repo's marketplace (`.claude-plugin/marketplace.json`, `plugins/aperia-ds5`), updated by
  merging to `main` with no library release; the npm package keeps a copy under `plugins/` for Codex and Cursor. rc.1
  shipped it as `skills/aperia-app-design`, linked into `.claude/skills/`.
- **App shell** (rc.2), ported from Sales Portal, so no app's agent rebuilds it: `AppSidebar` (brand, `AppSidebarSearch`
  with ⌘K, pages, `AppSidebarNotifications`, account menu), `AppHeader` (sidebar toggle and breadcrumb only),
  `PageHeader` (title that fills the last crumb, subtitle, actions, `properties`), `PageCrumb`, `PageProperty`,
  `RecordActions` (header buttons that fold into More actions below lg) and `BlockedMenuItem`. Routes, the router's
  `link` and the user come in as props; nothing imports Next.js. Stories: UI/App Shell.
- **One structure for every app** (rc.2): every Aperia app has the same sidebar and primary; an app sets only its
  status and chart colors. `brand.example.css` holds just those.
- **Patterns every app has ship in aperia-ds5; the rest are recipes.** The library ships building components and
  only the patterns every app needs, ported from Sales Portal. Anything an app can put together from plain components
  is a recipe on its design page instead (the card header, stat tile, people stack, history timeline, detail rows,
  empty value, money value, scroll table, group row, flag switch, icon button, form section, length count, a list
  page's loading shape, and the ⌘K search dialog). Apps build those themselves from the page's recipe.
  - Lists: `ListToolbar`, a list's one toolbar (scope slot, search, filters, count, Sort). Filters use one model
    (`FilterField`, `FilterRule`, `filterRows`) in two forms. Advanced filters are a Filter button that counts the filters on and opens
    them in a popover as rows of Column, Operator and Value (the default; a row's column changes in place, one column
    can hold several filters, and Add Filter adds empty rows at any time), with Add Filter and Remove All always
    shown. Simple filters (`form: "simple"`) are fixed controls, one click to pick, for a list with four filters or
    fewer, each a pick-list, yes or no, or a date. On a phone they become a Filters button with a sheet and clearable chips.
    `NoResults` ships beside it. `SortControl` with `sortRows` and `UNSORTED` (one Sort per list; empty values sort
    lowest; `size="sm"` in a card's header, before Add). `DayRangeFields`. The pure sort and filter helpers are also in
    `aperia-ds5/list` for server pages.
  - `EmptyState`, which the skill used to have apps copy in from `assets/components` (gone).
  - `ReasonTooltip` (why something cannot be used), `useFieldNote` and `describedBy`.
  - Drag and drop: `SortableList` and `SortableRow` (adds `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`),
    `FileDrop`, `FilePicker` (built on `Attachment`) with `fileSize` and `fileRefusal`, `ImagePicker` and
    `ImagePreview`.
  - `aperia-ds5/format`: `formatDate` (09/22/2026), `formatMoment` (with the zone), `ago` ("3d ago"),
    `dayRangeLabel`, `money`, `percent`, `plural`, `listed`, `initials` and day helpers, in Dallas time by default.
    `RelativeTime` ("3d ago", the full date on hover).
  - Sheets and confirms: `FormSheet` and `SheetForm` (errors beside their fields, a save spinner, Discard Changes?
    before closing a typed form), `useSheetForm`, `useSheet`, `combineForms`, `SheetDelete` (its own confirm, a reason
    when it cannot delete), `ConfirmDialog` (named by its action, returns focus), and the focus helpers
    `returnFocus`, `useReturnFocus`, `OpenerReturnsFocus`, `keepScroll`, `useEscapeClosesList`.
  - Inputs and pickers: `MoneyInput` and `MoneyField`, `EntityPicker` (records with their `Avatar`, search, reasons,
    Add from inside the picker), `PickField`, `DraftField`, `AddOption`, `draftKey`, and `useAdded`, `useAdding`,
    `useRefusedDraft` so one record form works on its page and from a picker.
- **UI copy follows the UI Style Guide V4.3** (rc.2): no contractions in UI text (`IN_USE_DELETE` reads "This item is
  in use and cannot be deleted."), `money()` writes a negative in parentheses ("($125.50)") and shows cents only when the amount has
  them ("$1,250", "$12.50"; `cents: true` or `false` forces one form, and `MoneyValue` follows it), and `listed()` uses
  the serial comma ("Acme, Globex, and Initech"). The design skill's Foundations › Copy page is now the one source for UI copy.
- `AppContent` and `FullWidth` (rc.2), from Sales Portal's layout: the page's scroll and column inside `AppHeader`, 20px
  around it, centered up to 1440px, 20px between the page's sections; `<FullWidth />` lets a board fill the pane. The
  skill gains DS4's spacing system (Foundations, Spacing). Found in the blind test, where agents copied the README's
  bare `p-5` wrapper and stacked the title, search and table with no space.
- Skill (rc.2), from the blind test: content in a card starts on the title's line, a part with its own padding takes
  an equal negative margin to stay on it (`<Item className="-mx-3">`), and indents only show hierarchy.
- `opensOnClick` and `openable` (rc.2): props that make a `TableRow` open its record; `[data-opens]` gets the pointer.
- Skill (rc.2): the shell components replace the shell prose; rules against internal labels (MVP, Demo Data), color
  as the only signal, Show / Hide buttons (the titled card collapses by its title) and a line between a card's header and its
  table; a screenshot review in `SKILL.md`.
- **Design language docs** (rc.2), written for designers, POs and PMs first and agents second, and the one source of
  truth: the skill's pages are what Storybook's Design Language section shows and what agents read.
  - **Foundations:** Color (with what an app can change, replacing Brand Slots), Typography, Spacing, Border and Radius,
    Elevation, Motion, Sizes, Icons, Copy and Message Templates (the one source for UI copy, built on the UI Style
    Guide V4.3). Values are shown live from `base.css`, never copied into the text.
  - **Patterns:** one page each for how things fit and behave: App Shell, Page Layout, Page Header, List Page, Filters,
    Sort, Tables, Loading, Empty and Missing, Record Page, Forms in Sheets, Confirmations and Delete, Pickers, Disabled
    With a Reason, Money and Numbers, Files and Images, Reordering, Switches in a Grid, Buttons and Actions (replacing
    Button Best Practices), Cards and Tiles, People and Pictures, Search, Notifications.
  - **Components:** Button, Card, Dialog, Empty State, Table.
  - **Examples:** screens apps build from the patterns, each with a before / after: List Page, Record Page,
    Status Change With a Reason, Notes, Board, Line Items, Import, Date Range, Task Checklist, Roles and Permissions,
    Option List, Audit Log, Funnel Chart, Global Search and Notifications.
  - Every page: what it is, when to use it, what's available, how it looks and behaves, rules as Do / Don't, when you
    can do it differently, works with, then In code. The old references, Brand Slots, Drifts and Best Practices pages
    are gone; their rules moved to these pages, and each mistake is a Don't on its page.
- Controls keep one size on every screen: the default is 32px and an icon button 28px, on a phone too. The phone-only
  40px heights are gone from `Button`, `Input`, `InputGroup`, `SelectTrigger`, the icon button recipe, `RecordActions`
  and the top bar's sidebar button. A phone changes a page's layout, not a control's size.
- `ListToolbar` holds only the list's own controls: the search and filters on the left; then Sort and `actions` (the list's buttons, such as Import and Add Prospect, primary last) on the right.
  **Breaking:** `start` is gone, and `children` is now a slot before Sort for a control only one app needs, such as a
  board's Board / Table switch. A control that picks the list's scope, such as a report date or a saved
  view, is the app's own, outside the toolbar; a list's Add moves from `PageHeader`'s `actions` to the toolbar's
  `actions`. The toolbar shows no count; `shown`, `total` and `noun` now feed the phone's Filter sheet only.
- `ItemGroup`: plain items (the default variant) sit flush, spaced by their own padding, so a list of people or records
  reads as one list; outline and muted items keep a 10px gap. An app that set `gap-0` on a plain group can drop it.
- Docs: Shape and Edges is now Border and Radius (`styles/border-and-radius.md`).
- Docs: Empty and Missing and Empty State are now one page, Empty States (Foundations › States), by case: a missing
  value, an empty container (card, list, or page), and no matches. The empty state's specs are on its Code tab.
- Docs: a load failure's empty state is titled "Failed to Load", with no item name and no line; its action is Try
  Again, or a way home.
- Docs: decision tables for the choices people get wrong: a sheet, a dialog, or a page of its own (Forms in Sheets);
  simple or advanced filters (Filters); a toast, an alert, or a message on the field (Message Templates); a table on the
  page, a table in a card, or a list (Tables).
- Docs: Scaffold (Foundations › Layout) names the screen's regions (the sidebar, the top bar, the page column, and a
  sheet) and holds the "Where each thing goes" table, one place and one owner page for each kind of thing on a screen.
- Docs: Dashboard and Settings Page join List Page and Record Page as the four standard screens in Examples, each shown
  in the app shell at desktop and phone width side by side.
- Docs: every page has one structure (after rc.2). Anatomy comes first, under the lead, on every component and pattern
  page and on a Foundations or Styles page whose subject has parts (35 pages): a live drawing of the real component in
  its place on a screen, a panel or a menu drawn open, with a numbered marker on each part and a list that says what
  kind of thing each part is. When to use and What is available show only where a page has something to say there.
  "When you can do it differently" and "Works with" are gone: an exception sits with the behavior or the rule it
  changes, and a link in the sentence that needs it.
- Docs: rules are numbered and cited by page and number, such as "Sort 2" (after rc.2). Each rule is a statement with
  its reason, with a Do and a Don't only where they add a concrete case. A rule that repeated another page's rule is
  removed, and that page links to the owner.
- Docs: every live example has a caption that says what it shows, and every page shows the Overview, Guidelines and
  Code tabs (after rc.2).
- Docs: a token named in a sentence is a small chip with the token's name and a mark of its kind; its value shows on
  hover (after rc.2). A color keeps a live swatch.
- Docs: live States (default, hover, focus, pressed, disabled) on Button, Card, Dialog and Table.
- Docs: every component's home lists the pages that use it (Used in), generated from the pages' In code sections and
  live examples.
- `npm run check:docs` checks the design skill's pages for structure, rules, live examples, writing-standard slips,
  repeated rules and broken links. It fails on a rule with no number or no statement, and on a retired section.
- Docs: Typography shows the whole type scale and the four weights, measured live, then the step and weight each role
  in an Aperia app uses.
- `SortControl` is one button that opens a panel: "Default order" and the fields as a list of choices, then Ascending
  and Descending once a field is picked. The button reads "Sort", or "Sort: \<field\>" with an arrow for the direction.
  The separate direction arrow is gone, and `iconOnly` draws it as an icon with a dot while sorted, which
  `ListToolbar` uses on a phone in place of its own sort menu.
- `PopoverContent` and `HoverCardContent` pad and space their content at 12px, on the 4px grid (shadcn's default was
  10px). The Insets table on Spacing lists every container's inset: the page 20px, a card, sheet or dialog 16px, a small
  card, popover or hover card 12px.
- Spacing: controls in a row are spaced box to box, and an icon button at a row's end lets its padding reach past the
  edge so its icon lines up. The filter popover follows both.
- Docs, new pages:
  - Screen Sizes (Foundations › Layout): the phone, tablet and desktop widths, what each region and shared part does at
    each, and a path for adapting something new. Every pattern page now says what it does on a phone.
  - Surfaces and Layers (Styles, first): which fill each part sits on (page, surface, control, panel), how parts group
    (a line between groups runs edge to edge; a line stopped at the inset is only for rows of a list), how one element
    leads, the row states, and five steps for styling something no page shows.
  - Saving and Feedback (Foundations › States): what saves at once and what waits for its button, the working state,
    what confirms a save, Undo, and what a closing sheet does with typed input.
  - Disabled With a Reason now says when to leave an action out (a role can never take it), disable it with its reason,
    or show a record read-only.
- Docs: new pattern pages Selecting Rows (Lists), and Charts, Status and Banner Alerts (Content), with live examples,
  and two recipes, the selection bar and the status dot. The chart rules moved from Dashboard and Funnel Chart to
  Charts, and "Use status color only for state" moved from Color to Status.
- Docs: the Search pattern is now Global Search, so it is not confused with a list's own search in its toolbar; the
  example is now Global Search and Notifications.
- New `ListPager`: the footer under a list, with its count ("6 merchants", or "26–50 of 312 merchants") and, once the
  rows run past one page (25 rows, `PAGE_SIZE`), Previous, the page numbers ("1 … 6 7 8 … 13") and Next, built from
  `Pagination`. `pageRows` and `pageCount` in `aperia-ds5/list` cut
  the rows on the server or the client. `DataTable`'s footer is now `ListPager` (pass its `noun`), replacing shadcn's
  "0 of 6 row(s) selected." text. New pattern page: Paging.
- Docs: the Saved Views example and the report date are removed, as one app's needs rather than shared guidance; Date
  Range covers a dashboard's range and a list's days filter. Toolbar buttons no longer carry a muted label inside them.
- `ListToolbar` on a phone: the list's actions first, then one row of the search with Filter and Sort as icon buttons
  (Sort opens a menu), and under it the filters that are on as chips on one line that scrolls sideways. The Filter sheet opens on one line
  per filter, a tap opens that filter alone (its ways to compare as toggles, then its value), Add Filter picks a column
  first, and the header holds the count, Clear All, and the close button. A filter's row ends with × to remove it.
- From the 0.3.0 blind test (five fresh agents, one brief each, on Next.js 16):
  - `RelativeTime` reads the clock only in the browser, so it works in a server component and a prerendered page with no
    `Suspense` (Next.js 16 refused a clock read during prerender and failed the build). An unseen stand-in holds its
    place until then, and it now stays current while the page is open. `ago()` takes an optional time to count from.
  - `icon` on `EmptyState`, the sidebar's items, `AppSidebarNotifications` and `RecordActions` also takes an element
    (`icon={<InboxIcon />}`), which a server component can pass; a component (`icon={InboxIcon}`) still works. New type
    `IconProp`.
  - `SheetForm`'s `also` messages may leave a field out (`draft.email ? { email: "…" } : {}` now type-checks).
  - The skill's screenshot review says how to take the screenshots (headless Chrome, Dark through the system setting)
    and, when no browser can run, to say the review did not run and hand its checks to the user.
- **Docs in six sections** (0.3.0): Get Started, Foundations, Styles, Components, Patterns and
  Examples, each opening on an index of cards built from the pages' leads. Foundations now holds the rules across every
  screen (Accessibility, new; Layout; Content Design; States, with Loading, Empty and Missing, and Disabled With a
  Reason moved from Patterns), and Styles holds the visual values (Color, Typography, Border and Radius, Elevation,
  Motion, Icons). Every component has one home under Components, grouped by purpose: its guidance, live examples and
  props on one page. Pages show their sections in Overview, Guidelines and Code tabs, with an "On this page" for the tab
  in view. Get Started adds For Designers, For Developers and What's New. The skill's folders follow the same sections
  (`styles/` is new, and five pages moved), so links to a moved page's old path need updating. Story titles moved from
  "UI/" to `Components/<Group>/`, which changes their Storybook links. The Components index lists building blocks only:
  each pattern's components (ListToolbar, SortControl, SortableList, SheetForm, SheetDelete, ConfirmDialog, the pickers,
  the file pickers, MoneyInput, RelativeTime, ReasonTooltip, FieldNote, EmptyState) are on that pattern's page, in its
  Code tab, and Empty State's guidance sits in Foundations beside Empty and Missing. Patterns are UI patterns only: the
  List Page and Record Page patterns are gone (whole pages stay as Examples), and their content moved to List Toolbar,
  Details and History (new) and Cards and Tiles (the page of cards).
- Skill (rc.2), from Sales Portal's blind test: a missing value is an em dash (—), not `-` (UI Style Guide V4.3,
  p.11); phone numbers, emails and websites read as plain text in the body color, links only where tapping does
  something (`tel:`, `mailto:`, the website), underlined on hover.
- `npx aperia-ds5 init` (rc.2): sets an app up for coding agents (plugin settings, `CLAUDE.md`, `AGENTS.md`), adding only
  what is missing. The package description, README and type definitions tell agents to run it and read the skill.
- Storybook renders in Inter, the font Aperia apps set through `--font-sans`, instead of Storybook's own Nunito Sans
  (rc.2).
- **Font** (after rc.2): `--font-sans` defaults to Inter (`"Inter Variable", Inter`), then the system sans serif, and
  `body` uses it. The library loads no font file: an app that wants Inter loads it, through `next/font/google` with
  `variable: "--font-sans"` on `<html>`, or `@fontsource-variable/inter` imported once. An app's own `--font-sans`
  still wins. The old `--font-sans: var(--font-sans)` referred to itself, so an app that set nothing got the system
  font, never Inter.
- **Link color and focus line in Dark** (after rc.2): new token `--link` (`text-link`), primary in Light and
  `oklch(0.74 0.13 259.33)` (#78ABFC) in Dark, at least 4.5:1 on Dark's background, card, control, popover and muted.
  The Link button and badge variants and the hover color of links in Field, Item and Empty use it. Dark `--ring` is
  `oklch(0.65 0.16 259.33)` (#508DEF), at least 3:1 on the same fills. Primary stays `#0058cc` as a fill.
- **Named widths** (after rc.2): `--container-page-md` (48rem) and `--container-page-lg` (60rem) for a page's sections
  (`@min-page-md:grid-cols-4`), `--container-popover-sm` (16rem, so Sort's Ascending and Descending fit their labels)
  for Sort and a filter's value picker, and `--container-popover-lg` (24rem) for a wide panel such as Notifications
  (`w-popover-lg`).
- Button and Toggle `sm` text is `text-xs` (was `text-[0.8rem]`).
- **Toasts** (after rc.2): `Toaster` sits at the top right, and on a phone spans the top, 16px from each side. It shows
  three toasts at most. New `toast` from `aperia-ds5` (sonner's, with a close button on any toast that stays until it is
  closed; `toast.error` stays until closed by default) and `toastNotification` (a new notification in the same stack;
  past three, one toast reads "4 more new notifications."). Import `toast` from `aperia-ds5` instead of `sonner`.
- **Tap to explain** (after rc.2): `ReasonTooltip`, `BlockedMenuItem`, a blocked `RecordActions` button or
  `SheetDelete`, a disabled `IconButton`'s reason, and `RelativeTime`'s exact time open on a tap on a touch screen. A
  tap elsewhere closes them.
- **ConfirmDialog working state** (after rc.2): `onConfirm` may return a Promise. While it runs, the action shows a
  spinner beside its label, Cancel is disabled, and the dialog stays open. A rejected Promise keeps the dialog open
  with a red line above the buttons (`error`, "Delete Contact failed. Try again." by default). `pending` shows the same
  state for an action the app tracks. `SheetDelete`'s `onDelete` may return a Promise too.
- **RecordActions** (after rc.2): three actions or fewer are buttons; with four or more, the first two stay buttons and
  the rest, Delete included, go into More actions. Below 1024px every action folds into More actions, as before.
- **CommandDialog** (after rc.2): 576px wide from `sm`; on a phone it fills the screen.
- **Sidebar dividers** (after rc.3): the two dividers in the sidebar stop at the sidebar's padding on both sides, in
  line with the menu items. They ran from the left inset across the right padding to the sidebar's edge.

### Not in the library

Status colors, the amber warning alert and access-level colors stay in each app (style `Badge` and `Alert` through
`className`). Sales Portal also keeps, for now: the segmented toggle-group track, read-only fields, stacked sheets, sidebar
fine-tuning, destructive button colors in Dark.

### Figma

Code Connect points at "Aperia Shadcn Library (Enhanced)" (`uXivJU4N3R0LWu0mbimHWt`). Removed from the Figma library
because the code has no such prop (Swap library keeps working for everything else): menu `Color=Inverted` and
`Appearance=Translucent`, item `State=Hover (Translucent)`, Badge `Variant=Verified`, Alert `Variant=Warning`, Accordion
`Variant=Border`, ButtonGroup `Variant`, Toggle Group `Type=Fill`, and the status-color variables.

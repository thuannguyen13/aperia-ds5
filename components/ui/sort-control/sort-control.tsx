"use client"

import * as React from "react"
import {
  ArrowDownWideNarrowIcon,
  ArrowUpDownIcon,
  ArrowUpNarrowWideIcon,
} from "lucide-react"
import { Button } from "../button/button"
import { IconButton } from "../icon-button/icon-button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { Field, FieldLabel } from "../field/field"
import { ReasonTooltip } from "../reason-tooltip/reason-tooltip"
import { RadioGroup, RadioGroupItem } from "../radio-group/radio-group"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../sheet/sheet"
import { SheetBar } from "../sheet/sheet-bar"
import { OwnBodyContext } from "../sheet/own-body"
import { ToggleGroup, ToggleGroupItem } from "../toggle-group/toggle-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip/tooltip"
import { useTapOpen } from "../tooltip/use-tap-open"
import { cn } from "@/lib/utils"
import type { SortDirection, SortOption, SortState } from "./sort"

// The list's value for its own order, which no field's value is: Radix needs a real value for every option.
const UNSORTED_VALUE = "default"


/** The edge of a button that stays put when it grows: widened for a moment, with no paint in between, a button at a
 * row's right end moves its left edge, and any other keeps it. */
function fixedEdge(button: HTMLElement): "start" | "end" {
  const before = button.getBoundingClientRect()
  const minWidth = button.style.minWidth
  button.style.minWidth = `${before.width + 24}px`
  const after = button.getBoundingClientRect()
  button.style.minWidth = minWidth
  const rtl = getComputedStyle(button).direction === "rtl"
  const leftMoved = after.left < before.left - 1
  return leftMoved !== rtl ? "end" : "start"
}
/** Why the direction cannot be picked in the list's own order. */
const DIRECTION_REASON = "Pick a column to choose a direction."

const DIRECTIONS = [
  { value: "asc", label: "Ascending", Icon: ArrowUpNarrowWideIcon },
  { value: "desc", label: "Descending", Icon: ArrowDownWideNarrowIcon },
] as const

// Aperia: a pick keeps the menu open, so users choose a column and then its direction in one visit, and see the
// button's label change as they go. Escape or a click outside closes it.
const keepOpen = (event: Event) => event.preventDefault()

// Aperia: a phone-width screen, the same signal as List Toolbar's phone row and its Filter sheet (Tailwind's `sm`, 40rem):
// there Sort opens as a bottom sheet, as Filter does; wider, it is a menu. It follows the screen, not the toolbar's width.
const NARROW = "(width < 40rem)"
const narrowStore = {
  subscribe(listener: () => void) {
    const query = window.matchMedia(NARROW)
    query.addEventListener("change", listener)
    return () => query.removeEventListener("change", listener)
  },
  get: () => window.matchMedia(NARROW).matches,
  // On the server, the menu; the screen decides once the page runs.
  server: () => false,
}
const useNarrowScreen = () =>
  React.useSyncExternalStore(
    narrowStore.subscribe,
    narrowStore.get,
    narrowStore.server
  )

/**
 * A direction in the list's own order: in its place, disabled with its reason (Disabled With a Reason), as
 * `BlockedMenuItem` is. It stays focusable, marked aria-disabled, so the reason opens on hover, as the keyboard lands on
 * it, and on a tap; picking it does nothing and the menu stays open.
 */
function BlockedDirection({
  children,
  value,
}: {
  children: React.ReactNode
  value: string
}) {
  const tap = useTapOpen()
  return (
    <Tooltip {...tap.root}>
      <TooltipTrigger asChild {...tap.trigger}>
        <DropdownMenuRadioItem
          value={value}
          aria-disabled
          className="cursor-not-allowed text-muted-foreground focus:bg-muted/50 focus:text-muted-foreground focus:**:text-muted-foreground"
          onSelect={keepOpen}
        >
          {children}
        </DropdownMenuRadioItem>
      </TooltipTrigger>
      {/* Above the item rather than beside it: the menu can sit at the screen's right edge, where a reason beside it is
          cut off on a phone. */}
      <TooltipContent side="top">{DIRECTION_REASON}</TooltipContent>
    </Tooltip>
  )
}

/** A group's label in the phone's sheet, the same as a menu's (`DropdownMenuLabel`), so both sizes name the groups
 * alike and under the sheet's title. */
const GROUP_LABEL = "text-xs text-muted-foreground"

/**
 * The one Sort a list has: one button that opens a menu with what to sort by and which way. It sits at the right end
 * of the list's toolbar (`ListToolbar`'s `sort`), or alone in a card's header for a list inside a card. A table's
 * headings sort the same one order.
 *
 * The button reads "Sort" in the list's own order, and "Sort: <field>" with an arrow for the direction once sorted. The
 * menu lists "Default Order" and each field under Sort By, then Ascending and Descending. Picking a field from the list's
 * own order starts ascending, and switching fields keeps the direction; every pick applies at once and keeps the menu open. In the list's own order the
 * directions stay in place, disabled with their reason. With many fields, the menu stops at the screen's height and
 * the fields scroll between Sort By and the directions, which stay in view. `iconOnly` draws the button as an icon with
 * a dot while sorted, for a phone's toolbar.
 */
export function SortControl({
  fields,
  value,
  onChange,
  size = "default",
  iconOnly = false,
  className,
}: {
  /** What the list can sort by. */
  fields: readonly SortOption[]
  /** The field sorted by, empty for the list's own order, and which way. */
  value: SortState
  onChange: (value: SortState) => void
  /** `sm` where the buttons beside it are `sm`; a card's header takes `default`. */
  size?: "default" | "sm"
  /** An icon button with a dot while sorted, for a phone's toolbar. */
  iconOnly?: boolean
  className?: string
}) {
  const by = fields.find((field) => field.value === value.by)
  const Arrow = !by
    ? ArrowUpDownIcon
    : value.direction === "asc"
      ? ArrowUpNarrowWideIcon
      : ArrowDownWideNarrowIcon
  const name = by
    ? `Sort by ${by.label}, ${value.direction === "asc" ? "ascending" : "descending"}`
    : "Sort"

  // Aperia: from the list's own order a field starts ascending; switching fields keeps the direction (2026-11-30).
  const picked = (from: SortState, next: string): SortState =>
    fields.some((each) => each.value === next)
      ? { by: next, direction: from.by ? from.direction : "asc" }
      : { by: "", direction: from.direction }
  const pick = (next: string) => onChange(picked(value, next))
  // In the list's own order no direction is on, and picking one does nothing.
  const turn = (direction: string) => {
    if (by && direction)
      onChange({ ...value, direction: direction as SortDirection })
  }
  const narrow = useNarrowScreen()
  const reasonId = React.useId()
  // Aperia: on a phone, Sort works on a draft (owner, 2026-11-30): picks change the draft, Apply Sort applies it and
  // closes, and × or Escape drops it, so the list keeps its sort. The menu on a wider screen applies at once.
  const [sheetOpen, setSheetOpen] = React.useState(false)
  const [draft, setDraft] = React.useState(value)
  // Aperia: the menu lines up with the edge of the button that stays put as its label grows, so picking a column with
  // a longer name never moves the menu: its left edge beside a Filter button, its right edge at a row's right end.
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const [align, setAlign] = React.useState<"start" | "end">("end")
  const draftBy = fields.find((field) => field.value === draft.by)

  const button = iconOnly ? (
    <IconButton
      label={name}
      variant="outline"
      size={size === "sm" ? "icon-sm" : "icon"}
      className={cn("relative shrink-0", className)}
    >
      <Arrow />
      {by && (
        <span
          aria-hidden
          className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-primary ring-2 ring-background"
        />
      )}
    </IconButton>
  ) : (
    <Button
      variant="outline"
      size={size}
      aria-label={name}
      className={cn("shrink-0", className)}
    >
      <Arrow data-icon="inline-start" />
      {by ? `Sort: ${by.label}` : "Sort"}
    </Button>
  )

  if (narrow)
    return (
      <Sheet
        open={sheetOpen}
        onOpenChange={(open) => {
          // Each opening starts from the list's sort; closing without Apply Sort drops the draft.
          if (open) setDraft(value)
          setSheetOpen(open)
        }}
      >
        <SheetTrigger asChild>{button}</SheetTrigger>
        {/* Aperia: the sheet lays out its own body, as Filter's does: the fields scroll, the direction and the footer
            stay. */}
        <OwnBodyContext value={true}>
          <SheetContent side="bottom" className="gap-0">
            <SheetHeader>
              {/* Aperia: the sheet covers the Sort button, so it takes a title, the word on its Apply button. */}
              <SheetTitle>Sort</SheetTitle>
            </SheetHeader>
            <div
              data-sheet-body=""
              data-slot="sort-control-columns"
              className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-contain p-4"
            >
              <p id={`${reasonId}-by`} className={GROUP_LABEL}>
                Sort By
              </p>
              <RadioGroup
                aria-labelledby={`${reasonId}-by`}
                value={draft.by || UNSORTED_VALUE}
                onValueChange={(next) => setDraft(picked(draft, next))}
              >
                {[
                  { value: UNSORTED_VALUE, label: "Default Order" },
                  ...fields,
                ].map((field) => (
                  // An option row as Radio Group composes it, as Filter's sheet does.
                  <Field key={field.value} orientation="horizontal">
                    <RadioGroupItem
                      id={`${reasonId}-${field.value}`}
                      value={field.value}
                    />
                    <FieldLabel
                      htmlFor={`${reasonId}-${field.value}`}
                      className="min-w-0 font-normal"
                    >
                      <span className="min-w-0 truncate">{field.label}</span>
                    </FieldLabel>
                  </Field>
                ))}
              </RadioGroup>
            </div>
            {/* The direction, pinned above the buttons. In the list's own order it is disabled, and a tap opens its reason
                in a tooltip, as a disabled button's (Disabled With a Reason; owner, 2026-12-04: no line under it). */}
            <div className="flex shrink-0 flex-col gap-2 border-t p-4">
              <p id={`${reasonId}-direction`} className={GROUP_LABEL}>
                Direction
              </p>
              <ReasonTooltip reason={draftBy ? undefined : DIRECTION_REASON}>
                <ToggleGroup
                  type="single"
                  variant="outline"
                  spacing={0}
                  aria-label="Direction"
                  disabled={!draftBy}
                  // A sort always runs one way, so the direction that is on stays on when pressed.
                  required
                  value={draftBy ? draft.direction : ""}
                  onValueChange={(direction) => {
                    if (draftBy && direction)
                      setDraft({
                        ...draft,
                        direction: direction as SortDirection,
                      })
                  }}
                  className="w-full"
                >
                  {DIRECTIONS.map(({ value: direction, label, Icon }) => (
                    <ToggleGroupItem
                      key={direction}
                      value={direction}
                      className="flex-1"
                    >
                      <Icon data-icon="inline-start" />
                      {label}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </ReasonTooltip>
            </div>
            <SheetBar>
              <Button
                onClick={() => {
                  onChange(draft)
                  setSheetOpen(false)
                }}
              >
                Apply Sort
              </Button>
            </SheetBar>
          </SheetContent>
        </OwnBodyContext>
      </Sheet>
    )

  return (
    <DropdownMenu
      onOpenChange={(open) => {
        if (open && triggerRef.current) setAlign(fixedEdge(triggerRef.current))
      }}
    >
      <DropdownMenuTrigger ref={triggerRef} asChild>
        {button}
      </DropdownMenuTrigger>
      {/* Aperia: Sort By stays at the top and the directions at the foot; only the fields scroll between them, and a
          scroll that reaches their end stops there instead of moving the page. The fields show at most 10 rows
          (`--list-row`): 10 rows; past that, typing or search finds faster than scrolling. So the menu itself takes
          only the room on the screen as its cap, and the 10 rows are the fields', not the whole menu's. */}
      <DropdownMenuContent
        align={align}
        className="flex max-h-(--radix-dropdown-menu-content-available-height) min-w-48 flex-col overflow-hidden"
      >
        <DropdownMenuLabel className="shrink-0">Sort By</DropdownMenuLabel>
        <div
          data-slot="sort-control-columns"
          className="max-h-[calc(var(--list-row)*10)] min-h-0 overflow-y-auto overscroll-contain"
        >
          <DropdownMenuRadioGroup
            aria-label="Sort by"
            value={value.by || UNSORTED_VALUE}
            onValueChange={pick}
          >
            {[{ value: UNSORTED_VALUE, label: "Default Order" }, ...fields].map(
              (field) => (
                <DropdownMenuRadioItem
                  key={field.value}
                  value={field.value}
                  onSelect={keepOpen}
                >
                  {field.label}
                </DropdownMenuRadioItem>
              )
            )}
          </DropdownMenuRadioGroup>
        </div>
        <DropdownMenuSeparator className="shrink-0" />
        {/* Aperia: both groups take a label, since a menu that labels one group labels every group (Dropdown Menu). */}
        <DropdownMenuLabel className="shrink-0">Direction</DropdownMenuLabel>
        <DropdownMenuRadioGroup
          aria-label="Direction"
          className="shrink-0"
          // In the list's own order no direction is on, and picking one does nothing.
          value={by ? value.direction : ""}
          onValueChange={turn}
        >
          {DIRECTIONS.map(({ value: direction, label, Icon }) =>
            by ? (
              <DropdownMenuRadioItem
                key={direction}
                value={direction}
                onSelect={keepOpen}
              >
                <Icon />
                {label}
              </DropdownMenuRadioItem>
            ) : (
              <BlockedDirection key={direction} value={direction}>
                <Icon />
                {label}
              </BlockedDirection>
            )
          )}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

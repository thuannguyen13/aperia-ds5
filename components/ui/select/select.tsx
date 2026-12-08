"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "radix-ui"

import { endWithEllipsis } from "@/lib/end-with-ellipsis"
import { ReasonHost } from "@/components/ui/reason-tooltip/reason-host"
import { useFieldControl } from "@/components/ui/field/field-control"
import { isTextOnly } from "@/lib/menu-fit"
import { cn } from "@/lib/utils"
import { ChevronDownIcon, CheckIcon, ChevronUpIcon } from "lucide-react"

// Aperia: what the trigger and the options need from the select: whether it is disabled, and whether its list is open.
const SelectState = React.createContext<{
  disabled: boolean
  open: boolean
} | null>(null)

// Aperia: the keys Radix opens a closed select with.
const OPEN_KEYS = [" ", "Enter", "ArrowUp", "ArrowDown"]

// Aperia: when the open list's type-to-find last took a key, per list (SelectContent), so a Space typed in a search on
// an option that cannot be picked goes to the search (SelectItem). Radix ends a search 1 second after its last key.
const searchedAt = new WeakMap<Element, number>()
const SEARCH_MS = 900

const isTyped = (event: React.KeyboardEvent) =>
  event.key.length === 1 && !event.ctrlKey && !event.altKey && !event.metaKey

function Select({
  open: openProp,
  defaultOpen,
  onOpenChange,
  disabled,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Root>) {
  // Aperia: the select holds its open state itself, so an option knows when it is in the open list (SelectItem).
  const [ownOpen, setOwnOpen] = React.useState(defaultOpen ?? false)
  const open = openProp ?? ownOpen
  const state = React.useMemo(
    () => ({ disabled: Boolean(disabled), open }),
    [disabled, open]
  )
  return (
    <SelectState value={state}>
      <SelectPrimitive.Root
        data-slot="select"
        open={open}
        onOpenChange={(next) => {
          setOwnOpen(next)
          onOpenChange?.(next)
        }}
        disabled={disabled}
        {...props}
      />
    </SelectState>
  )
}

function SelectGroup({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />
}

function SelectValue({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />
}

function SelectTrigger({
  className,
  size = "default",
  children,
  disabled,
  onKeyDown,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  // Aperia: written out so the props table can describe it.
  /** The trigger's size. */
  size?: "sm" | "default"
}) {
  const state = React.use(SelectState)
  const isDisabled = Boolean(disabled || state?.disabled)
  // Aperia: in a Field, its help text and error describe the trigger (the reason of a select that cannot be changed,
  // too), and a disabled select dims the field's label.
  const describedBy = useFieldControl(props["aria-describedby"], isDisabled)
  // Aperia: a disabled select stays in the Tab order, marked aria-disabled, so a keyboard and a screen reader reach it
  // and hear the reason its `aria-describedby` points at (accessibility: a control that cannot be used stays
  // focusable). Radix still knows it is disabled, so it doesn't open and its form value stays out of the form; only
  // the native `disabled`, which takes it out of the Tab order, is left off the button. Radix also picks an option when
  // users type on a closed select, so the keys that open it and typed keys do nothing.
  return (
    <SelectPrimitive.Trigger
      disabled={disabled}
      {...props}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (isDisabled && (OPEN_KEYS.includes(event.key) || isTyped(event)))
          event.preventDefault()
      }}
      asChild
    >
      <button
        data-slot="select-trigger"
        data-size={size}
        disabled={false}
        aria-disabled={isDisabled || undefined}
        aria-describedby={describedBy}
        className={cn(
          "flex w-fit items-center justify-between gap-1.5 rounded-lg bg-control py-2 pr-2 pl-2.5 text-sm whitespace-nowrap shadow-sm ring-[0.5px] ring-input transition-[color,background-color,box-shadow] outline-none select-none focus-visible:ring-3 focus-visible:inset-ring-1 focus-visible:ring-ring/50 focus-visible:inset-ring-ring aria-invalid:ring-3 aria-invalid:inset-ring-1 aria-invalid:ring-destructive/20 aria-invalid:inset-ring-destructive data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=sm]:h-7 pointer-coarse:min-h-9 pointer-coarse:relative pointer-coarse:after:absolute pointer-coarse:after:-inset-0.5 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:aria-invalid:ring-destructive/40 data-disabled:cursor-not-allowed data-disabled:bg-foreground/4 data-disabled:text-muted-foreground/70 data-disabled:placeholder:text-inherit dark:data-disabled:bg-control dark:data-disabled:text-foreground dark:data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
          className
        )}
      >
        {children}
        <SelectPrimitive.Icon asChild>
          <ChevronDownIcon className="pointer-events-none size-4 text-muted-foreground" />
        </SelectPrimitive.Icon>
      </button>
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  // Aperia: popper is the default (the list opens under the trigger); item-aligned still works.
  position = "popper",
  align = "center",
  onKeyDown,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  // Aperia: the list fits its options, from the trigger's width (or the width Radix gives it when it lines up with the
  // trigger) up to 20rem or the screen less Radix's margins, and an option's text ends in "…" past it (the long-text rule on Screen Sizes).
  // A trigger wider than that keeps the list as wide as itself.
  // Aperia: the list and its viewport are never wider than the screen less Radix's margins, even under a trigger that
  // is, so the list stays on screen.
  // Aperia: no transition, only the open and close animation: `duration-100` alone animates every property, so the
  // list's width grew from its first frame to the trigger's width and a wide list slid in from the side.
  // Aperia: at most 10 rows (`--list-row`, 32 with a mouse and 36 on touch) and the list's padding, and never more than
  // the room on the screen: 10 rows; past that, typing or search finds faster than scrolling.
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        data-align-trigger={position === "item-aligned"}
        className={cn(
          "relative z-50 max-h-[min(var(--radix-select-content-available-height),calc(var(--list-row)*10+0.5rem))] max-w-[min(20rem,calc(100vw_-_1.25rem))] min-w-[max(9rem,min(var(--radix-select-trigger-width,100%),calc(100vw_-_1.25rem)))] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-md ring-[0.5px] ring-border transition-none duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          position === "popper" &&
            "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
          className
        )}
        position={position}
        align={align}
        {...props}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          // Aperia: Radix's type-to-find takes this key (SelectItem).
          if (!event.defaultPrevented && isTyped(event))
            searchedAt.set(event.currentTarget, event.timeStamp)
        }}
      >
        {/* Aperia: no scroll arrows. The list scrolls like every other menu, with the wheel, a finger, the arrow keys
            or its scrollbar (Radix hides it; `scrollbar-width` shows it again), so its 10-row cap shows 10 whole
            options instead of losing part of one to an arrow. */}
        <SelectPrimitive.Viewport
          data-position={position}
          className={cn(
            "p-1 [scrollbar-width:thin]! data-[position=popper]:h-(--radix-select-trigger-height) data-[position=popper]:w-full data-[position=popper]:min-w-[min(var(--radix-select-trigger-width),calc(100vw_-_1.25rem))] data-[position=popper]:scroll-my-1"
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn(
        "px-2 py-1 text-xs text-muted-foreground",
        // Aperia: the label starts where the options do (their pl-2), so the group reads as one column.
        // Aperia: a label that is only text ends in "…", as the options do.
        isTextOnly(children) && "truncate",
        className
      )}
      {...props}
    >
      {children}
    </SelectPrimitive.Label>
  )
}

// Aperia: on a touch screen (`pointer: coarse`) an option is 36 tall, flush, and the trigger looks 36 and takes taps on
// 40, 2px past its edge; the mouse keeps both.
function SelectItem({
  className,
  children,
  disabled,
  onKeyDown,
  onPointerDown,
  onPointerUp,
  onClick,
  onPointerMove,
  onFocus,
  onBlur,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item> & {
  // Aperia: Radix's own props, written out so the props table can describe them.
  /** The value the select takes when users pick this option. */
  value: string
  /** Keeps the option from being picked. The arrow keys still reach it; give its reason in a `ReasonTooltip`. */
  disabled?: boolean
}) {
  // Aperia: an option that cannot be picked stays in reach of the arrow keys and type-to-find in the open list, marked
  // aria-disabled, and refuses Enter, Space and a click, so the list stays open (accessibility: a control that cannot
  // be used stays focusable). Radix skips a disabled option in all of these, so the open list's options are not
  // disabled for Radix and refuse the pick here. The closed select's options still are, so typing on the closed select
  // skips them and the form leaves them out; so is each option's first render in the open list, so the list still
  // opens on the first option that can be picked.
  const state = React.use(SelectState)
  const [mounted, setMounted] = React.useState(false)
  React.useLayoutEffect(() => setMounted(true), [])
  const blocked = Boolean(disabled && state?.open && mounted)
  // Aperia: a ReasonTooltip in the option opens while the keyboard is on the option, and is the option's description.
  const [focused, setFocused] = React.useState(false)
  const [reason, setReason] = React.useState<string | null>(null)
  const reasonId = React.useId()
  const host = React.useMemo(
    () => ({
      focused,
      contains: (node: Node) =>
        node.parentElement?.closest("[data-slot=select-item]") != null,
      describe: setReason,
    }),
    [focused]
  )
  const describedBy =
    [props["aria-describedby"], reason && reasonId].filter(Boolean).join(" ") ||
    undefined
  return (
    <ReasonHost value={host}>
      <SelectPrimitive.Item
        data-slot="select-item"
        className={cn(
          "relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1.5 pr-8 pl-2 text-sm outline-hidden select-none pointer-coarse:min-h-9 focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:min-w-0 *:[span]:last:items-center *:[span]:last:gap-2",
          className
        )}
        {...props}
        disabled={Boolean(disabled) && !blocked}
        aria-disabled={disabled || undefined}
        data-disabled={disabled ? "" : undefined}
        aria-describedby={describedBy}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          if (!blocked) return
          // Enter and Space pick, except a Space typed in a search, which goes on to the search as on any option.
          const list = event.currentTarget.closest("[role=listbox]")
          const searching =
            list !== null &&
            event.timeStamp - (searchedAt.get(list) ?? -Infinity) < SEARCH_MS
          if (event.key === "Enter" || (event.key === " " && !searching))
            event.preventDefault()
        }}
        onPointerUp={(event) => {
          onPointerUp?.(event)
          if (blocked) event.preventDefault()
        }}
        onClick={(event) => {
          onClick?.(event)
          if (blocked) event.preventDefault()
        }}
        onPointerDown={(event) => {
          onPointerDown?.(event)
          if (blocked) event.preventDefault()
        }}
        onPointerMove={(event) => {
          onPointerMove?.(event)
          if (!blocked) return
          // As Radix does for a disabled option: the pointer doesn't move the focus onto it (a press doesn't either,
          // above), and takes the focus off the option it was on. Its reason opens on hover over its text.
          event.preventDefault()
          const list =
            event.currentTarget.closest<HTMLElement>("[role=listbox]")
          if (list && document.activeElement !== list) list.focus()
        }}
        onFocus={(event) => {
          onFocus?.(event)
          if (event.target === event.currentTarget)
            setFocused(event.currentTarget.matches(":focus-visible"))
        }}
        onBlur={(event) => {
          onBlur?.(event)
          setFocused(false)
        }}
      >
        <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center">
          <SelectPrimitive.ItemIndicator>
            <CheckIcon className="pointer-events-none" />
          </SelectPrimitive.ItemIndicator>
        </span>
        {/* Aperia: the reason a screen reader reads after the option's name and state. Before the text, which the
            item's classes expect last. */}
        {reason && (
          <span id={reasonId} hidden>
            {reason}
          </span>
        )}
        {/* Aperia: the text ends in "…" on one line, in the list and in the trigger, which shows these children. Radix
            drops a class on ItemText, so the item's `*:[span]:last:min-w-0` lets it shrink. */}
        <SelectPrimitive.ItemText>
          {endWithEllipsis(children)}
        </SelectPrimitive.ItemText>
      </SelectPrimitive.Item>
    </ReasonHost>
  )
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none -mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn(
        "z-10 flex cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronUpIcon />
    </SelectPrimitive.ScrollUpButton>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn(
        "z-10 flex cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronDownIcon />
    </SelectPrimitive.ScrollDownButton>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}

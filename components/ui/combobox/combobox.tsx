"use client"

import * as React from "react"
import { Combobox as ComboboxPrimitive } from "@base-ui/react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { ChevronDownIcon, XIcon, CheckIcon } from "lucide-react"
import {
  joinIds,
  OutsideField,
  useFieldControl,
} from "@/components/ui/field/field-control"
import { ReasonHost } from "@/components/ui/reason-tooltip/reason-host"
import { endWithEllipsis } from "@/lib/end-with-ellipsis"
import { TOUCH_AREA } from "@/lib/touch"
import { mergeProps } from "@base-ui/react/merge-props"

const Combobox = ComboboxPrimitive.Root

function ComboboxValue({ ...props }: ComboboxPrimitive.Value.Props) {
  return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />
}

function ComboboxTrigger({
  className,
  children,
  ...props
}: ComboboxPrimitive.Trigger.Props) {
  // Aperia: a combobox shown as a button is the Field's control: its help text and error describe it. The chevron at
  // the end of a ComboboxInput is outside the Field's reach.
  const describedBy = useFieldControl(props["aria-describedby"], props.disabled)
  return (
    <ComboboxPrimitive.Trigger
      data-slot="combobox-trigger"
      className={cn("[&_svg:not([class*='size-'])]:size-4", className)}
      {...props}
      aria-describedby={describedBy}
    >
      {children}
      <ChevronDownIcon className="pointer-events-none size-4 text-muted-foreground" />
    </ComboboxPrimitive.Trigger>
  )
}

function ComboboxClear({ className, ...props }: ComboboxPrimitive.Clear.Props) {
  return (
    <ComboboxPrimitive.Clear
      data-slot="combobox-clear"
      render={<InputGroupButton variant="ghost" size="icon-xs" />}
      className={cn(className)}
      {...props}
    >
      <XIcon className="pointer-events-none" />
    </ComboboxPrimitive.Clear>
  )
}

// Aperia: Escape with the list closed never changes the pick, where Base UI would empty the field or remove every chip.
// Clearing is the clear button's job (and Backspace's on chips). The key still reaches what is around the field, so in
// a sheet or dialog it closes the panel (or asks first), and Continue Editing finds the form as it was.
function keepPickOnEscape(
  event: Parameters<NonNullable<ComboboxPrimitive.Input.Props["onKeyDown"]>>[0]
) {
  const input = event.currentTarget as HTMLElement
  if (event.key === "Escape" && input.getAttribute("aria-expanded") !== "true")
    event.preventBaseUIHandler()
}

// Aperia: the keys that open the list or change the pick, which a disabled field ignores. Tab and Shift+Tab move on as
// usual, and Escape still reaches a sheet or dialog around the field.
const isStillKey = (key: string) => key === "Tab" || key === "Escape"

function ComboboxInput({
  className,
  children,
  disabled = false,
  showTrigger = true,
  showClear = false,
  onKeyDown,
  onFocus,
  onMouseUp,
  onBlur,
  onMouseDown,
  onPointerDown,
  onClick,
  ...props
}: ComboboxPrimitive.Input.Props & {
  // Aperia: written out so the props table can describe them.
  /** Stops users from opening the list or changing the pick. The field still takes the keyboard focus, so give its reason in a `FieldDescription` under it. */
  disabled?: boolean
  /** Shows the chevron button that opens the list. */
  showTrigger?: boolean
  /** Shows a clear button while an option is picked. */
  showClear?: boolean
}) {
  // Aperia: the picked name is selected as the field takes focus, so typing replaces it rather than adding to it. Set
  // from focus to the click's mouseup, which would otherwise drop that selection for a caret.
  const selecting = React.useRef(false)
  // Aperia: a disabled combobox (`disabled` here or on `Combobox`) stays in the Tab order, marked aria-disabled and
  // read-only, so a keyboard and a screen reader reach it and hear the reason its Field's FieldDescription gives
  // (accessibility: a control that cannot be used stays focusable). Base UI still knows it is disabled; only the
  // native `disabled`, which takes it out of the Tab order, is left off the input. A click and the keys that open the
  // list do nothing.
  const off = (event: React.SyntheticEvent<HTMLElement>) =>
    event.currentTarget.getAttribute("aria-disabled") === "true"
  return (
    <InputGroup className={cn("w-auto", className)}>
      <ComboboxPrimitive.Input
        disabled={disabled}
        render={(inputProps, state) => (
          <InputGroupInput
            {...inputProps}
            disabled={false}
            readOnly={state.readOnly || state.disabled}
            aria-disabled={state.disabled || undefined}
          />
        )}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          if (off(event)) {
            if (!isStillKey(event.key)) event.preventBaseUIHandler()
            return
          }
          keepPickOnEscape(event)
          selecting.current = false
        }}
        onMouseDown={(event) => {
          onMouseDown?.(event)
          if (off(event)) event.preventBaseUIHandler()
        }}
        onPointerDown={(event) => {
          onPointerDown?.(event)
          if (off(event)) event.preventBaseUIHandler()
        }}
        onClick={(event) => {
          onClick?.(event)
          if (off(event)) event.preventBaseUIHandler()
        }}
        onFocus={(event) => {
          onFocus?.(event)
          if (!event.currentTarget.value || off(event)) return
          event.currentTarget.select()
          selecting.current = true
        }}
        onMouseUp={(event) => {
          onMouseUp?.(event)
          if (selecting.current) event.preventDefault()
          selecting.current = false
        }}
        onBlur={(event) => {
          onBlur?.(event)
          selecting.current = false
        }}
        {...props}
      />
      <OutsideField>
        <InputGroupAddon align="inline-end">
          {showTrigger && (
            <InputGroupButton
              size="icon-xs"
              variant="ghost"
              asChild
              data-slot="input-group-button"
              className="group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent"
              disabled={disabled}
            >
              <ComboboxTrigger />
            </InputGroupButton>
          )}
          {showClear && <ComboboxClear disabled={disabled} />}
        </InputGroupAddon>
      </OutsideField>
      {children}
    </InputGroup>
  )
}

// Aperia: the list renders at the end of the page, outside any modal Sheet or Dialog around the field, which cancels
// wheel and touch scroll out there and takes Escape for itself. Scroll is stopped on the list, natively, as the sheet
// listens on the page; Escape is marked handled before the sheet hears it, so it closes the list alone.
function useInModal() {
  const [node, setNode] = React.useState<HTMLElement | null>(null)
  React.useEffect(() => {
    if (!node) return
    const stop = (event: Event) => event.stopPropagation()
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && node.hasAttribute("data-open"))
        event.preventDefault()
    }
    node.addEventListener("wheel", stop)
    node.addEventListener("touchmove", stop)
    window.addEventListener("keydown", escape, { capture: true })
    return () => {
      node.removeEventListener("wheel", stop)
      node.removeEventListener("touchmove", stop)
      window.removeEventListener("keydown", escape, { capture: true })
    }
  }, [node])
  return setNode
}

function ComboboxContent({
  className,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  anchor,
  ...props
}: ComboboxPrimitive.Popup.Props &
  Pick<
    ComboboxPrimitive.Positioner.Props,
    "side" | "align" | "sideOffset" | "alignOffset" | "anchor"
  >) {
  const inModal = useInModal()
  return (
    // Aperia: a search in the list is not the Field's control, so the field's help text does not describe it.
    <OutsideField>
      <ComboboxPrimitive.Portal>
        <ComboboxPrimitive.Positioner
          side={side}
          sideOffset={sideOffset}
          align={align}
          alignOffset={alignOffset}
          anchor={anchor}
          className="isolate z-50"
          ref={inModal}
        >
          <ComboboxPrimitive.Popup
            data-slot="combobox-content"
            data-chips={!!anchor}
            // Aperia: pointer-events-auto, as a modal sheet turns pointer events off outside itself.
            className={cn(
              "group/combobox-content pointer-events-auto relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) overflow-hidden rounded-lg bg-popover text-popover-foreground shadow-md ring-[0.5px] ring-border duration-100 data-[chips=true]:min-w-(--anchor-width) data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 *:data-[slot=input-group]:m-1 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:h-8 *:data-[slot=input-group]:bg-control *:data-[slot=input-group]:shadow-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
              className
            )}
            {...props}
          />
        </ComboboxPrimitive.Positioner>
      </ComboboxPrimitive.Portal>
    </OutsideField>
  )
}

function ComboboxList({ className, ...props }: ComboboxPrimitive.List.Props) {
  return (
    // Aperia: at most 10 rows (`--list-row`, 32 with a mouse and 36 on touch) and the list's padding, and never more than
    // the room on the screen: 10 rows; past that, typing or search finds faster than scrolling.
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      className={cn(
        "no-scrollbar max-h-[min(calc(var(--list-row)*10+0.5rem),calc(var(--available-height)---spacing(9)))] scroll-py-1 overflow-y-auto overscroll-contain p-1 data-empty:p-0",
        className
      )}
      {...props}
    />
  )
}

// Aperia: whether users last pressed a key or used the pointer, so an option's reason opens when the keyboard lands
// on it and not when the pointer passes over its row (the tooltip opens on hover over its text by itself).
let lastInput: "keyboard" | "pointer" = "pointer"
let tracking = false
function trackInput() {
  if (tracking || typeof document === "undefined") return
  tracking = true
  const pointer = () => (lastInput = "pointer")
  document.addEventListener("keydown", () => (lastInput = "keyboard"), true)
  document.addEventListener("pointermove", pointer, true)
  document.addEventListener("pointerdown", pointer, true)
}

type ItemRender = ComboboxPrimitive.Item.Props["render"]
type ItemState = Parameters<
  Extract<NonNullable<ItemRender>, (...args: never[]) => unknown>
>[1]

// Aperia: the option's row. A ReasonTooltip in it opens while the keyboard is on the option (the field keeps the
// focus, and the option is its active option), and is the option's description, as on a Select option.
function ComboboxItemRow({
  itemProps,
  state,
  render,
}: {
  itemProps: React.HTMLAttributes<HTMLDivElement> & {
    ref?: React.Ref<HTMLDivElement>
  }
  state: ItemState
  render: ItemRender
}) {
  React.useEffect(trackInput, [])
  const highlighted = Boolean(state.highlighted)
  const [was, setWas] = React.useState(highlighted)
  const [byKeyboard, setByKeyboard] = React.useState(
    () => highlighted && lastInput === "keyboard"
  )
  if (was !== highlighted) {
    setWas(highlighted)
    setByKeyboard(highlighted && lastInput === "keyboard")
  }
  const [reason, setReason] = React.useState<string | null>(null)
  const reasonId = React.useId()
  const host = React.useMemo(
    () => ({
      focused: byKeyboard,
      contains: (node: Node) =>
        node.parentElement?.closest("[data-slot=combobox-item]") != null,
      describe: setReason,
    }),
    [byKeyboard]
  )
  const props = {
    ...itemProps,
    "aria-describedby": joinIds(
      itemProps["aria-describedby"],
      reason ? reasonId : undefined
    ),
    children: (
      <>
        {itemProps.children}
        {/* The reason a screen reader reads after the option's name and state. */}
        {reason && (
          <span id={reasonId} hidden>
            {reason}
          </span>
        )}
      </>
    ),
  }
  return (
    <ReasonHost value={host}>
      {typeof render === "function" ? (
        render(props, state)
      ) : render ? (
        // eslint-disable-next-line aperia/no-children-api -- the `render` prop is the element swap, as `asChild` is (docs/guidelines/components.md)
        React.cloneElement(
          render,
          mergeProps(render.props as Record<string, unknown>, props)
        )
      ) : (
        <div {...props} />
      )}
    </ReasonHost>
  )
}

function ComboboxItem({
  className,
  children,
  render,
  ...props
}: ComboboxPrimitive.Item.Props) {
  return (
    // Aperia: as tall as SelectItem (gap-1.5 py-1.5 pl-2), so both dropdowns have one row: 36 on a touch screen.
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(
        "relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1.5 pr-8 pl-2 text-sm outline-hidden select-none pointer-coarse:min-h-9 data-highlighted:bg-accent data-highlighted:text-accent-foreground not-data-[variant=destructive]:data-highlighted:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
      render={(itemProps, state) => (
        <ComboboxItemRow itemProps={itemProps} state={state} render={render} />
      )}
    >
      {/* Aperia: the text ends in "…" on one line past the list's width (the long-text rule on Screen Sizes). */}
      {endWithEllipsis(children)}
      <ComboboxPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center" />
        }
      >
        <CheckIcon className="pointer-events-none" />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  )
}

function ComboboxGroup({ className, ...props }: ComboboxPrimitive.Group.Props) {
  return (
    <ComboboxPrimitive.Group
      data-slot="combobox-group"
      className={cn(className)}
      {...props}
    />
  )
}

function ComboboxLabel({
  className,
  ...props
}: ComboboxPrimitive.GroupLabel.Props) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-label"
      className={cn("px-2 py-1.5 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function ComboboxCollection({ ...props }: ComboboxPrimitive.Collection.Props) {
  return (
    <ComboboxPrimitive.Collection data-slot="combobox-collection" {...props} />
  )
}

function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn(
        "hidden w-full justify-center py-2 text-center text-sm text-muted-foreground group-data-empty/combobox-content:flex",
        className
      )}
      {...props}
    />
  )
}

function ComboboxSeparator({
  className,
  ...props
}: ComboboxPrimitive.Separator.Props) {
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function ComboboxChips({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof ComboboxPrimitive.Chips> &
  ComboboxPrimitive.Chips.Props) {
  // Aperia: a disabled field (its chips' input aria-disabled) takes Input's disabled look, so it reads as disabled beside
  // the other fields of a read-only form.
  return (
    <ComboboxPrimitive.Chips
      data-slot="combobox-chips"
      className={cn(
        "group/combobox-chips flex min-h-8 pointer-coarse:min-h-9 flex-wrap items-center gap-1 rounded-lg bg-control px-2.5 py-1 text-sm shadow-sm ring-[0.5px] ring-input transition-[color,background-color,box-shadow] has-[[data-slot=combobox-chip-input][aria-disabled=true]]:cursor-not-allowed has-[[data-slot=combobox-chip-input][aria-disabled=true]]:bg-control-disabled has-[[data-slot=combobox-chip-input][aria-disabled=true]]:text-muted-foreground/70 focus-within:ring-3 focus-within:inset-ring-1 focus-within:ring-ring/50 focus-within:inset-ring-ring has-aria-invalid:ring-3 has-aria-invalid:inset-ring-1 has-aria-invalid:ring-destructive/20 has-aria-invalid:inset-ring-destructive has-data-[slot=combobox-chip]:px-1 dark:has-aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}

function ComboboxChip({
  className,
  children,
  showRemove = true,
  ...props
}: ComboboxPrimitive.Chip.Props & {
  // Aperia: written out so the props table can describe it.
  /** Shows the remove button. Leave it off for a chip users cannot remove, and give its reason in a `ReasonTooltip`. */
  showRemove?: boolean
}) {
  // Aperia: in a disabled field a chip is a tint over the field's fill, since `--muted` is that same gray in Light.
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      className={cn(
        "flex h-[calc(--spacing(5.25))] w-fit items-center justify-center gap-1 rounded-sm bg-muted px-1.5 text-xs font-medium whitespace-nowrap text-foreground group-has-[[data-slot=combobox-chip-input][aria-disabled=true]]/combobox-chips:bg-foreground/6 group-has-[[data-slot=combobox-chip-input][aria-disabled=true]]/combobox-chips:text-inherit has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50 has-data-[slot=combobox-chip-remove]:pr-0",
        className
      )}
      {...props}
    >
      {children}
      {showRemove && (
        <ComboboxPrimitive.ChipRemove
          render={<Button variant="ghost" size="icon-xs" />}
          // Aperia: on a touch screen the chip keeps its size and its remove button takes taps on a 40 area around it.
          className={cn("-ml-1 opacity-50 hover:opacity-100", TOUCH_AREA)}
          data-slot="combobox-chip-remove"
        >
          <XIcon className="pointer-events-none" />
        </ComboboxPrimitive.ChipRemove>
      )}
    </ComboboxPrimitive.Chip>
  )
}

// Aperia: the chips' input, rendered by Base UI. In a Field, its help text and error describe it, and a disabled one
// dims the field's label, whether `disabled` is set here or on `Combobox`.
function ChipsInputElement(props: React.ComponentProps<"input">) {
  const describedBy = useFieldControl(props["aria-describedby"], props["aria-disabled"] === true)
  // eslint-disable-next-line aperia/no-hand-built-control -- the bare input inside ComboboxChips, which draws the field around it
  return <input {...props} aria-describedby={describedBy} />
}

function ComboboxChipsInput({
  className,
  onKeyDown,
  onMouseDown,
  onPointerDown,
  onClick,
  ...props
}: ComboboxPrimitive.Input.Props) {
  // Aperia: a disabled chips field stays in the Tab order, marked aria-disabled and read-only, as ComboboxInput does, so
  // a keyboard and a screen reader reach it and hear its reason. A click and the keys that open the list do nothing.
  const off = (event: React.SyntheticEvent<HTMLElement>) =>
    event.currentTarget.getAttribute("aria-disabled") === "true"
  return (
    // Aperia: the placeholder is muted, as in every field; after a chip the input takes no width until focused, so it
    // does not wrap to a line of its own at the end of a full row. Its text is 16 on a touch screen, as Input's.
    <ComboboxPrimitive.Input
      data-slot="combobox-chip-input"
      render={(inputProps, state) => (
        <ChipsInputElement
          {...inputProps}
          disabled={false}
          readOnly={state.readOnly || state.disabled}
          aria-disabled={state.disabled || undefined}
        />
      )}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (off(event)) {
          if (!isStillKey(event.key)) event.preventBaseUIHandler()
          return
        }
        keepPickOnEscape(event)
      }}
      onMouseDown={(event) => {
        onMouseDown?.(event)
        if (off(event)) event.preventBaseUIHandler()
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        if (off(event)) event.preventBaseUIHandler()
      }}
      onClick={(event) => {
        onClick?.(event)
        if (off(event)) event.preventBaseUIHandler()
      }}
      className={cn(
        "min-w-16 flex-1 text-sm outline-none pointer-coarse:text-base group-has-data-[slot=combobox-chip]/combobox-chips:min-w-0 placeholder:text-muted-foreground aria-disabled:cursor-not-allowed aria-disabled:placeholder:text-inherit group-has-data-[slot=combobox-chip]/combobox-chips:focus:min-w-24",
        className
      )}
      {...props}
    />
  )
}

function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null)
}

export {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxSeparator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
}

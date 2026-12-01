"use client"

import * as React from "react"
import { Command as CommandPrimitive } from "cmdk"

import { endWithEllipsis } from "@/lib/end-with-ellipsis"
import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group"
import { SearchIcon, CheckIcon } from "lucide-react"

// Aperia: the no-match line's text while it shows, which `CommandEmpty` hands to the menu's status line.
const NoMatchContext = React.createContext<((text: string) => void) | null>(
  null
)

function Command({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CommandPrimitive>) {
  // Aperia: cmdk's no-match line sits in the list as a presentation, so a screen reader never read it. A status line
  // in the menu, outside the list, says it as it appears. It is there from the start, so the change is announced.
  const [noMatch, setNoMatch] = React.useState("")
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn(
        "flex size-full flex-col overflow-hidden rounded-xl! bg-popover p-1 text-popover-foreground in-data-[slot=dialog-content]:bg-transparent",
        className
      )}
      {...props}
    >
      <NoMatchContext value={setNoMatch}>{children}</NoMatchContext>
      <div data-slot="command-status" role="status" className="sr-only">
        {noMatch}
      </div>
    </CommandPrimitive>
  )
}

function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  className,
  showCloseButton = false,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  // Aperia: Radix's own props, written out so the props table can describe them.
  /** Whether the dialog is open. */
  open?: boolean
  /** Called when the dialog opens or closes. */
  onOpenChange?: (open: boolean) => void
  /** The dialog's name for a screen reader. It does not show. */
  title?: string
  /** The dialog's description for a screen reader. It does not show. */
  description?: string
  className?: string
  showCloseButton?: boolean
}) {
  return (
    <Dialog {...props}>
      {/* 576px wide from sm; on a phone it fills the screen and its list takes the height left. The list's own height
          limit keeps it on the screen, so it drops the dialog's. */}
      <DialogContent
        className={cn(
          "top-1/3 max-h-none translate-y-0 overflow-hidden rounded-xl! p-0 max-sm:inset-0 max-sm:flex max-sm:h-dvh max-sm:max-w-none max-sm:translate-x-0 max-sm:flex-col max-sm:rounded-none! max-sm:ring-0 max-sm:**:data-[slot=command-list]:max-h-none max-sm:**:data-[slot=command-list]:min-h-0 max-sm:**:data-[slot=command-list]:flex-1 sm:max-w-xl",
          className
        )}
        showCloseButton={showCloseButton}
      >
        {/* Aperia: inside the content, so the title belongs to the dialog and does not render on the page while it is closed. */}
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input> & {
  // Aperia: cmdk's own props, written out so the props table can describe them.
  /** Shown while the field is empty. */
  placeholder?: string
  /** The text typed, for a field the app controls. */
  value?: string
  /** Called with the text as users type. */
  onValueChange?: (value: string) => void
}) {
  return (
    <div data-slot="command-input-wrapper" className="p-1 pb-0">
      {/* Aperia: 36 tall on a touch screen, with the input filling its height and reaching 2px past its border, so the
          field takes taps on 40; min-height outranks the pinned height. Its text is 16 on a touch screen, as Input's, so a phone or an iPad does
          not zoom on focus. */}
      <InputGroup className="h-8! pointer-coarse:min-h-9 rounded-lg! bg-control shadow-none! *:data-[slot=input-group-addon]:pl-2!">
        <CommandPrimitive.Input
          data-slot="command-input"
          className={cn(
            "w-full text-sm outline-hidden pointer-coarse:-my-0.5 pointer-coarse:self-stretch pointer-coarse:py-0.5 pointer-coarse:text-base disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          {...props}
        />
        <InputGroupAddon>
          <SearchIcon className="size-4 shrink-0 opacity-50" />
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

function CommandList({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>) {
  // Aperia: at most 10 rows (`--list-row`, 32 with a mouse and 36 on touch) and a group's padding, where shadcn's was a
  // fixed 288: 10 rows; past that, typing or search finds faster than scrolling. The search field stays above it.
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        "no-scrollbar max-h-[calc(var(--list-row)*10+0.5rem)] scroll-py-1 overflow-x-hidden overflow-y-auto outline-none",
        className
      )}
      {...props}
    />
  )
}

function CommandEmpty({
  className,
  ref,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  // Aperia: while the line shows, its text is the menu's status (Command), so a screen reader hears it.
  const announce = React.useContext(NoMatchContext)
  const shown = React.useCallback(
    (node: HTMLDivElement | null) => {
      if (typeof ref === "function") ref(node)
      else if (ref) ref.current = node
      announce?.(node?.textContent?.trim() ?? "")
    },
    [ref, announce]
  )
  return (
    <CommandPrimitive.Empty
      ref={shown}
      data-slot="command-empty"
      className={cn("py-6 text-center text-sm", className)}
      {...props}
    />
  )
}

function CommandGroup({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "overflow-hidden p-1 text-foreground **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:py-1.5 **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:font-medium **:[[cmdk-group-heading]]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn("-mx-1 h-px bg-border", className)}
      {...props}
    />
  )
}

// Aperia: a `span` with nothing but text and no props of its own, such as `<span>Calendar</span>`, is that text.
function bareText(child: React.ReactNode) {
  if (!React.isValidElement<{ children?: React.ReactNode }>(child)) return child
  if (child.type !== "span") return child
  const { children, ...rest } = child.props
  const text = React.Children.toArray(children)
  return Object.keys(rest).length === 0 &&
    text.every((each) => typeof each === "string" || typeof each === "number")
    ? text.join("")
    : child
}

// Aperia: an item is 36 tall on a touch screen (`pointer: coarse`), flush, as a Select's options are.
function CommandItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item> & {
  // Aperia: cmdk's own props, written out so the props table can describe them.
  /** The text the item is searched by. It defaults to the item's own text. */
  value?: string
  /** Called with the item's `value` when users choose it. */
  onSelect?: (value: string) => void
  /** Stops users from choosing the item. */
  disabled?: boolean
}) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "group/command-item relative flex cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-hidden select-none pointer-coarse:min-h-9 in-data-[slot=dialog-content]:rounded-lg! data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-selected:bg-muted data-selected:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-selected:*:[svg]:text-foreground",
        className
      )}
      {...props}
    >
      {/* Aperia: the item's text stays on one line and ends in "…", as a menu's items do (endWithEllipsis); an icon, a
          shortcut or any other element stays whole. Text in a bare span, as shadcn writes it, counts as text. */}
      {endWithEllipsis(React.Children.map(children, bareText))}
      <CheckIcon className="ml-auto opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:opacity-100" />
    </CommandPrimitive.Item>
  )
}

function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground group-data-selected/command-item:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
}

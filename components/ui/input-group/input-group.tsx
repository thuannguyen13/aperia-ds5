"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button/button"
import { Input } from "@/components/ui/input/input"
import { Textarea } from "@/components/ui/textarea/textarea"
import { TOUCH_AREA } from "@/lib/touch"

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    // Aperia: the group looks disabled when its control is (`disabled`, or `aria-disabled` as on a disabled combobox's
    // field, which stays focusable), not when a button in it is: a disabled Copy button beside a field users can type
    // in leaves the group as it is.
    // Aperia: 36 tall on a touch screen (`pointer: coarse`); the mouse keeps 32. Its input fills it and reaches 2px past
    // its border above and below (InputGroupInput), so the field takes taps on 40.
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        "group/input-group relative flex h-8 pointer-coarse:h-9 w-full min-w-0 items-center rounded-lg bg-control shadow-sm ring-[0.5px] ring-input transition-[color,background-color,box-shadow] outline-none in-data-[slot=combobox-content]:focus-within:ring-[0.5px] in-data-[slot=combobox-content]:focus-within:inset-ring-0 in-data-[slot=combobox-content]:focus-within:ring-input has-[[data-slot=input-group-control]:focus-visible]:ring-3 has-[[data-slot=input-group-control]:focus-visible]:inset-ring-1 has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50 has-[[data-slot=input-group-control]:focus-visible]:inset-ring-ring has-[[data-slot=input-group-control]:is(:disabled,[aria-disabled=true])]:cursor-not-allowed has-[[data-slot=input-group-control]:is(:disabled,[aria-disabled=true])]:bg-foreground/4 has-[[data-slot=input-group-control]:is(:disabled,[aria-disabled=true])]:text-muted-foreground/70 has-[[data-slot][aria-invalid=true]]:ring-3 has-[[data-slot][aria-invalid=true]]:inset-ring-1 has-[[data-slot][aria-invalid=true]]:ring-destructive/20 has-[[data-slot][aria-invalid=true]]:inset-ring-destructive has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto dark:has-[[data-slot=input-group-control]:is(:disabled,[aria-disabled=true])]:bg-control dark:has-[[data-slot=input-group-control]:is(:disabled,[aria-disabled=true])]:text-foreground dark:has-[[data-slot=input-group-control]:is(:disabled,[aria-disabled=true])]:opacity-50 dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40 has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5",
        className
      )}
      {...props}
    />
  )
}

// Aperia: while the group's control is disabled, an addon's text and icons dim as the control's text does: to its
// 70% muted text in Light; in Dark the whole group is at half strength already. A button keeps its own look.
const inputGroupAddonVariants = cva(
  "flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium text-muted-foreground select-none group-has-[[data-slot=input-group-control]:is(:disabled,[aria-disabled=true])]/input-group:cursor-not-allowed group-has-[[data-slot=input-group-control]:is(:disabled,[aria-disabled=true])]/input-group:text-muted-foreground/70 group-data-[disabled=true]/input-group:opacity-50 dark:group-has-[[data-slot=input-group-control]:is(:disabled,[aria-disabled=true])]/input-group:text-muted-foreground [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      align: {
        "inline-start":
          "order-first pl-2 has-[>button]:ml-[-0.3rem] has-[>kbd]:ml-[-0.15rem]",
        "inline-end":
          "order-last pr-2 has-[>button]:mr-[-0.3rem] has-[>kbd]:mr-[-0.15rem]",
        "block-start":
          "order-first w-full justify-start px-2.5 pt-2 group-has-[>input]/input-group:pt-2 [.border-b]:pb-2",
        "block-end":
          "order-last w-full justify-start px-2.5 pb-2 group-has-[>input]/input-group:pb-2 [.border-t]:pt-2",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  }
)

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: Omit<React.ComponentProps<"div">, "align"> & {
  // Aperia: written out so the props table can describe it.
  /** Where the addon sits: beside the input at its start or end, or above or below it. */
  align?: "inline-start" | "inline-end" | "block-start" | "block-end"
}) {
  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- a pointer shortcut only: a keyboard reaches the group's control directly, so the addon needs no key handler.
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) {
          return
        }
        // Aperia: focuses the group's control, a textarea as well as an input.
        const group = e.currentTarget.parentElement
        ;(
          group?.querySelector<HTMLElement>(
            "[data-slot=input-group-control]"
          ) ?? group?.querySelector<HTMLElement>("input, textarea")
        )?.focus()
      }}
      {...props}
    />
  )
}

// Aperia: a button in the field keeps its size on a touch screen, so the field stays 36, and takes taps on a 40 area
// around it (`TOUCH_AREA`).
const inputGroupButtonVariants = cva(
  cn("flex items-center gap-2 text-sm shadow-none", TOUCH_AREA),
  {
    variants: {
      size: {
        xs: "h-6 gap-1 rounded-[calc(var(--radius)-3px)] px-1.5 [&>svg:not([class*='size-'])]:size-3.5",
        sm: "",
        "icon-xs":
          "size-6 rounded-[calc(var(--radius)-3px)] p-0 has-[>svg]:p-0",
        "icon-sm": "size-8 p-0 has-[>svg]:p-0",
      },
    },
    defaultVariants: {
      size: "xs",
    },
  }
)

function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size"> &
  VariantProps<typeof inputGroupButtonVariants>) {
  return (
    <Button
      type={type}
      data-size={size}
      variant={variant}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  )
}

function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "flex items-center gap-2 text-sm text-muted-foreground group-has-[[data-slot=input-group-control]:is(:disabled,[aria-disabled=true])]/input-group:text-muted-foreground/70 dark:group-has-[[data-slot=input-group-control]:is(:disabled,[aria-disabled=true])]/input-group:text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function InputGroupInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <Input
      data-slot="input-group-control"
      // eslint-disable-next-line aperia/no-size-override -- the group draws the field, so the Input inside it fills the group's height
      className={cn(
        // Aperia: aria-disabled looks as disabled does, for a control that stays focusable (a disabled combobox).
        // Aperia: on a touch screen it fills the group's height and reaches 2px past its border above and below, so a tap
        // just outside the field still lands in it.
        "pointer-coarse:h-auto pointer-coarse:-my-0.5 pointer-coarse:self-stretch pointer-coarse:py-0.5 flex-1 rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 focus-visible:inset-ring-0 disabled:bg-transparent aria-disabled:cursor-not-allowed aria-disabled:placeholder:text-inherit aria-invalid:ring-0 aria-invalid:inset-ring-0 dark:bg-transparent dark:disabled:bg-transparent dark:disabled:opacity-100",
        className
      )}
      {...props}
    />
  )
}

function InputGroupTextarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(
        "flex-1 resize-none rounded-none border-0 bg-transparent py-2 shadow-none ring-0 focus-visible:ring-0 focus-visible:inset-ring-0 disabled:bg-transparent aria-invalid:ring-0 aria-invalid:inset-ring-0 dark:bg-transparent dark:disabled:bg-transparent",
        className
      )}
      {...props}
    />
  )
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
}

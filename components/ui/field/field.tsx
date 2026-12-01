"use client"

import { useId, useMemo } from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Label } from "../label/label"
import { Separator } from "../separator/separator"
import {
  FieldProvider,
  FieldSetProvider,
  joinIds,
  useFieldLine,
  useFieldState,
} from "./field-control"

function FieldSet({
  className,
  "aria-describedby": describedBy,
  children,
  ...props
}: React.ComponentProps<"fieldset">) {
  // Aperia: the field set's own FieldDescription and FieldError describe the group, so a screen reader reads them with
  // its legend, as a Field's are read with its control.
  const state = useFieldState()
  return (
    <fieldset
      data-slot="field-set"
      className={cn(
        "flex flex-col gap-4 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
        className
      )}
      aria-describedby={joinIds(describedBy, state.describedBy)}
      {...props}
    >
      <FieldSetProvider state={state}>{children}</FieldSetProvider>
    </fieldset>
  )
}

function FieldLegend({
  className,
  variant = "legend",
  ...props
}: React.ComponentProps<"legend"> & {
  // Aperia: written out so the props table can describe it.
  /** `legend` titles the group. `label` is a smaller title, the size of a field's label. */
  variant?: "legend" | "label"
}) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn(
        "mb-1.5 font-medium data-[variant=label]:text-sm data-[variant=legend]:text-base",
        className
      )}
      {...props}
    />
  )
}

// Aperia: a list of checkboxes is a FieldGroup with `data-slot="checkbox-group"`. Its options are 4 apart with a mouse
// and flush on a touch screen (`pointer: coarse`), where each Field row is 36 tall already; choice cards are 12 apart.
// This matches RadioGroup.
function FieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-group"
      className={cn(
        "group/field-group @container/field-group flex w-full flex-col gap-5 data-[slot=checkbox-group]:gap-1 pointer-coarse:data-[slot=checkbox-group]:gap-0 data-[slot=checkbox-group]:has-[>[data-slot=field-label]]:gap-3 *:data-[slot=field-group]:gap-4",
        className
      )}
      {...props}
    />
  )
}

// Aperia: a field is invalid when a control in it is (`aria-invalid`), so apps need not set `data-invalid` by hand as
// well; `data-invalid` still marks it, and `data-invalid={false}` keeps it plain.
// Aperia: on a touch screen, a row with a checkbox, radio or switch is 36px tall and its label fills the row's height,
// so the whole row is a target the size of a finger. A choice card (a FieldLabel around the field) is the target itself
// and takes its height in FieldLabel. The mouse keeps the row as it is.
// Aperia: a checkbox, radio or switch lines up with the first line of its label, so beside a label that wraps it stays
// by the label's start, not halfway down it. With the mouse the row starts at the top (a checkbox or radio 1px down, to
// sit on the line's middle). On a touch screen a label beside the choice starts half the row's spare height down
// (`1lh` is its line), and the choice the same, so a one-line row stays centered in its 36px.
const fieldVariants = cva(
  "group/field flex w-full gap-2 has-aria-invalid:not-data-[invalid=false]:text-destructive data-[invalid=true]:text-destructive",
  {
    variants: {
      orientation: {
        vertical: "flex-col *:w-full [&>.sr-only]:w-auto",
        horizontal: [
          "flex-row items-center has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto pointer-coarse:[&:has(>[data-slot=checkbox],>[data-slot=radio-group-item],>[data-slot=switch]):not([data-slot=field-label]>*)]:min-h-9 pointer-coarse:[&:has(>[data-slot=checkbox],>[data-slot=radio-group-item],>[data-slot=switch])>:is([data-slot=field-label],[data-slot=label])]:self-stretch has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
          "has-[>[data-slot=checkbox],>[data-slot=radio-group-item],>[data-slot=switch]]:items-start *:data-[slot=checkbox]:mt-px *:data-[slot=radio-group-item]:mt-px",
          "pointer-coarse:[&:has(>[data-slot=checkbox],>[data-slot=radio-group-item],>[data-slot=switch]):not([data-slot=field-label]>*)>:is([data-slot=field-label],[data-slot=label])]:items-start pointer-coarse:[&:has(>[data-slot=checkbox],>[data-slot=radio-group-item],>[data-slot=switch]):not([data-slot=field-label]>*)>:is([data-slot=field-label],[data-slot=label])]:pt-[calc((--spacing(9)-1lh)/2)]",
          "pointer-coarse:[&:has(>[data-slot=field-label],>[data-slot=label]):not([data-slot=field-label]>*)>:is([data-slot=checkbox],[data-slot=radio-group-item])]:mt-2.5 pointer-coarse:[&:has(>[data-slot=field-label],>[data-slot=label]):not([data-slot=field-label]>*)>[data-slot=switch][data-size=default]]:mt-[calc((--spacing(9)-18.4px)/2)] pointer-coarse:[&:has(>[data-slot=field-label],>[data-slot=label]):not([data-slot=field-label]>*)>[data-slot=switch][data-size=sm]]:mt-[calc((--spacing(9)-14px)/2)]",
        ].join(" "),
        responsive: [
          "flex-col *:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
          "@md/field-group:has-[>[data-slot=checkbox],>[data-slot=radio-group-item],>[data-slot=switch]]:items-start @md/field-group:*:data-[slot=checkbox]:mt-px @md/field-group:*:data-[slot=radio-group-item]:mt-px",
        ].join(" "),
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  }
)

function Field({
  className,
  orientation = "vertical",
  children,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof fieldVariants>) {
  // Aperia: the field's FieldDescription and FieldError describe its control (its `aria-describedby`), and the field
  // is marked disabled, which dims its label, while its control is. An app's own `data-disabled` still decides.
  const state = useFieldState()
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      data-disabled={state.disabled || undefined}
      className={cn(fieldVariants({ orientation }), className)}
      {...props}
    >
      <FieldProvider state={state}>{children}</FieldProvider>
    </div>
  )
}

function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    // Aperia: min-w-0, so a long value in the content wraps instead of widening the field.
    <div
      data-slot="field-content"
      className={cn(
        "group/field-content flex min-w-0 flex-1 flex-col gap-0.5 leading-snug",
        className
      )}
      {...props}
    />
  )
}

function FieldLabel({
  className,
  ...props
}: React.ComponentProps<typeof Label>) {
  return (
    // Aperia: wrap-anywhere and max-w-full, so a long label wraps inside the field.
    <Label
      data-slot="field-label"
      className={cn(
        "group/field-label peer/field-label flex w-fit max-w-full gap-2 leading-snug wrap-anywhere group-data-[disabled=true]/field:opacity-50 has-data-checked:bg-[color-mix(in_oklab,var(--primary)_5%,var(--control))] has-data-checked:ring-[color-mix(in_oklab,var(--primary)_30%,var(--input))] has-[>[data-slot=field]]:rounded-lg has-[>[data-slot=field]]:bg-control has-[>[data-slot=field]]:shadow-sm has-[>[data-slot=field]]:ring-[0.5px] has-[>[data-slot=field]]:ring-input *:data-[slot=field]:p-2.5 dark:has-data-checked:bg-[color-mix(in_oklab,var(--primary)_10%,var(--control))] dark:has-data-checked:ring-[color-mix(in_oklab,var(--primary)_20%,var(--input))]",
        "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col",
        // Aperia: a choice card is 40px tall or more at every input: its 10px padding around a 20px line.
        className
      )}
      {...props}
    />
  )
}

function FieldTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    // Aperia: wrap-anywhere and max-w-full, so a long title wraps inside the field.
    <div
      data-slot="field-label"
      className={cn(
        "flex w-fit max-w-full items-center gap-2 text-sm font-medium wrap-anywhere group-data-[disabled=true]/field:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function FieldDescription({
  className,
  id,
  ...props
}: React.ComponentProps<"p">) {
  // Aperia: the line describes its field's control (or its field set), by its own `id` or one of the library's.
  const ownId = useId()
  const lineId = id ?? ownId
  useFieldLine(lineId, "description")
  return (
    // Aperia: wrap-anywhere, so a long value with no spaces (a URL, an email, an ID) wraps inside its container instead of running past it.
    <p
      id={lineId}
      data-slot="field-description"
      className={cn(
        "text-left text-sm leading-normal font-normal wrap-anywhere text-muted-foreground group-has-data-horizontal/field:text-balance [[data-variant=legend]+&]:-mt-1.5",
        "last:mt-0 nth-last-2:-mt-1",
        "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-link",
        className
      )}
      {...props}
    />
  )
}

function FieldSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  children?: React.ReactNode
}) {
  return (
    <div
      data-slot="field-separator"
      data-content={!!children}
      className={cn(
        "relative -my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2",
        className
      )}
      {...props}
    >
      <Separator className="absolute inset-0 top-1/2" />
      {children && (
        <span
          className="relative mx-auto block w-fit bg-background px-2 text-muted-foreground"
          data-slot="field-separator-content"
        >
          {children}
        </span>
      )}
    </div>
  )
}

function FieldError({
  className,
  children,
  errors,
  id,
  ...props
}: React.ComponentProps<"div"> & {
  /** Error objects from a form library. The field shows each distinct message. Children replace them. */
  errors?: Array<{ message?: string } | undefined>
}) {
  const ownId = useId()
  const lineId = id ?? ownId
  const content = useMemo(() => {
    if (children) {
      return children
    }

    if (!errors?.length) {
      return null
    }

    const uniqueErrors = [
      ...new Map(errors.map((error) => [error?.message, error])).values(),
    ]

    if (uniqueErrors?.length == 1) {
      return uniqueErrors[0]?.message
    }

    return (
      <ul className="ml-4 flex list-disc flex-col gap-1">
        {uniqueErrors.map(
          (error, index) =>
            error?.message && <li key={index}>{error.message}</li>
        )}
      </ul>
    )
  }, [children, errors])
  // Aperia: while it shows, the error describes its field's control (or its field set), after the help text.
  useFieldLine(lineId, "error", Boolean(content))

  if (!content) {
    return null
  }

  return (
    // Aperia: wrap-anywhere, so a long value in an error wraps inside the field.
    <div
      id={lineId}
      role="alert"
      data-slot="field-error"
      className={cn(
        "text-sm font-normal wrap-anywhere text-destructive",
        className
      )}
      {...props}
    >
      {content}
    </div>
  )
}

export {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
}

import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { Unstyled } from "@storybook/addon-docs/blocks"
import { InboxIcon, PlusIcon, SearchIcon, TrashIcon, XIcon } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldError,
  FieldLabel,
  Input,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  TooltipProvider,
} from "aperia-ds5"
import { cn } from "@/lib/utils"
import { DoDont, Example } from "../blocks"
import { DocTable, DocTD, DocTH } from "../skill-doc"
import { EmptyMessage, IconButton } from "./shared"
import { AppStatusColors, STATES } from "./app-status"

// Live examples for the Foundations pages, keyed by the skill files' headings. base.css is the only place a value
// lives: every sample here is drawn from its CSS variables (or the components' own classes), and the value printed
// beside it is read from the browser at render time, in the Light or Dark frame it sits in.

// ─── Reading values live ───────────────────────────────────────────────────

type Read = (style: CSSStyleDeclaration, el: HTMLElement) => string

/** A custom property as the element resolves it (its Light or Dark value), var() references substituted. */
const cssVar =
  (name: string): Read =>
  (style) =>
    style.getPropertyValue(name).trim()

const px = (value: string) => `${Math.round(parseFloat(value) * 100) / 100}px`

// ─── Color ────────────────────────────────────────────────────────────────

/** A menu's rows with the second highlighted, in a Light and a Dark panel side by side. */
function HoverRows({ highlight }: { highlight: string }) {
  return (
    <div className="grid w-full grid-cols-2 gap-3">
      {["", "dark"].map((mode) => (
        <div key={mode} className={mode}>
          <div className="flex flex-col rounded-lg bg-popover p-1 text-sm text-popover-foreground ring-[0.5px] ring-border">
            {["Edit", "Duplicate", "Archive"].map((label, i) => (
              <span
                key={label}
                className={cn("rounded-md px-2 py-1.5", i === 1 && highlight)}
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/** An app's brand.css: only its own colors (good), or a shared color set in the app (bad). Values are left out. */
function BrandCss({ good }: { good: boolean }) {
  const lines = good
    ? [
        "@theme {",
        "  --color-status-green: …;",
        "}",
        ":root {",
        "  --chart-1: …;",
        "}",
      ]
    : [":root {", "  --primary: …;", "  --sidebar: …;", "}"]
  return (
    <pre className="w-56 rounded-lg bg-card p-3 font-mono text-xs leading-5 text-foreground ring-[0.5px] ring-border">
      <span className="text-muted-foreground">/* brand.css */</span>
      {"\n" + lines.join("\n")}
    </pre>
  )
}

export const colorExamples = {
  "Use the primary color only for what it marks": (
    <DoDont
      good={
        <div className="grid w-full max-w-60 gap-3">
          <h3 className="text-base font-semibold">Tasks</h3>
          <Button className="justify-self-start">
            <PlusIcon />
            Add Task
          </Button>
        </div>
      }
      bad={
        <div className="grid w-full max-w-60 gap-3">
          <h3 className="flex items-center gap-1.5 text-base font-semibold text-primary">
            <InboxIcon className="size-4" />
            Tasks
          </h3>
          <Button size="xs" className="justify-self-start">
            Active
          </Button>
        </div>
      }
      goodNote="The primary color on the main action."
      badNote="A heading and icon in the primary color, a primary button as a status."
    />
  ),
  "Pick the role, not a fixed value": (
    <DoDont
      good={<HoverRows highlight="bg-muted" />}
      bad={<HoverRows highlight="bg-[#ececec]" />}
    />
  ),
  "Pair every color with a word or an icon": (
    <DoDont
      good={
        <>
          <AppStatusColors />
          <Badge variant={STATES.overdue.variant}>{STATES.overdue.label}</Badge>
        </>
      }
      bad={<span className="font-medium text-destructive tabular-nums">3</span>}
      goodNote="The app's Overdue badge: the color and the word."
      badNote="A red number alone."
    />
  ),
  "Leave every shared color to the library": (
    <DoDont good={<BrandCss good />} bad={<BrandCss good={false} />} />
  ),
}

// ─── Spec tables ──────────────────────────────────────────────────────────

/**
 * One row of a spec table: the value's name and class, what the browser reads from its sample (`read`, given the
 * sample's computed style and the element marked `data-measure` inside it), what it is used for, and the sample.
 */
function SpecRow({
  name,
  code,
  read,
  value: given,
  note,
  sample,
}: {
  name: string
  code: string
  read?: Read
  /** A value to show instead of measuring one, such as the color token a border takes. */
  value?: ReactNode
  note?: ReactNode
  sample: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [value, setValue] = useState("")
  useLayoutEffect(() => {
    const root = ref.current
    if (!root || !read) return
    const el =
      root.querySelector<HTMLElement>("[data-measure]") ??
      (root.firstElementChild as HTMLElement | null) ??
      root
    setValue(read(getComputedStyle(el), el))
  }, [read])
  return (
    <tr>
      <DocTD className="align-middle whitespace-nowrap">
        {name}
        <code className="mt-0.5 block font-mono text-xs text-muted-foreground">
          {code}
        </code>
      </DocTD>
      {(read || given) && (
        <DocTD className="max-w-48 align-middle font-mono text-xs break-words text-muted-foreground tabular-nums">
          {given ?? value}
        </DocTD>
      )}
      {note !== undefined && <DocTD className="align-middle">{note}</DocTD>}
      <DocTD className="align-middle">
        <div ref={ref} className="flex items-center py-1">
          {sample}
        </div>
      </DocTD>
    </tr>
  )
}

/** A color token's role, linked to the Color page, which holds every color's value. */
function ColorToken({ role, token }: { role: string; token: string }) {
  return (
    <a
      href="./?path=/docs/foundations-visual-color--docs"
      target="_top"
      className="font-sans text-xs text-link hover:underline"
    >
      {role}
      <code className="block font-mono text-[11px] text-muted-foreground">
        {token}
      </code>
    </a>
  )
}

/** A spec table in its frame: one row per value, the columns named by `head`, the sample last. */
function SpecTable({
  head,
  children,
  sample = "Sample",
}: {
  head: string[]
  children: ReactNode
  /** The sample column's heading, such as "Light and Dark" for a value that changes with the mode. */
  sample?: string
}) {
  return (
    <Unstyled>
      <TooltipProvider>
        <DocTable>
          <thead>
            <tr>
              {[...head, sample].map((cell) => (
                <DocTH key={cell}>{cell}</DocTH>
              ))}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </DocTable>
      </TooltipProvider>
    </Unstyled>
  )
}

// ─── Spacing ────────────────────────────────────────────────────────────────

/** A filter row: two fields and the × after them, spaced box to box (good) or with the × pulled in to its icon (bad). */
function SpacedRow({ good }: { good: boolean }) {
  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)_minmax(0,1fr)_1.375rem] items-center gap-2 rounded-lg bg-background p-3 ring-[0.5px] ring-border">
      <Input aria-label="Column" defaultValue="MC Band" />
      <Input aria-label="Value" defaultValue="High" />
      <IconButton
        label="Remove Filter"
        className={good ? undefined : "-ml-1.5"}
      >
        <XIcon />
      </IconButton>
    </div>
  )
}

export const spacingExamples = {
  "Space controls by their boxes": (
    <DoDont
      good={<SpacedRow good />}
      bad={<SpacedRow good={false} />}
      goodNote="One gap from field to field, and from the last field to the ×'s button."
      badNote="The ×'s button pulled toward its field by a negative margin."
    />
  ),
}

// ─── Borders ─────────────────────────────────────────────────────

/** The border width and the four kinds of border, each read live. */
export const bordersTable = (
  <SpecTable head={["Border", "Value", "Used for"]}>
    <SpecRow
      name="Width"
      code="--default-border-width"
      read={cssVar("--default-border-width")}
      note="Every border and divider"
      sample={<div className="h-8 w-28 surface" />}
    />
    <SpecRow
      name="Border"
      code="ring-border · border"
      value={<ColorToken role="Border" token="--border" />}
      note="Cards, tables, dialogs, sheets, and dividers"
      sample={<div className="h-8 w-28 surface" />}
    />
    <SpecRow
      name="Input"
      code="ring-input"
      value={<ColorToken role="Input" token="--input" />}
      note="Fields, outline buttons, checkboxes, and radios"
      sample={<Input placeholder="Input" className="w-28" />}
    />
    <SpecRow
      name="Focus"
      code="inset-ring-ring · ring-ring/50"
      value={<ColorToken role="Ring" token="--ring" />}
      note="Any control with keyboard focus"
      sample={
        <Input
          placeholder="Focus"
          className="w-28 ring-3 inset-ring-1 ring-ring/50 inset-ring-ring"
        />
      }
    />
    <SpecRow
      name="Invalid"
      code="aria-invalid"
      value={<ColorToken role="Destructive" token="--destructive" />}
      note="A field with an error"
      sample={<Input placeholder="Invalid" aria-invalid className="w-28" />}
    />
  </SpecTable>
)

// ─── Motion ────────────────────────────────────────────────────────────────

/** A block that moves on the panel timing: out on --panel-in and --rail-ease, back on --panel-out. */
function Play() {
  const [open, setOpen] = useState(false)
  return (
    <div className="grid gap-3">
      <div className="relative h-16 overflow-hidden rounded-xl bg-card ring-[0.5px] ring-border">
        <div
          className="absolute inset-y-2 w-24 rounded-lg bg-primary/20 ring-[0.5px] ring-primary/40"
          style={{
            left: open ? "calc(100% - 6.5rem)" : "0.5rem",
            transitionProperty: "left",
            transitionDuration: open ? "var(--panel-in)" : "var(--panel-out)",
            transitionTimingFunction: "var(--rail-ease)",
          }}
        />
      </div>
      <Button
        variant="outline"
        className="justify-self-start"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Close" : "Open"}
      </Button>
    </div>
  )
}

const MOTION = [
  {
    name: "Panel opening",
    token: "--panel-in",
    use: "Dialogs, alert dialogs, sheets, and their overlays as they open",
  },
  {
    name: "Panel closing",
    token: "--panel-out",
    use: "The same panels as they close, a little faster",
  },
  {
    name: "Sidebar rail",
    token: "--rail-duration",
    use: "The sidebar header's name row as the sidebar folds to its rail and back",
  },
  {
    name: "Easing",
    token: "--rail-ease",
    use: "Panels opening and the sidebar header's name row: fast at first, then easing out",
  },
]

export const motionExamples = {
  "What is available": (
    <>
      <SpecTable head={["Timing", "Value", "Used for"]}>
        {MOTION.map((timing) => (
          <SpecRow
            key={timing.name}
            name={timing.name}
            code={timing.token}
            read={cssVar(timing.token)}
            note={timing.use}
            sample={<span className="text-muted-foreground">—</span>}
          />
        ))}
      </SpecTable>
      <Example caption="A block moving out on the opening time and back on the shorter closing time.">
        <div className="w-full max-w-xl">
          <Play />
        </div>
      </Example>
      <Example caption="A real dialog and sheet, on the same timing.">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Open Dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Contact</DialogTitle>
              <DialogDescription>
                It grows from just under full size as it fades in.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button>Add Contact</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">Open Sheet</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Add Contact</SheetTitle>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      </Example>
    </>
  ),
}

// ─── Sizes ─────────────────────────────────────────────────────────────────

export const sizesExamples = {
  "Give controls side by side one height": (
    <DoDont
      good={
        <div className="flex items-center gap-2">
          <Input
            aria-label="Search merchants"
            placeholder="Search merchants"
            className="w-44"
          />
          <Button>Search</Button>
        </div>
      }
      bad={
        <div className="flex items-center gap-2">
          <Input
            aria-label="Search merchants"
            placeholder="Search merchants"
            className="w-44"
          />
          <Button size="lg">Search</Button>
        </div>
      }
      goodNote="The field and the button share one height."
      badNote="A large button beside a default field."
    />
  ),
}

// ─── Icons ─────────────────────────────────────────────────────────────────

const iconSize: Read = (_, el) =>
  px(getComputedStyle(el.querySelector("svg") ?? el).width)

export const iconsExamples = {
  "What is available": (
    <SpecTable head={["Place", "Icon size", "Used for"]}>
      {(["default", "sm", "xs"] as const).map((size) => (
        <SpecRow
          key={size}
          name={`Button, ${size === "default" ? "default" : size === "sm" ? "small" : "extra small"}`}
          code={size === "default" ? "Button" : `Button size="${size}"`}
          read={iconSize}
          note={
            size === "default"
              ? "Buttons, menu items, and fields"
              : "Compact buttons"
          }
          sample={
            <Button variant="outline" size={size}>
              <SearchIcon />
              Search
            </Button>
          }
        />
      ))}
      <SpecRow
        name="Empty state"
        code="Empty"
        read={iconSize}
        note="The icon above an empty state's title"
        sample={
          <div className="w-40">
            <EmptyMessage icon={InboxIcon} title="No Tasks" />
          </div>
        }
      />
    </SpecTable>
  ),
  "Name every icon-only button": (
    <DoDont
      good={
        <IconButton label="Delete Note">
          <TrashIcon />
        </IconButton>
      }
      bad={
        <Button variant="ghost" size="icon-sm">
          <TrashIcon />
        </Button>
      }
      goodNote="Point at it or tab to it: it says Delete Note."
      badNote="An icon with no name."
    />
  ),
}

// ─── Copy ──────────────────────────────────────────────────────────────────

export const copyExamples = {
  "Name the action": (
    <DoDont
      good={
        <>
          <Button variant="outline">Cancel</Button>
          <Button>Add Member</Button>
        </>
      }
      bad={
        <>
          <Button variant="outline">Cancel</Button>
          <Button>Submit</Button>
        </>
      }
      goodNote="The verb and its object."
      badNote="A word that doesn't say what happens."
    />
  ),
  "Say what happened and what to do": (
    <DoDont
      good={
        <Field data-invalid className="max-w-64">
          <FieldLabel htmlFor="do-email">Email</FieldLabel>
          <Input id="do-email" defaultValue="dana@acme" aria-invalid />
          <FieldError>Enter a valid email address.</FieldError>
        </Field>
      }
      bad={
        <Field data-invalid className="max-w-64">
          <FieldLabel htmlFor="dont-email">Email</FieldLabel>
          <Input id="dont-email" defaultValue="dana@acme" aria-invalid />
          <FieldError>Invalid input.</FieldError>
        </Field>
      }
      goodNote="What must change, beside the field."
      badNote="Neither the cause nor the fix."
    />
  ),
}

// ─── Message Templates ─────────────────────────────────────────────────────

function Confirm({
  title,
  action,
  cancel,
  message,
  variant,
}: {
  title: string
  action: string
  cancel?: string
  message: string
  variant?: "default"
}) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        {action}
      </Button>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{title}</AlertDialogTitle>
            <AlertDialogDescription>{message}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{cancel ?? "Cancel"}</AlertDialogCancel>
            <AlertDialogAction variant={variant ?? "destructive"}>
              {action}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

export const templateExamples = {
  Confirmations: (
    <Example caption="Two confirmations, a delete in the destructive color and a change in the primary color. Press a button to open each.">
      <Confirm
        title="Delete Contact?"
        action="Delete Contact"
        message="This permanently deletes Dana Whitfield."
      />
      <Confirm
        title="Change to Demo?"
        action="Change to Demo"
        variant="default"
        message="You are changing Acme Renewal from Discovery to Demo."
      />
    </Example>
  ),
  "Unsaved changes": (
    <Example caption="The Discard Changes? confirmation for one form, with Continue Editing and Discard Changes. Press the button to open it.">
      <Confirm
        title="Discard Changes?"
        action="Discard Changes"
        cancel="Continue Editing"
        message="What you entered in this form is lost."
      />
    </Example>
  ),
}

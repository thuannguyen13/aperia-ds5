import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { Unstyled } from "@storybook/addon-docs/blocks"
import { ChevronRightIcon, PlusIcon } from "lucide-react"
import {
  Button,
  CardContent,
  Field,
  FieldLabel,
  Input,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Label,
  RadioGroup,
  RadioGroupItem,
  RecordLink,
  ToggleGroup,
  ToggleGroupItem,
  TooltipProvider,
} from "aperia-ds5"
import { cn } from "@/lib/utils"
import { Captioned, DoDont, LiveOptions } from "../blocks"
import { StateCards, forceState, useForcedStates } from "../states"
import { NameLink, TitledCard } from "./shared"

// Live examples for Surfaces and Elevation, keyed by the skill page's headings. Every fill here is a token class or a
// component's own classes; the layers are drawn from the real Card, Input, Button, and Table.

// ─── Parts ────────────────────────────────────────────────────────────────

/** A layer's name and the class that draws it, under the part it names. */
function Caption({ name, token }: { name: string; token: string }) {
  return (
    <span className="flex flex-wrap items-baseline gap-x-1.5 text-xs text-muted-foreground">
      <span className="font-medium text-foreground">{name}</span>
      <code className="font-mono text-[11px]">{token}</code>
    </span>
  )
}

/** A menu open over the page, drawn with DropdownMenuContent's classes; the second row is highlighted. */
function Menu({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "flex w-36 flex-col rounded-lg bg-popover p-1 text-sm text-popover-foreground shadow-md ring-[0.5px] ring-border",
        className
      )}
    >
      <span className="rounded-md px-1.5 py-1">Edit Details</span>
      <span className="rounded-md bg-accent px-1.5 py-1 text-accent-foreground">
        Duplicate
      </span>
      <span className="rounded-md px-1.5 py-1">Archive</span>
    </div>
  )
}

const FILTERS = [
  { label: "Stage", value: "Proposal" },
  { label: "Owner", value: "Dana Whitfield" },
  { label: "Created", value: "Any" },
]

/** One filter line of a phone's filter sheet, with ListToolbar's row classes. */
function FilterLine({
  label,
  value,
  hover = false,
}: {
  label: string
  value: string
  hover?: boolean
}) {
  return (
    <button
      type="button"
      {...(hover ? forceState("hover") : {})}
      className="flex min-h-11 items-center gap-3 px-3 py-1.5 text-left text-sm outline-none hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
    >
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="font-medium">{label}</span>
        <span className="truncate text-muted-foreground">{value}</span>
      </span>
      <ChevronRightIcon className="size-4 text-muted-foreground" />
    </button>
  )
}

/** A sheet's panel (the page fill, the border and the Large shadow) titled at the top. */
function Panel({
  title,
  className,
  children,
}: {
  title: string
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        "w-full max-w-64 rounded-xl bg-background text-left shadow-lg ring-[0.5px] ring-border",
        className
      )}
    >
      <div className="border-b px-4 py-3 text-base font-medium">{title}</div>
      <div className="flex flex-col p-4">{children}</div>
    </div>
  )
}

/** A phone's filter sheet: its lines on one card, or loose on the panel. The second line is under the pointer. */
function FilterSheet({ onCard }: { onCard: boolean }) {
  useForcedStates()
  return (
    <Panel title="Filters">
      <div
        className={cn(
          "flex flex-col divide-y",
          onCard && "overflow-hidden surface"
        )}
      >
        {FILTERS.map((filter, i) => (
          <FilterLine key={filter.label} {...filter} hover={i === 1} />
        ))}
      </div>
      <Button variant="ghost" className="mt-2 -ml-2.5 self-start">
        <PlusIcon data-icon="inline-start" />
        Add Filter
      </Button>
    </Panel>
  )
}

/** The layers of one screen, each named with the class that draws it. */
function Layers() {
  return (
    <div className="grid gap-5">
      <Caption name="Page" token="bg-background" />
      <div className="grid gap-2">
        <div className="relative">
          <TitledCard
            title="Details"
            action={<Button variant="outline">Edit</Button>}
          >
            <CardContent className="pb-4">
              <Field>
                <FieldLabel htmlFor="layers-owner">Owner</FieldLabel>
                <Input id="layers-owner" defaultValue="Dana Whitfield" />
              </Field>
            </CardContent>
          </TitledCard>
          {/* The Edit button's menu, open over the card. */}
          <Menu className="absolute top-12 right-3 z-10" />
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <Caption name="Card" token="Card" />
          <Caption name="Control" token="control" />
          <Caption name="Menu" token="bg-popover shadow-md" />
        </div>
      </div>
      <div className="grid gap-2">
        {/* A sheet over the page: the page's text under the overlay, then the panel above both. */}
        <div className="relative overflow-hidden rounded-lg p-3">
          <div className="absolute inset-0 grid content-start gap-2 p-3 text-xs">
            <span className="font-semibold">Prospects</span>
            <span>Northwind Payments</span>
            <span>Contoso Retail</span>
            <span>Fabrikam Foods</span>
          </div>
          <div className="absolute inset-0 bg-overlay" />
          <Panel title="Filters" className="relative ml-auto max-w-56">
            <div className="flex flex-col divide-y overflow-hidden surface">
              {FILTERS.slice(0, 2).map((filter) => (
                <FilterLine key={filter.label} {...filter} />
              ))}
            </div>
          </Panel>
        </div>
        <Caption name="Panel" token="bg-background shadow-lg over bg-overlay" />
      </div>
    </div>
  )
}

/** The same screen in a Light frame and a Dark frame, since every layer's fill changes with the mode. */
function LightDark({ children }: { children: ReactNode }) {
  const frame =
    "rounded-xl bg-background p-5 text-sm text-foreground ring-[0.5px] ring-border"
  return (
    <Unstyled>
      <TooltipProvider>
        <div className="my-4 grid gap-4 lg:grid-cols-2">
          {(["Light", "Dark"] as const).map((mode) => (
            <figure key={mode} className="min-w-0">
              <div className={mode === "Dark" ? `dark ${frame}` : frame}>
                {children}
              </div>
              <figcaption className="mt-2 text-sm text-muted-foreground">
                {mode}
              </figcaption>
            </figure>
          ))}
        </div>
      </TooltipProvider>
    </Unstyled>
  )
}

const ACCOUNTS = ["Northwind Payments", "Contoso Retail", "Fabrikam Foods"]

/**
 * Three table rows on a surface, the second drawn in one state by the table's own classes. For `focus`, the second
 * row's name is its record link, drawn focused by the link's own classes.
 */
function Rows({ state }: { state: "hover" | "selected" | "focus" }) {
  return (
    <div className="w-full overflow-hidden surface">
      <Table>
        <TableBody>
          {ACCOUNTS.map((name, i) => {
            const shown = i === 1
            return (
              <TableRow
                key={name}
                {...(shown && state === "hover" ? forceState("hover") : {})}
                data-state={
                  shown && state === "selected" ? "selected" : undefined
                }
              >
                <TableCell className="px-4">
                  {shown && state === "focus" ? (
                    <RecordLink
                      href="#"
                      onClick={(event) => event.preventDefault()}
                      {...forceState("focus")}
                    >
                      {name}
                    </RecordLink>
                  ) : (
                    name
                  )}
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}

/**
 * A sort panel drawn with the popover's own classes: its column list, then Ascending and Descending as a second group.
 * Good: two sections, each with the popover's 12px padding, and a line from edge to edge. Bad: one padded box with a
 * line stopped at the padding, which reads as one more row.
 */
function SortPanel({ sections }: { sections: boolean }) {
  const list = (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-medium">Sort By</p>
      <RadioGroup defaultValue="Name" aria-label="Sort by" className="gap-0">
        {["Default order", "Name", "Annual Volume"].map((label) => (
          <Label
            key={label}
            className="flex min-h-8 items-center gap-3 font-normal"
          >
            <RadioGroupItem value={label} />
            {label}
          </Label>
        ))}
      </RadioGroup>
    </div>
  )
  const direction = (
    <ToggleGroup
      type="single"
      variant="outline"
      spacing={0}
      value="asc"
      aria-label="Direction"
      className="w-full"
    >
      <ToggleGroupItem value="asc" className="flex-1">
        Ascending
      </ToggleGroupItem>
      <ToggleGroupItem value="desc" className="flex-1">
        Descending
      </ToggleGroupItem>
    </ToggleGroup>
  )
  return (
    <div className="w-60 rounded-lg bg-popover text-sm text-popover-foreground shadow-md ring-[0.5px] ring-border">
      {sections ? (
        <>
          <div className="p-3">{list}</div>
          <div className="border-t p-3">{direction}</div>
        </>
      ) : (
        <div className="flex flex-col gap-3 p-3">
          {list}
          <div className="border-t" />
          {direction}
        </div>
      )}
    </div>
  )
}

/** Merchants in a table. `marked`: each name is its record's link in the Link color, so users see what opens the
 * record before the pointer reaches it. Unmarked: every cell is plain, and nothing says what opens. */
function OpeningRows({ marked }: { marked: boolean }) {
  const rows = [
    ["Harbor Coffee", "Active", "$482,150"],
    ["Lumen Pharmacy", "Onboarding", "$903,220"],
    ["Parkway Auto", "Closed", "$58,710"],
  ]
  return (
    <div className="w-full max-w-md overflow-hidden surface">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="pl-4">Merchant</TableHead>
            <TableHead>Stage</TableHead>
            <TableHead className="pr-4 text-right">Monthly Volume</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(([name, stage, volume]) => (
            <TableRow key={name}>
              <TableCell className="pl-4">
                {marked ? <NameLink>{name}</NameLink> : name}
              </TableCell>
              <TableCell>{stage}</TableCell>
              <TableCell className="pr-4 text-right tabular-nums">
                {volume}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

// ─── Options ───────────────────────────────────────────────────────────────

/** A part drawn with its layer's classes, on the page in Light and in Dark. `dim` lays the overlay under it. */
function OnPage({
  className,
  dim = false,
}: {
  className?: string
  dim?: boolean
}) {
  return (
    <span className="flex gap-2">
      {["", "dark"].map((mode) => (
        <span
          key={mode}
          className={cn(
            mode,
            "relative flex overflow-hidden rounded-lg bg-background p-3 ring-[0.5px] ring-border"
          )}
        >
          {dim && <span className="absolute inset-0 bg-overlay" />}
          <span className={cn("relative block h-8 w-14", className)} />
        </span>
      ))}
    </span>
  )
}

const EDGE = "ring-[0.5px] ring-border"

const layers = (
  <LiveOptions
    items={{
      Page: <OnPage />,
      Card: <OnPage className="surface" />,
      Control: <OnPage className="rounded-lg control" />,
      Menu: <OnPage className={cn("rounded-lg bg-popover shadow-md", EDGE)} />,
      "Dialog or sheet": (
        <OnPage
          dim
          className={cn("rounded-xl bg-background shadow-lg", EDGE)}
        />
      ),
      Dragged: <OnPage className={cn("rounded-xl bg-card shadow-xl", EDGE)} />,
    }}
  />
)

const shadows = (
  <LiveOptions
    items={Object.fromEntries(
      [
        ["shadow-sm", "shadow-sm"],
        ["shadow-md", "shadow-md"],
        ["shadow-lg", "shadow-lg"],
        ["shadow-xl", "shadow-xl"],
        ["shadow-2xs, shadow-xs, shadow-2xl", "shadow-2xl"],
      ].map(([key, shadow]) => [
        key,
        <OnPage className={cn("rounded-lg bg-card", EDGE, shadow)} />,
      ])
    )}
  />
)

// ─── Reading values live ───────────────────────────────────────────────────

type Read = (style: CSSStyleDeclaration) => string

const px = (value: string) => `${Math.round(parseFloat(value) * 100) / 100}px`
const radius: Read = (s) =>
  parseFloat(s.borderTopLeftRadius) > 999 ? "full" : px(s.borderTopLeftRadius)
const customProperty =
  (name: string): Read =>
  (style) =>
    style.getPropertyValue(name).trim()

/** The Value column: what the browser reads from a class or a token, so the page never writes it. */
function Reading({
  className,
  read,
  dark = false,
}: {
  className?: string
  read: Read
  dark?: boolean
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState("")
  useLayoutEffect(() => {
    if (ref.current) setValue(read(getComputedStyle(ref.current)))
  }, [read])
  return (
    <>
      <span ref={ref} hidden className={cn(dark && "dark", className)} />
      <code className="font-mono text-xs whitespace-nowrap text-muted-foreground tabular-nums">
        {value}
      </code>
    </>
  )
}

/** A box with one corner. */
function Corner({ className }: { className: string }) {
  return <span className={cn("block size-9 surface", className)} />
}

const CORNERS: [string, string][] = [
  ["rounded-sm", "rounded-sm"],
  ["rounded-md", "rounded-md"],
  ["rounded-lg", "rounded-lg"],
  ["rounded-xl", "rounded-xl"],
  ["rounded-4xl", "rounded-4xl"],
  ["rounded-full", "rounded-full"],
  ["rounded-2xl", "rounded-2xl"],
  ["rounded-3xl", "rounded-3xl"],
]

const corners = (
  <LiveOptions
    values={Object.fromEntries(
      CORNERS.map(([name, c]) => [
        name,
        <Reading className={c} read={radius} />,
      ])
    )}
    items={Object.fromEntries(
      CORNERS.map(([name, c]) => [name, <Corner className={c} />])
    )}
  />
)

/** A color role's name, linked to the Color page, which holds its value in Light and in Dark. */
function ColorRole({ token }: { token: string }) {
  return (
    <a
      href="./?path=/docs/foundations-visual-color--docs"
      target="_top"
      className="font-sans text-xs text-link hover:underline"
    >
      {token}
    </a>
  )
}

const borders = (
  <LiveOptions
    values={{
      "--default-border-width": (
        <Reading read={customProperty("--default-border-width")} />
      ),
      "ring-border": <ColorRole token="--border" />,
      "ring-input": <ColorRole token="--input" />,
      "ring-ring": <ColorRole token="--ring" />,
      "aria-invalid": <ColorRole token="--destructive" />,
    }}
    items={{
      "--default-border-width": <span className="block h-8 w-28 surface" />,
      "ring-border": <span className="block h-8 w-28 surface" />,
      "ring-input": (
        <Input aria-label="Input" placeholder="Input" className="w-28" />
      ),
      "ring-ring": (
        <Input
          aria-label="Focus"
          placeholder="Focus"
          className="w-28 ring-3 inset-ring-1 ring-ring/50 inset-ring-ring"
        />
      ),
      "aria-invalid": (
        <Input
          aria-label="Invalid"
          placeholder="Invalid"
          aria-invalid
          className="w-28"
        />
      ),
    }}
  />
)

const overlay = (
  <LiveOptions
    values={{
      "bg-overlay": (
        <span className="grid gap-1">
          <Reading read={customProperty("--overlay")} />
          <Reading dark read={customProperty("--overlay")} />
        </span>
      ),
    }}
    items={{ "bg-overlay": <OnPage dim className="rounded-lg bg-card" /> }}
  />
)

/** A menu opened from a card (good), or a card lifted by the panel shadow (bad). */
function ShadowOfHeight({ good }: { good: boolean }) {
  return (
    <div className="relative h-36 w-full max-w-64">
      <div
        className={cn(
          "absolute inset-x-0 top-0 grid gap-1 rounded-xl bg-card p-4 ring-[0.5px] ring-border",
          good ? "shadow-sm" : "shadow-lg"
        )}
      >
        <span className="text-base font-semibold">Details</span>
        <span className="text-muted-foreground">Owner: Dana Whitfield</span>
      </div>
      {good && <Menu className="absolute top-14 right-3 z-10" />}
    </div>
  )
}

/** A dialog over the window's text with the one overlay (good), or over a blurred backdrop (bad). */
function Behind({ blur }: { blur: boolean }) {
  return (
    <div className="relative grid h-44 w-full max-w-64 place-items-end overflow-hidden rounded-lg bg-card ring-[0.5px] ring-border">
      <div className="absolute inset-0 grid content-start gap-2 p-3 text-xs">
        <span className="text-sm font-semibold">Tasks</span>
        <span>Send the pricing proposal</span>
        <span>Review the signed agreement</span>
        <span>Schedule onboarding</span>
      </div>
      <div
        className="absolute inset-0 bg-overlay"
        style={blur ? { backdropFilter: "blur(4px)" } : undefined}
      />
      <Panel
        title="Confirm Delete Note"
        className="relative m-3 mt-auto max-w-48"
      >
        <p className="text-xs text-muted-foreground">
          This permanently deletes the note.
        </p>
      </Panel>
    </div>
  )
}

/** An import's result counts: tiles drawn with the surface utility (good), or boxes drawn with a border (bad). */
function ImportCounts({ good }: { good: boolean }) {
  return (
    <div className="grid w-full max-w-72 grid-cols-2 gap-3">
      {[
        ["Added", "128"],
        ["Skipped", "4"],
      ].map(([label, value]) => (
        <div
          key={label}
          className={cn(
            "flex flex-col gap-0.5",
            good ? "surface px-4 py-3" : "rounded-md border p-3"
          )}
        >
          <span className="text-xs text-muted-foreground">{label}</span>
          <span className="text-2xl font-semibold tabular-nums">{value}</span>
        </div>
      ))}
    </div>
  )
}

export const surfacesExamples = {
  Layers: layers,
  Shadows: shadows,
  "Border radius": corners,
  Borders: borders,
  Overlay: overlay,
  "Draw a box with its layer's utility, never a border": (
    <DoDont good={<ImportCounts good />} bad={<ImportCounts good={false} />} />
  ),
  Principles: (
    <Captioned caption="A Details card with its Edit menu open, and a filter sheet over a dimmed window, in Light and in Dark. Each layer's name sits under it with the class that draws it.">
      <LightDark>
        <Layers />
      </LightDark>
    </Captioned>
  ),
  States: (
    <StateCards
      className="md:grid-cols-2"
      items={[
        { label: "Hover", node: <Rows state="hover" /> },
        { label: "Selected", node: <Rows state="selected" /> },
        { label: "Focus on a link", node: <Rows state="focus" /> },
        { label: "Highlighted in a menu", node: <Menu /> },
      ]}
    />
  ),
  "Put a list of rows on a card": (
    <DoDont
      good={<FilterSheet onCard />}
      bad={<FilterSheet onCard={false} />}
      goodNote="The filters on one card, a divider between lines."
      badNote="Lines loose on the sheet's gray fill, where the hover barely shows."
    />
  ),
  "Give each layer the shadow of its height": (
    <DoDont
      good={<ShadowOfHeight good />}
      bad={<ShadowOfHeight good={false} />}
      goodNote="The menu's shadow lifts it above the card."
      badNote="A card given the panel shadow to stand out."
    />
  ),
  "Dim with one overlay and no blur": (
    <DoDont
      good={<Behind blur={false} />}
      bad={<Behind blur />}
      goodNote="The window dims and stays sharp."
      badNote="A blurred backdrop."
    />
  ),
  "Run every divider edge to edge": (
    <DoDont
      good={<SortPanel sections />}
      bad={<SortPanel sections={false} />}
      goodNote="Two sections, the divider from edge to edge."
      badNote="The divider stops at the padding and reads as one more row."
    />
  ),
  "Show what responds before the pointer reaches it": (
    <DoDont
      good={<OpeningRows marked />}
      bad={<OpeningRows marked={false} />}
      goodNote="Each name is a link in the Link color, so users see what opens the record."
      badNote="Every cell is plain, so nothing shows what opens the record."
    />
  ),
}

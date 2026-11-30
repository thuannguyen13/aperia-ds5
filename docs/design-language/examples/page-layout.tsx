import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import {
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  CardContent,
  Input,
  PageHeader,
} from "aperia-ds5"
import { cn } from "@/lib/utils"
import { DoDont, LiveOptions } from "../blocks"
import { ScrollTable } from "../recipes"
import { TASKS, TaskTable, TitledCard } from "./shared"

// The live Options and Do / Don't pairs of Foundations › Page Layout, keyed by each Options heading and each rule's
// heading. The splits and columns are drawn small, with each section as a titled block and its rows as gray lines, on
// the 12-column grid. The drawings are pictures of a split side by side, never `page-lg` wide, so they take the grid's
// columns directly rather than the page column's `@min-page-lg:` query, which would never match them.

const SPAN = {
  3: "col-span-3",
  6: "col-span-6",
  9: "col-span-9",
  12: "col-span-12",
} as const

/** The Value column: the widest the page column grows, as the browser reads it from the class the shell's column carries. */
function WidestColumn({ className }: { className: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState("")
  useLayoutEffect(() => {
    if (ref.current) setValue(getComputedStyle(ref.current).maxWidth)
  }, [])
  return (
    <>
      <span ref={ref} hidden className={className} />
      <code className="font-mono text-xs whitespace-nowrap text-muted-foreground tabular-nums">
        {value}
      </code>
    </>
  )
}

/** A split on the 12-column grid, each part a labeled block. */
function SplitDrawing({ parts }: { parts: [keyof typeof SPAN, string][] }) {
  return (
    <span className="grid w-48 grid-cols-12 gap-1">
      {parts.map(([span, label], index) => (
        <span
          key={index}
          className={cn(
            SPAN[span],
            "flex h-9 min-w-0 items-center justify-center rounded-md bg-muted text-xs text-muted-foreground"
          )}
        >
          {label}
        </span>
      ))}
    </span>
  )
}

/** A pane with its page column: centered and narrower than the pane, or filling it. */
function WidthDrawing({ full }: { full: boolean }) {
  return (
    <span className="flex h-12 w-48 rounded-md bg-muted/60 p-1.5 ring-[0.5px] ring-border">
      <span
        className={cn(
          "flex items-center justify-center rounded-sm bg-card text-xs text-muted-foreground ring-[0.5px] ring-border",
          full ? "w-full" : "mx-auto w-2/3"
        )}
      >
        Page column
      </span>
    </span>
  )
}

/** A card drawn small: its title, then a gray line for each of its rows. */
function Block({
  title,
  rows = 2,
  className,
}: {
  title: string
  rows?: number
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-1.5 surface px-2.5 py-2",
        className
      )}
    >
      <span className="truncate text-xs font-semibold">{title}</span>
      {Array.from({ length: rows }, (_, index) => (
        <span
          key={index}
          className={cn(
            "h-1.5 rounded-full bg-muted",
            ["w-11/12", "w-3/4", "w-5/6"][index % 3]
          )}
        />
      ))}
    </div>
  )
}

/** A chart's card drawn small: its title, then bars of a set height. */
function ChartBlock({ title }: { title: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5 surface px-2.5 py-2">
      <span className="truncate text-xs font-semibold">{title}</span>
      <span className="flex h-14 items-end gap-1">
        {["h-2/5", "h-3/5", "h-1/2", "h-4/5", "h-3/5", "h-full"].map(
          (height, index) => (
            <span
              key={index}
              className={cn("flex-1 rounded-t-sm bg-chart-1", height)}
            />
          )
        )}
      </span>
    </div>
  )
}

/** A 9/3 split drawn small. `hug` is the split's `items-start`, so each column ends where its cards end. */
function Columns({
  main,
  side,
  hug = true,
}: {
  main: ReactNode
  side: ReactNode
  hug?: boolean
}) {
  return (
    <div
      className={cn(
        "grid w-full max-w-96 grid-cols-12 gap-2",
        hug && "items-start"
      )}
    >
      <div className="col-span-9 grid grid-cols-[minmax(0,1fr)] gap-2">
        {main}
      </div>
      <div className="col-span-3 grid grid-cols-[minmax(0,1fr)] gap-2">
        {side}
      </div>
    </div>
  )
}

/** A page's sections drawn small: its header, a search, and a card, with the page column's space between them or none. */
function Sections({ spaced }: { spaced: boolean }) {
  return (
    <div
      className={cn(
        "flex w-full max-w-96 flex-col",
        spaced ? "gap-5" : "gap-0"
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold">Tasks</span>
        <span className="h-6 w-16 rounded-md bg-primary" />
      </div>
      <span className="h-8 w-40 rounded-lg bg-control ring-[0.5px] ring-input" />
      <Block title="Open Tasks" rows={3} />
    </div>
  )
}

/** The top of a board: its page header, or not, above the board's toolbar and its columns. */
function BoardTop({ header }: { header: boolean }) {
  return (
    <div className="flex w-full max-w-96 flex-col gap-4">
      {header && (
        <PageHeader
          title="Pipeline"
          actions={<Button>Add Opportunity</Button>}
        />
      )}
      <div className="flex gap-2">
        <Input placeholder="Search" aria-label="Search" className="flex-1" />
        <Button variant="outline">Filter</Button>
      </div>
      <div className="grid grid-cols-3 items-start gap-2">
        <Block title="Discovery" rows={3} />
        <Block title="Proposal" rows={2} />
        <Block title="Won" rows={1} />
      </div>
    </div>
  )
}

const ACTIVITY = [
  "Changed stage to Proposal",
  "Sent Pricing proposal",
  "Added a note",
  "Changed stage to Demo",
  "Sent Welcome email",
  "Added Dana Whitfield",
  "Created the prospect",
]

/** A card whose table is wider than the card, scrolling sideways inside it while the page stays still. */
function WideTableCard() {
  return (
    <div className="w-full max-w-80">
      <TitledCard title="Tasks" figure={TASKS.length}>
        <ScrollTable label="Tasks">
          <TaskTable />
        </ScrollTable>
      </TitledCard>
    </div>
  )
}

/** A history card of fixed height, whose list scrolls on its own. */
function ScrollingCard() {
  return (
    <div className="w-full max-w-80">
      <TitledCard title="Activity">
        <CardContent className="flex h-28 flex-col gap-2 overflow-y-auto pb-4 text-sm">
          {ACTIVITY.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </CardContent>
      </TitledCard>
    </div>
  )
}

/** A pane header with the breadcrumb alone, or with a status and an action crowded into it. */
function PaneHeader({ crowded }: { crowded: boolean }) {
  return (
    <div className="w-full max-w-96 overflow-hidden rounded-xl bg-background shadow-sm ring-[0.5px] ring-border">
      <div className="flex h-10 items-center gap-2 border-b px-3">
        <Breadcrumb className="min-w-0 flex-1">
          <BreadcrumbList className="flex-nowrap">
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Prospects</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem className="min-w-0">
              <BreadcrumbPage className="truncate">
                Northwind Payments
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        {crowded && (
          <>
            <Badge variant="outline">Proposal</Badge>
            <Button variant="outline">Add</Button>
          </>
        )}
      </div>
      <div className="flex flex-col gap-2 p-3">
        <span className="h-2 w-1/3 rounded-full bg-muted" />
        <span className="h-1.5 w-3/4 rounded-full bg-muted" />
      </div>
    </div>
  )
}

/** Two cards side by side with the grid's stretch, then a card under them. */
function Pair({ end }: { end: ReactNode }) {
  return (
    <div className="flex w-full max-w-96 flex-col gap-2">
      <div className="grid grid-cols-2 gap-2">
        <ChartBlock title="Opportunities by Month" />
        {end}
      </div>
      <Block title="Lost Reasons" rows={2} />
    </div>
  )
}

export const pageLayoutLive = {
  Widths: (
    <LiveOptions
      values={{
        Centered: <WidestColumn className="max-w-360" />,
        FullWidth: <WidestColumn className="max-w-none" />,
      }}
      items={{
        Centered: <WidthDrawing full={false} />,
        FullWidth: <WidthDrawing full />,
      }}
    />
  ),
  Splits: (
    <LiveOptions
      items={{
        Full: <SplitDrawing parts={[[12, "Full"]]} />,
        "9/3": (
          <SplitDrawing
            parts={[
              [9, "Main"],
              [3, "Side"],
            ]}
          />
        ),
        "6/6": (
          <SplitDrawing
            parts={[
              [6, "Left"],
              [6, "Right"],
            ]}
          />
        ),
        "3/6/3": (
          <SplitDrawing
            parts={[
              [3, "Start"],
              [6, "Main"],
              [3, "End"],
            ]}
          />
        ),
      }}
    />
  ),
  "Start every page with its page header": (
    <DoDont
      good={<BoardTop header />}
      bad={<BoardTop header={false} />}
      goodNote="the page header above the board's toolbar"
      badNote="a toolbar first, and no title"
    />
  ),
  "Space a page's sections evenly": (
    <DoDont
      good={<Sections spaced />}
      bad={<Sections spaced={false} />}
      goodNote="each section on its own, the same space apart"
      badNote="a title and its search box in one box, touching"
    />
  ),
  "Put the page's own work in the main column": (
    <DoDont
      good={
        <Columns
          main={
            <>
              <Block title="Details" rows={3} />
              <Block title="Tasks" rows={2} />
            </>
          }
          side={<Block title="Contacts" rows={2} />}
        />
      }
      bad={
        <Columns
          main={<Block title="Details" rows={3} />}
          side={
            <>
              <Block title="Tasks" rows={2} />
              <Block title="Contacts" rows={2} />
            </>
          }
        />
      }
      goodNote="Details and Tasks in the main column, Contacts beside them"
      badNote="Tasks, the page's own work, pushed into the side column"
    />
  ),
  "Keep one scroll": (
    <DoDont
      good={<WideTableCard />}
      bad={<ScrollingCard />}
      goodNote="a wide table that scrolls sideways inside its card"
      badNote="a card of fixed height whose list scrolls on its own"
    />
  ),
  "Keep a page's own content out of the pane header": (
    <DoDont
      good={<PaneHeader crowded={false} />}
      bad={<PaneHeader crowded />}
      goodNote="the breadcrumb alone"
      badNote="a status and an Add button in the pane header"
    />
  ),
  "Stack a split's sections in its columns": (
    <DoDont
      good={
        <Columns
          main={
            <>
              <Block title="Details" rows={3} />
              <Block title="Tasks" rows={3} />
            </>
          }
          side={<Block title="Contacts" rows={1} />}
        />
      }
      bad={
        <Columns
          hug={false}
          main={
            <>
              <Block title="Details" rows={3} />
              <Block title="Tasks" rows={3} />
            </>
          }
          side={<Block title="Contacts" rows={1} />}
        />
      }
      goodNote="each column ends where its sections end"
      badNote="Contacts stretched to the main column's height"
    />
  ),
  "Pair sections that keep one height": (
    <DoDont
      good={<Pair end={<ChartBlock title="Win Rate by Month" />} />}
      bad={<Pair end={<Block title="Tasks" rows={1} />} />}
      goodNote="two charts of one height"
      badNote="a short list stretched beside a chart"
    />
  ),
}

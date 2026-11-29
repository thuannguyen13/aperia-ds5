import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "aperia-ds5"
import { cn } from "@/lib/utils"
import { DoDont, LiveOptions } from "../blocks"

// Live examples for the Typography page, keyed by the skill file's headings: one LiveOptions per Options table, drawn in
// the table's last column, and one Do / Don't pair per rule. base.css and Tailwind hold every value: each sample prints
// what the browser reads from it, so the page never writes a size, a line height, or a weight.

// ─── Reading values live ───────────────────────────────────────────────────

type Read = (style: CSSStyleDeclaration) => string

const px = (value: string) => `${Math.round(parseFloat(value) * 100) / 100}px`
const size: Read = (s) => `${px(s.fontSize)} / ${px(s.lineHeight)}`
const weight: Read = (s) => s.fontWeight
const line: Read = (s) => px(s.lineHeight)
const sizeAndWeight: Read = (s) => `${px(s.fontSize)} · ${s.fontWeight}`

/** A sample in its classes, with the value the browser reads from it printed beside it. */
function Sample({
  className,
  read,
  stacked = false,
  children,
}: {
  className?: string
  read: Read
  /** The value under the sample, for a paragraph. */
  stacked?: boolean
  children: ReactNode
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState("")
  useLayoutEffect(() => {
    if (ref.current) setValue(read(getComputedStyle(ref.current)))
  }, [read])
  return (
    <span
      className={cn(
        "flex gap-3",
        stacked ? "flex-col gap-1" : "items-baseline"
      )}
    >
      <span ref={ref} className={className}>
        {children}
      </span>
      <code className="font-mono text-xs whitespace-nowrap text-muted-foreground tabular-nums">
        {value}
      </code>
    </span>
  )
}

const NOTE =
  "Called about the renewal. They want the new rate before the board meets on Friday."

/** Two amounts in a right-aligned column, in the font's own digits or in tabular figures. */
function Column({ tabular }: { tabular: boolean }) {
  return (
    <span
      className={cn(
        "flex flex-col items-end text-sm",
        tabular && "tabular-nums"
      )}
    >
      <span>$11,111</span>
      <span>$88,888</span>
    </span>
  )
}

// ─── Options ───────────────────────────────────────────────────────────────

const sizes = (
  <LiveOptions
    items={{
      "text-xs": (
        <Sample className="text-xs" read={size}>
          Prospects
        </Sample>
      ),
      "text-sm": (
        <Sample className="text-sm" read={size}>
          Prospects
        </Sample>
      ),
      "text-base": (
        <Sample className="text-base" read={size}>
          Prospects
        </Sample>
      ),
      "text-2xl": (
        <Sample className="text-2xl" read={size}>
          Prospects
        </Sample>
      ),
      "text-lg, text-xl": (
        <Sample className="text-lg text-muted-foreground" read={size}>
          Prospects
        </Sample>
      ),
      "text-3xl to text-9xl": (
        <Sample className="text-3xl text-muted-foreground" read={size}>
          Prospects
        </Sample>
      ),
    }}
  />
)

const weights = (
  <LiveOptions
    items={Object.fromEntries(
      ["font-normal", "font-medium", "font-semibold", "font-bold"].map((w) => [
        w,
        <Sample className={cn("text-sm", w)} read={weight}>
          Recent Activity
        </Sample>,
      ])
    )}
  />
)

const lineHeights = (
  <LiveOptions
    items={{
      "Each size's own": (
        <Sample className="w-56 text-sm whitespace-normal" read={line} stacked>
          {NOTE}
        </Sample>
      ),
      "leading-5": (
        <Sample
          className="w-56 text-xs leading-5 whitespace-normal"
          read={line}
          stacked
        >
          {NOTE}
        </Sample>
      ),
      "leading-6": (
        <Sample
          className="w-56 text-sm leading-6 whitespace-normal"
          read={line}
          stacked
        >
          {NOTE}
        </Sample>
      ),
    }}
  />
)

const figures = (
  <LiveOptions
    items={{
      "tabular-nums": <Column tabular />,
      "The font's own": <Column tabular={false} />,
    }}
  />
)

/** Each text style in its classes, with a real case from an Aperia screen. */
const STYLES: [string, string, string][] = [
  ["Page title", "text-2xl font-semibold", "Prospects"],
  ["Figure", "text-2xl font-semibold tabular-nums", "$48,500"],
  ["Card title", "text-base font-semibold", "Tasks"],
  ["Panel title", "text-base font-medium", "Edit Prospect"],
  ["Subheading", "text-sm font-semibold", "Details"],
  ["Body", "text-sm", "Moved to Proposal"],
  ["Label", "text-sm font-medium", "Annual Volume"],
  ["Description", "text-sm text-muted-foreground", "Shown on every invoice."],
  ["Caption", "text-xs text-muted-foreground", "Updated 2 hours ago"],
]

const textStyles = (
  <LiveOptions
    items={{
      ...Object.fromEntries(
        STYLES.map(([name, classes, text]) => [
          name,
          <Sample
            className={cn("text-foreground", classes)}
            read={sizeAndWeight}
            stacked
          >
            {text}
          </Sample>,
        ])
      ),
      "Small label": (
        <span className="flex items-center gap-3">
          <Badge variant="secondary">Active</Badge>
          <Sample className="text-xs font-medium" read={sizeAndWeight} stacked>
            Recent Records
          </Sample>
        </span>
      ),
    }}
  />
)

// ─── Rules ─────────────────────────────────────────────────────────────────

/** A label and its value: the label in a step and weight an Aperia app uses (good) or in LG and bold (bad). */
function LabelAndValue({ good }: { good: boolean }) {
  return (
    <div className="grid gap-1">
      <span className={good ? "text-sm font-medium" : "text-lg font-bold"}>
        Assignee
      </span>
      <span className="text-sm">Dana Whitfield</span>
    </div>
  )
}

/** A page title over the Activity card (good), or with a second title as large above the card (bad). */
function PageWithActivity({ good }: { good: boolean }) {
  return (
    <div className="grid w-full max-w-72 gap-4">
      <h1 className="truncate text-2xl font-semibold tracking-tight">
        Northwind Payments
      </h1>
      {!good && <h2 className="text-2xl font-semibold">Activity</h2>}
      <Card>
        {good && (
          <CardHeader>
            <CardTitle>Activity</CardTitle>
          </CardHeader>
        )}
        <CardContent className="grid gap-1 text-sm">
          <span>Moved to Proposal</span>
          <span className="text-xs text-muted-foreground">
            Updated 2 hours ago
          </span>
        </CardContent>
      </Card>
    </div>
  )
}

/** A notification with the names in Medium (good), and a confirmation with a phrase in Semibold (bad). */
const named = (
  <p className="max-w-64 text-sm text-muted-foreground">
    <span className="font-medium text-foreground">Dana Whitfield</span> moved{" "}
    <span className="font-medium text-foreground">Northwind Payments</span> to
    Proposal.
  </p>
)
const phrase = (
  <p className="max-w-64 text-sm">
    Northwind Payments and its tasks are deleted.{" "}
    <span className="font-semibold">This cannot be undone.</span>
  </p>
)

/** A menu's group heading in the case it is written in (good), or forced into capitals (bad). */
function MenuGroup({ good }: { good: boolean }) {
  return (
    <div className="flex w-56 flex-col rounded-lg bg-popover p-1 text-sm text-popover-foreground shadow-md ring-[0.5px] ring-border">
      <span
        className={cn(
          "px-1.5 py-1 text-xs font-medium text-muted-foreground",
          !good && "tracking-wide uppercase"
        )}
      >
        Recent Records
      </span>
      {["Northwind Payments", "Harbor Freight"].map((name) => (
        <span key={name} className="rounded-md px-1.5 py-1">
          {name}
        </span>
      ))}
    </div>
  )
}

/** The selection's count and Clear Selection, at 11 and then at 48, in tabular figures (good) or the font's own (bad). */
function Selections({ tabular }: { tabular: boolean }) {
  return (
    <div className="grid gap-2">
      {[11, 48].map((count) => (
        <div key={count} className="flex items-center gap-2">
          <span
            className={cn("text-sm font-medium", tabular && "tabular-nums")}
          >
            {count} selected
          </span>
          <Button variant="ghost" tabIndex={-1}>
            Clear Selection
          </Button>
        </div>
      ))}
    </div>
  )
}

export const typographyExamples = {
  Sizes: sizes,
  Weights: weights,
  "Line heights": lineHeights,
  Figures: figures,
  "Text styles": textStyles,
  "Use only the steps and weights an Aperia app uses": (
    <DoDont
      good={<LabelAndValue good />}
      bad={<LabelAndValue good={false} />}
    />
  ),
  "Keep the page title the largest heading": (
    <DoDont
      good={<PageWithActivity good />}
      bad={<PageWithActivity good={false} />}
    />
  ),
  "Emphasize names, never phrases": <DoDont good={named} bad={phrase} />,
  "Show text in the case it is written in": (
    <DoDont good={<MenuGroup good />} bad={<MenuGroup good={false} />} />
  ),
  "Keep a changing number in tabular figures": (
    <DoDont
      good={<Selections tabular />}
      bad={<Selections tabular={false} />}
    />
  ),
}

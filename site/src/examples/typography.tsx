import { useLayoutEffect, useRef, useState } from "react"
import { Button, Card, CardContent, CardHeader, CardTitle } from "aperia-ds5"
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

// ─── Options ───────────────────────────────────────────────────────────────

/** The Value column: what the browser reads from a class, so the page never writes it. */
function Reading({ className, read }: { className: string; read: Read }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState("")
  useLayoutEffect(() => {
    if (ref.current) setValue(read(getComputedStyle(ref.current)))
  }, [read])
  return (
    <>
      <span ref={ref} hidden className={className} />
      <code className="font-mono text-xs whitespace-nowrap text-muted-foreground tabular-nums">
        {value}
      </code>
    </>
  )
}

const SIZES = ["xs", "sm", "base", "lg", "xl"]
  .concat(["2xl", "3xl", "4xl", "5xl", "6xl", "7xl", "8xl", "9xl"])
  .map((step) => `text-${step}`)
const WEIGHTS = ["font-normal", "font-medium", "font-semibold", "font-bold"]

const sizes = (
  <LiveOptions
    values={Object.fromEntries(
      SIZES.map((c) => [c, <Reading className={c} read={size} />])
    )}
    items={Object.fromEntries(
      SIZES.map((c) => [
        c,
        <span className={cn(c, "whitespace-nowrap")}>Aa</span>,
      ])
    )}
  />
)

const weights = (
  <LiveOptions
    values={Object.fromEntries(
      WEIGHTS.map((c) => [c, <Reading className={c} read={weight} />])
    )}
    items={Object.fromEntries(
      WEIGHTS.map((c) => [
        c,
        <span className={cn("text-base whitespace-nowrap", c)}>
          Recent Activity
        </span>,
      ])
    )}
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

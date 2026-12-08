import * as React from "react"
import { misordered } from "./reading-order"
import type { ReactNode } from "react"
import { Unstyled } from "@storybook/addon-docs/blocks"
import { TooltipProvider } from "aperia-ds5"
import { cn } from "@/lib/utils"

// An anatomy drawing: a live example with a numbered marker beside each of its parts, and the numbered list of the
// parts under it. The example is real library components. A part carries `data-anatomy="2"`; a part inside a
// component that cannot take the attribute is named by a selector in `targets`. The markers are measured from the
// parts after layout and drawn over the example, outside each part's box, so they never cover its text. The list is
// the accessible content; the markers are aria-hidden.

export type AnatomySide = "top" | "right" | "bottom" | "left"
export type AnatomyAlign = "start" | "center" | "end"
/** A part found by a selector, inside the example: a string, or with the side its marker prefers. */
export type AnatomyTarget =
  | string
  | {
      selector: string
      side?: AnatomySide | AnatomySide[]
      align?: AnatomyAlign
    }

type Box = { left: number; top: number; right: number; bottom: number }
type Mark = {
  n: number
  x: number
  y: number
  ax: number
  ay: number
  /** The marker's width: its diameter, or a pill's width when it carries the part's name. */
  w: number
  /** A badge on its part (narrow frames), drawn at `w` with no leader line. */
  on?: boolean
}

/** The marker's diameter (size-5) and the space between the part's outer edge and the marker. */
const SIZE = 20
const GAP = 12
const SIDES: AnatomySide[] = ["top", "bottom", "left", "right"]
/** The frame width from which a marker carries its part's name: narrower, the legend under the drawing names the parts. */
const NAMED_FROM = 560
/**
 * Aperia: the frame width below which the markers sit on their parts, with no leader lines: in a narrow frame the
 * drawing is scaled down and the room around it is too small for a marker beside each part, so lines would cross it.
 */
const ON_PARTS_BELOW = 640
/** The badge's diameter on a part, smaller than an outside marker, so the part under it stays readable. */
const ON_PART_SIZE = 16
/**
 * Aperia: a drawing scaled below half its size takes smaller badges, in step with it, down to 12, so a badge stays
 * about the size of the parts it marks.
 */
const onPartSize = (scale: number) =>
  scale < 0.5
    ? Math.max(12, Math.round((ON_PART_SIZE * scale) / 0.5))
    : ON_PART_SIZE

const overlaps = (a: Box, b: Box, room = 0) =>
  a.left < b.right + room &&
  b.left < a.right + room &&
  a.top < b.bottom + room &&
  b.top < a.bottom + room

const along = (start: number, end: number, align: AnatomyAlign) => {
  const inset = Math.min(SIZE / 2 + 4, (end - start) / 2)
  return align === "start"
    ? start + inset
    : align === "end"
      ? end - inset
      : (start + end) / 2
}

/** Whether an element shows: hidden by CSS, it has no box. A control rendered twice (phone and wide) shows once. */
function shows(el: Element) {
  const box = el.getBoundingClientRect()
  if (box.width === 0 && box.height === 0) return false
  return (
    el.ownerDocument.defaultView?.getComputedStyle(el).visibility !== "hidden"
  )
}

/** The width of a marker that carries the part's name: "3. Main content" at 11px semibold, with 8px at each side. */
const pillWidth = (n: number, name: string) =>
  Math.round(`${n}. ${name}`.length * 6.3 + 16)

/** One numbered circle: a marker on the drawing, and the number in the list. With a `name`, a pill: "3. Pane". */
function Marker({
  n,
  name,
  width,
  on = false,
  className,
  style,
}: {
  n: number
  name?: string
  width?: number
  /** A badge on its part: `width` is its diameter, and its figures scale with it. */
  on?: boolean
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <span
      aria-hidden
      style={
        name
          ? { ...style, width }
          : on && width
            ? {
                ...style,
                width,
                height: width,
                fontSize: Math.max(8, Math.round(width * 0.625)),
              }
            : style
      }
      className={cn(
        "flex size-5 shrink-0 items-center justify-center rounded-full bg-foreground text-[11px] leading-none font-semibold whitespace-nowrap text-background tabular-nums ring-2 ring-background",
        // Aperia: a badge on its part, in a narrow frame: 16 with 10px figures.
        on && "ring-1",
        className
      )}
    >
      {name ? `${n}. ${name}` : n}
    </span>
  )
}

/** Places each part's marker beyond the outermost part that holds it, on the first side where it covers nothing. */
/**
 * Aperia: each number as a badge on its part, in reading order: on its top-left corner, or where that is taken by an
 * earlier badge, its center, then its other corners. No leader line, so nothing crosses the drawing.
 */
function placeOnParts(
  parts: { n: number; box: Box }[],
  frame: Box,
  size: number
): Mark[] {
  const r = size / 2
  const taken: Box[] = []
  const marks: Mark[] = []
  for (const { n, box } of [...parts].sort((a, b) => a.n - b.n)) {
    // Centered on the part's top-left corner, so it sits half outside the part; where an earlier badge is there, down
    // its left edge outside it, then along its top edge, then its bottom edge. Never over the part's middle.
    const step = size + 2
    const across = Math.max(0, Math.floor((box.right - box.left) / step))
    const down = Math.max(0, Math.floor((box.bottom - box.top) / step))
    const spots = [
      [box.left, box.top],
      // Above the part's top edge, going right: a part that starts at the same corner as the one around it, such as a
      // toolbar's search, keeps its badge off its own text.
      ...Array.from({ length: across + 1 }, (_, i) => [
        box.left + (i + 1) * step,
        box.top - r,
      ]),
      // Outside the part's left edge, going down: a part inside another that starts at the same corner, such as a
      // toolbar's search, keeps its badge off its own text.
      ...Array.from({ length: down + 1 }, (_, i) => [
        box.left - r,
        box.top + i * step,
      ]),
      ...Array.from({ length: across + 1 }, (_, i) => [
        box.left + i * step,
        box.top,
      ]),
      ...Array.from({ length: across + 1 }, (_, i) => [
        box.left + i * step,
        box.bottom,
      ]),
    ].map(([x, y]) => [
      Math.min(Math.max(x, frame.left + r + 2), frame.right - r - 2),
      Math.min(Math.max(y, frame.top + r + 2), frame.bottom - r - 2),
    ])
    const circle = ([x, y]: number[]) => ({
      left: x - r,
      top: y - r,
      right: x + r,
      bottom: y + r,
    })
    const [x, y] =
      spots.find((spot) => !taken.some((t) => overlaps(t, circle(spot), 2))) ??
      spots[0]
    taken.push(circle([x, y]))
    marks.push({ n, x, y, ax: x, ay: y, w: size, on: true })
  }
  return marks
}

function place(
  parts: {
    n: number
    el: Element
    box: Box
    sides: AnatomySide[]
    align: AnatomyAlign
    w: number
  }[],
  frame: Box
): Mark[] {
  const marks: Mark[] = []
  const taken: Box[] = []
  for (const part of parts) {
    const holders = parts.filter(
      (other) => other !== part && other.el.contains(part.el)
    )
    // The outermost part that holds this one: its marker sits beyond that, so it covers neither.
    const bound = holders.reduce(
      (outer, other) => ({
        left: Math.min(outer.left, other.box.left),
        top: Math.min(outer.top, other.box.top),
        right: Math.max(outer.right, other.box.right),
        bottom: Math.max(outer.bottom, other.box.bottom),
      }),
      part.box
    )
    const others = parts
      .filter((other) => other !== part && !holders.includes(other))
      .filter((other) => !part.el.contains(other.el))
      .map((other) => other.box)
    const r = SIZE / 2
    // A marker carrying a name is wider than it is tall: its center sits half that width, not a radius, off the part.
    const hw = part.w / 2
    const at = (side: AnatomySide): Mark => {
      const { box } = part
      switch (side) {
        case "top": {
          const ax = along(box.left, box.right, part.align)
          return {
            n: part.n,
            ax,
            ay: box.top,
            x: ax,
            y: bound.top - GAP - r,
            w: part.w,
          }
        }
        case "bottom": {
          const ax = along(box.left, box.right, part.align)
          return {
            n: part.n,
            ax,
            ay: box.bottom,
            x: ax,
            y: bound.bottom + GAP + r,
            w: part.w,
          }
        }
        case "left": {
          const ay = along(box.top, box.bottom, part.align)
          return {
            n: part.n,
            ax: box.left,
            ay,
            x: bound.left - GAP - hw,
            y: ay,
            w: part.w,
          }
        }
        case "right": {
          const ay = along(box.top, box.bottom, part.align)
          return {
            n: part.n,
            ax: box.right,
            ay,
            x: bound.right + GAP + hw,
            y: ay,
            w: part.w,
          }
        }
      }
    }
    const circle = (mark: Mark): Box => ({
      left: mark.x - mark.w / 2,
      top: mark.y - r,
      right: mark.x + mark.w / 2,
      bottom: mark.y + r,
    })
    const fits = (mark: Mark) => {
      const c = circle(mark)
      return (
        c.left >= frame.left + 2 &&
        c.top >= frame.top + 2 &&
        c.right <= frame.right - 2 &&
        c.bottom <= frame.bottom - 2 &&
        !taken.some((box) => overlaps(box, c, 3)) &&
        !others.some((box) => overlaps(box, c, 2))
      )
    }
    const order = [
      ...part.sides,
      ...SIDES.filter((s) => !part.sides.includes(s)),
    ]
    let mark = order.map(at).find(fits)
    if (!mark) {
      // Nowhere is clear: keep the preferred side and slide along it until it is clear of the other markers.
      const first = at(order[0])
      const vertical = order[0] === "left" || order[0] === "right"
      mark = first
      for (let step = 1; step < 12; step++) {
        const shift =
          Math.ceil(step / 2) *
          ((vertical ? SIZE : part.w) + 4) *
          (step % 2 ? 1 : -1)
        const moved = vertical
          ? { ...first, y: first.y + shift }
          : { ...first, x: first.x + shift }
        if (!taken.some((box) => overlaps(box, circle(moved), 3))) {
          mark = moved
          break
        }
      }
    }
    marks.push(mark)
    taken.push(circle(mark))
  }
  return marks
}

/** The address of a story alone, as Storybook serves it beside the docs. */
function storySrc(id: string) {
  return `iframe.html?id=${id}&viewMode=story`
}

/**
 * One item of an Anatomy legend on a page in the shared-rules form: the part's name, "(optional)" when it shows only
 * sometimes, and what the part is.
 */
export function AnatomyPart({
  name,
  optional = false,
  children,
}: {
  name: string
  optional?: boolean
  children: ReactNode
}) {
  return (
    <>
      <strong className="font-semibold text-foreground">{name}</strong>
      {optional && " (optional)"}. {children}
    </>
  )
}

/**
 * An anatomy drawing. Pass the live example as `children`, with `data-anatomy="n"` on its parts (and, optionally,
 * `data-anatomy-side="bottom left"` for where the marker goes first and `data-anatomy-align="start"` for where along
 * that edge). `targets` names a part by selector instead, for a part inside a component. Where a selector matches
 * several elements, the first one that shows is the part, so a control rendered twice (phone and wide) is marked once.
 *
 * `story` draws a story in its own frame instead, `width` × `height` and scaled to fit, for a composition that lays out
 * by the window (the app shell). `zoom` enlarges a small example. `legend` is the numbered list under the drawing: on a
 * skill page, `SkillDoc` fills it from the Anatomy section's list, so the text lives only in the Markdown. A page in the
 * shared-rules form (converted-pages.json) has no Anatomy in its Markdown, so its drawing carries its own `legend`,
 * written with `AnatomyPart`.
 */
/**
 * Whether the drawing's numbers are checked against reading order (reading-order.ts). A drawing whose parts are layers
 * or move with their data, so strict reading order would read worse, turns it off and says why in `readingOrderReason`.
 */
type AnatomyOrder =
  | { readingOrder?: true; readingOrderReason?: never }
  | { readingOrder: false; readingOrderReason: string }

export function Anatomy({
  children,
  targets = {},
  legend,
  legendColumns = 1,
  zoom,
  story,
  width = 960,
  phoneWidth,
  phoneHeight,
  height = 560,
  title,
  panel = false,
  raised = false,
  every = false,
  names,
  readingOrder = true,
  readingOrderReason,
  className,
}: AnatomyOrder & {
  children?: ReactNode
  targets?: Record<number, AnatomyTarget>
  legend?: ReactNode[]
  legendColumns?: 1 | 2
  zoom?: number
  story?: string
  width?: number
  /**
   * The framed story's width in a narrow frame (a phone), where the story lays itself out narrower so it scales down
   * less, such as a table with fewer columns. Left out, the story keeps `width` at every size.
   */
  phoneWidth?: number
  /** The framed story's height at `phoneWidth`, which a narrower layout often needs taller. */
  phoneHeight?: number
  height?: number
  /** The framed story's name, for a screen reader. */
  title?: string
  /** The framed story is one panel (a dialog, a sheet, a menu), sized to it: no edge is drawn around the frame. */
  panel?: boolean
  /** The panel floats over the page (a dialog, a sheet, a popup): the frame is white, so the panel's edge and shadow read. */
  raised?: boolean
  /**
   * A part found by its selector is marked in every element that matches, not only the first that shows: one drawing of
   * a part in two frames (a phone and a desktop) carries the same number in both.
   */
  every?: boolean
  /**
   * The parts' names, in the legend's order. A marker then carries its part's name beside the number ("3. Pane") on a
   * frame wide enough to hold them, and is the number alone on a narrow one.
   */
  names?: string[]
  className?: string
}) {
  const frame = React.useRef<HTMLDivElement>(null)
  const stage = React.useRef<HTMLDivElement>(null)
  const iframe = React.useRef<HTMLIFrameElement>(null)
  const [marks, setMarks] = React.useState<Mark[]>([])
  const [scale, setScale] = React.useState(1)
  // The framed story's width: `width`, or `phoneWidth` in a frame too narrow for markers beside the parts.
  const [drawWidth, setDrawWidth] = React.useState(width)
  const drawHeight =
    phoneWidth && drawWidth === phoneWidth ? (phoneHeight ?? height) : height
  const scaleRef = React.useRef(scale)
  scaleRef.current = scale
  const readingOrderRef = React.useRef(readingOrder)
  readingOrderRef.current = readingOrder
  const [loaded, setLoaded] = React.useState(0)
  // Read on every measure, so the observers need not restart when a prop object is new.
  const targetsRef = React.useRef(targets)
  targetsRef.current = targets
  const namesRef = React.useRef(names)
  namesRef.current = names
  const count = legend?.length ?? 0

  const measure = React.useCallback(() => {
    const f = frame.current
    if (!f) return
    const origin = f.getBoundingClientRect()
    let root: ParentNode | null = stage.current
    let toLocal = (r: DOMRect): Box => ({
      left: r.left - origin.left,
      top: r.top - origin.top,
      right: r.right - origin.left,
      bottom: r.bottom - origin.top,
    })
    if (story) {
      const doc = iframe.current?.contentDocument
      if (!iframe.current || !doc?.body) return
      const outer = iframe.current.getBoundingClientRect()
      const s = outer.width / drawWidth
      root = doc.body
      toLocal = (r) => ({
        left: outer.left - origin.left + r.left * s,
        top: outer.top - origin.top + r.top * s,
        right: outer.left - origin.left + r.right * s,
        bottom: outer.top - origin.top + r.bottom * s,
      })
    }
    if (!root) return
    const listed = Object.keys(targetsRef.current).map(Number)
    const tagged = [...root.querySelectorAll("[data-anatomy]")].map((el) =>
      Number(el.getAttribute("data-anatomy"))
    )
    const last = Math.max(count, ...listed, ...tagged, 0)
    const parts = []
    for (let n = 1; n <= last; n++) {
      const target = targetsRef.current[n]
      const selector =
        typeof target === "string"
          ? target
          : (target?.selector ?? `[data-anatomy="${n}"]`)
      const found = [...root.querySelectorAll(selector)].filter(shows)
      const name =
        origin.width >= NAMED_FROM ? namesRef.current?.[n - 1] : undefined
      for (const el of every ? found : found.slice(0, 1)) {
        const side =
          (typeof target === "object" && target.side) ||
          el.getAttribute("data-anatomy-side")?.split(/\s+/) ||
          []
        const align =
          (typeof target === "object" && target.align) ||
          (el.getAttribute("data-anatomy-align") as AnatomyAlign | null) ||
          "center"
        parts.push({
          n,
          el,
          box: toLocal(el.getBoundingClientRect()),
          sides: (Array.isArray(side) ? side : [side]) as AnatomySide[],
          align,
          w: name ? pillWidth(n, name) : SIZE,
        })
      }
    }
    // The numbers must run in reading order. A drawing out of order says so on its frame, for the page check and the
    // reviewer, and in the console while developing.
    const wrong = readingOrderRef.current
      ? misordered(parts.map(({ n, box }) => ({ n, ...box })))
      : []
    if (frame.current) {
      if (wrong.length)
        frame.current.setAttribute("data-anatomy-misordered", wrong.join(","))
      else frame.current.removeAttribute("data-anatomy-misordered")
    }
    if (wrong.length && process.env.NODE_ENV !== "production")
      console.warn(
        `Anatomy: part${wrong.length > 1 ? "s" : ""} ${wrong.join(", ")} read after the next number; number the parts top to bottom, then left to right.`
      )
    const bounds = {
      left: 0,
      top: 0,
      right: origin.width,
      bottom: origin.height,
    }
    const next = (
      origin.width < ON_PARTS_BELOW
        ? placeOnParts(parts, bounds, onPartSize(scaleRef.current))
        : place(parts, bounds)
    ).map((m) => ({
      n: m.n,
      w: m.w,
      on: m.on,
      x: Math.round(m.x),
      y: Math.round(m.y),
      ax: Math.round(m.ax),
      ay: Math.round(m.ay),
    }))
    setMarks((was) =>
      JSON.stringify(was) === JSON.stringify(next) ? was : next
    )
  }, [story, drawWidth, count, every])

  // Measure after layout, and again whenever anything could move a part: a resize, a change inside the example, a
  // transition ending, the fonts arriving, or the theme changing.
  React.useEffect(() => {
    let frameId = 0
    const schedule = () => {
      cancelAnimationFrame(frameId)
      frameId = requestAnimationFrame(measure)
    }
    schedule()
    const resize = new ResizeObserver(() => {
      const f = frame.current
      if (story && f) {
        const style = getComputedStyle(f)
        const room =
          f.clientWidth -
          parseFloat(style.paddingLeft) -
          parseFloat(style.paddingRight)
        const w = phoneWidth && room < ON_PARTS_BELOW ? phoneWidth : width
        setDrawWidth(w)
        setScale(Math.min(1, room / w))
      }
      schedule()
    })
    if (frame.current) resize.observe(frame.current)
    if (stage.current) resize.observe(stage.current)
    const changes = new MutationObserver(schedule)
    if (stage.current)
      changes.observe(stage.current, {
        subtree: true,
        childList: true,
        attributes: true,
        characterData: true,
      })
    // The theme: the page's class, which a framed story follows too.
    const syncTheme = () => {
      const doc = iframe.current?.contentDocument
      if (doc?.documentElement)
        doc.documentElement.classList.toggle(
          "dark",
          document.documentElement.classList.contains("dark")
        )
      schedule()
    }
    const theme = new MutationObserver(syncTheme)
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style", "data-theme"],
    })
    const doc = story ? iframe.current?.contentDocument : null
    if (doc?.body) {
      syncTheme()
      changes.observe(doc.body, {
        subtree: true,
        childList: true,
        attributes: true,
        characterData: true,
      })
      resize.observe(doc.documentElement)
      doc.addEventListener("transitionend", schedule, true)
      doc.fonts?.ready.then(schedule)
    }
    const host = stage.current
    host?.addEventListener("transitionend", schedule, true)
    window.addEventListener("resize", schedule)
    document.fonts?.ready.then(schedule)
    return () => {
      cancelAnimationFrame(frameId)
      resize.disconnect()
      changes.disconnect()
      theme.disconnect()
      host?.removeEventListener("transitionend", schedule, true)
      doc?.removeEventListener("transitionend", schedule, true)
      window.removeEventListener("resize", schedule)
    }
  }, [measure, story, width, phoneWidth, loaded])

  const r = SIZE / 2
  return (
    <Unstyled>
      <TooltipProvider>
        <figure className="my-4">
          <div
            ref={frame}
            // The stated reason a drawing is not checked against reading order, kept on the frame for a reviewer.
            data-anatomy-unordered={
              readingOrder ? undefined : readingOrderReason
            }
            className={cn(
              "relative flex min-h-32 items-center justify-center overflow-hidden rounded-xl bg-background p-10 text-sm text-foreground ring-[0.5px] ring-border",
              raised && "bg-card",
              className
            )}
          >
            {story ? (
              <div
                ref={stage}
                inert
                className={cn(
                  "pointer-events-none relative shrink-0 overflow-hidden select-none",
                  !panel && "rounded-lg ring-[0.5px] ring-border"
                )}
                style={{
                  width: drawWidth * scale,
                  height: drawHeight * scale,
                }}
              >
                <iframe
                  ref={iframe}
                  title={title ?? "Example"}
                  src={storySrc(story)}
                  onLoad={() => setLoaded((n) => n + 1)}
                  tabIndex={-1}
                  inert
                  className="pointer-events-none absolute top-0 left-0 origin-top-left border-0"
                  style={{
                    width: drawWidth,
                    height: drawHeight,
                    transform: `scale(${scale})`,
                  }}
                />
              </div>
            ) : (
              <div
                ref={stage}
                inert
                className="pointer-events-none min-w-0 select-none"
                style={{ zoom }}
              >
                {children}
              </div>
            )}
            {/* Above the drawing's own layers, such as a table's pinned cells (z-1), so no leader line is covered. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-10"
            >
              <svg className="absolute inset-0 size-full overflow-visible">
                {marks.map((m, i) => {
                  const dx = m.x - m.ax
                  const dy = m.y - m.ay
                  // A badge on its part has no leader line.
                  if (!dx && !dy) return null
                  const length = Math.hypot(dx, dy) || 1
                  // The leader ends on the marker's edge: its radius, or half a pill's width along a horizontal run.
                  const reach = Math.abs(dx) > Math.abs(dy) ? m.w / 2 : r
                  return (
                    <g
                      key={`${m.n}-${i}`}
                      className="fill-foreground stroke-foreground"
                    >
                      <line
                        x1={m.ax}
                        y1={m.ay}
                        x2={m.x - (dx / length) * reach}
                        y2={m.y - (dy / length) * reach}
                        strokeWidth={1}
                      />
                      <circle cx={m.ax} cy={m.ay} r={2.5} strokeWidth={0} />
                    </g>
                  )
                })}
              </svg>
              {marks.map((m, i) => (
                <Marker
                  key={`${m.n}-${i}`}
                  n={m.n}
                  name={m.w > SIZE ? names?.[m.n - 1] : undefined}
                  width={m.w}
                  on={m.on}
                  className="absolute"
                  style={{
                    left: m.x - m.w / 2,
                    top: m.y - (m.on ? m.w / 2 : r),
                  }}
                />
              ))}
            </div>
          </div>
          {legend && legend.length > 0 && (
            // The list is the drawing's text: its numbers are the markers'. role keeps it a list where list-none drops it.
            <ol
              role="list"
              className={cn(
                "mt-4 grid list-none gap-x-8 gap-y-2.5 p-0",
                legendColumns === 2 && "sm:grid-cols-2"
              )}
            >
              {legend.map((item, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-base leading-6.5 tracking-[-0.011em] text-foreground/85"
                >
                  <Marker n={i + 1} className="mt-[3px]" />
                  <span className="min-w-0">{item}</span>
                </li>
              ))}
            </ol>
          )}
        </figure>
      </TooltipProvider>
    </Unstyled>
  )
}

import { useEffect, useRef, useState, type ComponentProps } from "react"
import { cn } from "@/lib/utils"
import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawing of the App Shell page: a wireframe of the shell with dummy content, drawn from tokens with no
// components, so it shows the zones and says nothing about what an app puts in them. Outlines stand where content goes,
// and a small icon with "Label" stands where an entry, Search or the account goes. It is drawn at the shell's real
// sizes (the sidebar's 16rem, the 40px bands, the 8px padding and gaps, the pane's rounded corners), then scaled to fit,
// in two frames: a desktop window and a phone, so the same zones show at both widths. A phone has no sidebar: it
// opens from the button at the start of the pane header, and the pane fills the screen edge to edge. The dashed guide
// lines mark where a zone ends and the next begins, in the color Page Layout's drawing uses for the page column. The page
// is in the shared-rules form (converted-pages.json), so the part list lives here, not in app-shell.md.

const PARTS = [
  <AnatomyPart name="Sidebar" optional>
    The panel down the left edge, in the sidebar color, with the app's
    navigation. Below the medium width it is hidden and opens from a button in
    the pane header.
  </AnatomyPart>,
  <AnatomyPart name="Top bar" optional>
    The bar across the top of the shell. It holds the app's navigation when the
    shell has no sidebar, and controls for every page beside one.
  </AnatomyPart>,
  <AnatomyPart name="Main content">
    The area beside the sidebar and under the top bar. It holds one pane, or
    several side by side.
  </AnatomyPart>,
  <AnatomyPart name="Pane">
    A rounded panel in main content, on the page background, that holds one
    view, such as a page.
  </AnatomyPart>,
]

const NAMES = ["Sidebar", "Top bar", "Main content", "Pane"]

/** A zone's boundary: a dashed line just inside its edge, so it shows where this zone ends and the next begins. */
const guide =
  "outline-2 -outline-offset-2 outline-dashed outline-primary/50 dark:outline-primary/80"

/** An outline: where content goes. */
const outline = "ring-[1.5px] ring-foreground/25"

/** An empty outlined box, where content goes. */
function Box({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn("block shrink-0 rounded-md", outline, className)}
      {...props}
    />
  )
}

/** A small generic icon. */
function Icon({ round }: { round?: boolean }) {
  return (
    <span
      className={cn(
        "size-4 shrink-0 ring-[1.5px] ring-foreground/40",
        round ? "rounded-full" : "rounded-sm"
      )}
    />
  )
}

/** An entry: a small icon with "Label". */
function Entry({
  active,
  className,
}: {
  active?: boolean
  className?: string
}) {
  return (
    <span
      className={cn(
        "flex h-8 items-center gap-2 rounded-md px-2 text-sm text-muted-foreground",
        active && cn("bg-card", outline),
        className
      )}
    >
      <Icon />
      Label
    </span>
  )
}

/** A top bar's Search: an outlined field with an icon and "Label". */
function SearchField({ className }: { className?: string }) {
  return <Entry active className={cn("shrink-0 rounded-lg", className)} />
}

/** The desktop window: sidebar, top bar, and main content with two panes. 1024 × 640. */
function Desktop() {
  return (
    <div className={cn("flex h-160 w-256 rounded-2xl bg-muted", outline)}>
      <div
        data-anatomy="1"
        data-anatomy-side="left"
        className={cn("flex w-64 shrink-0 flex-col p-2", guide)}
      >
        <div className="flex min-h-10 items-center gap-2 px-2 py-1 text-sm text-muted-foreground">
          <Box className="size-6" />
          Label
        </div>
        <div className="flex flex-col pt-1">
          <Entry active className="mt-2" />
          <Entry />
          <Entry />
          <Entry />
        </div>
        <div className="mt-auto flex h-12 items-center gap-2 px-2 text-sm text-muted-foreground">
          <span className={cn("size-8 shrink-0 rounded-full", outline)} />
          Label
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 py-2 pr-2">
        <div
          data-anatomy="2"
          data-anatomy-side="top"
          className={cn(
            "flex min-h-10 shrink-0 items-center gap-2 py-1",
            guide
          )}
        >
          <SearchField className="w-72" />
          <span className="ml-auto flex items-center gap-2">
            <span className={cn("size-8 rounded-lg", outline)} />
            <span className={cn("size-8 rounded-full", outline)} />
          </span>
        </div>
        <div
          data-anatomy="3"
          data-anatomy-side="bottom"
          className={cn("flex min-h-0 flex-1 gap-2", guide)}
        >
          <div
            className={cn(
              "flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl bg-background",
              outline
            )}
          >
            <div className="box-content flex min-h-8 shrink-0 items-center border-b px-5 py-1">
              <Box className="h-6 w-40" />
            </div>
            <div className="flex min-h-0 flex-1 flex-col gap-5 p-5">
              <Box className="h-10 w-64" />
              <div className="grid grid-cols-3 gap-5">
                <Box className="h-24 w-auto rounded-xl" />
                <Box className="h-24 w-auto rounded-xl" />
                <Box className="h-24 w-auto rounded-xl" />
              </div>
              <Box className="min-h-0 w-auto flex-1 rounded-xl" />
            </div>
          </div>
          <div
            data-anatomy="4"
            data-anatomy-side="right"
            className={cn(
              "flex w-72 shrink-0 flex-col overflow-hidden rounded-xl bg-background",
              outline
            )}
          >
            <div className="box-content flex min-h-8 shrink-0 items-center border-b px-5 py-1">
              <Box className="h-6 w-24" />
            </div>
            <div className="flex min-h-0 flex-1 flex-col gap-5 p-5">
              <Box className="h-24 w-auto rounded-xl" />
              <Box className="min-h-0 w-auto flex-1 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/** A phone: no sidebar, the top bar over a pane that fills the screen with square corners. 390 × 720. */
function Phone() {
  return (
    <div
      className={cn(
        "flex h-180 w-97.5 flex-col overflow-hidden rounded-[3rem] bg-muted",
        outline
      )}
    >
      <div
        data-anatomy="2"
        data-anatomy-side="top"
        className={cn(
          "mt-3 flex min-h-10 shrink-0 items-center gap-2 px-2 py-1",
          guide
        )}
      >
        <SearchField className="flex-1" />
        <span className={cn("size-8 shrink-0 rounded-full", outline)} />
      </div>
      <div
        data-anatomy="3"
        data-anatomy-side="right"
        data-anatomy-align="start"
        className={cn("flex min-h-0 flex-1 flex-col", guide)}
      >
        <div
          data-anatomy="4"
          data-anatomy-side="right"
          data-anatomy-align="end"
          className="flex min-h-0 flex-1 flex-col overflow-hidden bg-background"
        >
          <div className="box-content flex min-h-8 shrink-0 items-center gap-2 border-b px-5 py-1">
            <span
              className={cn(
                "flex size-8 shrink-0 flex-col items-center justify-center gap-1 rounded-lg",
                outline
              )}
            >
              <span className="h-0.5 w-4 rounded-full bg-foreground/40" />
              <span className="h-0.5 w-4 rounded-full bg-foreground/40" />
              <span className="h-0.5 w-4 rounded-full bg-foreground/40" />
            </span>
            <Box className="h-6 w-28" />
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-5 p-5">
            <Box className="h-10 w-48" />
            <Box className="h-24 w-auto rounded-xl" />
            <Box className="h-24 w-auto rounded-xl" />
            <Box className="min-h-0 w-auto flex-1 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  )
}

const PHONE = { w: 390, h: 720, scale: 0.45 }
const WINDOW = { w: 1024, h: 640, max: 0.6 }
/** The room the markers need between the frames when they sit side by side. */
const GAP = 130
/** The room under which the frames stack, since the desktop would shrink too far. */
const MIN_SCALE = 0.3

/** A drawing at its real size, scaled to the room it has. */
function Scaled({
  w,
  h,
  scale,
  children,
}: {
  w: number
  h: number
  scale: number
  children: React.ReactNode
}) {
  return (
    <div className="shrink-0" style={{ width: w * scale, height: h * scale }}>
      <div
        style={{
          width: w,
          height: h,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {children}
      </div>
    </div>
  )
}

/** The two frames, side by side when there is room and stacked when there is not. */
function ShellSchematic() {
  const root = useRef<HTMLDivElement>(null)
  const [room, setRoom] = useState(900)
  useEffect(() => {
    const el = root.current
    if (!el) return
    const observer = new ResizeObserver(() => setRoom(el.clientWidth))
    observer.observe(el)
    setRoom(el.clientWidth)
    return () => observer.disconnect()
  }, [])
  const phone = Math.min(PHONE.scale, room / PHONE.w)
  const beside = (room - PHONE.w * phone - GAP) / WINDOW.w
  const row = beside >= MIN_SCALE
  const desktop = Math.min(WINDOW.max, row ? beside : room / WINDOW.w)
  return (
    <div
      ref={root}
      className={cn(
        "flex w-[64rem] max-w-full items-center justify-center",
        row ? "flex-row" : "flex-col gap-12"
      )}
      style={row ? { gap: GAP } : undefined}
    >
      <Scaled w={PHONE.w} h={PHONE.h} scale={phone}>
        <Phone />
      </Scaled>
      <Scaled w={WINDOW.w} h={WINDOW.h} scale={desktop}>
        <Desktop />
      </Scaled>
    </div>
  )
}

export const appShellAnatomy = (
  <Anatomy
    readingOrder={false}
    readingOrderReason="The zones are numbered from the outer shell in, not by where each starts on screen."
    legend={PARTS}
    names={NAMES}
    every
    className="px-6 sm:pr-20"
  >
    <ShellSchematic />
  </Anatomy>
)

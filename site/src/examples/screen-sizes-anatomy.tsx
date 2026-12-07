import { cn } from "@/lib/utils"
import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawing of the Screen Sizes page: a wireframe of a screen's regions (sidebar, pane header, page column)
// on a desktop and on a phone, side by side. It is drawn from tokens with dummy content: outlined boxes stand where
// content goes, and a small outlined icon with "Label" stands where an entry or a button goes, so it shows what stays,
// moves or changes at each width and says nothing about what an app puts in the regions. A region found in both
// frames carries the same number in both (`every`). The page is in the shared-rules form (converted-pages.json), so
// the part list lives here, not in screen-sizes.md. The drawing is inert: a picture of a screen, not one to use.

/** An outline: where content goes. */
const outline = "ring-[1.5px] ring-foreground/25"

/** An empty outlined box, where content goes. */
function Box({ className }: { className?: string }) {
  return (
    <span className={cn("block shrink-0 rounded-md", outline, className)} />
  )
}

/** A small generic icon. */
function Icon({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "size-3 shrink-0 rounded-sm ring-[1.5px] ring-foreground/40",
        className
      )}
    />
  )
}

/** A button: a small outlined box with an icon and "Label". */
function ButtonBox({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex h-6 items-center justify-center gap-1.5 rounded-md px-2 text-xs text-muted-foreground",
        outline,
        className
      )}
    >
      <Icon />
      Label
    </span>
  )
}

/** The sidebar: a logo, entries, and the account at its foot. */
function Rail({ className }: { className?: string }) {
  return (
    <div
      data-sidebar
      className={cn(
        "flex flex-col gap-1 bg-muted p-2 text-xs text-muted-foreground",
        className
      )}
    >
      <div className="flex h-7 items-center gap-1.5 px-1">
        <Box className="size-4" />
        Label
      </div>
      {[true, false, false, false].map((active, index) => (
        <div
          key={index}
          className={cn(
            "flex h-6 items-center gap-1.5 rounded-md px-1",
            active && cn("bg-card", outline)
          )}
        >
          <Icon />
          Label
        </div>
      ))}
      <div className="mt-auto flex h-7 items-center gap-1.5 px-1">
        <span className={cn("size-4 rounded-full", outline)} />
        Label
      </div>
    </div>
  )
}

/** The pane header: the breadcrumb, and on a phone the button that opens the sidebar. */
function PaneHeader({ phone = false }: { phone?: boolean }) {
  return (
    <div
      data-pane-header
      className={cn(
        "flex h-9 shrink-0 items-center gap-1.5 border-b",
        phone ? "pl-2" : "pl-3"
      )}
    >
      {phone && <Box className="size-5" />}
      <Box className={cn("h-3", phone ? "w-6" : "w-10")} />
      <span className="text-xs text-muted-foreground">/</span>
      <Box className={cn("h-3", phone ? "w-6" : "w-14")} />
    </div>
  )
}

/** The page column: a page header with its buttons, then sections. */
function PageColumn({ phone = false }: { phone?: boolean }) {
  return (
    <div
      data-page-column
      className="flex min-h-0 flex-1 flex-col gap-3 bg-primary/5 p-3 dark:bg-primary/15"
    >
      <div className={cn("flex gap-2", phone ? "flex-col" : "items-center")}>
        <div className="flex flex-1 flex-col gap-1.5">
          <Box className="h-4 w-24" />
          <Box className="h-2 w-16" />
        </div>
        <div className="flex gap-1.5">
          <ButtonBox className={cn(phone && "flex-1")} />
          <ButtonBox className={cn(phone && "flex-1")} />
        </div>
      </div>
      <Box className="h-16 w-auto rounded-xl" />
      {!phone && (
        <div className="grid grid-cols-2 gap-3">
          <Box className="h-12 w-auto rounded-xl" />
          <Box className="h-12 w-auto rounded-xl" />
        </div>
      )}
    </div>
  )
}

function Desktop() {
  return (
    <div className="flex h-80 overflow-hidden rounded-xl bg-background ring-[0.5px] ring-border">
      <Rail className="w-36 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col">
        <PaneHeader />
        <PageColumn />
      </div>
    </div>
  )
}

function Phone() {
  return (
    <div className="mx-auto flex h-80 w-44 flex-col overflow-hidden rounded-xl bg-background ring-[0.5px] ring-border">
      <PaneHeader phone />
      <PageColumn phone />
    </div>
  )
}

/** A desktop and a phone, side by side. */
function ScreensSchematic() {
  return (
    <div className="@container w-[44rem] max-w-full" inert>
      <div className="grid gap-12 px-8 py-8 @min-[34rem]:grid-cols-[minmax(0,1fr)_11rem]">
        <figure className="flex min-w-0 flex-col gap-2">
          <Desktop />
          <figcaption className="text-xs text-muted-foreground">
            Desktop
          </figcaption>
        </figure>
        <figure className="flex flex-col gap-2">
          <Phone />
          <figcaption className="text-center text-xs text-muted-foreground">
            Phone
          </figcaption>
        </figure>
      </div>
    </div>
  )
}

/** The regions that change between the two screens, numbered like the drawing's markers. */
const PARTS = [
  <AnatomyPart name="Sidebar">
    The navigation beside the page on a desktop. On a phone it is hidden, and
    the button at the start of the pane header opens it as a panel over the
    page.
  </AnatomyPart>,
  <AnatomyPart name="Pane header">
    The bar at the top of the pane. On a phone it starts with the button that
    opens the sidebar and keeps only the last two crumbs of the breadcrumb.
  </AnatomyPart>,
  <AnatomyPart name="Page column">
    The area under the pane header that holds the page. On a desktop it sits
    beside the sidebar, and on a phone it fills the whole width, with the page
    header&apos;s buttons on a row of their own under the title.
  </AnatomyPart>,
]

export const screenSizesAnatomy = (
  <Anatomy
    every
    legend={PARTS}
    targets={{
      1: { selector: "[data-sidebar]", side: "left" },
      2: { selector: "[data-pane-header]", side: "top", align: "start" },
      3: { selector: "[data-page-column]", side: "bottom", align: "start" },
    }}
  >
    <ScreensSchematic />
  </Anatomy>
)

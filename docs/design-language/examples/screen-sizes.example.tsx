import { useState, type ReactNode } from "react"
import { Badge, ToggleGroup, ToggleGroupItem } from "aperia-ds5"
import { cn } from "@/lib/utils"
import { Screen } from "./before-after"

// The Screen Sizes page's diagram, in its Principles: a wireframe of the screen's regions (sidebar, pane header, page
// column, sheet and dialog), on a desktop and on a phone. It is drawn from tokens with dummy content: outlined boxes
// stand where content goes, and a small outlined icon with "Label" stands where an entry or a button goes, so it shows
// what stays, moves or changes at each width and says nothing about what an app puts in the regions. The frames are
// inert: a picture of a screen, not one to use.

type Layer = "page" | "sheet" | "dialog" | "sidebar"

/** A region's kind, pinned to a corner of the region it names. */
function Tag({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return <Badge className={cn("absolute z-10", className)}>{children}</Badge>
}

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
      className={cn(
        "relative flex flex-col gap-1 bg-muted p-2 text-xs text-muted-foreground",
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
    // pr-16 keeps the crumbs clear of the region's label at the bar's end.
    <div
      className={cn(
        "relative flex h-9 shrink-0 items-center gap-1.5 border-b pr-16",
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
    <div className="relative flex min-h-0 flex-1 flex-col gap-3 p-3">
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

/** A form in a sheet: its header, two fields, and the footer with two buttons. */
function SheetPane({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "absolute z-10 flex flex-col bg-background text-xs text-muted-foreground shadow-lg",
        className
      )}
    >
      <div className="flex h-9 shrink-0 items-center px-3">
        <Box className="h-3 w-20" />
      </div>
      <div className="flex flex-1 flex-col gap-2 px-3">
        <span>Label</span>
        <Box className="h-6 w-auto" />
        <span>Label</span>
        <Box className="h-6 w-auto" />
      </div>
      <div className="flex justify-end gap-1.5 p-3">
        <ButtonBox />
        <ButtonBox />
      </div>
    </div>
  )
}

/** A confirmation: a title, its text, and two buttons (stacked on a phone). */
function DialogBox({
  phone = false,
  className,
}: {
  phone?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        "absolute top-1/2 z-10 flex -translate-y-1/2 flex-col gap-1.5 rounded-xl bg-background p-3 shadow-lg ring-[0.5px] ring-border",
        className
      )}
    >
      <Box className="h-3 w-24" />
      <Box className="h-2 w-auto" />
      <div
        className={cn(
          "mt-2 flex gap-1.5",
          phone ? "flex-col-reverse" : "justify-end"
        )}
      >
        <ButtonBox />
        <ButtonBox />
      </div>
    </div>
  )
}

/** The dim behind a sheet, a dialog, or the phone's sidebar. */
const Overlay = () => <div className="absolute inset-0 z-10 bg-overlay" />

function Desktop({ layer }: { layer: Layer }) {
  return (
    <div className="relative flex h-80 overflow-hidden rounded-xl bg-background ring-[0.5px] ring-border">
      <Rail className="w-36 shrink-0" />
      <Tag className="bottom-12 left-2">Sidebar</Tag>
      <div className="relative flex min-w-0 flex-1 flex-col">
        <PaneHeader />
        <Tag className="top-1.5 right-2">Pane header</Tag>
        <PageColumn />
        <Tag className="right-2 bottom-2">Page column</Tag>
      </div>
      {(layer === "sheet" || layer === "dialog") && <Overlay />}
      {layer === "sheet" && (
        <>
          <SheetPane className="inset-y-2 right-2 w-2/5 rounded-xl ring-[0.5px] ring-border" />
          <Tag className="top-3 right-3 z-20">Sheet</Tag>
        </>
      )}
      {layer === "dialog" && (
        <>
          <DialogBox className="left-1/2 w-56 -translate-x-1/2" />
          <Tag className="top-14 left-1/2 z-20 -translate-x-1/2">Dialog</Tag>
        </>
      )}
    </div>
  )
}

function Phone({ layer }: { layer: Layer }) {
  return (
    <div className="relative mx-auto flex h-80 w-44 flex-col overflow-hidden rounded-xl bg-background ring-[0.5px] ring-border">
      <PaneHeader phone />
      <Tag className="top-1.5 right-1.5">Pane header</Tag>
      <PageColumn phone />
      <Tag className="right-1.5 bottom-2">Page column</Tag>
      {layer === "sheet" && (
        <>
          <SheetPane className="inset-0" />
          <Tag className="top-1.5 right-1.5 z-20">Sheet</Tag>
        </>
      )}
      {(layer === "dialog" || layer === "sidebar") && <Overlay />}
      {layer === "dialog" && (
        <>
          <DialogBox phone className="inset-x-2" />
          <Tag className="top-14 left-1/2 z-20 -translate-x-1/2">Dialog</Tag>
        </>
      )}
      {layer === "sidebar" && (
        <>
          <Rail className="absolute inset-y-0 left-0 z-10 w-36" />
          <Tag className="bottom-12 left-2 z-20">Sidebar</Tag>
        </>
      )}
    </div>
  )
}

/** The regions on a desktop and on a phone, with a sheet, a dialog, or the phone's sidebar open on request. */
export function ScreenSizesDiagram() {
  const [layer, setLayer] = useState<Layer>("page")
  return (
    <Screen
      controls={
        <>
          <span>Show</span>
          <ToggleGroup
            type="single"
            variant="outline"
            size="sm"
            aria-label="What is open"
            required
            value={layer}
            onValueChange={(next) => setLayer(next as Layer)}
          >
            <ToggleGroupItem value="page">Page</ToggleGroupItem>
            <ToggleGroupItem value="sheet">Sheet</ToggleGroupItem>
            <ToggleGroupItem value="dialog">Dialog</ToggleGroupItem>
            <ToggleGroupItem value="sidebar">Phone Sidebar</ToggleGroupItem>
          </ToggleGroup>
        </>
      }
      caption="The regions on a desktop and on a phone. The buttons open a sheet, a dialog, or the phone's sidebar over the page."
    >
      <div
        inert
        className="grid gap-4 @min-[40rem]:grid-cols-[minmax(0,1fr)_11rem]"
      >
        <figure className="flex min-w-0 flex-col gap-2">
          <Desktop layer={layer} />
          <figcaption className="text-xs text-muted-foreground">
            Desktop
          </figcaption>
        </figure>
        <figure className="flex flex-col gap-2">
          <Phone layer={layer} />
          <figcaption className="text-center text-xs text-muted-foreground">
            Phone
          </figcaption>
        </figure>
      </div>
    </Screen>
  )
}

export const screenSizesExamples = {
  "@intro": <ScreenSizesDiagram />,
}

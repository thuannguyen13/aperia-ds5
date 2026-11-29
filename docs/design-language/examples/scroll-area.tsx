import * as React from "react"
import { Badge, Button, ScrollArea, ScrollBar, Separator } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont, LiveOptions } from "../blocks"

// The Scroll Area page's live parts: the anatomy, each orientation in a small area with its bar held in view, and the
// pairs of its two rules.

const PARTS = [
  <AnatomyPart name="Viewport">
    The window that shows part of the content.
  </AnatomyPart>,
  <AnatomyPart name="Bar" optional>
    Shows where the window sits in the content. It appears while the pointer is
    over the area.
  </AnatomyPart>,
  <AnatomyPart name="Thumb">The draggable part of the bar.</AnatomyPart>,
]

const LINES = [
  "Merchant agreement",
  "Pricing schedule",
  "Risk review",
  "Underwriting notes",
  "Bank letter",
  "Processing statement",
  "Tax form",
  "Site inspection",
]

function Lines() {
  return (
    <div className="p-2">
      {LINES.map((line) => (
        <p key={line} className="py-1 text-sm">
          {line}
        </p>
      ))}
    </div>
  )
}

const BOX = "rounded-md ring-[0.5px] ring-border"

/** A side panel with a title, content, and buttons, scrolled a little so the picture shows what stays in place. */
function Panel({ wrapAll }: { wrapAll: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const viewport = ref.current?.querySelector(
      "[data-slot=scroll-area-viewport]"
    )
    if (viewport) viewport.scrollTop = 48
  }, [])
  const title = (
    <>
      <p className="px-3 py-2 text-sm font-medium">Service Details</p>
      <Separator />
    </>
  )
  const buttons = (
    <>
      <Separator />
      <div className="flex justify-end gap-2 p-3">
        <Button variant="outline" size="sm">
          Close
        </Button>
        <Button size="sm">Enable</Button>
      </div>
    </>
  )
  return (
    <div
      className={`flex h-60 w-56 flex-col overflow-hidden rounded-lg bg-card text-sm ring-[0.5px] ring-border`}
    >
      {wrapAll ? (
        <ScrollArea ref={ref} type="always" className="flex-1">
          {title}
          <Lines />
          {buttons}
        </ScrollArea>
      ) : (
        <>
          {title}
          <ScrollArea ref={ref} type="always" className="flex-1">
            <Lines />
          </ScrollArea>
          {buttons}
        </>
      )}
    </div>
  )
}

const CHIPS = ["Merchant", "Pricing", "Risk", "Underwriting", "Bank", "Tax"]

/** A row of fixed-width chips, so the cut falls where the picture needs it. No bar shows, as on a touch screen. */
function Row({ width }: { width: string }) {
  return (
    <ScrollArea className={`${width} ${BOX}`}>
      <div className="flex w-max gap-2 p-2">
        {CHIPS.map((chip) => (
          <Badge key={chip} variant="outline" className="w-24 justify-center">
            {chip}
          </Badge>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}

export const scrollAreaExamples = {
  Anatomy: (
    <Anatomy
      zoom={1}
      legend={PARTS}
      targets={{
        1: { selector: "[data-slot=scroll-area-viewport]", side: "left" },
        2: { selector: "[data-slot=scroll-area-scrollbar]", side: "right" },
        3: { selector: "[data-slot=scroll-area-thumb]", side: "right" },
      }}
    >
      <ScrollArea type="always" className={`h-28 w-48 ${BOX}`}>
        <Lines />
      </ScrollArea>
    </Anatomy>
  ),
  Orientations: (
    <LiveOptions
      items={{
        vertical: (
          <ScrollArea type="always" className={`h-20 w-40 ${BOX}`}>
            <Lines />
          </ScrollArea>
        ),
        horizontal: (
          <ScrollArea type="always" className={`w-40 ${BOX}`}>
            <div className="flex w-max gap-2 p-2 pb-4 whitespace-nowrap">
              {LINES.slice(0, 5).map((line) => (
                <Badge key={line} variant="outline">
                  {line}
                </Badge>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        ),
      }}
    />
  ),
  "Scroll only the middle of a panel": (
    <DoDont
      good={<Panel wrapAll={false} />}
      goodNote="The title and the buttons stay in place, and the content between them scrolls"
      bad={<Panel wrapAll />}
      badNote="The title scrolls out of view with the content, and the buttons wait at the end"
    />
  ),
  "Let the edge cut a sideways row": (
    <DoDont
      good={<Row width="w-64" />}
      goodNote="The third chip runs past the edge, so the row shows that more follows"
      bad={<Row width="w-[13.5rem]" />}
      badNote="Whole chips end at the edge, so nothing shows that more follows"
    />
  ),
}

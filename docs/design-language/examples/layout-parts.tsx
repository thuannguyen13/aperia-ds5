import {
  DirectionProvider,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  Slider,
} from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"

const panel = (text: string) => (
  <div className="flex h-full items-center justify-center p-2 text-xs text-muted-foreground">
    {text}
  </div>
)

function Split({
  orientation = "horizontal",
  handle = true,
  size = "h-20 w-48",
}: {
  orientation?: "horizontal" | "vertical"
  handle?: boolean
  size?: string
}) {
  return (
    <div className={size}>
      <ResizablePanelGroup
        orientation={orientation}
        className="rounded-lg border"
      >
        <ResizablePanel defaultSize={50} minSize={20}>
          {panel(orientation === "horizontal" ? "List" : "Table")}
        </ResizablePanel>
        <ResizableHandle withHandle={handle} />
        <ResizablePanel defaultSize={50} minSize={20}>
          {panel(orientation === "horizontal" ? "Record" : "Detail")}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}

const RESIZABLE_PARTS = [
  <AnatomyPart name="Group">
    The box that holds the panels and fills the space they share.
  </AnatomyPart>,
  <AnatomyPart name="Panel">
    One pane of content, with a starting size.
  </AnatomyPart>,
  <AnatomyPart name="Handle">
    The line between two panels that people drag.
  </AnatomyPart>,
]

export const resizableExamples = {
  Anatomy: (
    <Anatomy zoom={1.5} legend={RESIZABLE_PARTS}>
      <div className="h-28 w-80" data-anatomy="1" data-anatomy-side="top">
        <ResizablePanelGroup
          orientation="horizontal"
          className="rounded-lg border"
        >
          <ResizablePanel
            defaultSize={50}
            data-anatomy="2"
            data-anatomy-side="bottom"
          >
            {panel("List")}
          </ResizablePanel>
          <ResizableHandle
            withHandle
            data-anatomy="3"
            data-anatomy-side="bottom"
          />
          <ResizablePanel defaultSize={50}>{panel("Record")}</ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </Anatomy>
  ),
  Orientation: (
    <LiveOptions
      items={{
        horizontal: <Split />,
        vertical: <Split orientation="vertical" size="h-28 w-48" />,
      }}
    />
  ),
  Handle: (
    <LiveOptions
      items={{
        true: <Split />,
        false: <Split handle={false} />,
      }}
    />
  ),
  "Show a grip on every line people can drag": (
    <DoDont
      good={<Split size="h-28 w-64" />}
      bad={<Split handle={false} size="h-28 w-64" />}
      badNote="a bare line that looks like a divider"
    />
  ),
}

function Volume({ dir, page = true }: { dir: "ltr" | "rtl"; page?: boolean }) {
  return (
    <DirectionProvider dir={dir}>
      <div dir={page ? dir : undefined} className="flex w-56 flex-col gap-2">
        <p className="text-sm text-muted-foreground">Volume</p>
        <Slider defaultValue={[30]} />
      </div>
    </DirectionProvider>
  )
}

export const directionExamples = {
  Directions: (
    <LiveOptions
      items={{
        ltr: <Volume dir="ltr" />,
        rtl: <Volume dir="rtl" />,
      }}
    />
  ),
  "Set `dir` on the page as well as on the provider": (
    <DoDont
      good={<Volume dir="rtl" />}
      bad={<Volume dir="rtl" page={false} />}
      badNote="the slider runs from the right, and its label stays on the left"
    />
  ),
}

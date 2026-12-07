import { useState } from "react"
import { Badge, Button, Card, CardAction, CardContent, CardHeader, CardTitle, Tabs, TabsContent, TabsList, TabsTrigger } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont, LiveOptions } from "../blocks"
import { StateTable, forceState } from "../states"

// The Tabs page's live examples.

const PARTS = [
  <AnatomyPart name="List">The row that holds the tabs.</AnatomyPart>,
  <AnatomyPart name="Selected tab">
    The tab whose view shows. It stands out from the others.
  </AnatomyPart>,
  <AnatomyPart name="Tab">
    A label that names one view. Selecting it shows that view.
  </AnatomyPart>,
  <AnatomyPart name="View">The content of the selected tab.</AnatomyPart>,
]

/** One tab in a list, so a state table can force it. `selected` makes it the selected tab. */
function Tab({
  variant,
  selected,
  disabled,
  state,
}: {
  variant: "default" | "line"
  selected?: boolean
  disabled?: boolean
  state?: ReturnType<typeof forceState>
}) {
  return (
    <Tabs defaultValue={selected ? "notes" : "calls"}>
      <TabsList variant={variant}>
        <TabsTrigger value="notes" disabled={disabled} {...state}>
          Notes
        </TabsTrigger>
        <TabsTrigger value="calls">Calls</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}

/** A card with two views. `onTabs` puts Add Note on the tabs row, shown only with Notes; otherwise in the card's title row. */
function ViewAction({ onTabs }: { onTabs?: boolean }) {
  const [view, setView] = useState("notes")
  const add = <Button variant="outline">Add Note</Button>
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Activity</CardTitle>
        {!onTabs && <CardAction>{add}</CardAction>}
      </CardHeader>
      <CardContent>
        <Tabs value={view} onValueChange={setView}>
          <div className="flex items-center gap-2">
            <TabsList>
              <TabsTrigger value="notes">Notes</TabsTrigger>
              <TabsTrigger value="calls">Calls</TabsTrigger>
            </TabsList>
            {onTabs && view === "notes" && <div className="ml-auto">{add}</div>}
          </div>
          <TabsContent value="notes" className="pt-3 text-sm text-muted-foreground">
            Two notes this week.
          </TabsContent>
          <TabsContent value="calls" className="pt-3 text-sm text-muted-foreground">
            One call this week.
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

export const tabsExamples = {
  "Put a view's controls on the tabs": (
    <DoDont
      good={<ViewAction onTabs />}
      goodNote="Add Note ends the tabs row and shows only with Notes; select Calls to see it go."
      bad={<ViewAction />}
      badNote="Add Note sits in the card's title row, so it shows on Calls too."
    />
  ),
  Variants: (
    <LiveOptions
      items={{
        default: (
          <Tabs defaultValue="notes">
            <TabsList>
              <TabsTrigger value="notes">Notes</TabsTrigger>
              <TabsTrigger value="calls">Calls</TabsTrigger>
            </TabsList>
          </Tabs>
        ),
        line: (
          <Tabs defaultValue="unread">
            {/* The line list pads 3px around its tabs; a preview in a table cell starts at the cell's padding. */}
            <TabsList variant="line" className="-ml-[3px]">
              <TabsTrigger value="unread">Unread</TabsTrigger>
              <TabsTrigger value="all">All</TabsTrigger>
            </TabsList>
          </Tabs>
        ),
      }}
    />
  ),
  Orientations: (
    <LiveOptions
      items={{
        horizontal: (
          <Tabs defaultValue="summary">
            <TabsList>
              <TabsTrigger value="summary">Summary</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>
          </Tabs>
        ),
        vertical: (
          <Tabs defaultValue="profile" orientation="vertical">
            <TabsList>
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
            </TabsList>
          </Tabs>
        ),
      }}
    />
  ),
  Anatomy: (
    <Anatomy zoom={1.5} legend={PARTS}>
      <Tabs defaultValue="notes" className="w-64">
        <TabsList data-anatomy="1" data-anatomy-side="left">
          <TabsTrigger value="notes" data-anatomy="2" data-anatomy-side="top">
            Notes
          </TabsTrigger>
          <TabsTrigger value="calls" data-anatomy="3" data-anatomy-side="top">
            Calls
          </TabsTrigger>
        </TabsList>
        <TabsContent value="notes" data-anatomy="4" data-anatomy-side="bottom">
          <p className="text-muted-foreground">Sent the pricing proposal.</p>
        </TabsContent>
      </Tabs>
    </Anatomy>
  ),
  // The live states sit under Behavior's states table.
  "States and feedback": (
    <StateTable
      states={["Default", "Hover", "Focus", "Selected", "Disabled"]}
      rows={(["default", "line"] as const).map((variant) => ({
        label: variant,
        cells: [
          <Tab variant={variant} />,
          <Tab variant={variant} state={forceState("hover")} />,
          <Tab variant={variant} state={forceState("focus")} />,
          <Tab variant={variant} selected />,
          <Tab variant={variant} disabled />,
        ],
      }))}
      caption="The first tab of each list is the one in the state. Hover and Focus are drawn by the tab's own state styles."
    />
  ),
  "Keep what users need first outside the tabs": (
    <DoDont
      good={
        <div className="flex w-64 flex-col gap-3">
          <div className="flex items-center gap-2">
            <span className="font-medium">Northwind Payments</span>
            <Badge variant="outline">Proposal</Badge>
          </div>
          <Tabs defaultValue="notes">
            <TabsList>
              <TabsTrigger value="notes">Notes</TabsTrigger>
              <TabsTrigger value="calls">Calls</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      }
      goodNote="the status is in view on every tab"
      bad={
        <div className="flex w-64 flex-col gap-3">
          <span className="font-medium">Northwind Payments</span>
          <Tabs defaultValue="notes">
            <TabsList>
              <TabsTrigger value="notes">Notes</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      }
      badNote="the status sits in the Details tab"
    />
  ),
  "Use tabs for views users visit in any order": (
    <DoDont
      good={
        <Tabs defaultValue="notes">
          <TabsList>
            <TabsTrigger value="notes">Notes</TabsTrigger>
            <TabsTrigger value="calls">Calls</TabsTrigger>
          </TabsList>
        </Tabs>
      }
      bad={
        <Tabs defaultValue="1">
          <TabsList>
            <TabsTrigger value="1">Step 1</TabsTrigger>
            <TabsTrigger value="2">Step 2</TabsTrigger>
            <TabsTrigger value="3">Step 3</TabsTrigger>
          </TabsList>
        </Tabs>
      }
    />
  ),
  "Keep the set of tabs within one row": (
    <DoDont
      good={
        <Tabs defaultValue="notes">
          <TabsList>
            <TabsTrigger value="notes">Notes</TabsTrigger>
            <TabsTrigger value="calls">Calls</TabsTrigger>
            <TabsTrigger value="emails">Emails</TabsTrigger>
          </TabsList>
        </Tabs>
      }
      goodNote="three short tabs fit the row"
      bad={
        <div className="w-60 overflow-hidden">
          <Tabs defaultValue="touchpoints">
            <TabsList>
              <TabsTrigger value="touchpoints">Touchpoints</TabsTrigger>
              <TabsTrigger value="lines">Line Items</TabsTrigger>
              <TabsTrigger value="assets">Asset Requests</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      }
      badNote="the row runs past its container"
    />
  ),
}

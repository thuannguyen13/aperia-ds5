import { Separator } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont, LiveOptions } from "../blocks"

// The Separator page's live parts: the anatomy, each orientation, and the pairs of its two rules.

const PARTS = [
  <AnatomyPart name="Line">
    A thin line that divides the group above it from the group below.
  </AnatomyPart>,
]

const BOX = "w-56 rounded-lg bg-card text-sm ring-[0.5px] ring-border"

/** A box of two groups, each with its own padding, so a divider between them runs edge to edge. */
function Group({ lines }: { lines: string[] }) {
  return (
    <div className="flex flex-col gap-1 p-3">
      {lines.map((line, at) => (
        <span
          key={line}
          className={at > 0 ? "text-muted-foreground" : undefined}
        >
          {line}
        </span>
      ))}
    </div>
  )
}

const CONTACT = ["Dana Whitfield", "dana@northwind.example"]
const BILLING = ["Net 30", "Invoiced monthly"]

export const separatorExamples = {
  Anatomy: (
    <Anatomy zoom={1} legend={PARTS}>
      <div className="flex w-72 flex-col gap-3 text-sm">
        <span>Contact details</span>
        <Separator data-anatomy="1" />
        <span>Billing details</span>
      </div>
    </Anatomy>
  ),
  Orientations: (
    <LiveOptions
      items={{
        horizontal: (
          <div className="flex w-40 flex-col gap-2 text-sm">
            <span>Details</span>
            <Separator />
            <span>Notes</span>
          </div>
        ),
        vertical: (
          <div className="flex items-center gap-3 text-sm">
            <span>Northwind</span>
            <Separator orientation="vertical" />
            <span>Proposal</span>
            <Separator orientation="vertical" />
            <span>Dana</span>
          </div>
        ),
      }}
    />
  ),
  "Separate groups, not the lines of a group": (
    <DoDont
      good={
        <div className="flex w-56 flex-col gap-3 text-sm">
          <div className="flex flex-col gap-1">
            {CONTACT.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
          <Separator />
          <div className="flex flex-col gap-1">
            {BILLING.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
        </div>
      }
      goodNote="One divider sits between the contact lines and the billing lines"
      bad={
        <div className="flex w-56 flex-col gap-2 text-sm">
          <span>{CONTACT[0]}</span>
          <Separator />
          <span>{CONTACT[1]}</span>
          <Separator />
          <span>{BILLING[0]}</span>
          <Separator />
          <span>{BILLING[1]}</span>
        </div>
      }
      badNote="A divider under every line hides where one group ends"
    />
  ),
  "Put a divider only between two groups": (
    <DoDont
      good={
        <div className={BOX}>
          <Group lines={CONTACT} />
          <Separator />
          <Group lines={BILLING} />
        </div>
      }
      goodNote="The divider sits between two groups, with a group on each side"
      bad={
        <div className={BOX}>
          <Group lines={CONTACT} />
          <Separator />
          <Group lines={BILLING} />
          <Separator />
          <div className="h-9" />
        </div>
      }
      badNote="A divider with nothing after it, as when the next group is left out"
    />
  ),
}

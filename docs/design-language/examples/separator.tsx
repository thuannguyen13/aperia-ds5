import { Separator } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont, LiveOptions } from "../blocks"

const PARTS = [
  <AnatomyPart name="Line">
    A thin line that divides the group above it from the group below.
  </AnatomyPart>,
]

const facts = (
  <div className="flex h-5 items-center gap-3 text-sm">
    <span>Northwind Payments</span>
    <Separator orientation="vertical" />
    <span>Proposal</span>
    <Separator orientation="vertical" />
    <span>Dana Whitfield</span>
  </div>
)

export const separatorExamples = {
  Orientations: (
    <LiveOptions
      items={{
        horizontal: <Separator className="w-32" />,
        vertical: (
          <div className="flex h-8 items-center">
            <Separator orientation="vertical" />
          </div>
        ),
      }}
    />
  ),
  Anatomy: (
    <Anatomy zoom={1} legend={PARTS}>
      <div className="flex w-72 flex-col gap-3 text-sm">
        <span>Contact details</span>
        <Separator data-anatomy="1" />
        <span>Billing details</span>
      </div>
    </Anatomy>
  ),
  "Put a vertical divider in a flex row": (
    <DoDont
      good={facts}
      goodNote="The row gives the divider its height."
      bad={
        <div className="text-sm">
          Northwind Payments <Separator orientation="vertical" /> Proposal{" "}
          <Separator orientation="vertical" /> Dana Whitfield
        </div>
      }
      badNote="In a line of text the divider has no height and does not show."
    />
  ),
}

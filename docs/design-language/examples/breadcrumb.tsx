import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont } from "../blocks"
import { StateTable, forceState } from "../states"

// The Breadcrumb page's live examples.

const PARTS = [
  <AnatomyPart name="Crumb">
    One level of the trail. Every crumb but the last is a link.
  </AnatomyPart>,
  <AnatomyPart name="Separator">A chevron between two crumbs.</AnatomyPart>,
  <AnatomyPart name="Current page">
    The last crumb. It names the page and is not a link.
  </AnatomyPart>,
]

function Trail({ linked = false }: { linked?: boolean }) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Reports</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Deposits</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          {linked ? (
            <BreadcrumbLink href="#">Northwind Payments</BreadcrumbLink>
          ) : (
            <BreadcrumbPage>Northwind Payments</BreadcrumbPage>
          )}
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

/** A trail with a crumb too long for its room, in a box too narrow for all of it. */
function Cut() {
  return (
    <div className="w-44 min-w-44">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Prospects</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Northwind Payments International</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  )
}

function Crumb({
  state,
  current,
}: {
  state?: ReturnType<typeof forceState>
  current?: boolean
}) {
  return (
    <Breadcrumb className="min-w-20">
      <BreadcrumbList>
        <BreadcrumbItem>
          {current ? (
            <BreadcrumbPage>Prospects</BreadcrumbPage>
          ) : (
            <BreadcrumbLink href="#" {...state}>
              Prospects
            </BreadcrumbLink>
          )}
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export const breadcrumbExamples = {
  Anatomy: (
    <Anatomy zoom={1.5} legend={PARTS}>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem data-anatomy="1" data-anatomy-side="top">
            <BreadcrumbLink href="#">Reports</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator data-anatomy="2" data-anatomy-side="top" />
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Deposits</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem data-anatomy="3" data-anatomy-side="bottom">
            <BreadcrumbPage>Northwind Payments</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </Anatomy>
  ),
  // The live states sit under Behavior's states table.
  "States and feedback": (
    <StateTable
      states={["Link crumb", "Link crumb, hovered", "Current page", "Cut"]}
      rows={[
        {
          cells: [
            <Crumb />,
            <Crumb state={forceState("hover")} />,
            <Crumb current />,
            <Cut />,
          ],
        },
      ]}
      caption="Hover is drawn by the crumb's own hover style. The Cut trail sits in a box too narrow for its last crumb."
    />
  ),
  "End the trail with the current page, not a link": (
    <DoDont
      good={<Trail />}
      goodNote="the last crumb is plain text, so it names the page and goes nowhere"
      bad={<Trail linked />}
      badNote="the last crumb links to its own page, so it offers a place to go that is already here"
    />
  ),
}

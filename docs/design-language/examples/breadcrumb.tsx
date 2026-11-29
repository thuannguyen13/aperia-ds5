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
  "End the trail with the current page, not a link": (
    <DoDont
      good={<Trail />}
      goodNote="the last crumb is plain text"
      bad={<Trail linked />}
      badNote="the last crumb links to its own page"
    />
  ),
}

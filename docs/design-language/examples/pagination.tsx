import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont, LiveOptions } from "../blocks"

// The Pagination page's live examples.

const PARTS = [
  <AnatomyPart name="Previous">
    A link to the page before. On a phone it shows only its arrow.
  </AnatomyPart>,
  <AnatomyPart name="Page number">A link to one page.</AnatomyPart>,
  <AnatomyPart name="Current page">
    The page that shows. It is marked.
  </AnatomyPart>,
  <AnatomyPart name="Ellipsis" optional>
    Stands for pages left out of the row.
  </AnatomyPart>,
  <AnatomyPart name="Next">
    A link to the page after. On a phone it shows only its arrow.
  </AnatomyPart>,
]

type Size = "xs" | "sm" | "default" | "lg"

/** A text link of a size, drawn as Next is. */
const Text = (size: Size) => (
  <Pagination className="mx-0 w-auto">
    <PaginationContent>
      <PaginationItem>
        <PaginationLink href="#" size={size} isActive>
          Next
        </PaginationLink>
      </PaginationItem>
    </PaginationContent>
  </Pagination>
)

/** A page number link of an icon size. */
const PageNumber = (size: "icon-xs" | "icon-sm" | "icon" | "icon-lg") => (
  <Pagination className="mx-0 w-auto">
    <PaginationContent>
      <PaginationItem>
        <PaginationLink href="#" size={size} isActive>
          2
        </PaginationLink>
      </PaginationItem>
    </PaginationContent>
  </Pagination>
)

function Row({ marked = true }: { marked?: boolean }) {
  return (
    <Pagination className="mx-0 w-auto">
      <PaginationContent>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive={marked}>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">3</PaginationLink>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

export const paginationExamples = {
  Sizes: (
    <LiveOptions
      items={{
        xs: Text("xs"),
        sm: Text("sm"),
        default: Text("default"),
        lg: Text("lg"),
        "icon-xs": PageNumber("icon-xs"),
        "icon-sm": PageNumber("icon-sm"),
        icon: PageNumber("icon"),
        "icon-lg": PageNumber("icon-lg"),
      }}
    />
  ),
  Anatomy: (
    <Anatomy zoom={1.5} legend={PARTS}>
      <Pagination className="mx-0 w-auto">
        <PaginationContent>
          <PaginationItem data-anatomy="1" data-anatomy-side="top">
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem data-anatomy="2" data-anatomy-side="bottom">
            <PaginationLink href="#">1</PaginationLink>
          </PaginationItem>
          <PaginationItem data-anatomy="3" data-anatomy-side="top">
            <PaginationLink href="#" isActive>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem data-anatomy="4" data-anatomy-side="bottom">
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem data-anatomy="5" data-anatomy-side="top">
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </Anatomy>
  ),
  "Mark the current page's link": (
    <DoDont
      good={<Row />}
      goodNote="page 2 is marked, so people see where they are"
      bad={<Row marked={false} />}
      badNote="every page number looks the same"
    />
  ),
}

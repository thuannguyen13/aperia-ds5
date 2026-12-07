import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"
import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawing of the Page Layout page: a schematic of a pane that holds a page, drawn from tokens, with no
// components and no content. It shows only what Page Layout defines: the pane header, the page column centered in the
// pane, the page header first, a section across the column, and a 9/3 split on the 12-column grid, with the gaps
// between them. What fills each region is the app's, so a region carries only its name. The page is in the
// shared-rules form (converted-pages.json), so the part list lives here, not in page-layout.md.
//
// The drawing is a scaled picture, never `page-lg` wide, so it cannot use the split's real query on the page column
// (`@min-page-lg`). It switches at its own width instead, which stands for that query: side by side on a wide docs page,
// stacked on a phone, as a split does in a narrow page column. The gaps are the page column's own: `gap-5` between
// sections, `gap-4` between a split's columns. The page column is tinted, with the 12-column grid behind the sections,
// so the gaps and the columns show between the regions; the column runs on under its last section, as it fills the
// pane. Dark takes a stronger tint, since `primary` at 5% does not show on the Dark page.

/** A region of the page: a plain box with its name, and the columns it spans when there is room to say so. */
function Region({
  name,
  span,
  className,
  ...props
}: ComponentProps<"div"> & { name: string; span?: string }) {
  return (
    <div
      className={cn(
        "relative flex min-w-0 flex-col items-center justify-center gap-0.5 rounded-md bg-card px-2 text-center text-xs ring-[0.5px] ring-border",
        className
      )}
      {...props}
    >
      <span className="font-medium text-foreground">{name}</span>
      {span && (
        <span className="hidden text-muted-foreground @min-[36rem]:block">
          {span}
        </span>
      )}
    </div>
  )
}

/** The pane, its pane header, and the page column with its sections. */
function PageSchematic() {
  return (
    <div className="@container w-[44rem] max-w-full">
      <div className="flex flex-col overflow-hidden rounded-xl bg-background shadow-sm ring-[0.5px] ring-border">
        <div
          data-pane-header
          className="flex h-10 shrink-0 items-center border-b px-4 text-xs font-medium text-muted-foreground"
        >
          Pane header
        </div>
        <div className="px-3 py-5 @min-[36rem]:px-14">
          <div
            data-page-column
            className="relative flex flex-col gap-5 rounded-sm bg-primary/5 pb-6 outline-1 outline-primary/30 outline-dashed dark:bg-primary/15 dark:outline-primary/60"
          >
            {/* The 12-column grid, behind the sections. It shows only while the split is side by side. */}
            <div
              aria-hidden
              className="absolute inset-0 hidden grid-cols-12 gap-4 @min-[36rem]:grid"
            >
              {Array.from({ length: 12 }, (_, index) => (
                <span
                  key={index}
                  className="bg-primary/10 dark:bg-primary/20"
                />
              ))}
            </div>
            <Region data-page-header name="Page header" className="h-14" />
            <Region data-section name="Section" className="h-12" />
            <div className="relative grid grid-cols-[minmax(0,1fr)] items-start gap-4 @min-[36rem]:grid-cols-12">
              <Region
                data-main
                name="Main column"
                span="9 of 12 columns"
                className="h-32 @min-[36rem]:col-span-9"
              />
              <Region
                data-side
                name="Side column"
                span="3 of 12 columns"
                className="h-16 @min-[36rem]:col-span-3"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/** The page's parts, numbered like the drawing's markers. */
const PARTS = [
  <AnatomyPart name="Pane header">
    The bar at the top of the pane, with the breadcrumb that shows where the
    page sits.
  </AnatomyPart>,
  <AnatomyPart name="Page column">
    The area under the pane header that scrolls. It is centered in the pane and
    holds the page's sections, with the same gap between each pair.
  </AnatomyPart>,
  <AnatomyPart name="Page header">
    The first section of every page, with the page's title.
  </AnatomyPart>,
  <AnatomyPart name="Section" optional>
    A section across the whole page column. The app fills it as its page needs.
  </AnatomyPart>,
  <AnatomyPart name="Main column" optional>
    The wider column of a split, such as 9 of the page column's 12 columns in a
    9/3.
  </AnatomyPart>,
  <AnatomyPart name="Side column" optional>
    The narrower column of a split. In a narrow page column, it stacks under the
    main column.
  </AnatomyPart>,
]

export const pageLayoutAnatomy = (
  <Anatomy
    legend={PARTS}
    targets={{
      1: { selector: "[data-pane-header]", side: "top", align: "start" },
      2: { selector: "[data-page-column]", side: "bottom", align: "start" },
      3: { selector: "[data-page-header]", side: "left" },
      4: { selector: "[data-section]", side: "left" },
      5: { selector: "[data-main]", side: "left" },
      6: { selector: "[data-side]", side: "right" },
    }}
  >
    <PageSchematic />
  </Anatomy>
)

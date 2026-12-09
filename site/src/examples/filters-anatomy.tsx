import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawing of the Filters page: advanced filters with the Filter button's popover open, in its own framed
// story (filters-anatomy.stories.tsx) because the popover renders outside an inline drawing. Each part is marked in the
// order of the part list in filters.md.

const POPOVER = "[data-slot=popover-content]"
// The second row: the first row's markers would sit over the title, so these point at the row below it.
const ROW = `${POPOVER} [role=group] ~ [role=group]`

export const filtersAnatomy = (
  <Anatomy
    readingOrder={false}
    readingOrderReason="The parts are numbered along one filter row, then the popover's footer."
    legend={[
      <AnatomyPart name="Filter button">
        The button in the toolbar that opens the popover.
      </AnatomyPart>,
      <AnatomyPart name="Count" optional>
        A badge on the Filter button with the number of filters that are on.
      </AnatomyPart>,
      <AnatomyPart name="Filters">
        The popover's title, above the rows.
      </AnatomyPart>,
      <AnatomyPart name="Column">
        The first select in a row. It names the column that the filter is on.
      </AnatomyPart>,
      <AnatomyPart name="Operator">
        A select that names how the column is compared, such as is or contains.
      </AnatomyPart>,
      <AnatomyPart name="Value">
        What the column is compared to, as a field to type in or a list of
        choices.
      </AnatomyPart>,
      <AnatomyPart name="Remove Filter">
        The × icon button that ends a row. It removes that row.
      </AnatomyPart>,
      <AnatomyPart name="Add Filter">
        A button at the bottom left of the popover that adds an empty row.
      </AnatomyPart>,
      <AnatomyPart name="Clear All">
        A button at the bottom right of the popover that clears every filter.
      </AnatomyPart>,
    ]}
    story="design-language-examples-anatomy-filters--filters"
    title="Advanced filters with the Filter popover open"
    panel
    width={672}
    height={280}
    targets={{
      1: {
        selector: "button[aria-haspopup=dialog]",
        side: "top",
        align: "start",
      },
      2: { selector: "button[aria-haspopup=dialog] > span", side: "top" },
      3: { selector: `${POPOVER} > div:first-child > p`, side: "right" },
      4: { selector: `${ROW} [aria-label=Column]`, side: "bottom" },
      5: { selector: `${ROW} [aria-label$=" operator"]`, side: "bottom" },
      6: { selector: `${ROW} > :nth-child(3)`, side: "bottom" },
      7: {
        selector: `${POPOVER} button[aria-label^="Remove"][aria-label$="filter"]`,
        side: "right",
      },
      8: { selector: `${POPOVER} > div:last-child > button`, side: "bottom" },
      9: {
        selector: `${POPOVER} > div:last-child > div button`,
        side: "bottom",
      },
    }}
  />
)

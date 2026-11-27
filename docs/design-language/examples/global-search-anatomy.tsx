import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawing of the Global Search page: the search dialog open and alone, in its own framed story
// (global-search-anatomy.stories.tsx) because the dialog renders outside an inline drawing. The page is in the
// shared-rules form (converted-pages.json), so the part list lives here, not in global-search.md.

const DIALOG = "[data-slot=dialog-content]"

/** The page's parts, numbered like the drawing's markers. */
const PARTS = [
  <AnatomyPart name="Search field">
    A text field at the top of the dialog, with a search icon at its start and a
    placeholder that names what it searches, such as "Search prospects,
    contacts, and opportunities".
  </AnatomyPart>,
  <AnatomyPart name="Kind heading">
    A small muted title above each group of results, such as "Prospects", that
    names the kind of record the group holds.
  </AnatomyPart>,
  <AnatomyPart name="Result">
    One row for one record, with the record's picture, its name with the
    matching part in bold, and a line of detail in muted text.
  </AnatomyPart>,
  <AnatomyPart name="Key hint" optional>
    A line at the foot of the dialog that reads ↑ ↓ Move, ↵ Open, ⌘↵ Open in New
    Tab, and Esc Close. It is hidden on a phone.
  </AnatomyPart>,
]

export const globalSearchAnatomy = (
  <Anatomy
    legend={PARTS}
    story="design-language-examples-anatomy-global-search--global-search"
    title="Global search open"
    panel
    raised
    width={720}
    height={375}
    targets={{
      1: {
        selector: `${DIALOG} [data-slot=command-input-wrapper]`,
        side: "left",
      },
      2: { selector: `${DIALOG} [cmdk-group-heading]`, side: "right" },
      3: { selector: `${DIALOG} [data-slot=command-item]`, side: "left" },
      4: { selector: `${DIALOG} [data-anatomy="4"]`, side: "right" },
    }}
  />
)

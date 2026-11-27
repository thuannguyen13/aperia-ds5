import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawing of the Surfaces and Elevation page: a Details card on the page with the Edit button's menu open,
// in its own framed story (surfaces-and-elevation-anatomy.stories.tsx) because the menu renders outside an inline
// drawing. The page is in the shared-rules form (converted-pages.json), so the part list lives here, numbered like the
// drawing's markers.

const PARTS = [
  <AnatomyPart name="Page">
    The fill under the whole screen. The page column, the pane header, and the
    list toolbar sit on it.
  </AnatomyPart>,
  <AnatomyPart name="Card">
    A box with its own fill, border, and shadow that holds a group of items. It
    sits on the page or in a panel.
  </AnatomyPart>,
  <AnatomyPart name="Control">
    A part that people operate, such as a field. It sits on the page, in a card,
    or in a panel.
  </AnatomyPart>,
  <AnatomyPart name="Panel" optional>
    A menu, popover, dialog, or sheet that opens above every other layer.
  </AnatomyPart>,
]

export const surfacesAndElevationAnatomy = (
  <Anatomy
    story="design-language-examples-anatomy-surfaces-and-elevation--surfaces-and-elevation"
    title="A Details card on the page with its Edit menu open"
    width={640}
    height={200}
    legend={PARTS}
    targets={{
      1: { selector: "[data-layers-page]", side: "top", align: "start" },
      2: { selector: "[data-slot=card]", side: "left" },
      3: { selector: "[data-slot=input]", side: "bottom" },
      4: { selector: "[data-slot=dropdown-menu-content]", side: "right" },
    }}
  />
)

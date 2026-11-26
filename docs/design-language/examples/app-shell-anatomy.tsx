import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawing of the App Shell page: a shell with a sidebar and a top bar, with its legend. The page is in the
// shared-rules form (converted-pages.json), so the part list lives here, not in app-shell.md.

const PARTS = [
  <AnatomyPart name="Sidebar" optional>
    The panel down the left edge, in the sidebar color, with the app's
    navigation.
  </AnatomyPart>,
  <AnatomyPart name="Top bar" optional>
    The bar across the top of the shell. It holds the app's navigation when the
    shell has no sidebar, and controls for every page beside one.
  </AnatomyPart>,
  <AnatomyPart name="Main content">
    The area beside the sidebar and under the top bar. It holds one pane, or
    several side by side.
  </AnatomyPart>,
  <AnatomyPart name="Pane">
    A rounded panel in main content, on the page background, that holds one
    view, such as a page.
  </AnatomyPart>,
]

export const appShellAnatomy = (
  <Anatomy
    story="design-language-examples-anatomy--app-shell"
    title="An app shell with a sidebar and a top bar"
    width={800}
    height={520}
    legend={PARTS}
    targets={{
      1: { selector: "[data-slot=sidebar-inner]", side: "left" },
      2: { selector: "[data-slot=top-bar]", side: "top" },
      3: { selector: "[data-slot=app-main-content]", side: "bottom" },
      4: { selector: "[data-slot=app-pane]", side: "right" },
    }}
  />
)

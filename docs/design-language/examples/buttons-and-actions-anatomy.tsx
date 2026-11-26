import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawing of the Buttons and Actions page: a record's page with its actions and a card with its Add, the
// More actions menu open. It is drawn in its own frame (buttons-and-actions-anatomy.stories.tsx) because the menu
// renders in a portal. The page is in the shared-rules form (converted-pages.json), so the part list lives here, not in
// buttons-and-actions.md.

const LINE = "[data-slot=page-header] > div"

/** The page's parts, numbered like the drawing's markers. */
const PARTS = [
  <AnatomyPart name="Primary action" optional>
    The solid button at the end of the page's actions in the page header, such
    as Send Proposal. It is the one action that the page exists for.
  </AnatomyPart>,
  <AnatomyPart name="Record action" optional>
    An outline button after the page's actions that works on the whole record,
    such as Edit or Send Email.
  </AnatomyPart>,
  <AnatomyPart name="More actions button" optional>
    An outline icon button with three dots that opens a menu of the record
    actions that do not show as buttons.
  </AnatomyPart>,
  <AnatomyPart name="More actions menu" optional>
    The folded record actions, such as Mark as Won, Close as Lost, and Delete,
    in the same order as the buttons, with a divider before the destructive
    ones.
  </AnatomyPart>,
  <AnatomyPart name="Add" optional>
    An outline button at the right end of a card's header, such as Add Task,
    that adds a record to the card's list.
  </AnatomyPart>,
  <AnatomyPart name="Row action" optional>
    A ghost icon button at the end of a row, such as a task's Edit pencil or a
    table row's More actions button.
  </AnatomyPart>,
]

export const buttonsAndActionsAnatomy = (
  <Anatomy
    legend={PARTS}
    story="design-language-examples-anatomy-buttons-and-actions--record"
    title="A record's page with its actions and a card with its Add, the More actions menu open"
    width={1024}
    height={316}
    targets={{
      1: { selector: `${LINE} > :nth-child(2) button`, side: "top" },
      2: {
        selector: `${LINE} > :nth-child(3) button:not([aria-label])`,
        side: "top",
      },
      3: { selector: 'button[aria-label="More actions"]', side: "top" },
      4: { selector: "[data-slot=dropdown-menu-content]", side: "left" },
      5: { selector: "[data-slot=card-header] button", side: "left" },
      6: {
        selector: "[data-slot=card] li:first-child > button:last-child",
        side: "right",
      },
    }}
  />
)

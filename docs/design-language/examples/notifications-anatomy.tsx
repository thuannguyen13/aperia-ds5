import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawing of the Notifications page: the Notifications entry with its panel open, alone, in its own
// framed story (notifications-anatomy.stories.tsx) because the panel renders outside an inline drawing. The page is in
// the shared-rules form (converted-pages.json), so the part list lives here, not in notifications.md.

const PANEL = "[data-slot=popover-content]"
// The first notification: the one that shows a person's picture.
const NOTE = `${PANEL} [data-slot=tabs-content] [data-slot=item]:first-child`

// The second and third notifications: the time and the dot are marked there, so the markers sit apart.
const SECOND = `${PANEL} [data-slot=tabs-content] [data-slot=item]:nth-child(2)`
const THIRD = `${PANEL} [data-slot=tabs-content] [data-slot=item]:nth-child(3)`

/** The page's parts, numbered like the drawing's markers. */
const PARTS = [
  <AnatomyPart name="Notifications entry">
    A button in the sidebar that opens the panel, with the unread count in a red
    badge.
  </AnatomyPart>,
  <AnatomyPart name="Panel">
    A popover beside the sidebar that holds the header row and the list of
    notifications.
  </AnatomyPart>,
  <AnatomyPart name="Tabs">
    Two tabs at the start of the header row, Unread with its count, then All.
  </AnatomyPart>,
  <AnatomyPart name="Mark All as Read">
    A button at the end of the header row that marks every notification read.
  </AnatomyPart>,
  <AnatomyPart name="Notification Settings">
    An icon button at the end of the header row that opens the settings.
  </AnatomyPart>,
  <AnatomyPart name="Picture">
    The avatar of the person who made the change, or a bell for a notice from
    the app.
  </AnatomyPart>,
  <AnatomyPart name="Sentence">
    A line that says what changed, with the person and the record's name
    emphasized.
  </AnatomyPart>,
  <AnatomyPart name="Time">
    A line under the sentence that says how long ago the change happened, such
    as "3d ago".
  </AnatomyPart>,
  <AnatomyPart name="Unread dot" optional>
    A small red dot at the end of a notification that is unread.
  </AnatomyPart>,
]

export const notificationsAnatomy = (
  <Anatomy
    legend={PARTS}
    story="design-language-examples-anatomy-notifications--notifications"
    title="The Notifications entry with its panel open"
    panel
    raised
    width={640}
    height={320}
    targets={{
      1: { selector: 'button[aria-label^="Notifications"]', side: "left" },
      2: { selector: `${PANEL} > div`, side: "right", align: "start" },
      3: { selector: `${PANEL} [role=tablist]`, side: "top", align: "start" },
      4: { selector: `${PANEL} button:not([role=tab])`, side: "top" },
      5: {
        selector: `${PANEL} button[aria-label="Notification Settings"]`,
        side: "top",
      },
      6: { selector: `${NOTE} [data-slot=item-media]`, side: "left" },
      7: {
        selector: `${NOTE} [data-slot=item-content] > span:first-child`,
        side: "right",
      },
      8: {
        selector: `${SECOND} [data-slot=item-content] > span:last-child`,
        side: "right",
      },
      9: { selector: `${THIRD} [aria-label=Unread]`, side: "right" },
    }}
  />
)

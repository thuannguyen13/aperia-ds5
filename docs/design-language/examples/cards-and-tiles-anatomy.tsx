import { PlusIcon } from "lucide-react"
import { Button, CardContent } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StatTile, TitledCard } from "../recipes"
import { TaskTable } from "./shared"

// The Anatomy drawing of the Cards and Tiles page: the top of a record's page, a row of tiles with a main column of
// cards under it and a side column beside, with its legend. Each part is marked in the order of PARTS.

const CONTACTS = ["Dana Whitfield", "Marcus Lee", "Priya Raman"]

function CardsAndTiles() {
  return (
    <div className="flex w-[46rem] max-w-full flex-col gap-5">
      <div data-tiles className="grid gap-4 sm:grid-cols-3">
        <StatTile label="Open Tasks" value="12" hint="3 due this week" />
        <StatTile label="Overdue Tasks" value="3" hint="Oldest was due 11/02" />
        <StatTile label="Won This Quarter" value="$1,840,000" />
      </div>
      <div className="grid gap-4 sm:grid-cols-[3fr_1fr]">
        <TitledCard
          title="Tasks"
          figure="3"
          action={
            <Button variant="outline">
              <PlusIcon />
              Add
            </Button>
          }
        >
          <TaskTable />
        </TitledCard>
        <div data-side className="flex flex-col gap-4">
          <TitledCard title="Contacts">
            <CardContent className="flex flex-col gap-2 pb-4">
              {CONTACTS.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </CardContent>
          </TitledCard>
        </div>
      </div>
    </div>
  )
}

const FIRST = "[data-tiles] > div:first-child"

/** The page's parts, numbered like the drawing's markers. */
const PARTS = [
  <AnatomyPart name="Tile">A box that shows one number.</AnatomyPart>,
  <AnatomyPart name="Label">
    Small muted text above the number that says what it counts, such as "Overdue
    Tasks".
  </AnatomyPart>,
  <AnatomyPart name="Number">The tile's figure.</AnatomyPart>,
  <AnatomyPart name="Hint" optional>
    A line of muted text under the number that says what it means, such as "Up
    8% on last quarter".
  </AnatomyPart>,
  <AnatomyPart name="Card">
    A box that groups related content under a title, such as Tasks.
  </AnatomyPart>,
  <AnatomyPart name="Card header">
    The row at the top of a card, with its title, and optionally a count and an
    action such as Add.
  </AnatomyPart>,
  <AnatomyPart name="Card content">
    What the card holds under its header, such as a table, a list, fields, or a
    chart.
  </AnatomyPart>,
  <AnatomyPart name="Side column" optional>
    A narrow column of cards beside the main column, with related records and
    people.
  </AnatomyPart>,
]

export const cardsAndTilesAnatomy = (
  <Anatomy
    legend={PARTS}
    targets={{
      1: { selector: FIRST, side: "top" },
      2: { selector: `${FIRST} > span:nth-child(1)`, side: "left" },
      3: { selector: `${FIRST} > span:nth-child(2)`, side: "left" },
      4: { selector: `${FIRST} > span:nth-child(3)`, side: "left" },
      5: {
        selector: "[data-slot=card]:not([data-side] *)",
        side: "bottom",
      },
      6: {
        selector: "[data-slot=card]:not([data-side] *) [data-slot=card-header]",
        side: "left",
      },
      7: {
        selector:
          "[data-slot=card]:not([data-side] *) [data-slot=table-container]",
        side: "left",
      },
      8: { selector: "[data-side]", side: "right" },
    }}
  >
    <CardsAndTiles />
  </Anatomy>
)

import { CardContent } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DetailRow, DetailSection, EmptyValue, TitledCard } from "../recipes"

// The Anatomy drawing of the Details pattern page: a details card with two blocks of detail rows, with its legend. Each
// part is marked in the order of PARTS.

function DetailsDrawing() {
  return (
    <div className="w-[28rem] max-w-full text-sm">
      <TitledCard title="Prospect">
        <CardContent className="flex flex-col gap-4 pb-4">
          <DetailSection title="Details">
            <DetailRow label="Company">Northwind Payments</DetailRow>
            <DetailRow label="Owner">Dana Whitfield</DetailRow>
            <DetailRow label="Phone">
              <a
                href="tel:2145550142"
                className="whitespace-nowrap text-link hover:underline"
              >
                (214) 555-0142
              </a>
            </DetailRow>
            <DetailRow label="Website">
              <EmptyValue />
            </DetailRow>
          </DetailSection>
          <DetailSection title="Billing">
            <DetailRow label="Plan">Growth</DetailRow>
            <DetailRow label="Last Contacted">11/18/2026</DetailRow>
          </DetailSection>
        </CardContent>
      </TitledCard>
    </div>
  )
}

/** The details card's parts, numbered like the drawing's markers. A row's label and value repeat in every row. */
const PARTS = [
  <AnatomyPart name="Card">The box that holds the details.</AnatomyPart>,
  <AnatomyPart name="Card title">
    The heading in the card's header, such as Prospect.
  </AnatomyPart>,
  <AnatomyPart name="Block heading" optional>
    A short heading over one block of rows, such as Details or Billing.
  </AnatomyPart>,
  <AnatomyPart name="Detail row">
    One fact, with its label and its value side by side.
  </AnatomyPart>,
  <AnatomyPart name="Label">
    Muted text that names the fact, such as Owner.
  </AnatomyPart>,
  <AnatomyPart name="Value">
    The fact, in the body color. A phone number, email, or website is a link.
  </AnatomyPart>,
  <AnatomyPart name="Empty value" optional>
    A muted em dash that stands where a value is missing.
  </AnatomyPart>,
]

export const detailsAnatomy = (
  <Anatomy
    legend={PARTS}
    targets={{
      1: { selector: '[data-slot="card"]', side: "right", align: "start" },
      2: { selector: '[data-slot="card-title"]', side: "top" },
      3: { selector: "section:nth-of-type(1) h3", side: "left" },
      4: {
        selector: "section:nth-of-type(1) dl > div:nth-child(2)",
        side: "right",
      },
      5: {
        selector: "section:nth-of-type(1) dl > div:nth-child(2) dt",
        side: "left",
      },
      6: {
        selector: "section:nth-of-type(1) dl > div:nth-child(3) dd a",
        side: "right",
      },
      7: {
        selector: "section:nth-of-type(1) dl > div:nth-child(4) dd span",
        side: "right",
      },
    }}
  >
    <DetailsDrawing />
  </Anatomy>
)

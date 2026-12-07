import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { LiveOptions } from "../blocks"
import { StateCards } from "../states"

// The Accordion page's live examples.

const PARTS = [
  <AnatomyPart name="Section">
    One heading with its content. A divider separates it from the next.
  </AnatomyPart>,
  <AnatomyPart name="Heading">
    The line that names the section. Selecting it opens the section.
  </AnatomyPart>,
  <AnatomyPart name="Chevron">Shows whether the section is open.</AnatomyPart>,
  <AnatomyPart name="Content">
    What the section holds. It shows only while the section is open.
  </AnatomyPart>,
]

const SMALL = "w-56"

export const accordionExamples = {
  Types: (
    <LiveOptions
      items={{
        single: (
          <div className="skip-toc">
            <Accordion type="single" defaultValue="a" className={SMALL}>
              <AccordionItem value="a">
                <AccordionTrigger>When do deposits arrive?</AccordionTrigger>
                <AccordionContent>The next business day.</AccordionContent>
              </AccordionItem>
              <AccordionItem value="b">
                <AccordionTrigger>How are fees charged?</AccordionTrigger>
                <AccordionContent>From each deposit.</AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        ),
        multiple: (
          <div className="skip-toc">
            <Accordion
              type="multiple"
              defaultValue={["a", "b"]}
              className={SMALL}
            >
              <AccordionItem value="a">
                <AccordionTrigger>Pricing Objection</AccordionTrigger>
                <AccordionContent>Ask about volume first.</AccordionContent>
              </AccordionItem>
              <AccordionItem value="b">
                <AccordionTrigger>Contract Renewal</AccordionTrigger>
                <AccordionContent>Offer a 12 month term.</AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        ),
      }}
    />
  ),
  Anatomy: (
    <Anatomy
      zoom={1.25}
      legend={PARTS}
      targets={{
        3: { selector: "[data-slot=accordion-trigger-icon]", side: "right" },
      }}
    >
      <Accordion type="single" defaultValue="a" className="w-72">
        <AccordionItem value="a" data-anatomy="1" data-anatomy-side="left">
          <AccordionTrigger
            data-anatomy="2"
            data-anatomy-side="top"
            data-anatomy-align="start"
          >
            Refund Policy
          </AccordionTrigger>
          <AccordionContent data-anatomy="4" data-anatomy-side="right">
            Refunds post within five business days.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>Chargeback Window</AccordionTrigger>
          <AccordionContent>120 days.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </Anatomy>
  ),
  "States and feedback": (
    <StateCards
      items={[
        {
          label: "Closed",
          node: (
            <Accordion type="single" className={SMALL}>
              <AccordionItem value="a">
                <AccordionTrigger>Refund Policy</AccordionTrigger>
                <AccordionContent>Five business days.</AccordionContent>
              </AccordionItem>
            </Accordion>
          ),
        },
        {
          label: "Open",
          node: (
            <Accordion type="single" defaultValue="a" className={SMALL}>
              <AccordionItem value="a">
                <AccordionTrigger>Refund Policy</AccordionTrigger>
                <AccordionContent>Five business days.</AccordionContent>
              </AccordionItem>
            </Accordion>
          ),
        },
        {
          label: "Disabled",
          node: (
            <Accordion type="single" className={SMALL}>
              <AccordionItem value="a" disabled>
                <AccordionTrigger>Refund Policy</AccordionTrigger>
                <AccordionContent>Five business days.</AccordionContent>
              </AccordionItem>
            </Accordion>
          ),
        },
      ]}
    />
  ),
}

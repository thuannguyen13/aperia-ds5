import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "./accordion"

const meta: Meta<typeof Accordion> = {
  title: "Components/Containment/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  // Radix's props, described here because the root's type is a union.
  argTypes: {
    type: {
      control: false,
      description:
        '`"single"` opens one item at a time, and `"multiple"` opens any number.',
      table: { type: { summary: '"single" | "multiple"' } },
    },
    collapsible: {
      control: false,
      description: 'With `type="single"`, whether the open item can be closed.',
      table: { type: { summary: "boolean" }, defaultValue: { summary: "false" } },
    },
    defaultValue: {
      control: false,
      description:
        "The `value` of the item that starts open, or an array of them with `type=\"multiple\"`.",
      table: { type: { summary: "string | string[]" } },
    },
  },
}

export default meta
type Story = StoryObj<typeof Accordion>

/** One item open at a time, and the open one can be closed again. */
export const Default: Story = {
  render: () => (
    <Accordion type="single" collapsible className="w-[min(28rem,85vw)]">
      <AccordionItem value="statements">
        <AccordionTrigger>Where are my statements?</AccordionTrigger>
        <AccordionContent>
          Statements are on the Statements page, under each merchant account.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="deposits">
        <AccordionTrigger>When do deposits arrive?</AccordionTrigger>
        <AccordionContent>
          Deposits arrive the next business day.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="fees">
        <AccordionTrigger>How are fees charged?</AccordionTrigger>
        <AccordionContent>
          Fees are taken from each deposit and itemized on the statement.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

/** Any number of items open at once. */
export const MultipleOpen: Story = {
  render: () => (
    <Accordion type="multiple" className="w-[min(28rem,85vw)]">
      <AccordionItem value="contacts">
        <AccordionTrigger>Contacts</AccordionTrigger>
        <AccordionContent>Dana Whitfield and Marcus Lee.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="tasks">
        <AccordionTrigger>Tasks</AccordionTrigger>
        <AccordionContent>Send the pricing proposal.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="notes">
        <AccordionTrigger>Notes</AccordionTrigger>
        <AccordionContent>Intro call with the CFO.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

/** An item that starts open. */
export const DefaultOpen: Story = {
  render: () => (
    <Accordion
      type="single"
      defaultValue="contacts"
      collapsible
      className="w-[min(28rem,85vw)]"
    >
      <AccordionItem value="contacts">
        <AccordionTrigger>Contacts</AccordionTrigger>
        <AccordionContent>Dana Whitfield and Marcus Lee.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="tasks">
        <AccordionTrigger>Tasks</AccordionTrigger>
        <AccordionContent>Send the pricing proposal.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

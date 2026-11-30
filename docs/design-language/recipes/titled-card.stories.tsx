import type { Meta, StoryObj } from "@storybook/react-vite"
import { InboxIcon, PlusIcon } from "lucide-react"
import { TitledCard } from "./titled-card"
import { Button } from "@/components/ui/button/button"
import { CardContent } from "@/components/ui/card/card"
import { DetailRow, DetailSection } from "./detail-section"
import { EmptyMessage } from "./empty-message"
import { EmptyValue } from "./empty-value"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table/table"
import { RecordLink } from "@/components/ui/table/record-link"
import { money } from "@/lib/format"

const meta: Meta<typeof TitledCard> = {
  title: "Design Language/Recipes/TitledCard",
  component: TitledCard,
  tags: ["!dev"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A card headed by a title, with an optional figure, an action, and a description.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl">
        <Story />
      </div>
    ),
  ],
  args: {
    title: "Prospects",
    collapsible: false,
    defaultOpen: true,
  },
  argTypes: {
    title: { control: "text" },
    figure: { control: "text" },
    description: { control: "text" },
    collapsible: { control: "boolean" },
    defaultOpen: { control: "boolean" },
    action: { control: false },
    children: { control: false },
  },
}

export default meta
type Story = StoryObj<typeof TitledCard>

const PROSPECTS = [
  {
    name: "Northwind Payments",
    owner: "Dana Whitfield",
    stage: "Proposal",
    volume: 4_200_000,
  },
  {
    name: "Blue Harbor Bank",
    owner: "Marcus Lee",
    stage: "Discovery",
    volume: 1_840_000,
  },
  {
    name: "Cedar Credit Union",
    owner: "Priya Raman",
    stage: "Negotiation",
    volume: 650_000,
  },
]

/** The table goes straight inside the card, so its first and last cells sit on the card title's line. */
function ProspectTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Prospect</TableHead>
          <TableHead>Owner</TableHead>
          <TableHead>Stage</TableHead>
          <TableHead className="text-right">Annual Volume</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {PROSPECTS.map((p) => (
          <TableRow key={p.name}>
            <TableCell>
              <RecordLink href="#" onClick={(event) => event.preventDefault()}>{p.name}</RecordLink>
            </TableCell>
            <TableCell>{p.owner}</TableCell>
            <TableCell>{p.stage}</TableCell>
            <TableCell className="text-right tabular-nums">
              {money(p.volume)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

const addButton = (
  <Button variant="outline" size="sm">
    <PlusIcon />
    Add
  </Button>
)

/** A table runs to the card's edges straight under the header, with no line above the column headings. */
export const Default: Story = {
  render: (args) => (
    <TitledCard {...args}>
      <ProspectTable />
    </TitledCard>
  ),
}

/** A count beside the title and Add at the right, on the same 2rem row. */
export const WithFigureAndAction: Story = {
  args: { figure: "3" },
  render: (args) => (
    <TitledCard {...args} action={addButton}>
      <ProspectTable />
    </TitledCard>
  ),
}

/** Content other than a table brings its own padding; the header adds none under it. */
export const WithPaddedContent: Story = {
  args: { title: "Details" },
  render: (args) => (
    <TitledCard {...args}>
      <CardContent className="pb-4">
        <DetailSection>
          <DetailRow label="Company">Northwind Payments</DetailRow>
          <DetailRow label="Owner">Dana Whitfield</DetailRow>
          <DetailRow label="Annual Volume">
            <span className="tabular-nums">{money(4_200_000)}</span>
          </DetailRow>
          <DetailRow label="Website">
            <EmptyValue />
          </DetailRow>
        </DetailSection>
      </CardContent>
    </TitledCard>
  ),
}

export const WithDescription: Story = {
  args: {
    title: "Review Queue",
    figure: "3",
    description: "Merchants waiting on an underwriting decision.",
  },
  render: (args) => (
    <TitledCard {...args} action={addButton}>
      <ProspectTable />
    </TitledCard>
  ),
}

/** The title is the button, and the chevron sits at the right edge after the count and the action. Collapsed, the content takes its space with it. */
export const Collapsible: Story = {
  args: { collapsible: true, figure: "3" },
  render: (args) => (
    <TitledCard {...args} action={addButton}>
      <ProspectTable />
    </TitledCard>
  ),
}

export const CollapsedByDefault: Story = {
  args: { collapsible: true, defaultOpen: false, figure: "3" },
  render: (args) => (
    <TitledCard {...args}>
      <ProspectTable />
    </TitledCard>
  ),
}

/** While the card is empty, Add sits in the empty state and the header has none. */
export const Empty: Story = {
  args: { title: "Tasks" },
  render: (args) => (
    <TitledCard {...args}>
      <EmptyMessage
        icon={InboxIcon}
        title="No Tasks"
        description="No tasks assigned to you."
        action={addButton}
      />
    </TitledCard>
  ),
}

/** Cards side by side share their first line, with or without an action. */
export const SideBySide: Story = {
  render: () => (
    <div className="grid gap-4 sm:grid-cols-2">
      <TitledCard title="Open Tasks" figure="2" action={addButton}>
        <CardContent className="pb-4 text-sm">
          Send the pricing proposal to Northwind Payments.
        </CardContent>
      </TitledCard>
      <TitledCard title="Merchants" figure="12">
        <CardContent className="pb-4 text-sm">
          12 merchants boarded this quarter.
        </CardContent>
      </TitledCard>
    </div>
  ),
}

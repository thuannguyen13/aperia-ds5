import type { Meta, StoryObj } from "@storybook/react-vite"
import { DetailRow, DetailSection } from "./detail-section"
import { PageProperty } from "@/components/ui/app-shell/app-header"
import { Avatar, AvatarFallback } from "@/components/ui/avatar/avatar"
import { Badge } from "@/components/ui/badge/badge"
import { CardContent } from "@/components/ui/card/card"
import { EmptyValue, NoneText } from "./empty-value"
import { TitledCard } from "./titled-card"
import { formatDate, formatCurrency } from "@/lib/format"

const meta: Meta<typeof DetailSection> = {
  title: "Design Language/Recipes/DetailSection",
  component: DetailSection,
  tags: ["!dev"],
  parameters: {
    docs: {
      description: {
        component:
          "A block of labeled facts about a record, with each label beside its value.",
      },
    },
  },
  decorators: [
    // A sheet or card sets text-sm; the section takes its size from there.
    (Story) => (
      <div className="w-[28rem] max-w-[calc(100vw-2rem)] text-sm">
        <Story />
      </div>
    ),
  ],
  args: {
    title: "Details",
  },
  argTypes: {
    title: { control: "text" },
    children: { control: false },
  },
}

export default meta
type Story = StoryObj<typeof DetailSection>

function ProspectRows() {
  return (
    <>
      <DetailRow label="Company">Northwind Payments</DetailRow>
      <DetailRow label="Legal Name">
        <EmptyValue />
      </DetailRow>
      <DetailRow label="Stage">
        <Badge variant="outline">Proposal</Badge>
      </DetailRow>
      <DetailRow label="Priority">
        <NoneText>No priority</NoneText>
      </DetailRow>
      <DetailRow label="Owner">
        <span className="flex items-center gap-2">
          <Avatar size="sm" aria-hidden>
            <AvatarFallback>DW</AvatarFallback>
          </Avatar>
          Dana Whitfield
        </span>
      </DetailRow>
      <DetailRow label="Annual Volume">
        <span className="tabular-nums">{formatCurrency(4_200_000)}</span>
      </DetailRow>
      <DetailRow label="Phone">(214) 555-0142</DetailRow>
      <DetailRow label="Last Contacted">{formatDate("2026-11-18")}</DetailRow>
    </>
  )
}

/** Missing values read as a muted dash; an empty optional pick reads "No priority". */
export const Default: Story = {
  render: (args) => (
    <DetailSection {...args}>
      <ProspectRows />
    </DetailSection>
  ),
}

/** Inside a tab the tab names the block, so there is no heading. */
export const WithoutTitle: Story = {
  args: { title: undefined },
  render: (args) => (
    <DetailSection {...args}>
      <ProspectRows />
    </DetailSection>
  ),
}

/** In a card, the card's title heads it and `CardContent` brings the padding. */
export const InCard: Story = {
  render: () => (
    <TitledCard title="Details">
      <CardContent className="pb-4">
        <DetailSection>
          <ProspectRows />
        </DetailSection>
      </CardContent>
    </TitledCard>
  ),
}

/** Several blocks in a sheet, each with its heading. */
export const Sections: Story = {
  render: () => (
    <div className="flex flex-col gap-5">
      <DetailSection title="Details">
        <DetailRow label="Merchant">Lone Star Grocers</DetailRow>
        <DetailRow label="MCC">
          <span className="tabular-nums">5411</span>
        </DetailRow>
        <DetailRow label="Website">
          <EmptyValue />
        </DetailRow>
      </DetailSection>
      <DetailSection title="Processing">
        <DetailRow label="Monthly Volume">
          <span className="tabular-nums">{formatCurrency(312_400)}</span>
        </DetailRow>
        <DetailRow label="Chargebacks">
          <span className="tabular-nums">0</span>
        </DetailRow>
        <DetailRow label="Queue">
          <NoneText>No queue</NoneText>
        </DetailRow>
      </DetailSection>
    </div>
  ),
}

/** `PageProperty`: a row of label-over-value pairs in a `<dl>`, as a page header's properties. */
export const Facts: Story = {
  render: () => (
    <dl className="flex flex-wrap gap-x-8 gap-y-3">
      <PageProperty label="Stage">
        <Badge variant="outline">Proposal</Badge>
      </PageProperty>
      <PageProperty label="Owner">Dana Whitfield</PageProperty>
      <PageProperty label="Annual Volume">
        <span className="tabular-nums">{formatCurrency(4_200_000)}</span>
      </PageProperty>
      <PageProperty label="Close Date">
        <EmptyValue />
      </PageProperty>
      <PageProperty label="Priority">
        <NoneText>No priority</NoneText>
      </PageProperty>
    </dl>
  ),
}

/** A website, an email or an ID with no spaces breaks inside its column, so it never runs past the card. */
export const LongValues: Story = {
  render: () => (
    <TitledCard title="Details">
      <CardContent className="pb-4">
        <DetailSection>
          <DetailRow label="Website">
            https://www.extraordinarily-long-merchant-business-name.example.com/locations/downtown/checkout
          </DetailRow>
          <DetailRow label="Email">
            alexandria.montgomery-fitzgerald@extraordinarily-long-merchant-name.example.com
          </DetailRow>
          <DetailRow label="Merchant ID">
            MERCH_8f3a9c1e4b7d4a2f9c0e1d2b3a4c5d6e7f8091a2b3c4d5e6f
          </DetailRow>
        </DetailSection>
      </CardContent>
    </TitledCard>
  ),
}

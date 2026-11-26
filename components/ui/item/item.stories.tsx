import type { Meta, StoryObj } from "@storybook/react-vite"
import { BadgeCheck, ChevronRight, FileText, ShieldAlert } from "lucide-react"
import {
  Item,
  ItemMedia,
  ItemContent,
  ItemActions,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
  ItemDescription,
  ItemHeader,
  ItemFooter,
} from "./item"
import { Button } from "../button/button"

const logo =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="22" fill="#0058cc"/><path d="M20 34h24M32 22v24" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>`
  )

const meta: Meta<typeof Item> = {
  title: "Components/Containment/Item",
  component: Item,
  tags: ["autodocs"],
  // Its props get a table each on the component's page.
  parameters: { docs: { subcomponents: { ItemMedia } } },
  args: {
    variant: "default",
    size: "default",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "outline", "muted"],
    },
    size: {
      control: "select",
      options: ["default", "sm", "xs"],
    },
  },
  render: ({ variant, size }) => (
    <Item variant={variant} size={size} className="w-96">
      <ItemContent>
        <ItemTitle>Statement ready</ItemTitle>
        <ItemDescription>The May statement for account 4021 is available to review.</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline" size="sm">
          Review
        </Button>
      </ItemActions>
    </Item>
  ),
}

export default meta
type Story = StoryObj<typeof Item>

/** A title and a description, with an action at the end. */
export const Default: Story = {}

export const Variants: Story = {
  render: () => (
    <div className="flex w-96 flex-col gap-2">
      {(["default", "outline", "muted"] as const).map((variant) => (
        <Item key={variant} variant={variant}>
          <ItemContent>
            <ItemTitle>Statement ready</ItemTitle>
            <ItemDescription>{variant}</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex w-96 flex-col gap-2">
      {(["default", "sm", "xs"] as const).map((size) => (
        <Item key={size} variant="outline" size={size}>
          <ItemMedia variant="icon">
            <BadgeCheck />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Profile verified ({size})</ItemTitle>
          </ItemContent>
          <ItemActions>
            <ChevronRight className="size-4" />
          </ItemActions>
        </Item>
      ))}
    </div>
  ),
}

/** An icon beside the text. */
export const WithIcon: Story = {
  render: () => (
    <Item variant="outline" className="w-96">
      <ItemMedia variant="icon">
        <ShieldAlert />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Security alert</ItemTitle>
        <ItemDescription>New sign-in detected from an unrecognized device.</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline" size="sm">
          Review
        </Button>
      </ItemActions>
    </Item>
  ),
}

/** A picture in place of the icon. */
export const WithImage: Story = {
  render: () => (
    <Item variant="outline" className="w-96">
      <ItemMedia variant="image">
        <img src={logo} alt="" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Northwind Payments</ItemTitle>
        <ItemDescription>Invited you to the Billing workspace.</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="sm">Accept</Button>
      </ItemActions>
    </Item>
  ),
}

/** The whole item is a link. */
export const AsLink: Story = {
  render: () => (
    <Item variant="outline" asChild className="w-96">
      <a href="#">
        <ItemMedia variant="icon">
          <FileText />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Billing policy</ItemTitle>
          <ItemDescription>Read how late fees and grace periods are applied.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <ChevronRight className="size-4" />
        </ItemActions>
      </a>
    </Item>
  ),
}

/** A row over the text, and a row under it. */
export const WithHeaderAndFooter: Story = {
  render: () => (
    <Item variant="outline" className="w-96">
      <ItemHeader>
        <span className="text-xs text-muted-foreground">Invoice #1042</span>
        <span className="text-xs text-muted-foreground">Due Jun 1</span>
      </ItemHeader>
      <ItemContent>
        <ItemTitle>Acme Corp</ItemTitle>
        <ItemDescription>Monthly service fee for May.</ItemDescription>
      </ItemContent>
      <ItemFooter>
        <span className="font-medium">$1,250.00</span>
        <Button size="sm">Pay now</Button>
      </ItemFooter>
    </Item>
  ),
}

/** Items in a group, with a separator between them. */
export const Group: Story = {
  render: () => (
    <ItemGroup className="w-96">
      <Item>
        <ItemMedia variant="icon">
          <FileText />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>April statement</ItemTitle>
          <ItemDescription>Closed Apr 30</ItemDescription>
        </ItemContent>
      </Item>
      <ItemSeparator />
      <Item>
        <ItemMedia variant="icon">
          <FileText />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>May statement</ItemTitle>
          <ItemDescription>Closed May 31</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>
  ),
}

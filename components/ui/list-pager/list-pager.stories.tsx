import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ListPager } from "./list-pager"

const meta: Meta<typeof ListPager> = {
  title: "Pattern Components/ListPager",
  // Shown on its pattern page's Code tab (site.ts), not in the sidebar or the Components index.
  component: ListPager,
  tags: ["!dev"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "The footer under a list, with its row count and links to its pages.",
      },
    },
  },
  argTypes: { onPageChange: { control: false } },
}

export default meta
type Story = StoryObj<typeof ListPager>

/** A long list on its second page: the range, then Previous, the page numbers, and Next. */
export const Pages: Story = {
  render: function Render() {
    const [page, setPage] = useState(2)
    return (
      <ListPager
        page={page}
        total={312}
        noun={["merchant", "merchants"]}
        onPageChange={setPage}
      />
    )
  },
}

/** Deep in a long list: the first and last pages stay, with an ellipsis for each run left out. */
export const MiddlePage: Story = {
  render: function Render() {
    const [page, setPage] = useState(7)
    return (
      <ListPager
        page={page}
        total={312}
        noun={["merchant", "merchants"]}
        onPageChange={setPage}
      />
    )
  },
}

/** The first page: Previous is disabled and says why. */
export const FirstPage: Story = {
  render: function Render() {
    const [page, setPage] = useState(1)
    return (
      <ListPager
        page={page}
        total={312}
        noun={["merchant", "merchants"]}
        onPageChange={setPage}
      />
    )
  },
}

/** A list that fits one page: the count alone. */
export const OnePage: Story = {
  args: { page: 1, total: 6, noun: ["merchant", "merchants"] },
}

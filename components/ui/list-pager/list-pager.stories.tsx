import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ListPager } from "./list-pager"
import { pagingAddress } from "./paging"

const meta: Meta<typeof ListPager> = {
  title: "Pattern Components/ListPager",
  // Shown on its pattern page's Code tab (site.ts), not in the sidebar or the Components index.
  component: ListPager,
  tags: ["!dev"],
  parameters: {
    layout: "padded",
    docs: { usage: ListPagerUsage },
  },
  argTypes: {
    onPageChange: { control: false },
    onPageSizeChange: { control: false },
  },
}

export default meta
type Story = StoryObj<typeof ListPager>

function ListPagerUsage() {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(25)
  return (
    <ListPager
      page={page}
      pageSize={pageSize}
      total={312}
      noun={["merchant", "merchants"]}
      onPageChange={setPage}
      onPageSizeChange={(size) => {
        setPageSize(size)
        setPage(1)
      }}
      href={(to, size) => pagingAddress("", { page: to, pageSize: size })}
    />
  )
}

/** A long list on its second page, with Rows per Page at the right. */
export const Pages: Story = {
  render: function Render() {
    const [page, setPage] = useState(2)
    const [pageSize, setPageSize] = useState(25)
    return (
      <ListPager
        page={page}
        pageSize={pageSize}
        total={312}
        noun={["merchant", "merchants"]}
        onPageChange={setPage}
        onPageSizeChange={(size) => {
          setPageSize(size)
          setPage(1)
        }}
      />
    )
  },
}

/** Users picked 50 rows, so the same list runs over fewer pages. */
export const LargerPages: Story = {
  render: function Render() {
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(50)
    return (
      <ListPager
        page={page}
        pageSize={pageSize}
        total={312}
        noun={["merchant", "merchants"]}
        onPageChange={setPage}
        onPageSizeChange={(size) => {
          setPageSize(size)
          setPage(1)
        }}
      />
    )
  },
}

/** Deep in a long list, the first and last pages stay, with an ellipsis for each run left out. */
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

/** On the first page, Previous is disabled and says why. */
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

/** A list that fits one page shows its count alone. */
export const OnePage: Story = {
  args: { page: 1, total: 6, noun: ["merchant", "merchants"] },
}

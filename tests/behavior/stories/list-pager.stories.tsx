import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ListPager } from "@/components/ui/list-pager/list-pager"
import { pageRows, pagingAddress, readPaging } from "@/components/ui/list-pager/paging"

// Test-only stories for tests/behavior/list-pager.spec.ts: a list that keeps its page and page size in the address, as
// an app does, which no story in components/ui/list-pager shows.
const meta: Meta = {
  title: "Tests/List Pager",
  tags: ["!dev", "!autodocs", "behavior-test"],
  parameters: { layout: "padded" },
}

export default meta
type Story = StoryObj

const MERCHANTS = Array.from({ length: 312 }, (_, i) => `Merchant ${i + 1}`)

/**
 * 312 merchants whose page and page size live in the address (`?page=2&size=50`): the list reads them when it opens
 * and writes them when users move or pick a size, as an app's router would.
 */
export const InTheAddress: Story = {
  render: function Render() {
    const [paging, setPaging] = useState(() => readPaging(window.location.search))
    const go = (next: { page: number; pageSize: number }) => {
      window.history.replaceState(null, "", pagingAddress(window.location.search, next))
      setPaging(next)
    }
    return (
      <div className="flex flex-col gap-2">
        <ul data-testid="rows" className="text-sm">
          {pageRows(MERCHANTS, paging.page, paging.pageSize).map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <ListPager
          page={paging.page}
          pageSize={paging.pageSize}
          total={MERCHANTS.length}
          noun={["merchant", "merchants"]}
          onPageChange={(page) => go({ ...paging, page })}
          onPageSizeChange={(pageSize) => go({ page: 1, pageSize })}
          href={(page, pageSize) => pagingAddress(window.location.search, { page, pageSize })}
        />
      </div>
    )
  },
}

/** 20 merchants, which fit one page of 25. `pageSize` sets the size users picked before, such as 50. */
export const FitsOnePage: Story = {
  args: { pageSize: 25 },
  argTypes: { pageSize: { control: "number" } },
  render: function Render(args) {
    const [pageSize, setPageSize] = useState(Number((args as { pageSize?: number }).pageSize))
    return (
      <ListPager
        page={1}
        pageSize={pageSize}
        total={20}
        noun={["merchant", "merchants"]}
        onPageChange={() => {}}
        onPageSizeChange={setPageSize}
      />
    )
  },
}

/** 312 records on page 1, from an app that names no noun. `total` sets how many. */
export const NoNoun: Story = {
  args: { total: 312 },
  argTypes: { total: { control: "number" } },
  render: (args) => <ListPager page={1} total={Number((args as { total?: number }).total)} onPageChange={() => {}} />,
}

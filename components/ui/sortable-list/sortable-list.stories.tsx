import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { TrashIcon } from "lucide-react"
import { moveItem, SortableList, SortableRow } from "./sortable-list"
import { Button } from "../button/button"
import { Card } from "../card/card"
import { Input } from "../input/input"
import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip/tooltip"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table"
import { draftKey } from "@/lib/draft-key"
import { cn } from "@/lib/utils"

const meta: Meta<typeof SortableList> = {
  title: "Pattern Components/SortableList",
  // Shown on its pattern page's Code tab (site.ts), not in the sidebar or the Components index.
  component: SortableList,
  tags: ["!dev"],
  parameters: {
    docs: { usage: SortableListUsage },
  },
  argTypes: {
    ids: { control: false },
    name: { control: false },
    onMove: { control: false },
    children: { control: false },
  },
}

export default meta
type Story = StoryObj<typeof SortableList>

const STAGES = [
  { id: 1, name: "Lead", deals: 42 },
  { id: 2, name: "Discovery", deals: 18 },
  { id: 3, name: "Demo", deals: 11 },
  { id: 4, name: "Proposal", deals: 7 },
  { id: 5, name: "Negotiation", deals: 3 },
]

function SortableListUsage() {
  const [rows, setRows] = useState(STAGES)
  return (
    <SortableList
      ids={rows.map((row) => row.id)}
      name={(id) => rows.find((row) => row.id === id)?.name ?? "Row"}
      onMove={(from, to) => setRows((was) => moveItem(was, from, to))}
    >
      {rows.map((stage) => (
        <SortableRow key={stage.id} id={stage.id}>
          {(row, handle) => (
            <div
              {...row}
              className={cn("flex items-center gap-2", row.className)}
            >
              {handle(`Reorder ${stage.name}`)}
              {stage.name}
            </div>
          )}
        </SortableRow>
      ))}
    </SortableList>
  )
}

/** A pipeline's stages in a table, reordered in place. */
export const InATable: Story = {
  render: function Render() {
    const [rows, setRows] = useState(STAGES)
    return (
      <Card className="w-[28rem]">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10" />
              <TableHead>Stage</TableHead>
              <TableHead className="text-right">Deals</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <SortableList
              ids={rows.map((row) => row.id)}
              name={(id) => rows.find((row) => row.id === id)?.name ?? "Row"}
              onMove={(from, to) => setRows((was) => moveItem(was, from, to))}
            >
              {rows.map((stage) => (
                <SortableRow key={stage.id} id={stage.id}>
                  {(row, handle) => (
                    <TableRow {...row}>
                      <TableCell className="py-1 pl-2">
                        {handle(`Reorder ${stage.name}`)}
                      </TableCell>
                      <TableCell>{stage.name}</TableCell>
                      <TableCell className="text-right tabular-nums">
                        {stage.deals}
                      </TableCell>
                    </TableRow>
                  )}
                </SortableRow>
              ))}
            </SortableList>
          </TableBody>
        </Table>
      </Card>
    )
  },
}

type Item = { key: string; title: string }

const START: Item[] = [
  "Collect the signed application",
  "Verify the business owner",
  "Order the terminal",
  "Schedule the training call",
].map((title) => ({ key: draftKey("item"), title }))

/** A task template's items on a form. Each row edits in place. */
export const OnAForm: Story = {
  render: function Render() {
    const [items, setItems] = useState(START)
    return (
      <div className="flex w-[28rem] flex-col divide-y">
        <SortableList
          ids={items.map((item) => item.key)}
          name={(key) => {
            const at = items.findIndex((item) => item.key === key)
            return [`Item ${at + 1}`, items[at]?.title.trim()]
              .filter(Boolean)
              .join(", ")
          }}
          onMove={(from, to) => setItems((was) => moveItem(was, from, to))}
        >
          {items.map((item, index) => (
            <SortableRow key={item.key} id={item.key}>
              {(row, handle) => (
                <div
                  {...row}
                  className={cn("flex items-center gap-2 py-2", row.className)}
                >
                  {handle(`Reorder item ${index + 1}`)}
                  <span className="w-4 text-sm text-muted-foreground tabular-nums">
                    {index + 1}
                  </span>
                  <Input
                    aria-label={`Item ${index + 1}`}
                    value={item.title}
                    onChange={(event) =>
                      setItems((was) =>
                        was.map((each) =>
                          each.key === item.key
                            ? { ...each, title: event.target.value }
                            : each
                        )
                      )
                    }
                  />
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Remove item ${index + 1}`}
                        onClick={() =>
                          setItems((was) =>
                            was.filter((each) => each.key !== item.key)
                          )
                        }
                      >
                        <TrashIcon />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Remove item {index + 1}</TooltipContent>
                  </Tooltip>
                </div>
              )}
            </SortableRow>
          ))}
        </SortableList>
      </div>
    )
  },
}

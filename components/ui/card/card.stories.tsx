import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ChevronDownIcon, PlusIcon } from "lucide-react"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
} from "./card"
import { Button } from "../button/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table"
import { RecordLink } from "../table/record-link"

const meta: Meta<typeof Card> = {
  title: "Components/Containment/Card",
  component: Card,
  args: {
    size: "default",
  },
  argTypes: {
    size: {
      control: "select",
      options: ["default", "sm"],
    },
  },
}

export default meta
type Story = StoryObj<typeof Card>

/** A title and a description over the content. */
export const Default: Story = {
  args: { size: "default" },
  render: (args) => (
    <Card size={args.size} className="w-80">
      <CardHeader>
        <CardTitle>Details</CardTitle>
        <CardDescription>The prospect's main facts.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">Owner: Dana Whitfield</p>
      </CardContent>
    </Card>
  ),
}

const TASKS = [
  { name: "Send the pricing proposal", due: "Nov 24, 2026" },
  { name: "Review the signed agreement", due: "Nov 27, 2026" },
]

/** The card every Aperia page uses: a title with a count and an action on one row, and a table that runs to the edges. */
export const Titled: Story = {
  render: () => (
    <Card className="w-[28rem] max-w-full gap-0 py-0">
      <CardHeader className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
        <div className="flex min-h-8 flex-wrap content-center items-baseline gap-x-3">
          <CardTitle role="heading" aria-level={2}>
            Tasks
          </CardTitle>
          <p className="text-sm text-muted-foreground tabular-nums">
            {TASKS.length}
          </p>
        </div>
        <CardAction className="ml-auto flex items-center gap-2 self-center">
          <Button variant="outline">
            <PlusIcon />
            Add Task
          </Button>
        </CardAction>
      </CardHeader>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Task</TableHead>
            <TableHead>Due</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {TASKS.map((task) => (
            <TableRow key={task.name}>
              <TableCell>
                <RecordLink href="#" onClick={(event) => event.preventDefault()}>{task.name}</RecordLink>
              </TableCell>
              <TableCell>{task.due}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  ),
}

/** The title is the button, its click area is the whole header, and the chevron sits at the right edge after the count and any action. */
export const Collapsible: Story = {
  render: () => {
    const [open, setOpen] = React.useState(true)
    const contentId = React.useId()
    return (
      <Card className="w-[28rem] max-w-full gap-0 py-0">
        <CardHeader className="relative flex items-center gap-x-3 py-3">
          <CardTitle role="heading" aria-level={2}>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={contentId}
              onClick={() => setOpen(!open)}
              className="flex min-h-8 cursor-pointer items-center rounded-sm outline-none after:absolute after:inset-0 focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              Notes
            </button>
          </CardTitle>
          <p className="text-sm text-muted-foreground tabular-nums">1</p>
          {/* Last on the row. The title button covers it, so it takes no click. */}
          <ChevronDownIcon
            aria-hidden
            className={`pointer-events-none ml-auto size-4 text-muted-foreground transition-transform ${open ? "" : "-rotate-90"}`}
          />
        </CardHeader>
        {/* `contents` only while open, as it would override `hidden`. */}
        <div
          id={contentId}
          hidden={!open}
          className={open ? "contents" : undefined}
        >
          <CardContent className="pb-4 text-muted-foreground">
            Send the pricing proposal by Friday.
          </CardContent>
        </div>
      </Card>
    )
  },
}

/** A footer under the content, here with the buttons that answer the card. */
export const WithFooter: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Confirm action</CardTitle>
        <CardDescription>This action cannot be undone.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Are you sure you want to continue?
        </p>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline" size="sm">
          Cancel
        </Button>
        <Button size="sm">Confirm</Button>
      </CardFooter>
    </Card>
  ),
}

/** The small size, for a card in a narrow space. */
export const Small: Story = {
  render: () => (
    <Card size="sm" className="w-72">
      <CardHeader>
        <CardTitle>Small card</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">Updated Nov 24, 2026</p>
      </CardContent>
    </Card>
  ),
}

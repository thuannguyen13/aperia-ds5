import type { Meta, StoryObj } from "@storybook/react-vite"
import { MoreHorizontalIcon, PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button/button"
import { Field, FieldLabel } from "@/components/ui/field/field"
import { Input } from "@/components/ui/input/input"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card/card"
import {
  Item,
  ItemContent,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item/item"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table/table"

// Cards for tests/behavior/card.spec.ts: a card's title sits 16 from the card on every side (12 in a small card), in
// each case the Card page names. Each card carries `data-case`.

const meta = {
  title: "Tests/Card",
  tags: ["!dev", "!autodocs", "behavior-test"],
  parameters: { layout: "padded" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const add = (
  <Button variant="outline">
    <PlusIcon />
    Add Task
  </Button>
)
const more = (
  <Button variant="ghost" size="icon" aria-label="More Actions">
    <MoreHorizontalIcon />
  </Button>
)

function TaskTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Task</TableHead>
          <TableHead>Due</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Send the pricing proposal</TableCell>
          <TableCell>11/24/2026</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}

export const TitleSpacing: Story = {
  render: () => (
    <div className="grid w-[28rem] gap-6">
      <Card data-case="title">
        <CardHeader>
          <CardTitle>Tasks</CardTitle>
        </CardHeader>
        <CardContent>Send the pricing proposal by Friday.</CardContent>
      </Card>
      <Card data-case="action">
        <CardHeader>
          <CardTitle>Tasks</CardTitle>
          <CardAction>{add}</CardAction>
        </CardHeader>
        <CardContent>Send the pricing proposal by Friday.</CardContent>
      </Card>
      <Card data-case="icon-action">
        <CardHeader>
          <CardTitle>Tasks</CardTitle>
          <CardAction>{more}</CardAction>
        </CardHeader>
        <CardContent>Send the pricing proposal by Friday.</CardContent>
      </Card>
      <Card data-case="description">
        <CardHeader>
          <CardTitle>Tasks</CardTitle>
          <CardDescription>Open tasks for this account.</CardDescription>
          <CardAction>{add}</CardAction>
        </CardHeader>
        <CardContent>Send the pricing proposal by Friday.</CardContent>
      </Card>
      <Card data-case="description-narrow" className="w-[300px]">
        <CardHeader>
          <CardTitle>Tasks</CardTitle>
          <CardDescription>Updated 10/28/2026 06:12 PM by the account's owner</CardDescription>
          <CardAction>{add}</CardAction>
        </CardHeader>
        <CardContent>Send the pricing proposal by Friday.</CardContent>
      </Card>
      <Card data-case="table">
        <CardHeader>
          <CardTitle>Tasks</CardTitle>
          <CardAction>{add}</CardAction>
        </CardHeader>
        <TaskTable />
      </Card>
      <Card data-case="items">
        <CardHeader>
          <CardTitle>Tasks</CardTitle>
        </CardHeader>
        <ItemGroup>
          <Item>
            <ItemContent>
              <ItemTitle>Send the pricing proposal</ItemTitle>
            </ItemContent>
          </Item>
        </ItemGroup>
      </Card>
      <Card data-case="divider">
        <CardHeader className="border-b">
          <CardTitle>Tasks</CardTitle>
          <CardAction>{add}</CardAction>
        </CardHeader>
        <CardContent>Send the pricing proposal by Friday.</CardContent>
      </Card>
      <Card size="sm" data-case="sm">
        <CardHeader>
          <CardTitle>Tasks</CardTitle>
          <CardAction>{add}</CardAction>
        </CardHeader>
        <CardContent>Send the pricing proposal by Friday.</CardContent>
      </Card>
      <Card size="sm" data-case="sm-title">
        <CardHeader>
          <CardTitle>Tasks</CardTitle>
        </CardHeader>
        <CardContent>Send the pricing proposal by Friday.</CardContent>
      </Card>
    </div>
  ),
}

/** Plain cards as the docs compose them, to measure each part's spacing: a list of items, a form, and a footer. */
export const Compositions: Story = {
  render: () => (
    <div className="grid w-[28rem] gap-6">
      <Card data-case="items">
        <CardHeader>
          <CardTitle>Contacts</CardTitle>
        </CardHeader>
        <ItemGroup>
          {["Dana Ruiz", "Marcus Lee"].map((name) => (
            <Item key={name}>
              <ItemContent>
                <ItemTitle>{name}</ItemTitle>
              </ItemContent>
            </Item>
          ))}
        </ItemGroup>
      </Card>
      <Card data-case="form">
        <CardHeader>
          <CardTitle>Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Field>
            <FieldLabel htmlFor="card-name">Name</FieldLabel>
            <Input id="card-name" defaultValue="Harbor Coffee" />
          </Field>
        </CardContent>
      </Card>
      <Card data-case="footer">
        <CardHeader>
          <CardTitle>Tasks</CardTitle>
        </CardHeader>
        <CardContent>Send the pricing proposal by Friday.</CardContent>
        <CardFooter>Updated 11/24/2026</CardFooter>
      </Card>
    </div>
  ),
}

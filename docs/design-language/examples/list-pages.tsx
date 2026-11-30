import { GripVerticalIcon } from "lucide-react"
import {
  Button,
  Card,
  CardFooter,
  Input,
  ListPager,
  Table,
  TableBody,
  TableCell,
  TableRow,
  pagingAddress,
} from "aperia-ds5"
import { DoDont } from "../blocks"

const NOUN = ["merchant", "merchants"] as const
const noop = () => {}

function Footer({
  page,
  total,
  pageSize = 25,
  href,
}: {
  page: number
  total: number
  pageSize?: number
  href?: boolean
}) {
  // The last rows of the list's card, with the pager in its footer.
  return (
    <Card className="w-full gap-0 py-0">
      <Table>
        <TableBody>
          {["Harbor Coffee", "Lumen Pharmacy"].map((name) => (
            <TableRow key={name}>
              <TableCell>{name}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <CardFooter className="bg-card py-2">
        <ListPager
          page={page}
          total={total}
          pageSize={pageSize}
          noun={NOUN}
          onPageChange={noop}
          onPageSizeChange={noop}
          href={
            href
              ? (to, size) => pagingAddress("", { page: to, pageSize: size })
              : undefined
          }
        />
      </CardFooter>
    </Card>
  )
}

const ROWS = ["Stage", "Owner", "Volume"]

function Reorder({ order, label }: { order?: boolean; label: string }) {
  return (
    <ul className="flex w-64 flex-col text-sm">
      {ROWS.map((name, index) => (
        <li key={name} className="flex h-10 items-center gap-2 border-b">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`${label} ${name}`}
            className="text-muted-foreground"
          >
            <GripVerticalIcon />
          </Button>
          <span className="flex-1">{name}</span>
          {order && (
            <Input
              aria-label={`Order of ${name}`}
              defaultValue={index + 1}
              className="h-7 w-12 text-right"
            />
          )}
        </li>
      ))}
    </ul>
  )
}

export const pagingRuleExamples = {
  "Show the count under the list": (
    <DoDont
      stack
      good={<Footer page={1} total={312} />}
      goodNote="one count, under the list"
      bad={
        <div className="flex w-full flex-col gap-2">
          <span className="text-sm text-muted-foreground">312 merchants</span>
          <Footer page={1} total={80} />
        </div>
      }
      badNote="a second count above the list, which disagrees after a filter"
    />
  ),
  "Start again at page 1": (
    <DoDont
      stack
      good={<Footer page={1} total={80} />}
      goodNote="a new filter leaves 80 merchants and shows page 1"
      bad={<Footer page={4} total={80} />}
      badNote="the same filter, still on page 4"
    />
  ),
  "Keep the page in the address": (
    <DoDont
      stack
      good={<Footer page={4} total={312} pageSize={50} href />}
      goodNote="each page is a link that carries the size, such as ?page=4&size=50"
      bad={<Footer page={4} total={312} pageSize={50} />}
      badNote="the page and the size are only in the app's memory"
    />
  ),
}

export const reorderingRuleExamples = {
  "Let a row's place set its order": (
    <DoDont
      good={<Reorder label="Reorder" />}
      goodNote="the place is the order"
      bad={<Reorder label="Reorder" order />}
      badNote="a number to type beside the grip"
    />
  ),
  'Say "Move" only for moving': (
    <DoDont
      good={<Reorder label="Reorder" />}
      goodNote="a screen reader says “Reorder Stage, button”"
      bad={<Reorder label="Move" />}
      badNote="a screen reader says “Move Stage, button”, as for an item sent to another list"
    />
  ),
}

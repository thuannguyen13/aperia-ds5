import { useState } from "react"
import { GripVerticalIcon, UploadIcon } from "lucide-react"
import {
  Button,
  Input,
  ListPager,
  ListToolbar,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "aperia-ds5"
import { UNSORTED } from "aperia-ds5/list"
import { DoDont } from "../blocks"

const NOUN = ["merchant", "merchants"] as const
const noop = () => {}
const SORT = [{ value: "name", label: "Name" }]

function Toolbar({ extra }: { extra?: React.ReactNode }) {
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState(UNSORTED)
  return (
    <div className="w-full max-w-xl">
      <ListToolbar
        search={{
          placeholder: "Search prospects",
          value: query,
          onChange: setQuery,
        }}
        sort={{ fields: SORT, value: sort, onChange: setSort }}
        actions={
          <>
            <Button variant="outline">
              <UploadIcon data-icon="inline-start" />
              Import
            </Button>
            <Button>Add Prospect</Button>
          </>
        }
      >
        {extra}
      </ListToolbar>
    </div>
  )
}

function Footer({
  page,
  total,
  href,
}: {
  page: number
  total: number
  href?: boolean
}) {
  return (
    <div className="w-full max-w-xl">
      <ListPager
        page={page}
        total={total}
        noun={NOUN}
        onPageChange={noop}
        href={href ? (to) => `?page=${to}` : undefined}
      />
    </div>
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

export const listToolbarRuleExamples = {
  "Use the list toolbar above every table or board": (
    <DoDont
      stack
      good={<Toolbar />}
      bad={
        <div className="flex w-full max-w-xl items-center gap-2">
          <span className="font-semibold">Prospects</span>
          <Input placeholder="Search" className="w-40" />
          <Select>
            <SelectTrigger className="w-28">
              <SelectValue placeholder="Stage" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="a">Proposal</SelectItem>
            </SelectContent>
          </Select>
          <Button className="ml-auto">New</Button>
        </div>
      }
      badNote="a search box set against the title, with the app's own order of controls"
    />
  ),
  "Keep the toolbar to controls that change the list": (
    <DoDont
      stack
      good={<Toolbar />}
      goodNote="Import and Add Prospect change the list"
      bad={
        <Toolbar
          extra={
            <Select>
              <SelectTrigger className="w-36">
                <SelectValue placeholder="Saved views" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="a">My prospects</SelectItem>
              </SelectContent>
            </Select>
          }
        />
      }
      badNote="a picker of saved views, which sets the page's scope"
    />
  ),
}

export const pagingRuleExamples = {
  "Show the count under the list": (
    <DoDont
      stack
      good={<Footer page={1} total={312} />}
      goodNote="one count, under the list"
      bad={
        <div className="flex w-full max-w-xl flex-col gap-2">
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
      good={<Footer page={4} total={312} href />}
      goodNote="each page is a link, such as ?page=4"
      bad={<Footer page={4} total={312} />}
      badNote="each page is only in the app's memory"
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

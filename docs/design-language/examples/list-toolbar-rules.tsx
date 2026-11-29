import { useState } from "react"
import { UploadIcon } from "lucide-react"
import {
  Button,
  Input,
  ListToolbar,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "aperia-ds5"
import { UNSORTED } from "aperia-ds5/list"
import { DoDont } from "../blocks"

// The live Do and Don't pairs of the List Toolbar page, each keyed to its rule's heading.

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

export const listToolbarRuleExamples = {
  "Build a list's controls with the list toolbar": (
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

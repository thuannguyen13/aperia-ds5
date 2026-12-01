import { useState } from "react"
import { Button, ListToolbar } from "aperia-ds5"
import { UNSORTED, type FilterRule } from "aperia-ds5/list"
import { LiveOptions } from "../blocks"

const FIELDS = [
  {
    id: "stage",
    label: "Stage",
    type: "enum" as const,
    options: [
      { value: "Proposal", text: "Proposal" },
      { value: "Won", text: "Won" },
    ],
  },
]
const SORT = [{ value: "name", label: "Name" }]

/** The toolbar with one part on, so each row of the Options table shows its own part. */
function Part({ part }: { part: string }) {
  const [query, setQuery] = useState("")
  const [rules, setRules] = useState<FilterRule[]>([])
  const [sort, setSort] = useState(UNSORTED)
  const wide = part === "search" || part === "children"
  return (
    // A preview is just a preview: the right-hand group sits at the start (no ml-auto), not where the real toolbar puts it.
    <div
      className={
        wide
          ? "w-64 [&_[data-slot=list-toolbar]>.ml-auto]:ml-0"
          : "w-fit [&_[data-slot=list-toolbar]>.ml-auto]:ml-0"
      }
    >
      <ListToolbar
        search={
          part === "search"
            ? {
                placeholder: "Search prospects",
                value: query,
                onChange: setQuery,
              }
            : undefined
        }
        filters={
          part === "filters"
            ? { fields: FIELDS, value: rules, onChange: setRules }
            : undefined
        }
        sort={
          part === "sort"
            ? { fields: SORT, value: sort, onChange: setSort }
            : undefined
        }
        actions={part === "actions" ? <Button>Add Prospect</Button> : undefined}
      >
        {part === "children" ? (
          <Button variant="outline">App Control</Button>
        ) : undefined}
      </ListToolbar>
    </div>
  )
}

export const listToolbarParts = (
  <LiveOptions
    items={{
      search: <Part part="search" />,
      filters: <Part part="filters" />,
      sort: <Part part="sort" />,
      actions: <Part part="actions" />,
      children: <Part part="children" />,
    }}
  />
)

import { useState } from "react"
import { SortControl, UNSORTED, type SortState } from "aperia-ds5"
import { LiveOptions } from "../blocks"

const FIELDS = [
  { value: "name", label: "Name", read: (row: { name: string }) => row.name },
  {
    value: "created",
    label: "Created",
    read: (row: { name: string }) => row.name,
    starts: "desc" as const,
  },
]

function Sort({ size }: { size?: "default" | "sm" }) {
  const [value, setValue] = useState<SortState>(UNSORTED)
  return (
    <SortControl
      fields={FIELDS}
      value={value}
      onChange={setValue}
      size={size}
    />
  )
}

export const sortExamples = {
  // Drawn as each place draws it: a toolbar's Sort, and a card's.
  Sizes: <LiveOptions items={{ default: <Sort />, sm: <Sort size="sm" /> }} />,
}

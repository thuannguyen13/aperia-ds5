import type { Meta, StoryObj } from "@storybook/react-vite"
import { PlusIcon } from "lucide-react"
import { OpenList } from "./combobox-open"
import {
  Avatar,
  AvatarFallback,
  Badge,
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSeparator,
  InputGroupAddon,
} from "aperia-ds5"

// A record combobox open, drawn in its own frame for an Anatomy drawing (anatomy.tsx, `story`). The list renders in a
// portal, outside an inline drawing. Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Anatomy Combobox",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

type Row = { name: string; detail?: string; letters: string; badge?: string }
const ADD: Row = { name: "Add Prospect", letters: "" }
const ROWS: Row[] = [
  { name: "First National Bank", detail: "Omaha, NE", letters: "FN" },
  {
    name: "Harbor Freight Payments",
    detail: "Chicago, IL",
    letters: "HF",
    badge: "Customer",
  },
  { name: "Lakeview Credit Union", detail: "Madison, WI", letters: "LC" },
]
const ITEMS = [...ROWS, ADD]

function Picture({ letters }: { letters: string }) {
  return (
    <Avatar size="xs" shape="square">
      <AvatarFallback>{letters}</AvatarFallback>
    </Avatar>
  )
}

/** The prospect field open, with the second prospect picked. */
export const Open: Story = {
  render: () => (
    <div className="flex min-h-screen items-start justify-start p-6">
      <Combobox
        open
        items={ITEMS}
        defaultValue={ROWS[1]}
        itemToStringLabel={(row: Row) => row.name}
      >
        <ComboboxInput aria-label="Prospect" className="w-96" showClear>
          <InputGroupAddon align="inline-start">
            <Picture letters={ROWS[1].letters} />
          </InputGroupAddon>
        </ComboboxInput>
        <ComboboxContent>
          <ComboboxList>
            {(row: Row) =>
              row === ADD ? (
                <div key="add">
                  <ComboboxSeparator />
                  <ComboboxItem value={row}>
                    <PlusIcon aria-hidden />
                    {row.name}
                  </ComboboxItem>
                </div>
              ) : (
                <ComboboxItem key={row.name} value={row}>
                  <Picture letters={row.letters} />
                  <span className="truncate">{row.name}</span>
                  <span className="truncate text-muted-foreground">
                    {row.detail}
                  </span>
                  {row.badge && <Badge variant="secondary">{row.badge}</Badge>}
                </ComboboxItem>
              )
            }
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  ),
}

// The rules' pictures: a list held open in a window of its own (combobox-open.tsx).
const Frame = ({ children }: { children: React.ReactNode }) => (
  <div className="p-6">{children}</div>
)
const PROSPECTS = ["First National Bank", "Harbor Freight", "Lakeview Credit"]

/** A prospect field with no prospects, its open list saying so. */
export const NoneYet: Story = {
  render: () => (
    <Frame>
      <OpenList
        items={[]}
        empty="None yet."
        placeholder="Pick a prospect"
        aria-label="Prospect"
      />
    </Frame>
  ),
}

/** The same field, its open list left empty. */
export const EmptyBox: Story = {
  render: () => (
    <Frame>
      <OpenList
        items={[]}
        placeholder="Pick a prospect"
        aria-label="Prospect"
      />
    </Frame>
  ),
}

/** A field in the Add Prospect form, listing only its options. */
export const NoAddRow: Story = {
  render: () => (
    <Frame>
      <OpenList
        items={PROSPECTS}
        placeholder="Pick a parent company"
        aria-label="Parent company"
      />
    </Frame>
  ),
}

/** The same field, with an Add row. */
export const WithAddRow: Story = {
  render: () => (
    <Frame>
      <OpenList
        items={PROSPECTS}
        add
        placeholder="Pick a parent company"
        aria-label="Parent company"
      />
    </Frame>
  ),
}

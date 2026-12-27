import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"
import { UploadIcon } from "lucide-react"
import {
  ListToolbar,
  ListToolbarActions,
  ListToolbarEnd,
  ListToolbarFilters,
  ListToolbarSearch,
  ListToolbarSort,
} from "@/components/ui/list-toolbar/list-toolbar"
import type {
  FilterField,
  FilterRule,
} from "@/components/ui/list-toolbar/filters"
import { Button } from "@/components/ui/button/button"
import { Field } from "@/components/ui/field/field"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group/toggle-group"
import { UNSORTED } from "@/components/ui/sort-control/sort"

// Test-only stories for tests/behavior/list-toolbar.spec.ts: the same toolbar from its props (`#props`) and from its
// parts (`#parts`), the parts' end inside a component of the app's own; and the errors a misplaced part gives.
const meta: Meta = {
  title: "Tests/List Toolbar Parts",
  tags: ["!dev", "!autodocs", "behavior-test"],
}

export default meta
type Story = StoryObj

const FIELDS: FilterField[] = [
  {
    id: "stage",
    label: "Stage",
    type: "enum",
    options: [{ value: "proposal", text: "Proposal" }],
  },
]
const SORT_FIELDS = [{ value: "name", label: "Name" }]

function useList() {
  const [query, setQuery] = React.useState("")
  const [rules, setRules] = React.useState<FilterRule[]>([])
  const [sort, setSort] = React.useState(UNSORTED)
  const [view, setView] = React.useState("table")
  return {
    search: {
      placeholder: "Search prospects",
      value: query,
      onChange: setQuery,
    },
    filters: { fields: FIELDS, value: rules, onChange: setRules },
    sort: { fields: SORT_FIELDS, value: sort, onChange: setSort },
    view: (
      <ToggleGroup
        type="single"
        required
        variant="outline"
        aria-label="View"
        value={view}
        onValueChange={setView}
      >
        <ToggleGroupItem value="table">Table</ToggleGroupItem>
        <ToggleGroupItem value="board">Board</ToggleGroupItem>
      </ToggleGroup>
    ),
  }
}

const actions = (
  <>
    <Button variant="outline">
      <UploadIcon data-icon="inline-start" />
      Import
    </Button>
    <Button>Add Prospect</Button>
  </>
)

// The app's own component holding the toolbar's end.
function ProspectsEnd({ list }: { list: ReturnType<typeof useList> }) {
  return (
    <ListToolbarEnd>
      {list.view}
      <ListToolbarSort {...list.sort} />
      <ListToolbarActions>{actions}</ListToolbarActions>
    </ListToolbarEnd>
  )
}

/** One toolbar from its props (`#props`), and the same from its parts (`#parts`). */
export const PropsAndParts: Story = {
  render: function Render() {
    const list = useList()
    return (
      <div className="flex flex-col gap-10 p-4">
        <div id="props">
          <ListToolbar
            search={list.search}
            filters={list.filters}
            sort={list.sort}
            actions={actions}
          >
            {list.view}
          </ListToolbar>
        </div>
        <div id="parts">
          <ListToolbar>
            <ListToolbarSearch {...list.search} />
            <ListToolbarFilters {...list.filters} />
            <ProspectsEnd list={list} />
          </ListToolbar>
        </div>
      </div>
    )
  },
}

/** Parts inside elements of the app's own (`#wrapped`), Filter's beside a control of the app's, and the search alone (`#alone`). */
export const WrappedParts: Story = {
  render: function Render() {
    const list = useList()
    return (
      <div className="flex flex-col gap-10 p-4">
        <div id="wrapped">
          <ListToolbar>
            <div>
              <ListToolbarSearch {...list.search} />
            </div>
            <div className="flex items-center gap-2">
              <ListToolbarFilters {...list.filters} />
              <Button variant="outline">Archived</Button>
            </div>
            <ListToolbarEnd>
              <div>{list.view}</div>
              <div>
                <ListToolbarSort {...list.sort} />
              </div>
              <ListToolbarActions>{actions}</ListToolbarActions>
            </ListToolbarEnd>
          </ListToolbar>
        </div>
        <div id="alone">
          <ListToolbar>
            <div>
              <ListToolbarSearch {...list.search} />
            </div>
          </ListToolbar>
        </div>
        <div id="deep">
          <ListToolbar className="gap-4">
            <div className="flex flex-wrap gap-2">
              <form>
                <ListToolbarSearch {...list.search} />
              </form>
              <ListToolbarSort {...list.sort} />
            </div>
          </ListToolbar>
        </div>
        <div id="field">
          <ListToolbar>
            <Field>
              <ListToolbarSearch {...list.search} />
            </Field>
            <div>
              <ListToolbarEnd>
                <ListToolbarSort {...list.sort} />
              </ListToolbarEnd>
            </div>
          </ListToolbar>
        </div>
        <div id="dot">
          <ListToolbar>
            <ListToolbarSearch {...list.search} />
            <span data-testid="dot" className="size-2 rounded-full bg-primary" />
          </ListToolbar>
        </div>
        <div id="nowrap">
          <ListToolbar
            className="flex-nowrap"
            search={list.search}
            filters={list.filters}
            sort={list.sort}
            actions={actions}
          >
            {list.view}
          </ListToolbar>
        </div>
        {[
          "hidden sm:flex",
          "flex max-sm:hidden",
          "flex max-md:hidden",
          "flex max-lg:hidden",
          "flex max-2xl:hidden",
          "hidden max-w-xs max-md:gap-1 sm:flex",
          "flex not-sm:hidden",
          "flex max-[700px]:hidden",
        ].map((hidden, index) => (
          <div key={hidden} id={`off-phone-${index + 1}`}>
            <ListToolbar>
              <ListToolbarSearch {...list.search} />
              <div className={hidden}>
                <span>Sort by</span>
                <ListToolbarSort {...list.sort} />
              </div>
            </ListToolbar>
          </div>
        ))}
        {[
          "hidden max-sm:flex",
          "hidden max-sm:block",
          "hidden max-md:inline-flex",
          "hidden max-lg:grid",
        ].map((shown, index) => (
          <div key={shown} id={`phone-only-${index + 1}`}>
            <ListToolbar>
              <ListToolbarSearch {...list.search} />
              <div className={shown}>
                <ListToolbarSort {...list.sort} />
              </div>
            </ListToolbar>
          </div>
        ))}
        {[
          ["hidden max-sm:flex", <div key="inner"><ListToolbarSort {...list.sort} /></div>],
          ["flex sm:hidden", <ListToolbarEnd key="end"><ListToolbarSort {...list.sort} /></ListToolbarEnd>],
          [
            "flex items-center gap-2 lg:hidden",
            <React.Fragment key="label">
              <span className="max-sm:hidden">Sort by</span>
              <ListToolbarSort {...list.sort} />
            </React.Fragment>,
          ],
          [
            "flex items-center gap-2",
            <React.Fragment key="button">
              <Button variant="outline" className="max-sm:hidden">Export</Button>
              <ListToolbarSort {...list.sort} />
            </React.Fragment>,
          ],
        ].map(([classes, held], index) => (
          <div key={index} id={`left-empty-${index + 1}`}>
            <ListToolbar>
              <ListToolbarSearch {...list.search} />
              <div className={classes as string}>{held}</div>
            </ListToolbar>
          </div>
        ))}
        <div id="label-off-phone">
          <ListToolbar>
            <ListToolbarSearch {...list.search} />
            <div className="flex items-center gap-2">
              <span className="max-sm:hidden">Sort by</span>
              <ListToolbarSort {...list.sort} />
            </div>
          </ListToolbar>
        </div>
        <div id="hidden-input">
          <ListToolbar>
            <form>
              <ListToolbarSearch {...list.search} />
              <input type="hidden" name="scope" value="mine" />
            </form>
          </ListToolbar>
        </div>
      </div>
    )
  },
}

class Caught extends React.Component<
  { children: React.ReactNode },
  { message?: string }
> {
  state: { message?: string } = {}
  static getDerivedStateFromError(error: Error) {
    return { message: error.message }
  }
  render() {
    return this.state.message ? (
      <p role="alert">{this.state.message}</p>
    ) : (
      this.props.children
    )
  }
}

/** A part outside any list toolbar, which throws. */
export const PartOutside: Story = {
  render: () => (
    <Caught>
      <ListToolbarActions>{actions}</ListToolbarActions>
    </Caught>
  ),
}

/** A list toolbar given both its props and a part, which throws. */
export const PropAndParts: Story = {
  render: function Render() {
    const list = useList()
    return (
      <Caught>
        <ListToolbar search={list.search}>
          <ListToolbarSort {...list.sort} />
        </ListToolbar>
      </Caught>
    )
  },
}

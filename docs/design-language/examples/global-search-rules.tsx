import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  NoResults,
} from "aperia-ds5"
import { DoDont } from "../blocks"
import {
  Marked,
  Picture,
  serverSearch,
} from "./search-and-notifications.example"

// The Global Search page's rule pairs: the open dialog's list, drawn in place so each picture shows the rule without a
// click. The records stand in for the app's own.

const QUERY = "nor"
const FRAME = "h-auto w-full max-w-sm shadow-lg ring-[0.5px] ring-border"

/** The dialog's list for "nor". `plain` shows names alone, and `dimmed` fades it as the last results do. */
function Results({ plain, dimmed }: { plain?: boolean; dimmed?: boolean }) {
  return (
    <Command shouldFilter={false} label="Search" className={FRAME}>
      <CommandInput value={QUERY} readOnly placeholder="Search" />
      <CommandList className={dimmed ? "opacity-60" : undefined}>
        {serverSearch(QUERY)
          .slice(0, 2)
          .map((kind) => (
            <CommandGroup key={kind.key} heading={kind.heading}>
              {kind.rows.slice(0, 1).map((row) => (
                <CommandItem key={row.id} value={`${kind.key}-${row.id}`}>
                  {!plain && <Picture name={row.name} square={kind.square} />}
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate">
                      <Marked text={row.name} query={QUERY} />
                    </span>
                    {!plain && (
                      <span className="truncate text-xs text-muted-foreground">
                        {row.detail}
                      </span>
                    )}
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
      </CommandList>
    </Command>
  )
}

/** The list of a query whose answer has not come back, emptied at the key. */
function Emptied() {
  return (
    <Command shouldFilter={false} label="Search" className={FRAME}>
      <CommandInput value={QUERY} readOnly placeholder="Search" />
      <CommandList>
        <NoResults className="py-8" />
      </CommandList>
    </Command>
  )
}

export const globalSearchRules = {
  "Show each result with its picture, its name, and a detail line": (
    <DoDont
      good={<Results />}
      bad={<Results plain />}
      goodNote="Each result has a picture, its name, and a detail line that tells records apart."
      badNote="A plain list of names leaves records with the same name looking alike."
    />
  ),
  "Keep the last results on screen while new ones load": (
    <DoDont
      good={<Results dimmed />}
      bad={<Emptied />}
      goodNote="The last results stay, dimmed, until the new ones arrive."
      badNote="The list empties and says No Results at a key, before the answer arrives."
    />
  ),
}

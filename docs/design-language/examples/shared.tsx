import type { ReactNode } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  RecordLink,
} from "aperia-ds5"

export { EmptyMessage, IconButton, TitledCard } from "../recipes"

/**
 * A record's name as the docs show it: a link to the record's page, as an app writes it, that stays on the docs page
 * when clicked.
 */
export function NameLink({ children }: { children: ReactNode }) {
  return (
    <RecordLink href="#" onClick={(event) => event.preventDefault()}>
      {children}
    </RecordLink>
  )
}

export const TASKS = [
  {
    name: "Send the pricing proposal",
    owner: "Dana Whitfield",
    due: "11/24/2026",
  },
  {
    name: "Review the signed agreement",
    owner: "Marcus Lee",
    due: "11/27/2026",
  },
  { name: "Schedule onboarding", owner: "Priya Raman", due: "12/02/2026" },
]

/**
 * The tasks table as a card holds it: the first and last cells padded to the card title's line. With `extra` (a column
 * of buttons, for a Don't) it drops Owner, so the extra column shows in half a frame.
 */
export function TaskTable({
  extra,
}: {
  extra?: (task: (typeof TASKS)[number]) => ReactNode
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Task</TableHead>
          {!extra && <TableHead>Owner</TableHead>}
          <TableHead>Due</TableHead>
          {extra && <TableHead />}
        </TableRow>
      </TableHeader>
      <TableBody>
        {TASKS.map((t) => (
          <TableRow key={t.name}>
            <TableCell>
              <NameLink>{t.name}</NameLink>
            </TableCell>
            {!extra && <TableCell>{t.owner}</TableCell>}
            <TableCell>{t.due}</TableCell>
            {extra && <TableCell className="text-right">{extra(t)}</TableCell>}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/** A frame wide enough for a card: half the page in a Do / Don't pair, up to 42rem when the pair stacks. */
export function Wide({ children }: { children: ReactNode }) {
  return <div className="w-full max-w-2xl">{children}</div>
}

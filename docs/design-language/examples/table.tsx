import {
  CheckIcon,
  MoreHorizontalIcon,
  PencilIcon,
  Trash2Icon,
  UserPlusIcon,
} from "lucide-react"
import {
  Badge,
  Button,
  Separator,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  RecordLink,
} from "aperia-ds5"
import { DoDont, Example } from "../blocks"
import { forceState, useForcedStates } from "../states"
import { tableAnatomy } from "./table-anatomy"
import { IconButton, NameLink, TaskTable, TitledCard, Wide } from "./shared"

const CONTACTS = [
  {
    name: "Dana Whitfield",
    phone: "(214) 555-0142",
    email: "dana@northwind.com",
  },
  {
    name: "Marcus Lee",
    phone: "(469) 555-0187",
    email: "marcus@blueharbor.com",
  },
]

function Contacts({ links }: { links: boolean }) {
  const link = "text-link underline underline-offset-2"
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Phone</TableHead>
          <TableHead>Email</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {CONTACTS.map((c) => (
          <TableRow key={c.name}>
            <TableCell>
              <NameLink>{c.name}</NameLink>
            </TableCell>
            <TableCell className="tabular-nums">
              {links ? <span className={link}>{c.phone}</span> : c.phone}
            </TableCell>
            <TableCell>
              {links ? <span className={link}>{c.email}</span> : c.email}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

const count = <span>3</span>

function inCard(table: React.ReactNode) {
  return (
    <Wide>
      <TitledCard title="Tasks" figure={count}>
        {table}
      </TitledCard>
    </Wide>
  )
}

/**
 * A row in each state, named in its first cell, with the task's name as its link. Hover is the row's own state style,
 * and focus the name link's, each marked with `data-force`.
 */
function RowStates() {
  useForcedStates()
  const rows = [
    { state: "Resting", props: {}, link: {} },
    { state: "Under the pointer", props: forceState("hover"), link: {} },
    { state: "Name focused", props: {}, link: forceState("focus") },
    { state: "Selected", props: { "data-state": "selected" }, link: {} },
  ]
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>State</TableHead>
          <TableHead>Task</TableHead>
          <TableHead>Owner</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.state} {...row.props}>
            <TableCell className="text-muted-foreground">{row.state}</TableCell>
            <TableCell>
              <RecordLink href="#" onClick={(event) => event.preventDefault()} {...row.link}>
                Send the pricing proposal
              </RecordLink>
            </TableCell>
            <TableCell>Dana Whitfield</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

function LongCells() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Prospect</TableHead>
          <TableHead>Stage</TableHead>
          <TableHead>Notes</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>
            Northwind Payments International Holdings and Subsidiary Services
          </TableCell>
          <TableCell>
            <Badge variant="outline">Negotiation</Badge>
          </TableCell>
          <TableCell className="whitespace-normal">
            Asked for a revised pricing proposal after the compliance review.
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}

function NamedSwitch({ name }: { name?: string }) {
  return (
    <Table className="w-72">
      <TableHeader>
        <TableRow>
          <TableHead>Event</TableHead>
          <TableHead>Email</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Deal changed stage</TableCell>
          <TableCell>
            <Switch size="sm" defaultChecked aria-label={name} />
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}

export const tableExamples = {
  Anatomy: tableAnatomy,
  // The live states sit under Behavior's states table.
  "States and feedback": (
    <Example caption="Each row shows the state named in its first cell.">
      {inCard(<RowStates />)}
    </Example>
  ),
  "Layout and sizing": (
    <Example caption="A long name ends in an ellipsis, the badge stays whole, and a cell set to wrap shows its text in full. A frame narrower than the table, as on a phone, scrolls sideways.">
      <div className="w-full max-w-2xl">
        <LongCells />
      </div>
    </Example>
  ),
  "Put the column headings right under the card header": (
    <DoDont
      stack
      good={inCard(<TaskTable />)}
      bad={inCard(
        <>
          <Separator />
          <TaskTable />
        </>
      )}
      badNote="a line between the title and the headings"
    />
  ),
}

// The rules for a table's rows and cells, on the Data Table page, each keyed to its rule's heading.
export const tableRowRuleExamples = {
  "Name a control in a cell by its row and its column": (
    <DoDont
      stack
      good={<NamedSwitch name="Deal changed stage, Email" />}
      bad={<NamedSwitch />}
      badNote="a switch with no name"
    />
  ),
  "Link the record's name": (
    <DoDont
      stack
      good={inCard(<TaskTable />)}
      bad={inCard(
        <TaskTable
          extra={() => (
            <Button variant="outline" size="xs">
              Open
            </Button>
          )}
        />
      )}
      badNote="an Open button on each row"
    />
  ),
  "Put a row's actions in its More Actions menu": (
    <DoDont
      stack
      good={inCard(
        <TaskTable
          extra={(t) => (
            <span className="inline-flex">
              <IconButton label={`Mark ${t.name} complete`}>
                <CheckIcon />
              </IconButton>
              <IconButton label={`More actions for ${t.name}`}>
                <MoreHorizontalIcon />
              </IconButton>
            </span>
          )}
        />
      )}
      bad={inCard(
        <TaskTable
          extra={(t) => (
            <span className="inline-flex">
              <IconButton label={`Mark ${t.name} complete`}>
                <CheckIcon />
              </IconButton>
              <IconButton label={`Edit ${t.name}`}>
                <PencilIcon />
              </IconButton>
              <IconButton label={`Reassign ${t.name}`}>
                <UserPlusIcon />
              </IconButton>
              <IconButton label={`Delete ${t.name}`}>
                <Trash2Icon />
              </IconButton>
            </span>
          )}
        />
      )}
      badNote="an icon button for every action"
    />
  ),
  "Keep table rows plain": (
    <DoDont
      stack
      good={inCard(<TaskTable />)}
      bad={
        <Wide>
          <TitledCard title="Tasks" figure={count}>
            <div className="[&_tbody_tr:nth-child(odd)]:bg-muted">
              <TaskTable />
            </div>
          </TitledCard>
        </Wide>
      }
    />
  ),
  "Show contact details as plain text": (
    <DoDont
      stack
      good={
        <div className="w-full max-w-xl">
          <TitledCard title="Contacts">
            <Contacts links={false} />
          </TitledCard>
        </div>
      }
      bad={
        <div className="w-full max-w-xl">
          <TitledCard title="Contacts">
            <Contacts links />
          </TitledCard>
        </div>
      }
      badNote="a column of blue, underlined links"
    />
  ),
}

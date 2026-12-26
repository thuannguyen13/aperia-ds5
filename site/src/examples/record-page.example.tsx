import {
  ArrowRightIcon,
  MailIcon,
  PencilIcon,
  PlusIcon,
  StickyNoteIcon,
  XIcon,
} from "lucide-react"
import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  CardContent,
  Checkbox,
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
  PageHeader,
  RecordActions,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "aperia-ds5"
import {
  DetailRow,
  DetailSection,
  MoneyValue,
  PeopleStack,
  RecordActivity,
  ShowMore,
  StatTile,
  Timeline,
  TimelineEntry,
  TimelineSaid,
  TimelineWhen,
  TitledCard,
} from "../recipes"
import { formatCurrency } from "@/lib/format"

const hoursAgo = (hours: number) => new Date(Date.now() - hours * 3_600_000)
const strong = (text: string) => <span className="text-foreground">{text}</span>

const TEAM = [
  { id: 1, name: "Dana Whitfield", role: "Owner" },
  { id: 2, name: "Marcus Lee", role: "Sales Rep", detail: "40% commission" },
  { id: 3, name: "Priya Nair", role: "Solutions Engineer" },
  { id: 4, name: "Sam Ortega", role: "Sales Rep" },
]

const LINES = [
  { product: "Card Processing", rate: "2.45% + $0.10", volume: 3_400_000 },
  { product: "ACH Payments", rate: "$0.25 per item", volume: 800_000 },
]

const TASKS = [
  { title: "Send Proposal", type: "Email", done: true, when: "11/20/2026" },
  { title: "Pricing Review", type: "Meeting", done: false, when: "12/02/2026" },
]

function LinesCard() {
  return (
    <TitledCard
      title="Line Items"
      action={
        <Button variant="outline">
          <PencilIcon data-icon="inline-start" />
          Edit
        </Button>
      }
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            <TableHead>Rate</TableHead>
            <TableHead className="text-right">Monthly Volume</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {LINES.map((line) => (
            <TableRow key={line.product}>
              <TableCell>{line.product}</TableCell>
              <TableCell className="tabular-nums">{line.rate}</TableCell>
              <TableCell className="text-right">
                <MoneyValue value={line.volume} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TitledCard>
  )
}

function DetailsCard() {
  return (
    <TitledCard title="Details">
      <CardContent className="pb-4">
        <DetailSection>
          <DetailRow label="Source">Partner referral</DetailRow>
          <DetailRow label="Current Processor">Heartland</DetailRow>
          <DetailRow label="Contract Ends">03/31/2027</DetailRow>
        </DetailSection>
      </CardContent>
    </TitledCard>
  )
}

function TasksCard() {
  return (
    <TitledCard
      title="Tasks"
      action={
        <Button variant="outline">
          <PlusIcon data-icon="inline-start" />
          Add Task
        </Button>
      }
    >
      <ItemGroup className="pb-1">
        {TASKS.map((task) => (
          <Item key={task.title} size="sm" className="rounded-none px-4">
            <ItemMedia>
              {/* eslint-disable-next-line aperia/control-in-field -- a task's done box in its Item row, named by the task; the row is not yet a Field (reported for the record page's next pass) */}
              <Checkbox defaultChecked={task.done} aria-label={task.title} />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{task.title}</ItemTitle>
              <ItemDescription>{task.type}</ItemDescription>
            </ItemContent>
            <span className="text-xs text-muted-foreground tabular-nums">
              {task.when}
            </span>
          </Item>
        ))}
      </ItemGroup>
    </TitledCard>
  )
}

function NotesCard() {
  return (
    <RecordActivity
      title="Notes"
      items={[0]}
      add={
        <Button variant="outline">
          <PlusIcon data-icon="inline-start" />
          Add Note
        </Button>
      }
      list={() => (
        <Timeline>
          <TimelineEntry icon={StickyNoteIcon} title="Note" boxed last>
            <div className="self-stretch rounded-lg bg-muted/60 px-3 py-2">
              <ShowMore className="text-xs leading-5 text-foreground">
                Wants interchange-plus pricing before their board meets on the
                14th.
              </ShowMore>
            </div>
            <TimelineWhen date={hoursAgo(26)} user="Marcus Lee" />
          </TimelineEntry>
        </Timeline>
      )}
    />
  )
}

function ContactsCard() {
  return (
    <TitledCard title="Contacts">
      <ItemGroup className="pb-2">
        {[
          { name: "Alicia Moreno", role: "CFO" },
          { name: "Ben Carter", role: "Controller" },
        ].map((person) => (
          <Item key={person.name} size="sm" className="rounded-none px-4">
            <ItemMedia>
              <Avatar size="sm">
                <AvatarFallback>
                  {person.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{person.name}</ItemTitle>
              <ItemDescription>{person.role}</ItemDescription>
            </ItemContent>
          </Item>
        ))}
      </ItemGroup>
    </TitledCard>
  )
}

function ActivityCard() {
  return (
    <RecordActivity
      items={[0, 1]}
      list={() => (
        <Timeline>
          <TimelineEntry icon={ArrowRightIcon} title="Stage change">
            <TimelineSaid>
              Changed stage from {strong("Demo")} to {strong("Proposal")}
            </TimelineSaid>
            <TimelineWhen date={hoursAgo(30)} user="Dana Whitfield" />
          </TimelineEntry>
          <TimelineEntry icon={MailIcon} title="Email" last>
            <TimelineSaid>Sent {strong("Pricing proposal")}</TimelineSaid>
            <TimelineWhen date={hoursAgo(80)} user="Marcus Lee" />
          </TimelineEntry>
        </Timeline>
      )}
    />
  )
}

/** The opportunity's page alone, for a frame that is the whole window (the desktop and phone frames). */
export function RecordPageContent() {
  return (
    <>
      <PageHeader
        title="Northwind Card Processing"
        subtitle="Opportunity #659 · Northwind Payments"
        media={
          <Avatar size="xl" shape="square">
            <AvatarFallback>NP</AvatarFallback>
          </Avatar>
        }
        actions={<Button variant="outline">Send Email</Button>}
        menu={
          <RecordActions
            onEdit={() => {}}
            onDelete={() => {}}
            actions={[
              {
                label: "Change Stage",
                icon: ArrowRightIcon,
                onSelect: () => {},
              },
              {
                label: "Close as Lost",
                icon: XIcon,
                onSelect: () => {},
                destructive: true,
              },
            ]}
          />
        }
        properties={[
          ["Stage", <Badge variant="outline">Proposal</Badge>],
          ["Expected Close", "12/15/2026"],
          ["Monthly Volume", <MoneyValue value={4_200_000} />],
          [
            "Sales Team",
            <PeopleStack
              people={TEAM}
              title="Sales Team"
              empty="No sales team"
            />,
          ],
        ]}
      />
      <div className="grid grid-cols-2 gap-4 @min-page-md:grid-cols-4">
        <StatTile label="Monthly Volume" value={formatCurrency(4_200_000)} />
        <StatTile label="Annual Revenue" value={formatCurrency(186_400)} />
        <StatTile label="Days in Stage" value="12" />
        <StatTile label="Tasks Done" value="1 of 2" />
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 @min-page-lg:grid-cols-12">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 @min-page-lg:col-span-9">
          <LinesCard />
          <DetailsCard />
          <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 @min-page-lg:grid-cols-2">
            <TasksCard />
            <NotesCard />
          </div>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 @min-page-lg:col-span-3">
          <ContactsCard />
          <ActivityCard />
        </div>
      </div>
    </>
  )
}

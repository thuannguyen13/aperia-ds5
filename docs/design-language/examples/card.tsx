import { PlusIcon } from "lucide-react"
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  PageHeader,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { StateCards, forceState } from "../states"
import { TaskTable, TitledCard, Wide } from "./shared"

const add = (
  <Button variant="outline">
    <PlusIcon />
    Add
  </Button>
)
const count = <span>3</span>

const note = (
  <CardContent className="pb-4 text-muted-foreground">
    Send the pricing proposal by Friday.
  </CardContent>
)

const PROSPECTS = [
  ["Northwind Payments", "Proposal"],
  ["Contoso Retail", "Discovery"],
  ["Fabrikam Foods", "Demo"],
]

/** The Prospects page: its table in a card with no header under the page header, or in a card titled Prospects. */
function ProspectsPage({ titled }: { titled: boolean }) {
  const table = (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Stage</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {PROSPECTS.map(([name, stage]) => (
          <TableRow key={name}>
            <TableCell className="font-medium">{name}</TableCell>
            <TableCell>{stage}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
  return (
    <Wide>
      <div className="flex flex-col gap-4 text-left">
        <PageHeader title="Prospects" />
        {titled ? (
          <TitledCard title="Prospects">{table}</TitledCard>
        ) : (
          <Card className="gap-0 py-0">{table}</Card>
        )}
      </div>
    </Wide>
  )
}

const sized = (size: "default" | "sm") => (
  <Card size={size} className="w-56">
    <CardHeader>
      <CardTitle>Tasks</CardTitle>
    </CardHeader>
    <CardContent className="text-muted-foreground">3 open</CardContent>
  </Card>
)

export const cardExamples = {
  Sizes: <LiveOptions items={{ default: sized("default"), sm: sized("sm") }} />,
  // A collapsible card's states, each the real card: Focus marks the title's button with the focus state's own styles.
  States: (
    <StateCards
      items={[
        {
          label: "Open",
          node: (
            <TitledCard
              title="Tasks"
              figure={count}
              collapsible
              className="w-full"
            >
              {note}
            </TitledCard>
          ),
        },
        {
          label: "Closed",
          node: (
            <TitledCard
              title="Tasks"
              figure={count}
              collapsible
              defaultOpen={false}
              className="w-full"
            >
              {note}
            </TitledCard>
          ),
        },
        {
          label: "Focus",
          node: (
            <div {...forceState("focus")} className="w-full">
              <TitledCard title="Tasks" figure={count} collapsible>
                {note}
              </TitledCard>
            </div>
          ),
        },
      ]}
    />
  ),
  "Head every card the same way": (
    <DoDont
      stack
      good={
        <Wide>
          <TitledCard title="Tasks" figure={count} action={add}>
            <TaskTable />
          </TitledCard>
        </Wide>
      }
      bad={
        <Wide>
          <Card>
            <CardContent className="flex flex-col gap-2">
              <h2 className="text-2xl font-bold">Tasks (3)</h2>
              <Button className="w-fit">Add New Task</Button>
            </CardContent>
            <TaskTable />
          </Card>
        </Wide>
      }
      badNote="its own header, as large as a page title"
    />
  ),
  "Hide content with the title, not text buttons": (
    <DoDont
      good={
        <Wide>
          <TitledCard
            title="Tasks"
            figure={count}
            collapsible
            defaultOpen={false}
          >
            <TaskTable />
          </TitledCard>
        </Wide>
      }
      bad={
        <Wide>
          <TitledCard
            title="Tasks"
            figure={count}
            action={
              <Button variant="link" size="sm">
                Show
              </Button>
            }
          >
            {null}
          </TitledCard>
        </Wide>
      }
    />
  ),
  "Put tabs inside the card": (
    <DoDont
      good={
        <Wide>
          <TitledCard title="Activity">
            <CardContent className="pb-4">
              <Tabs defaultValue="notes">
                <TabsList>
                  <TabsTrigger value="notes">Notes</TabsTrigger>
                  <TabsTrigger value="calls">Calls</TabsTrigger>
                </TabsList>
                <TabsContent
                  value="notes"
                  className="pt-2 text-muted-foreground"
                >
                  Sent the revised pricing.
                </TabsContent>
                <TabsContent
                  value="calls"
                  className="pt-2 text-muted-foreground"
                >
                  Intro call with the CFO.
                </TabsContent>
              </Tabs>
            </CardContent>
          </TitledCard>
        </Wide>
      }
      bad={
        <Wide>
          <Tabs defaultValue="notes" className="gap-3">
            <TabsList>
              <TabsTrigger value="notes">Notes</TabsTrigger>
              <TabsTrigger value="calls">Calls</TabsTrigger>
            </TabsList>
            <TabsContent value="notes">
              <TitledCard title="Activity">
                <CardContent className="pb-4 text-muted-foreground">
                  Sent the revised pricing.
                </CardContent>
              </TitledCard>
            </TabsContent>
          </Tabs>
        </Wide>
      }
      badNote="tabs floating above the card"
    />
  ),
  "Give a card a header only when its group needs a name": (
    <DoDont
      good={<ProspectsPage titled={false} />}
      bad={<ProspectsPage titled />}
      goodNote="The page header names the list, and its card has no header."
      badNote="Prospects twice, on the page and on its card."
    />
  ),
}

import type { ReactNode } from "react"
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
  PageHeader,
} from "aperia-ds5"
import { DoDont } from "../blocks"

// The Page Header page's rule pairs: a header drawn twice, so each picture shows the rule without a click. The records
// stand in for the app's own. Outside a pane header the title has no crumb to fill, so it shows on the page alone.

function Frame({ children }: { children: ReactNode }) {
  return <div className="flex w-full max-w-md flex-col gap-4">{children}</div>
}

function DateRange() {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="range">Date Range</Label>
      <Input id="range" className="w-48" defaultValue="Last 30 Days" readOnly />
    </div>
  )
}

export const pageHeaderRules = {
  "Name the page once": (
    <DoDont
      good={
        <Frame>
          <PageHeader
            title="Prospects"
            actions={<Button>Add Prospect</Button>}
          />
        </Frame>
      }
      bad={
        <Frame>
          <PageHeader
            title="Prospects"
            actions={<Button>Add Prospect</Button>}
          />
          <Card>
            <CardHeader>
              <CardTitle>Prospects</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              The first card repeats the page's name.
            </CardContent>
          </Card>
        </Frame>
      }
      goodNote="The title is the one place the page's name is written."
      badNote="The first card repeats the name the title already gives."
    />
  ),
  "Keep the header to the page's name, actions, and facts": (
    <DoDont
      good={
        <Frame>
          <PageHeader title="Dashboard" />
          <DateRange />
        </Frame>
      }
      bad={
        <Frame>
          <PageHeader title="Dashboard" actions={<DateRange />} />
        </Frame>
      }
      goodNote="The date range sits on a row of its own under the header."
      badNote="A filter sits among the header's actions, a field with a label over it."
    />
  ),
  "Start a record's subtitle with its kind and number": (
    <DoDont
      good={
        <Frame>
          <PageHeader
            title="Northwind Payments"
            subtitle="Opportunity #659 · Card issuing"
          />
        </Frame>
      }
      bad={
        <Frame>
          <PageHeader title="Northwind Payments" subtitle="#659" />
        </Frame>
      }
      goodNote="The subtitle opens with the record's kind and number."
      badNote="The number alone does not say what kind of record this is."
    />
  ),
}

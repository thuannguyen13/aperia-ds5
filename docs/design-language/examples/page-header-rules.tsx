import { useState, type ReactNode } from "react"
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  DatePicker,
  PageHeader,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  type DayRange,
} from "aperia-ds5"
import { DoDont } from "../blocks"

// The Page Header page's rule pairs: a header drawn twice, so each picture shows the rule without a click. The records
// stand in for the app's own. Outside a pane header the title has no crumb to fill, so it shows on the page alone.

function Frame({ children }: { children: ReactNode }) {
  return <div className="flex w-full max-w-md flex-col gap-4">{children}</div>
}

function DateRange() {
  const [range, setRange] = useState<DayRange>({ from: "2026-11-01", to: "2026-11-30" })
  return <DatePicker mode="range" aria-label="Date Range" value={range} onChange={setRange} />
}

function StageFilter() {
  return (
    <Select>
      <SelectTrigger className="w-32" aria-label="Stage">
        <SelectValue placeholder="Stage" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="proposal">Proposal</SelectItem>
      </SelectContent>
    </Select>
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
          <PageHeader title="Dashboard" actions={<DateRange />} />
        </Frame>
      }
      bad={
        <Frame>
          <PageHeader
            title="Prospects"
            actions={
              <>
                <StageFilter />
                <Button>Add Prospect</Button>
              </>
            }
          />
        </Frame>
      }
      goodNote="The date range changes everything the dashboard shows, so it sits among the header's actions."
      badNote="A filter for the list of prospects sits in the header, away from the list's toolbar."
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

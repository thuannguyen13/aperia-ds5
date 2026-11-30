import type { ReactNode } from "react"
import {
  CircleAlertIcon,
  InfoIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  PageHeader,
} from "aperia-ds5"
import { DoDont, Example, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DetailRow, DetailSection, IconButton, TitledCard } from "../recipes"
import { AppStatusColors } from "./app-status"

const PARTS = [
  <AnatomyPart name="Container">
    The box that holds the message, as wide as its container.
  </AnatomyPart>,
  <AnatomyPart name="Icon" optional>
    A symbol that shows the kind of message.
  </AnatomyPart>,
  <AnatomyPart name="Title">
    What the message is about, in a few words.
  </AnatomyPart>,
  <AnatomyPart name="Description" optional>
    What the message means for users and what to do.
  </AnatomyPart>,
  <AnatomyPart name="Action" optional>
    One button at the top right, such as Try Again.
  </AnatomyPart>,
]

// The warning's amber is the app's own status pair, stood in for by app-status.tsx: the fill on the alert, the color on
// the icon alone, so the title and the description stay neutral (the color rule on Color).
const WARNING_FILL = "bg-status-amber"
const WARNING_ICON = "text-status-amber-foreground"

const tryAgain = (
  <AlertAction>
    <Button variant="outline" size="sm">
      Try Again
    </Button>
  </AlertAction>
)

function Closed({ closable = false }: { closable?: boolean }) {
  return (
    <Alert role="status">
      <InfoIcon />
      <AlertTitle>Closed Opportunity</AlertTitle>
      <AlertDescription>
        Closed opportunities cannot be changed.
      </AlertDescription>
      {closable && (
        <AlertAction>
          <IconButton label="Close" size="icon-xs">
            <XIcon />
          </IconButton>
        </AlertAction>
      )}
    </Alert>
  )
}

function Stale() {
  return (
    <Alert role="status" className={WARNING_FILL}>
      <TriangleAlertIcon className={WARNING_ICON} />
      <AlertTitle>Figures Out of Date</AlertTitle>
      <AlertDescription>
        Volume figures are from 11/22/2026. Today&apos;s figures arrive after
        06:00 AM CST.
      </AlertDescription>
    </Alert>
  )
}

function Outage() {
  return (
    <Alert variant="destructive">
      <CircleAlertIcon />
      <AlertTitle>Service Outage</AlertTitle>
      <AlertDescription>
        The file service is not responding. Try again in a few minutes.
      </AlertDescription>
    </Alert>
  )
}

function ImportFailed() {
  return (
    <Alert variant="destructive">
      <CircleAlertIcon />
      <AlertTitle>Import Failed</AlertTitle>
      <AlertDescription>
        The import could not finish. Try again.
      </AlertDescription>
      {tryAgain}
    </Alert>
  )
}

function Header() {
  return (
    <PageHeader
      title="Acme Renewal"
      subtitle="Opportunity #659"
      properties={[
        [
          "Stage",
          <Badge key="stage" variant="outline">
            Closed Won
          </Badge>,
        ],
      ]}
    />
  )
}

function Details() {
  return (
    <TitledCard title="Details">
      <div className="px-4 pb-4">
        <DetailSection>
          <DetailRow label="Owner">Dana Whitfield</DetailRow>
          <DetailRow label="Close Date">10/30/2026</DetailRow>
        </DetailSection>
      </div>
    </TitledCard>
  )
}

function Page({ children }: { children: ReactNode }) {
  return (
    <div className="@container flex w-full flex-col gap-5 rounded-lg bg-background p-4">
      {children}
    </div>
  )
}

export const alertExamples = {
  Variants: (
    <LiveOptions
      items={{
        default: (
          <Alert className="w-72">
            <InfoIcon />
            <AlertTitle>Record Closed</AlertTitle>
          </Alert>
        ),
        destructive: (
          <Alert variant="destructive" className="w-72">
            <CircleAlertIcon />
            <AlertTitle>Import Failed</AlertTitle>
          </Alert>
        ),
      }}
    />
  ),
  Anatomy: (
    <Anatomy
      legend={PARTS}
      targets={{
        1: { selector: "[data-slot=alert]", side: "bottom", align: "start" },
        2: { selector: "[data-slot=alert] > svg", side: "left" },
        3: { selector: "[data-slot=alert-title]", side: "top", align: "start" },
        4: {
          selector: "[data-slot=alert-description]",
          side: "bottom",
          align: "end",
        },
        5: { selector: "[data-slot=alert-action]", side: "top" },
      }}
    >
      <Alert className="w-[28rem] max-w-full">
        <TriangleAlertIcon />
        <AlertTitle>Figures Out of Date</AlertTitle>
        <AlertDescription>Volume figures are from 11/22/2026.</AlertDescription>
        {tryAgain}
      </Alert>
    </Anatomy>
  ),
  "Make an error the destructive variant": (
    <DoDont
      good={
        <Alert variant="destructive" className="w-80">
          <CircleAlertIcon />
          <AlertTitle>Import Failed</AlertTitle>
          <AlertDescription>12 rows have no email.</AlertDescription>
        </Alert>
      }
      bad={
        <Alert className="w-80 border-red-300 bg-red-50 text-red-700">
          <CircleAlertIcon />
          <AlertTitle>Import Failed</AlertTitle>
          <AlertDescription>12 rows have no email.</AlertDescription>
        </Alert>
      }
      badNote="Raw red classes on a default alert, which do not follow the error color or Dark mode."
    />
  ),
  "Put the action in the alert's action slot": (
    <DoDont
      good={
        <Alert variant="destructive" className="w-80">
          <CircleAlertIcon />
          <AlertTitle>Import Failed</AlertTitle>
          <AlertDescription>12 rows have no email.</AlertDescription>
          {tryAgain}
        </Alert>
      }
      bad={
        <Alert variant="destructive" className="w-80">
          <CircleAlertIcon />
          <AlertTitle>Import Failed</AlertTitle>
          <AlertDescription>
            12 rows have no email.
            <Button variant="outline" size="sm" className="mt-2 block">
              Try Again
            </Button>
          </AlertDescription>
        </Alert>
      }
      badNote="The button sits in the text, so it moves with it."
    />
  ),
  Principles: (
    <>
      <Example
        caption="Information: a neutral alert with the information icon."
        className="flex-col items-stretch"
      >
        <Closed />
      </Example>
      <Example
        caption="A warning: the app's pale warning fill (amber here) and a colored icon, with neutral text."
        className="flex-col items-stretch"
      >
        <AppStatusColors />
        <Stale />
      </Example>
      <Example
        caption="An error: the destructive variant colors only its icon, and Try Again keeps its button's colors."
        className="flex-col items-stretch"
      >
        <ImportFailed />
      </Example>
    </>
  ),
  "Show one alert about the page, under the page header": (
    <DoDont
      stack
      good={
        <Page>
          <Header />
          <Outage />
          <Details />
        </Page>
      }
      bad={
        <Page>
          <Outage />
          <Closed />
          <Header />
          <Details />
        </Page>
      }
      badNote="two alerts, stacked above the page header"
    />
  ),
}

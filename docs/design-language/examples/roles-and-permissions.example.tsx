import { useState } from "react"
import { BellIcon } from "lucide-react"
import {
  Alert,
  AlertDescription,
  Button,
  Label,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Card,
} from "aperia-ds5"
import { TableGroupRow } from "../recipes"
import { Screen } from "./before-after"

type Event = { id: string; feature: string; label: string }
const EVENTS: Event[] = [
  { id: "assigned", feature: "Pipeline", label: "Opportunity assignment" },
  { id: "stage", feature: "Pipeline", label: "Stage change" },
  { id: "task-due", feature: "Tasks", label: "Task due today" },
]
const CHANNELS = ["In App", "Email"] as const
const FEATURES = [...new Set(EVENTS.map((event) => event.feature))]

function NotificationTable({
  value,
  onChange,
}: {
  value: Record<string, boolean>
  onChange: (key: string, on: boolean, event: Event) => void
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Event</TableHead>
          {CHANNELS.map((channel) => (
            <TableHead key={channel}>{channel}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {FEATURES.map((feature) => (
          <NotificationGroup
            key={feature}
            feature={feature}
            value={value}
            onChange={onChange}
          />
        ))}
      </TableBody>
    </Table>
  )
}

function NotificationGroup({
  feature,
  value,
  onChange,
}: {
  feature: string
  value: Record<string, boolean>
  onChange: (key: string, on: boolean, event: Event) => void
}) {
  return (
    <>
      <TableGroupRow colSpan={CHANNELS.length + 1}>{feature}</TableGroupRow>
      {EVENTS.filter((event) => event.feature === feature).map((event) => (
        <TableRow key={event.id} className="hover:bg-transparent">
          <TableCell>{event.label}</TableCell>
          {CHANNELS.map((channel) => {
            const key = `${event.id}:${channel}`
            return (
              <TableCell key={channel}>
                <Label>
                  <Switch
                    size="sm"
                    checked={value[key] ?? false}
                    aria-label={`${event.feature}: ${event.label}, ${channel}`}
                    onCheckedChange={(on) => onChange(key, on, event)}
                  />
                  {value[key] ? "Yes" : "No"}
                </Label>
              </TableCell>
            )
          })}
        </TableRow>
      ))}
    </>
  )
}

/** Notification Settings: a sheet laid out like Roles, each switch saved at once; Email on Task due today is refused. */
export function NotificationSettingsExample() {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState<Record<string, boolean>>({
    "assigned:In App": true,
    "assigned:Email": true,
    "stage:In App": true,
    "task-due:In App": true,
  })
  const [refusal, setRefusal] = useState<string | null>(null)

  return (
    <Screen
      caption="Open the sheet. Each switch saves at once; turning on Email for Task due today is refused, so it flips back and says why."
      className="items-start"
    >
      <Button variant="outline" onClick={() => setOpen(true)}>
        <BellIcon data-icon="inline-start" />
        Notification Settings
      </Button>
      <Sheet
        open={open}
        onOpenChange={(next) => {
          setOpen(next)
          setRefusal(null)
        }}
      >
        <SheetContent className="data-[side=right]:sm:max-w-xl">
          <SheetHeader className="border-b">
            <SheetTitle>Notification Settings</SheetTitle>
          </SheetHeader>
          {refusal && (
            <Alert variant="destructive">
              <AlertDescription>{refusal}</AlertDescription>
            </Alert>
          )}
          <Card>
            <NotificationTable
              value={value}
              onChange={(key, on, event) => {
                setRefusal(null)
                // The server refuses this one: the switch stays as it was and the reason shows above the table.
                if (event.id === "task-due" && key.endsWith("Email") && on) {
                  setRefusal(
                    "Email for Task due today is off for your team. Ask an admin to turn it on."
                  )
                  return
                }
                setValue((was) => ({ ...was, [key]: on }))
              }}
            />
          </Card>
        </SheetContent>
      </Sheet>
    </Screen>
  )
}

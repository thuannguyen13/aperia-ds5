import { useState } from "react"
import { CircleAlertIcon, InboxIcon, PlusIcon, XIcon } from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Badge,
  Button,
  Input,
} from "aperia-ds5"
import { cn } from "@/lib/utils"
import { DoDont, Example } from "../blocks"
import { IconButton } from "./shared"
import { AppStatusColors, STATES } from "./app-status"

// Live examples for the Foundations pages, keyed by the skill files' headings. base.css is the only place a value
// lives: every sample here is drawn from its CSS variables (or the components' own classes), and the value printed
// beside it is read from the browser at render time, in the Light or Dark frame it sits in.

// ─── Color ────────────────────────────────────────────────────────────────

/** A menu's rows with the second highlighted, in a Light and a Dark panel side by side. */
function HoverRows({ highlight }: { highlight: string }) {
  return (
    <div className="grid w-full grid-cols-2 gap-3">
      {["", "dark"].map((mode) => (
        <div key={mode} className={mode}>
          <div className="flex flex-col rounded-lg bg-popover p-1 text-sm text-popover-foreground ring-[0.5px] ring-border">
            {["Edit", "Duplicate", "Archive"].map((label, i) => (
              <span
                key={label}
                className={cn("rounded-md px-2 py-1.5", i === 1 && highlight)}
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export const colorExamples = {
  "Keep each color for what it marks": (
    <DoDont
      good={
        <div className="grid w-full max-w-64 gap-3">
          <h3 className="text-base font-semibold">Tasks</h3>
          <Button className="justify-self-start">
            <PlusIcon />
            Add Task
          </Button>
          <Alert variant="destructive">
            <CircleAlertIcon />
            <AlertTitle>Import Failed</AlertTitle>
            <AlertDescription>The import could not finish.</AlertDescription>
          </Alert>
        </div>
      }
      bad={
        <div className="grid w-full max-w-64 gap-3">
          <h3 className="flex items-center gap-1.5 text-base font-semibold text-primary">
            <InboxIcon className="size-4" />
            Tasks
          </h3>
          <Badge className="justify-self-start">Active</Badge>
          <Alert variant="destructive">
            <CircleAlertIcon />
            <AlertTitle>Import Failed</AlertTitle>
            <AlertDescription className="text-destructive">
              The import could not finish.
            </AlertDescription>
          </Alert>
        </div>
      }
      goodNote="Color on the main button and the error's icon; the heading and the text stay neutral."
      badNote="A primary heading and icon, a bare primary badge as a state, and a red alert description."
    />
  ),
  "Pick the role, not a fixed value": (
    <DoDont
      good={<HoverRows highlight="bg-muted" />}
      bad={<HoverRows highlight="bg-[#ececec]" />}
    />
  ),
  "Pair every color with a word or an icon": (
    <DoDont
      good={
        <>
          <AppStatusColors />
          <Badge variant={STATES.overdue.variant}>{STATES.overdue.label}</Badge>
        </>
      }
      bad={<span className="font-medium text-destructive tabular-nums">3</span>}
      goodNote="The app's Overdue badge: the color and the word."
      badNote="A red number alone."
    />
  ),
}

// ─── Spacing ────────────────────────────────────────────────────────────────

/** A filter row: two fields and the × after them, spaced box to box (good) or with the × pulled in to its icon (bad). */
function SpacedRow({ good }: { good: boolean }) {
  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)_minmax(0,1fr)_1.375rem] items-center gap-2 rounded-lg bg-background p-3 ring-[0.5px] ring-border">
      <Input aria-label="Column" defaultValue="MC Band" />
      <Input aria-label="Value" defaultValue="High" />
      <IconButton
        label="Remove Filter"
        className={good ? undefined : "-ml-1.5"}
      >
        <XIcon />
      </IconButton>
    </div>
  )
}

export const spacingExamples = {
  "Measure a gap from a control's border": (
    <DoDont
      good={<SpacedRow good />}
      bad={<SpacedRow good={false} />}
      goodNote="One gap from field to field, and from the last field to the ×'s button."
      badNote="The ×'s button pulled toward its field by a negative margin."
    />
  ),
}

// ─── Sizes ─────────────────────────────────────────────────────────────────

export const sizesExamples = {
  "Give controls side by side one height": (
    <DoDont
      good={
        <div className="flex items-center gap-2">
          <Input
            aria-label="Search Merchants"
            placeholder="Search merchants"
            className="w-44"
          />
          <Button>Search</Button>
        </div>
      }
      bad={
        <div className="flex items-center gap-2">
          <Input
            aria-label="Search Merchants"
            placeholder="Search merchants"
            className="w-44"
          />
          <Button size="lg">Search</Button>
        </div>
      }
      goodNote="The field and the button share one height."
      badNote="A large button beside a default field."
    />
  ),
}

// ─── Copy ──────────────────────────────────────────────────────────────────

export const copyExamples = {
  "Name the action": (
    <DoDont
      good={
        <>
          <Button variant="outline">Cancel</Button>
          <Button>Add Member</Button>
        </>
      }
      bad={
        <>
          <Button variant="outline">Cancel</Button>
          <Button>Submit</Button>
        </>
      }
      goodNote="The verb and its object."
      badNote="A word that doesn't say what happens."
    />
  ),
}

// ─── Message Templates ─────────────────────────────────────────────────────

function Confirm({
  title,
  action,
  cancel,
  message,
  variant,
}: {
  title: string
  action: string
  cancel?: string
  message: string
  variant?: "default"
}) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        {action}
      </Button>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{title}</AlertDialogTitle>
            <AlertDialogDescription>{message}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{cancel ?? "Cancel"}</AlertDialogCancel>
            <AlertDialogAction variant={variant ?? "destructive"}>
              {action}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

export const templateExamples = {
  Confirmations: (
    <Example caption="Two confirmations, a delete in the destructive color and a change in the primary color. Press a button to open each.">
      <Confirm
        title="Confirm Delete Contact"
        action="Delete"
        message="This permanently deletes Dana Whitfield."
      />
      <Confirm
        title="Change to Demo?"
        action="Change to Demo"
        variant="default"
        message="You are changing Acme Renewal from Discovery to Demo."
      />
    </Example>
  ),
  "Unsaved changes": (
    <Example caption="The Unsaved Changes confirmation for one form, with Continue Editing and Discard Changes. Press the button to open it.">
      <Confirm
        title="Unsaved Changes"
        action="Discard Changes"
        cancel="Continue Editing"
        message="You have unsaved changes. Do you want to discard your changes?"
      />
    </Example>
  ),
}

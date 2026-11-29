import type { Meta, StoryObj } from "@storybook/react-vite"
import { Trash2Icon } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  IN_USE_DELETE,
  ReasonTooltip,
} from "aperia-ds5"

// The confirmations an app writes from AlertDialog's parts, on the Code tab of Confirmations and Delete (site.ts).
// Hidden from the sidebar.

const meta: Meta<typeof AlertDialogAction> = {
  title: "Design Language/Examples/Confirmations",
  component: AlertDialogAction,
  tags: ["!dev"],
  parameters: {
    docs: {
      story: { inline: false, height: "320px" },
      description: {
        component:
          "A confirmation dialog that asks before a change, then waits for the change to finish.",
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof AlertDialogAction>

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

/** A change that cannot be taken back. The action is in the destructive color. */
export const Destructive: Story = {
  render: () => (
    <AlertDialog defaultOpen>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Delete Prospect</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Prospect?</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently deletes Harbor Freight Payments and all its
            opportunities and tasks.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">
            Delete Prospect
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
}

/** A step that replaces lines someone entered. The action is destructive because it offers no Undo. */
export const ReplacesContent: Story = {
  render: () => (
    <AlertDialog defaultOpen>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Apply Template</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Apply Template?</AlertDialogTitle>
          <AlertDialogDescription>
            This replaces the 6 tasks on Harbor Freight Payments with those of
            Merchant Onboarding.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">
            Apply Template
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
}

/** An action that returns a Promise, so the dialog waits with a spinner until it settles. */
export const Working: Story = {
  render: () => (
    <AlertDialog defaultOpen>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Delete Prospect</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Prospect?</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently deletes Harbor Freight Payments and all its
            opportunities and tasks.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={() => wait(1500)}>
            Delete Prospect
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
}

/** A rejected Promise, which leaves the dialog open with one line in red. */
export const Failed: Story = {
  render: () => (
    <AlertDialog defaultOpen>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Delete Prospect</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Prospect?</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently deletes Harbor Freight Payments and all its
            opportunities and tasks.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={() =>
              wait(1000).then(() => Promise.reject(new Error("Server error")))
            }
          >
            Delete Prospect
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
}

/** A record sheet's Delete and the confirmation it asks first, opened over the sheet. */
export const RecordSheetDelete: Story = {
  render: () => <RecordDelete reason={null} />,
}

/** A record in use. Hover or focus Delete for the reason. */
export const RecordSheetDeleteBlocked: Story = {
  render: () => <RecordDelete reason={IN_USE_DELETE} />,
}

function RecordDelete({ reason }: { reason: string | null }) {
  return (
    <AlertDialog>
      <ReasonTooltip reason={reason}>
        <AlertDialogTrigger asChild>
          <Button variant="destructive" disabled={Boolean(reason)}>
            <Trash2Icon data-icon="inline-start" />
            Delete
          </Button>
        </AlertDialogTrigger>
      </ReasonTooltip>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Merchant?</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently deletes Lakeside Grocers and its 3 locations.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={() => wait(800)}>
            Delete Merchant
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog/alert-dialog"

// Test-only stories for tests/behavior/alert-dialog.spec.ts: states no story in components/ui/alert-dialog shows.
const meta: Meta = {
  title: "Tests/Alert Dialog",
  tags: ["!dev", "!autodocs", "behavior-test"],
}

export default meta
type Story = StoryObj

const LONG =
  "Deleting Northwind Payments removes its 48 contacts, 112 notes, 9 open tasks, every attachment, and the history of each stage it went through since 2019. Reports that counted it, such as the quarterly pipeline and the team's win rate, change the next time they run. People who follow it stop getting its notifications, and links to it from emails and other records open a page that says it was deleted. Nothing of it can be brought back once the delete goes through."

/** A confirmation open on load whose consequence, in its header, is several lines long. */
export const LongDescription: Story = {
  render: () => (
    <AlertDialog defaultOpen>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm Delete Prospect</AlertDialogTitle>
          <AlertDialogDescription>{LONG}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
}

/** A confirmation open on load that the app widens with `sm:max-w-lg` (512). */
export const Widened: Story = {
  render: () => (
    <AlertDialog defaultOpen>
      <AlertDialogContent className="sm:max-w-lg">
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm Delete Prospect</AlertDialogTitle>
          <AlertDialogDescription>
            Its contacts and notes are deleted with it.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
}

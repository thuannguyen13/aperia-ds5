import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/button/button"
import { Toaster, toast, toastNotification } from "@/components/ui/sonner/sonner"

// Test-only stories for tests/behavior/sonner.spec.ts: states no story in components/ui/sonner shows.
const meta: Meta = {
  title: "Tests/Toast",
  tags: ["!dev", "!autodocs", "behavior-test"],
  decorators: [
    (Story) => (
      <>
        <Toaster />
        <Story />
      </>
    ),
  ],
}

export default meta
type Story = StoryObj

/** A success toast set to stay until it is closed (`duration: Infinity`). */
export const SetToStay: Story = {
  render: () => (
    <Button variant="outline" onClick={() => toast.success("Changed to Demo.", { duration: Infinity })}>
      Show toast
    </Button>
  ),
}

const people = [
  ["Dana Whitfield", "Harbor Coffee"],
  ["Luis Ortega", "Parkway Auto"],
  ["Mia Chen", "Lumen Pharmacy"],
  ["Sam Patel", "Orbit Electronics"],
  ["Ava Brooks", "Cedar Street Deli"],
] as const

/**
 * New notifications whose record and Notifications panel "open" by writing a line on the page, so a test can see that
 * pressing a notification or the count of the extra ones ran the app's action.
 */
export const NotificationsThatOpen: Story = {
  render: () => {
    const [opened, setOpened] = useState("Nothing opened")
    const [at, setAt] = useState(0)
    return (
      <div className="flex flex-col items-start gap-2">
        <Button
          variant="outline"
          onClick={() => {
            const [name, record] = people[at % people.length]
            setAt(at + 1)
            toastNotification({
              message: `${name} assigned you ${record}.`,
              onOpen: () => setOpened(`Opened ${record}`),
              onMore: () => setOpened("Opened the Notifications panel"),
            })
          }}
        >
          New notification
        </Button>
        <p id="opened">{opened}</p>
      </div>
    )
  },
}

/**
 * A success toast that offers Undo, and an error that offers Try Again, each set to stay so a picture can be taken.
 * Beside the button that shows them, a small Outline button to compare a toast's action with.
 */
export const WithActions: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        onClick={() => {
          toast.success("Changed to Demo.", { duration: Infinity, action: { label: "Undo", onClick: () => {} } })
          toast.error("Report export failed.", { action: { label: "Try Again", onClick: () => {} } })
        }}
      >
        Show toasts
      </Button>
      <Button variant="outline" size="sm">
        Reference
      </Button>
    </div>
  ),
}

import type { Meta, StoryObj } from "@storybook/react-vite"
import { Toaster, toast, toastNotification } from "./sonner"
import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Button } from "../button/button"

const meta: Meta<typeof Toaster> = {
  title: "Components/Communication/Toast",
  component: Toaster,
  parameters: { docs: { usage: ToastUsage } },
  // An app mounts the Toaster once, at its root, so the stories mount it here and the examples leave it out.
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
type Story = StoryObj<typeof Toaster>

// The page's Usage: mount the Toaster once, at the app's root, then call `toast` anywhere.
function ToastUsage() {
  return (
    <>
      <Toaster />
      <Button variant="outline" onClick={() => toast.success("Note added.")}>
        Show toast
      </Button>
    </>
  )
}

/** A toast that confirms an action, and closes on its own. */
export const Default: Story = {
  render: () => (
    <Button variant="outline" onClick={() => toast.success("Note added.")}>
      Show toast
    </Button>
  ),
}

/** A success toast. */
export const Success: Story = {
  render: () => (
    <Button variant="outline" onClick={() => toast.success("Case created.")}>
      Success toast
    </Button>
  ),
}

/** An error stays until it is closed, so it has a close button. */
export const Error: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() => toast.error("Failed to save changes. Try again.")}
    >
      Error toast
    </Button>
  ),
}

/** An error that offers its fix as an action. The close button comes after the action, at the right edge. */
export const ErrorWithAction: Story = {
  name: "Error With an Action",
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast.error("Report export failed.", {
          action: { label: "Try Again", onClick: () => {} },
        })
      }
    >
      Error toast
    </Button>
  ),
}

const people = [
  ["Dana Whitfield", "DW", "Harbor Coffee"],
  ["Luis Ortega", "LO", "Parkway Auto"],
  ["Mia Chen", "MC", "Lumen Pharmacy"],
  ["Sam Patel", "SP", "Orbit Electronics"],
] as const

/** New notifications share the one stack. Three show at most, and past three one toast counts the rest. */
export const Notifications: Story = {
  render: () => {
    let at = 0
    return (
      <Button
        variant="outline"
        onClick={() => {
          const [name, initials, record] = people[at++ % people.length]
          toastNotification({
            media: (
              <Avatar size="sm">
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
            ),
            message: (
              <>
                <span className="font-medium text-foreground">{name}</span>{" "}
                assigned you{" "}
                <span className="font-medium text-foreground">{record}</span>.
              </>
            ),
            label: `${name} assigned you ${record}.`,
            onOpen: () => {},
            onMore: () => {},
          })
        }}
      >
        New notification
      </Button>
    )
  },
}

/** The kinds of toast. */
export const AllVariants: Story = {
  name: "Variants",
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        onClick={() => toast("Your session ends in 5 minutes.")}
      >
        Default
      </Button>
      <Button variant="outline" onClick={() => toast.success("Case created.")}>
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.error("Failed to save changes. Try again.")}
      >
        Error
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.warning(
            "Too many results to display. Narrow your criteria and search again."
          )
        }
      >
        Warning
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.info("Card status updated.")}
      >
        Info
      </Button>
    </div>
  ),
}

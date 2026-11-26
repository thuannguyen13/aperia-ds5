import type { Meta, StoryObj } from "@storybook/react-vite"
import { Terminal, CircleAlert } from "lucide-react"
import { Alert, AlertTitle, AlertDescription, AlertAction } from "./alert"
import { Button } from "../button/button"

const meta: Meta<typeof Alert> = {
  title: "Components/Communication/Alert",
  component: Alert,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "[View in Figma](https://www.figma.com/design/uXivJU4N3R0LWu0mbimHWt/Aperia-Shadcn-Library--Enhanced-?node-id=26-160)",
      },
    },
  },
  argTypes: {
    // Docgen cannot read the type of a variant prop, so it is written here.
    variant: {
      control: "select",
      options: ["default", "destructive"],
      description: "The type of alert. `destructive` is for an error.",
      table: { type: { summary: '"default" | "destructive"' }, defaultValue: { summary: '"default"' } },
    },
  },
}

export default meta
type Story = StoryObj<typeof Alert>

/** An alert with an icon, a title, and a description. */
export const Default: Story = {
  render: (args) => (
    <Alert {...args}>
      <Terminal />
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        You can add components and dependencies to your app using the CLI.
      </AlertDescription>
    </Alert>
  ),
}

/** An error, such as a failed save or an expired session. */
export const Destructive: Story = {
  render: () => (
    <Alert variant="destructive">
      <CircleAlert />
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>
        Your session has expired. Please log in again.
      </AlertDescription>
    </Alert>
  ),
}

/** An alert with a button that acts on its message. */
export const WithAction: Story = {
  render: () => (
    <Alert>
      <Terminal />
      <AlertTitle>Update available</AlertTitle>
      <AlertDescription>
        A new version of the application is ready to install.
      </AlertDescription>
      <AlertAction>
        <Button variant="outline" size="sm">Update</Button>
      </AlertAction>
    </Alert>
  ),
}

/** An alert with a title and nothing else. */
export const TitleOnly: Story = {
  render: () => (
    <Alert>
      <AlertTitle>Note</AlertTitle>
    </Alert>
  ),
}

/** An alert with no icon. */
export const NoIcon: Story = {
  render: () => (
    <Alert>
      <AlertTitle>No icon</AlertTitle>
      <AlertDescription>
        An alert without a leading icon — just text.
      </AlertDescription>
    </Alert>
  ),
}

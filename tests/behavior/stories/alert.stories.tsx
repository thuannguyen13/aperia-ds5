import type { Meta, StoryObj } from "@storybook/react-vite"
import { CircleAlert, Terminal } from "lucide-react"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert/alert"
import { Button } from "@/components/ui/button/button"

// Test-only stories for tests/behavior/alert.spec.ts: states no story in components/ui/alert shows.
const meta: Meta = {
  title: "Tests/Alert",
  tags: ["!dev", "!autodocs", "behavior-test"],
  parameters: { layout: "padded" },
}

export default meta
type Story = StoryObj

/** Alerts with an icon and one line of text: a description alone, and a title alone. */
export const OneLine: Story = {
  render: () => (
    <div className="flex w-96 flex-col gap-4">
      <Alert data-testid="description-only">
        <Terminal />
        <AlertDescription>Volume figures are from 11/22/2026.</AlertDescription>
      </Alert>
      <Alert data-testid="title-only">
        <Terminal />
        <AlertTitle>Figures Out of Date</AlertTitle>
      </Alert>
      <Alert data-testid="description-only-no-icon">
        <AlertDescription>Volume figures are from 11/22/2026.</AlertDescription>
      </Alert>
      <Alert data-testid="title-and-description">
        <Terminal />
        <AlertTitle>Figures Out of Date</AlertTitle>
        <AlertDescription>Volume figures are from 11/22/2026.</AlertDescription>
      </Alert>
    </div>
  ),
}

/** Alerts whose title is longer than its line, beside an action wider than a short button: with an icon, and without. */
export const LongTitleWithAction: Story = {
  render: () => (
    <div className="flex w-[28rem] flex-col gap-4">
      <Alert data-testid="with-icon">
        <CircleAlert />
        <AlertTitle>
          A new version of the application is ready to install on every device
        </AlertTitle>
        <AlertDescription>It takes about five minutes.</AlertDescription>
        <AlertAction>
          <Button variant="outline" size="sm">
            Install Update
          </Button>
        </AlertAction>
      </Alert>
      <Alert data-testid="no-icon">
        <AlertTitle>
          A new version of the application is ready to install on every device
        </AlertTitle>
        <AlertAction>
          <Button variant="outline" size="sm">
            Install Update
          </Button>
        </AlertAction>
      </Alert>
    </div>
  ),
}

/** A destructive alert beside a default one, each with an icon, a title, a description and an outline action. */
export const DestructiveWithAction: Story = {
  render: () => (
    <div className="flex w-[28rem] flex-col gap-4">
      {(["destructive", "default"] as const).map((variant) => (
        <Alert key={variant} variant={variant} data-testid={variant}>
          <CircleAlert />
          <AlertTitle>Import Failed</AlertTitle>
          <AlertDescription>
            The import could not finish. Try again.
          </AlertDescription>
          <AlertAction>
            <Button variant="outline" size="sm">
              Try Again
            </Button>
          </AlertAction>
        </Alert>
      ))}
    </div>
  ),
}

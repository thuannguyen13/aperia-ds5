import type { Meta, StoryObj } from "@storybook/react-vite"
import { Avatar, AvatarFallback } from "@/components/ui/avatar/avatar"
import { PageHeader } from "@/components/ui/app-shell/app-header"

// Test-only stories for tests/behavior/app-shell.spec.ts: page headers whose media differ in size and shape (a small
// avatar, a large one, a wide logo), so the test can check each title starts at the same place.
const meta: Meta = {
  title: "Tests/Page Header Media",
  tags: ["!dev", "!autodocs", "behavior-test"],
}

export default meta
type Story = StoryObj

/** Three page headers, each with a different media. */
export const Mixed: Story = {
  render: () => (
    <div className="flex flex-col gap-8 p-6">
      <PageHeader
        title="Small Avatar"
        subtitle="Queue"
        media={
          <Avatar size="sm" shape="square">
            <AvatarFallback>SA</AvatarFallback>
          </Avatar>
        }
      />
      <PageHeader
        title="Large Avatar"
        subtitle="Queue"
        media={
          <Avatar size="xl" shape="square">
            <AvatarFallback>LA</AvatarFallback>
          </Avatar>
        }
      />
      <PageHeader
        title="Wide Logo"
        subtitle="Queue"
        media={
          <svg width="96" height="60" viewBox="0 0 96 60" aria-hidden="true">
            <circle cx="30" cy="30" r="30" fill="#eb001b" />
            <circle cx="66" cy="30" r="30" fill="#f79e1b" fillOpacity="0.9" />
          </svg>
        }
      />
    </div>
  ),
}

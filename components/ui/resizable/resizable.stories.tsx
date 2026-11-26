import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "./resizable"

const meta: Meta<typeof ResizablePanelGroup> = {
  title: "Components/Layout/Resizable",
  component: ResizablePanelGroup,
  tags: ["autodocs"],
  parameters: { docs: { subcomponents: { ResizablePanel, ResizableHandle } } },
  argTypes: {
    orientation: {
      control: false,
      description:
        "Whether the panels sit side by side or one above the other.",
      table: {
        type: { summary: '"horizontal" | "vertical"' },
        defaultValue: { summary: '"horizontal"' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof ResizablePanelGroup>

/** Two panels side by side. */
export const Default: Story = {
  render: () => (
    <div className="h-48 w-[min(32rem,85vw)]">
      <ResizablePanelGroup
        orientation="horizontal"
        className="rounded-lg border"
      >
        <ResizablePanel defaultSize={50}>
          <div className="flex h-full items-center justify-center p-4">
            <span className="text-sm text-muted-foreground">Panel One</span>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={50}>
          <div className="flex h-full items-center justify-center p-4">
            <span className="text-sm text-muted-foreground">Panel Two</span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  ),
}

/** Two panels, one above the other. */
export const Vertical: Story = {
  render: () => (
    <div className="h-64 w-[min(32rem,85vw)]">
      <ResizablePanelGroup orientation="vertical" className="rounded-lg border">
        <ResizablePanel defaultSize={40}>
          <div className="flex h-full items-center justify-center p-4">
            <span className="text-sm text-muted-foreground">Top Panel</span>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={60}>
          <div className="flex h-full items-center justify-center p-4">
            <span className="text-sm text-muted-foreground">Bottom Panel</span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  ),
}

/** A main panel between two side panels, each with a smallest size. */
export const ThreePanels: Story = {
  render: () => (
    <div className="h-48 w-[min(42rem,85vw)]">
      <ResizablePanelGroup
        orientation="horizontal"
        className="rounded-lg border"
      >
        <ResizablePanel defaultSize={20} minSize={15}>
          <div className="flex h-full items-center justify-center bg-muted/30 p-4">
            <span className="text-xs text-muted-foreground">Sidebar</span>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={60}>
          <div className="flex h-full items-center justify-center p-4">
            <span className="text-sm text-muted-foreground">Main Content</span>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={20} minSize={15}>
          <div className="flex h-full items-center justify-center bg-muted/30 p-4">
            <span className="text-xs text-muted-foreground">Details</span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  ),
}

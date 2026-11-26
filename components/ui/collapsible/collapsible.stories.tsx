"use client"

import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "./collapsible"
import { Button } from "../button/button"
import { ChevronDownIcon } from "lucide-react"

const meta: Meta<typeof Collapsible> = {
  title: "Components/Containment/Collapsible",
  component: Collapsible,
  tags: ["autodocs"],
  // No controls: the examples hold their own state.
  argTypes: {
    open: { control: false },
    defaultOpen: { control: false },
    onOpenChange: { control: false },
  },
}

export default meta
type Story = StoryObj<typeof Collapsible>

/** A section the app opens and closes, with a chevron that turns while it is open. */
export const Default: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false)
    return (
      <Collapsible open={open} onOpenChange={setOpen} className="w-72">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Advanced Settings</span>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="icon-sm">
              <ChevronDownIcon
                className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
              />
              <span className="sr-only">Toggle</span>
            </Button>
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent className="pt-2 text-sm text-muted-foreground">
          <p>Enable debug mode</p>
          <p>Show verbose logs</p>
          <p>Disable cache</p>
        </CollapsibleContent>
      </Collapsible>
    )
  },
}

/** A section that starts open and keeps its own state. */
export const DefaultOpen: Story = {
  render: () => (
    <Collapsible defaultOpen className="w-72">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">Repository Files</span>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="icon-sm">
            <ChevronDownIcon className="size-4" />
            <span className="sr-only">Toggle</span>
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent className="pt-2 font-mono text-sm text-muted-foreground">
        <p>package.json</p>
        <p>tsconfig.json</p>
        <p>README.md</p>
      </CollapsibleContent>
    </Collapsible>
  ),
}

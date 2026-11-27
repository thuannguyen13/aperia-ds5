import { useEffect, useRef } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { BellIcon } from "lucide-react"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarNotifications,
  SidebarProvider,
} from "aperia-ds5"
import { NotificationsPanel } from "./search-and-notifications.example"

// The sidebar's Notifications entry with its panel open, the entry and the panel alone, drawn in its own frame for an Anatomy drawing
// (anatomy.tsx, `story`), because the panel renders outside an inline drawing. Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Anatomy Notifications",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

function NotificationsOpen() {
  // The drawing shows the panel, so it opens once on load. It is the real popover.
  const root = useRef<HTMLDivElement>(null)
  const opened = useRef(false)
  useEffect(() => {
    if (opened.current) return
    opened.current = true
    root.current
      ?.querySelector<HTMLButtonElement>('button[aria-label^="Notifications"]')
      ?.click()
    // The open panel takes the keyboard focus into this frame. Hand it back to the docs page around the frame.
    const release = setTimeout(() => {
      if (document.activeElement instanceof HTMLElement)
        document.activeElement.blur()
      ;(window.frameElement as HTMLElement | null)?.blur()
    }, 100)
    return () => clearTimeout(release)
  }, [])
  return (
    <div ref={root}>
      {/* The drawing's frame is white (`raised`), so the page's gray is cleared behind the panel. */}
      <style>{`html, body, #storybook-root { background: transparent !important; }`}</style>
      <SidebarProvider className="min-h-0 w-auto">
        {/* The entry alone, on the sidebar's own fill, with the panel beside it. */}
        <SidebarMenu className="w-56 rounded-xl bg-sidebar p-2 text-sidebar-foreground">
          <SidebarMenuItem>
            <Popover>
              <PopoverTrigger asChild>
                <SidebarNotifications icon={BellIcon} unread={3} />
              </PopoverTrigger>
              <PopoverContent
                side="right"
                align="start"
                sideOffset={8}
                className="w-96 gap-0 rounded-xl bg-transparent p-0 shadow-none ring-0"
              >
                <NotificationsPanel />
              </PopoverContent>
            </Popover>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarProvider>
    </div>
  )
}

/** The sidebar's Notifications entry with its panel open on the Unread tab: three unread notifications, one of each look. */
export const Notifications: Story = {
  render: () => <NotificationsOpen />,
}

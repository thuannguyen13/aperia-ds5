import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/button/button"
import { AppMain, AppPane } from "@/components/ui/app-shell/app-main"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog/dialog"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet/sheet"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar/sidebar"
import { Toaster, toast } from "@/components/ui/sonner/sonner"

// Test-only story for tests/behavior/app-shell.spec.ts: a shell with a sidebar and two panes, each pane with the
// buttons that open an overlay.
const meta: Meta = {
  title: "Tests/App Shell",
  tags: ["!dev", "!autodocs", "behavior-test"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

/**
 * A shell with a sidebar and two panes side by side (a split view). The first pane has a button that opens a sheet, one
 * that opens a dialog, and one that shows a toast.
 */
export const SplitView: Story = {
  render: () => (
    <SidebarProvider className="h-svh min-h-0">
      <Toaster />
      <Sidebar variant="inset">
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>Prospects</SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <AppMain>
        <AppPane>
          <div className="flex flex-col items-start gap-2 p-4">
            <p>First pane</p>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline">Open sheet</Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Details</SheetTitle>
                  <SheetDescription>A sheet opened from the first pane.</SheetDescription>
                </SheetHeader>
              </SheetContent>
            </Sheet>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Open dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Confirm</DialogTitle>
                  <DialogDescription>A dialog opened from the first pane.</DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
            <Button variant="outline" onClick={() => toast.success("Note added.")}>
              Show toast
            </Button>
          </div>
        </AppPane>
        <AppPane>
          <div className="p-4">
            <p>Second pane</p>
          </div>
        </AppPane>
      </AppMain>
    </SidebarProvider>
  ),
}

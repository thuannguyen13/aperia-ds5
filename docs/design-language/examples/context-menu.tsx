import { MoreHorizontalIcon } from "lucide-react"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
  Input,
} from "aperia-ds5"
import { DoDont } from "../blocks"
import { IconButton } from "./shared"

// The Context Menu page's live pairs. Right-click the row to open its menu.

function RowMenu({ children }: { children: React.ReactNode }) {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>{children}</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Edit</ContextMenuItem>
        <ContextMenuItem>Reassign</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

const ROW =
  "flex w-64 items-center justify-between rounded-lg bg-card px-3 py-2 text-sm ring-[0.5px] ring-border"

export const contextMenuExamples = {
  "Offer every action in a visible place too": (
    <DoDont
      good={
        <RowMenu>
          <div className={ROW}>
            Northwind Payments
            <IconButton label="More Actions" variant="ghost" size="icon-sm">
              <MoreHorizontalIcon />
            </IconButton>
          </div>
        </RowMenu>
      }
      goodNote="right-click or More Actions"
      bad={
        <RowMenu>
          <div className={ROW}>Northwind Payments</div>
        </RowMenu>
      }
      badNote="right-click only"
    />
  ),
  "Keep the browser's menu on text people copy or edit": (
    <DoDont
      good={
        <RowMenu>
          <div className={ROW}>Northwind Payments</div>
        </RowMenu>
      }
      goodNote="a row opens the menu"
      bad={
        <RowMenu>
          <Input
            className="w-64"
            defaultValue="Northwind Payments"
            aria-label="Name"
          />
        </RowMenu>
      }
      badNote="a field opens the menu, so Copy and Paste are gone"
    />
  ),
}

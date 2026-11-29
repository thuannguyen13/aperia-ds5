import type { ReactNode } from "react"
import {
  ChevronDownIcon,
  DownloadIcon,
  MoreHorizontalIcon,
  PencilIcon,
  Trash2Icon,
  UsersIcon,
} from "lucide-react"
import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "aperia-ds5"
import { cn } from "aperia-ds5/utils"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont, LiveOptions } from "../blocks"
import { IconButton } from "./shared"

// The Dropdown Menu page's live examples. A menu renders in a portal, so each live cell is the button that opens it.

/** A text button that opens a menu of `children`. A cell is live: select the button to see the menu. */
function Menu({
  label = "Open Menu",
  align = "start",
  children,
}: {
  label?: string
  align?: "start" | "center" | "end"
  children: ReactNode
}) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          {label}
          <ChevronDownIcon data-icon="inline-end" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align}>{children}</DropdownMenuContent>
    </DropdownMenu>
  )
}

/**
 * A More Actions icon button with its menu held open, so a Do and a Don't show the items without a click. The menu
 * always opens below the button (it never flips above it), so with a frame tall enough it stays inside the frame at
 * any scroll position or window height.
 */
function OpenActions({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <DropdownMenu open modal={false}>
      <DropdownMenuTrigger asChild>
        <IconButton label="More Actions" variant="outline" size="icon">
          <MoreHorizontalIcon />
        </IconButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        side="bottom"
        avoidCollisions={false}
        className={cn("max-h-none", className)}
      >
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// Frames tall enough for an open menu under its button.
const OPEN = "min-h-44 items-start justify-start"
// Frames for a menu with its submenus held open, which run to the right of the button. The side padding is small so
// three layers fit a phone's width.
const OPEN_LEVELS = "min-h-60 items-start justify-start px-3"

const PARTS = [
  <AnatomyPart name="Trigger">
    The button that opens the menu, such as More Actions.
  </AnatomyPart>,
  <AnatomyPart name="Menu">
    The panel under the trigger that holds the items.
  </AnatomyPart>,
  <AnatomyPart name="Label" optional>
    A line of muted text that names a group of items.
  </AnatomyPart>,
  <AnatomyPart name="Item">
    One action. It has a label, and may have an icon before it and a shortcut
    after it.
  </AnatomyPart>,
  <AnatomyPart name="Divider">A line between groups of items.</AnatomyPart>,
  <AnatomyPart name="Destructive item" optional>
    The last item, in red, for an action that loses saved data for good.
  </AnatomyPart>,
]

export const dropdownMenuExamples = {
  Items: (
    <LiveOptions
      items={{
        DropdownMenuItem: (
          <Menu label="Edit Task">
            <DropdownMenuItem>
              <PencilIcon />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem>
              <DownloadIcon />
              Export
            </DropdownMenuItem>
          </Menu>
        ),
        DropdownMenuCheckboxItem: (
          <Menu label="Columns">
            <DropdownMenuCheckboxItem checked>Name</DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem>Owner</DropdownMenuCheckboxItem>
          </Menu>
        ),
        DropdownMenuRadioItem: (
          <Menu label="View">
            <DropdownMenuRadioGroup value="table">
              <DropdownMenuRadioItem value="table">Table</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="board">Board</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </Menu>
        ),
        DropdownMenuSub: (
          <Menu label="More Actions">
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Export As</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>CSV</DropdownMenuItem>
                <DropdownMenuItem>Excel</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </Menu>
        ),
      }}
    />
  ),
  "Item variants": (
    <LiveOptions
      items={{
        default: (
          <Menu label="Account">
            <DropdownMenuItem>Log Out</DropdownMenuItem>
          </Menu>
        ),
        destructive: (
          <Menu label="Prospect">
            <DropdownMenuItem variant="destructive">
              <Trash2Icon />
              Delete Prospect
            </DropdownMenuItem>
          </Menu>
        ),
      }}
    />
  ),
  Alignments: (
    <LiveOptions
      items={{
        start: (
          <Menu label="Filters" align="start">
            <DropdownMenuItem>Status</DropdownMenuItem>
            <DropdownMenuItem>Owner</DropdownMenuItem>
          </Menu>
        ),
        center: (
          <Menu label="Actions" align="center">
            <DropdownMenuItem>Import</DropdownMenuItem>
            <DropdownMenuItem>Export</DropdownMenuItem>
          </Menu>
        ),
        end: (
          <Menu label="Actions" align="end">
            <DropdownMenuItem>Import</DropdownMenuItem>
            <DropdownMenuItem>Export</DropdownMenuItem>
          </Menu>
        ),
      }}
    />
  ),
  Anatomy: (
    <Anatomy
      story="design-language-examples-anatomy-dropdown-menu--open"
      title="A More Actions menu, open"
      width={420}
      height={300}
      legend={PARTS}
      targets={{
        1: { selector: "[data-slot=dropdown-menu-trigger]", side: "right" },
        2: { selector: "[data-slot=dropdown-menu-content]", side: "right" },
        3: { selector: "[data-slot=dropdown-menu-label]", side: "left" },
        4: { selector: "[data-slot=dropdown-menu-item]", side: "left" },
        5: { selector: "[data-slot=dropdown-menu-separator]", side: "left" },
        6: {
          selector: "[data-slot=dropdown-menu-item][data-variant=destructive]",
          side: "right",
        },
      }}
    />
  ),
  "End the menu with its destructive item, after a divider": (
    <DoDont
      className={OPEN}
      good={
        <OpenActions>
          <DropdownMenuItem>
            <PencilIcon />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem>
            <UsersIcon />
            Reassign
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <Trash2Icon />
            Delete
          </DropdownMenuItem>
        </OpenActions>
      }
      goodNote="the destructive item is last, after a divider"
      bad={
        <OpenActions>
          <DropdownMenuItem>
            <PencilIcon />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem variant="destructive">
            <Trash2Icon />
            Delete
          </DropdownMenuItem>
          <DropdownMenuItem>
            <UsersIcon />
            Reassign
          </DropdownMenuItem>
        </OpenActions>
      }
      badNote="the destructive item sits between two actions"
    />
  ),
  "Leave a menu's width to its items": (
    <DoDont
      className={OPEN}
      good={
        <OpenActions>
          <DropdownMenuItem>
            <PencilIcon />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem>
            <UsersIcon />
            Reassign to Another Owner
          </DropdownMenuItem>
        </OpenActions>
      }
      goodNote="the menu is as wide as its longest label"
      bad={
        <OpenActions className="w-32">
          <DropdownMenuItem>
            <PencilIcon />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem>
            <UsersIcon />
            Reassign to Another Owner
          </DropdownMenuItem>
        </OpenActions>
      }
      badNote="a set width cuts a label that fits"
    />
  ),
  "Keep submenus to one level": (
    <DoDont
      className={OPEN_LEVELS}
      good={
        <OpenActions>
          <DropdownMenuItem>Edit</DropdownMenuItem>
          <DropdownMenuSub open>
            <DropdownMenuSubTrigger>Export As</DropdownMenuSubTrigger>
            <DropdownMenuSubContent avoidCollisions={false}>
              <DropdownMenuItem>CSV</DropdownMenuItem>
              <DropdownMenuItem>Excel</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </OpenActions>
      }
      goodNote="one submenu"
      bad={
        <OpenActions>
          <DropdownMenuItem>Edit</DropdownMenuItem>
          <DropdownMenuSub open>
            <DropdownMenuSubTrigger>Export As</DropdownMenuSubTrigger>
            <DropdownMenuSubContent avoidCollisions={false}>
              <DropdownMenuSub open>
                <DropdownMenuSubTrigger>Sheet</DropdownMenuSubTrigger>
                <DropdownMenuSubContent avoidCollisions={false}>
                  <DropdownMenuItem>Excel</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </OpenActions>
      }
      badNote="a submenu inside a submenu"
    />
  ),
}

import { MoreHorizontalIcon } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont } from "../blocks"
import { IconButton } from "./shared"

const TOPICS = ["File", "Edit", "View"]

function Bar() {
  return (
    <Menubar>
      {TOPICS.map((topic) => (
        <MenubarMenu key={topic}>
          <MenubarTrigger>{topic}</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>{topic} Item</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      ))}
    </Menubar>
  )
}

const PARTS = [
  <AnatomyPart name="Bar">The row that holds the menus.</AnatomyPart>,
  <AnatomyPart name="Menu name">
    The topic of one menu, such as File. Selecting it opens the menu.
  </AnatomyPart>,
]

export const menubarExamples = {
  Anatomy: (
    <Anatomy zoom={1.5} legend={PARTS}>
      <Menubar data-anatomy="1" data-anatomy-side="bottom">
        <MenubarMenu>
          <MenubarTrigger data-anatomy="2" data-anatomy-side="top">
            File
          </MenubarTrigger>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
        </MenubarMenu>
      </Menubar>
    </Anatomy>
  ),
  "Fold a menubar into one More Actions menu on a phone": (
    <DoDont
      good={
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <IconButton label="More Actions" variant="outline" size="icon">
              <MoreHorizontalIcon />
            </IconButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            {TOPICS.map((topic) => (
              <DropdownMenuSub key={topic}>
                <DropdownMenuSubTrigger>{topic}</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>{topic} Item</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      }
      goodNote="on a phone, one menu"
      bad={
        <div className="w-20 overflow-hidden rounded-lg">
          <Bar />
        </div>
      }
      badNote="on a phone, the row runs past the edge"
    />
  ),
}

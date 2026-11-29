import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont, LiveOptions } from "../blocks"

// The Navigation Menu page's live examples.

const PARTS = [
  <AnatomyPart name="List">The row that holds the items.</AnatomyPart>,
  <AnatomyPart name="Link">An item that goes to a page.</AnatomyPart>,
  <AnatomyPart name="Heading">
    An item that opens a panel of links. A chevron shows that it opens.
  </AnatomyPart>,
]

/** A menu with a Dashboard link and a Reports heading that opens a short list. */
function Menu({
  viewport,
  active,
  mark = true,
}: {
  viewport?: boolean
  active?: "dashboard" | "reports"
  mark?: boolean
}) {
  return (
    <NavigationMenu viewport={viewport}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" active={mark && active === "dashboard"}>
            Dashboard
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Reports</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-48 gap-1">
              <li>
                <NavigationMenuLink href="#">Deposits</NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#">Chargebacks</NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

/**
 * A sketch of where a panel opens, since the real panels open only on a pointer. The bar holds the two items, and the
 * panel is drawn under the menu (`viewport`) or under its own heading (`viewport={false}`).
 */
function Sketch({ under }: { under: "menu" | "heading" }) {
  return (
    <div className="relative h-24 w-60 text-xs">
      <div className="flex gap-3 text-sm font-medium">
        <span>Dashboard</span>
        <span>Reports</span>
      </div>
      <div
        className={
          "absolute top-8 rounded-md bg-popover p-1 text-popover-foreground shadow-md ring-[0.5px] ring-border " +
          (under === "menu" ? "left-0 w-full" : "left-[4.5rem] w-24")
        }
      >
        <div className="px-1.5 py-1">Deposits</div>
        <div className="px-1.5 py-1">Chargebacks</div>
      </div>
    </div>
  )
}

export const navigationMenuExamples = {
  Viewports: (
    <LiveOptions
      items={{
        true: <Sketch under="menu" />,
        false: <Sketch under="heading" />,
      }}
    />
  ),
  Anatomy: (
    <Anatomy zoom={1.5} legend={PARTS}>
      <NavigationMenu viewport={false}>
        <NavigationMenuList data-anatomy="1" data-anatomy-side="bottom">
          <NavigationMenuItem>
            <NavigationMenuLink
              href="#"
              data-anatomy="2"
              data-anatomy-side="top"
            >
              Dashboard
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger data-anatomy="3" data-anatomy-side="top">
              Reports
            </NavigationMenuTrigger>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </Anatomy>
  ),
  "Show which page the menu is on": (
    <DoDont
      good={<Menu active="dashboard" />}
      goodNote="the open page is marked"
      bad={<Menu active="dashboard" mark={false} />}
      badNote="no page is marked"
    />
  ),
}

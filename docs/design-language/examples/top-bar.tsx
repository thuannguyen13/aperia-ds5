import {
  Badge,
  SidebarProvider,
  TopBar,
  TopBarContent,
  TopBarEnd,
  TopBarSearch,
  TopBarStart,
} from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { TopBarAccount } from "../recipes/account-menu"

// The Top Bar page's live examples. Its `.mdx` attaches them once the stories file drops its `autodocs` tag.

/** The bar on the shell's color, with the 8px that `AppMain` gives it, as the stories draw it. */
function Bar({ className }: { className?: string }) {
  return (
    <SidebarProvider className="min-h-0 w-full rounded-xl">
      <div className={`w-full rounded-xl bg-sidebar p-2 ${className ?? ""}`}>
        <TopBar>
          <TopBarStart className="pr-4 text-sidebar-foreground">
            <span className="flex size-6 items-center justify-center rounded bg-sidebar-primary text-xs font-bold text-sidebar-primary-foreground">
              A
            </span>
            <span className="text-sm font-semibold max-sm:hidden">
              Sales Portal
            </span>
          </TopBarStart>
          <TopBarContent>
            <TopBarSearch onOpen={() => {}} />
          </TopBarContent>
          <TopBarEnd>
            <TopBarAccount
              user={{ name: "Dana Whitfield" }}
              detail={<Badge variant="secondary">Sales Manager</Badge>}
              onSignOut={() => {}}
            />
          </TopBarEnd>
        </TopBar>
      </div>
    </SidebarProvider>
  )
}

const PARTS = [
  <AnatomyPart name="Top bar">
    The row across the top of the shell, above the panes.
  </AnatomyPart>,
  <AnatomyPart name="Start">
    The app&apos;s logo and the product&apos;s name.
  </AnatomyPart>,
  <AnatomyPart name="Content">
    The room between the start and the end, which holds the app&apos;s pages,
    Search, or both.
  </AnatomyPart>,
  <AnatomyPart name="Search" optional>
    A button that looks like a field and opens the app&apos;s search dialog.
  </AnatomyPart>,
  <AnatomyPart name="End">
    Notifications and the account, at the right edge.
  </AnatomyPart>,
]

export const topBarExamples = {
  Anatomy: (
    <Anatomy
      legend={PARTS}
      targets={{
        1: { selector: "[data-slot=top-bar]", side: "left" },
        2: { selector: "[data-slot=top-bar-start]", side: "bottom" },
        3: {
          selector: "[data-slot=top-bar-content]",
          side: "bottom",
          align: "end",
        },
        4: { selector: "[data-slot=top-bar-content] button", side: "top" },
        5: { selector: "[data-slot=top-bar-end]", side: "bottom" },
      }}
    >
      <div className="w-[44rem] max-w-full">
        <Bar />
      </div>
    </Anatomy>
  ),
}

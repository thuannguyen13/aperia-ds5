"use client"

import * as React from "react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar/sidebar"

// An app's sidebar, as the app writes it in its own `components/layout/app-sidebar.tsx`, built from the library's
// sidebar parts (import them from "aperia-ds5"). The parts carry the Aperia look; what the sidebar holds is the app's.

/** One of the app's pages. */
export type AppPage = {
  href: string
  label: string
  icon: React.ComponentType
}

/** A run of entries with an optional label. An entry is a page, or an element such as `SidebarSearch`. */
export type AppPageGroup = {
  label?: string
  items: (AppPage | React.ReactElement)[]
}

export function AppSidebar({
  name,
  groups,
  currentPath,
  link: Link = "a",
  account,
}: {
  /** The product's name beside its logo. */
  name: string
  groups: AppPageGroup[]
  /** The current route, which marks the page it falls under. */
  currentPath?: string
  /** The app's router link, such as Next.js `Link`. */
  link?: React.ElementType
  /** The account at the foot, a `SidebarAccount` (account-menu.tsx). */
  account: React.ReactNode
}) {
  const current = (href: string) =>
    currentPath === href || Boolean(currentPath?.startsWith(`${href}/`))
  return (
    <Sidebar variant="inset" collapsible="icon">
      {/* A landmark, so a screen reader can jump to the sidebar and past it. */}
      <nav aria-label="Main" className="flex min-h-0 flex-1 flex-col">
        <SidebarHeader>
          <SidebarMenu>
            {/* Beside the trigger, the logo and name fade as the rail narrows; the parts lay the row out. The logo
                takes no fill on hover or press, and keeps the focus ring. */}
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded bg-sidebar-primary text-xs font-bold text-sidebar-primary-foreground">
                    {name[0]}
                  </span>
                  <span className="font-semibold">{name}</span>
                </Link>
              </SidebarMenuButton>
              <SidebarTrigger />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        <SidebarContent>
          {groups.map((group, at) => (
            <SidebarGroup key={group.label ?? at}>
              {group.label && (
                <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              )}
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item, index) => (
                    <SidebarMenuItem
                      key={React.isValidElement(item) ? index : item.href}
                    >
                      {React.isValidElement(item) ? (
                        item
                      ) : (
                        <SidebarMenuButton
                          asChild
                          isActive={current(item.href)}
                          tooltip={item.label}
                        >
                          <Link href={item.href}>
                            <item.icon />
                            <span>{item.label}</span>
                          </Link>
                        </SidebarMenuButton>
                      )}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>

        <SidebarFooter>{account}</SidebarFooter>
      </nav>
      <SidebarRail />
    </Sidebar>
  )
}

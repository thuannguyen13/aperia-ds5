// url=https://www.figma.com/design/uXivJU4N3R0LWu0mbimHWt/Aperia-Shadcn-Library--Enhanced-?node-id=5198-1113
// source=https://github.com/thuannguyen13/aperia-ds5/blob/main/components/ui/sidebar/sidebar.tsx
// component=SidebarMenuButton

import figma from "figma"

const type = figma.selectedInstance.getPropertyValue("Type")
const label = figma.selectedInstance.getString("Text")

let template
if (type === "Badge") {
  const badge = figma.selectedInstance.getString("Badge Text")
  template = {
    id: "SidebarMenuButton",
    imports: [
      'import { SidebarMenuButton, SidebarMenuBadge } from "aperia-ds5"',
    ],
    example: figma.code`<SidebarMenuButton>
        {/* Place an icon here */}
        <span>${figma.helpers.react.renderChildren(label)}</span>
      </SidebarMenuButton>
      <SidebarMenuBadge>${figma.helpers.react.renderChildren(badge)}</SidebarMenuBadge>`,
    metadata: { nestable: true },
  }
} else if (type === "Big Icon") {
  // The picture is the Media swap: MediaAsset Type=Avatar holds an Avatar, which renders through avatar.figma.ts.
  // MediaAsset Type=Icon (a logo or an icon) has no code part, so it prints a placement hint.
  const avatar = figma.selectedInstance.findInstance("Avatar")
  const media =
    avatar.type === "INSTANCE"
      ? avatar.executeTemplate().example
      : figma.code`{/* The app's logo or icon */}`

  // The line under the name is the Detail slot, shown by Subtitle: one line of text, such as the email or the role
  // (no role Badge since 2026-11-30). A connected instance still prints as it is; text sits in the detail line's span.
  const detail = figma.selectedInstance.getBoolean("Subtitle")
    ? figma.properties.slot("Detail")
    : undefined
  const parts = (detail ?? []).filter(
    (section) => !(section.type === "CODE" && !section.code.trim())
  )
  const detailLine =
    parts.length === 0
      ? ""
      : parts.length === 1 && parts[0].type === "INSTANCE"
        ? figma.code`
          ${detail}`
        : figma.code`
          <span className="truncate text-xs">${detail}</span>`

  // Dropdown shows the chevron. Collapsed is the sidebar's state, not a prop, so both print the same code.
  const chevron = figma.selectedInstance.getBoolean("Dropdown")
    ? figma.code`
        <ChevronsUpDownIcon className="ml-auto" />`
    : ""

  template = {
    id: "SidebarMenuButton",
    imports: [
      'import { SidebarMenuButton } from "aperia-ds5"',
      'import { ChevronsUpDownIcon } from "lucide-react"',
    ],
    example: figma.code`{/* In SidebarFooter with an Avatar, this is the account row: wrap it in DropdownMenuTrigger asChild for the account menu (see the Sidebar docs). */}
      <SidebarMenuButton size="lg" tooltip=${JSON.stringify(label)}>
        ${media}
        <span className="grid flex-1 text-left text-sm">
          <span className="truncate font-medium">${figma.helpers.react.renderChildren(label)}</span>${detailLine}
        </span>${chevron}
      </SidebarMenuButton>`,
    metadata: { nestable: true },
  }
} else if (type === "Collapsible" || type === "Tree") {
  template = {
    id: "SidebarMenuButton",
    imports: [
      'import { SidebarMenuButton, CollapsibleTrigger } from "aperia-ds5"',
      'import { ChevronRightIcon } from "lucide-react"',
    ],
    example: figma.code`<CollapsibleTrigger asChild>
        <SidebarMenuButton>
          {/* Place an icon here */}
          <span>${figma.helpers.react.renderChildren(label)}</span>
          <ChevronRightIcon className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
        </SidebarMenuButton>
      </CollapsibleTrigger>`,
    metadata: { nestable: true },
  }
} else if (type === "Dropdown") {
  template = {
    id: "SidebarMenuButton",
    imports: [
      'import { SidebarMenuButton, DropdownMenuTrigger } from "aperia-ds5"',
      'import { ChevronDownIcon } from "lucide-react"',
    ],
    example: figma.code`<DropdownMenuTrigger asChild>
        <SidebarMenuButton>
          {/* Place an icon here */}
          <span>${figma.helpers.react.renderChildren(label)}</span>
          <ChevronDownIcon className="ml-auto" />
        </SidebarMenuButton>
      </DropdownMenuTrigger>`,
    metadata: { nestable: true },
  }
} else if (type === "Checkbox") {
  template = {
    id: "SidebarMenuButton",
    imports: ['import { SidebarMenuButton, Checkbox } from "aperia-ds5"'],
    example: figma.code`<SidebarMenuButton>
        <Checkbox />
        <span>${figma.helpers.react.renderChildren(label)}</span>
      </SidebarMenuButton>`,
    metadata: { nestable: true },
  }
} else {
  template = {
    id: "SidebarMenuButton",
    imports: ['import { SidebarMenuButton } from "aperia-ds5"'],
    example: figma.code`<SidebarMenuButton>
        {/* Place an icon here */}
        <span>${figma.helpers.react.renderChildren(label)}</span>
      </SidebarMenuButton>`,
    metadata: { nestable: true },
  }
}

export default template

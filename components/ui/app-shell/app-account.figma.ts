// url=https://www.figma.com/design/uXivJU4N3R0LWu0mbimHWt/Aperia-Shadcn-Library--Enhanced-?node-id=30602-1157
// source=https://github.com/thuannguyen13/aperia-ds5/blob/main/components/ui/app-shell/app-account.tsx
// component=AppAccount

import figma from "figma"

const instance = figma.selectedInstance

// Type is not an AppAccount prop. AppAccount is the row inside SidebarFooter and the picture alone anywhere else, so
// both looks print the same code and Type only picks the placement hint. State is the pointer's state, so it prints
// nothing.
const placement = instance.getEnum("Type", {
  Row: "AppAccount shows this row inside the sidebar's SidebarFooter.",
  Avatar:
    "AppAccount shows the picture alone in TopBarEnd and in a collapsed sidebar.",
})

const name = instance.getString("Name")

// The line under the name. One connected instance, such as a Badge, is the prop's value as it is. Anything else, such
// as an email, goes in a fragment. Show Detail off, or an empty slot, leaves the prop out.
const showDetail = instance.getBoolean("Show Detail")
const detail = showDetail ? figma.properties.slot("Detail") : undefined
const parts = (detail ?? []).filter(
  (section) => !(section.type === "CODE" && !section.code.trim())
)
const detailProp =
  parts.length === 0
    ? ""
    : parts.length === 1 && parts[0].type === "INSTANCE"
      ? figma.code` detail={${detail}}`
      : figma.code` detail={<>${detail}</>}`

// Without a picture, AppAccount draws the initials from the name, so only an Image avatar prints `avatar`.
const avatar = instance.findInstance("Avatar")
const picture =
  avatar.type === "INSTANCE" && avatar.getPropertyValue("Type") === "Image"
    ? avatar.executeTemplate().example
    : undefined

export default {
  id: "AppAccount",
  imports: ['import { AppAccount } from "aperia-ds5"'],
  example: figma.code`{/* ${placement} */}
<AppAccount user={{ name: ${JSON.stringify(name)}${picture ? figma.code`, avatar: ${picture}` : ""} }}${detailProp} onSignOut={signOut} />`,
  metadata: { nestable: true },
}

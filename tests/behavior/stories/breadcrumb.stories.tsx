import { Fragment } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbTrail,
  type BreadcrumbCrumb,
} from "@/components/ui/breadcrumb/breadcrumb"

// Test-only stories for tests/behavior/breadcrumb.spec.ts: trails of one level and with a long parent name, in a box
// with the pane header's padding (16), as in the shell on a phone.
const meta: Meta = {
  title: "Tests/Breadcrumb",
  tags: ["!dev", "!autodocs", "behavior-test"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

function Trail({ crumbs, page }: { crumbs: BreadcrumbCrumb[]; page: string }) {
  return (
    <div className="flex h-12 items-center px-4 md:px-5">
      <Breadcrumb className="text-base">
        <BreadcrumbTrail crumbs={crumbs}>
          <BreadcrumbList>
            {crumbs.map((crumb, at) => (
              <Fragment key={at}>
                <BreadcrumbItem>
                  <BreadcrumbLink href={crumb.href}>{crumb.label}</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </Fragment>
            ))}
            <BreadcrumbItem>
              <BreadcrumbPage>{page}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </BreadcrumbTrail>
      </Breadcrumb>
    </div>
  )
}

/** Settings › Roles › Admin: two levels above the page. */
export const Deep: Story = {
  render: () => (
    <Trail
      crumbs={[
        { label: "Settings", href: "#settings" },
        { label: "Roles", href: "#roles" },
      ]}
      page="Admin"
    />
  ),
}

/** Prospects › Northwind…: one level above the page. */
export const OneLevel: Story = {
  render: () => <Trail crumbs={[{ label: "Prospects", href: "#prospects" }]} page="Northwind Payments" />,
}

/** A parent whose name is longer than a phone's line. */
export const LongParent: Story = {
  render: () => (
    <Trail
      crumbs={[
        {
          label: "Northwind Payments International Holdings and Subsidiary Services",
          href: "#northwind",
        },
      ]}
      page="Contract"
    />
  ),
}

/** A section's own page: no level above it. */
export const NoParent: Story = {
  render: () => <Trail crumbs={[]} page="Prospects" />,
}

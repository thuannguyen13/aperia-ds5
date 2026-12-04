import type { Meta, StoryObj } from "@storybook/react-vite"
import { Avatar, AvatarFallback } from "@/components/ui/avatar/avatar"
import * as React from "react"
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderMedia,
  PageHeaderMenu,
  PageHeaderProperties,
  PageHeaderSubtitle,
  PageHeaderTitle,
  PageProperty,
} from "@/components/ui/app-shell/app-header"
import { Button } from "@/components/ui/button/button"
import { ReasonTooltip } from "@/components/ui/reason-tooltip/reason-tooltip"

// Test-only stories for tests/behavior/app-shell.spec.ts: page headers whose media differ in size and shape (a small
// avatar, a large one, a wide logo), so the test can check each title starts at the same place.
const meta: Meta = {
  title: "Tests/Page Header Media",
  tags: ["!dev", "!autodocs", "behavior-test"],
}

export default meta
type Story = StoryObj

/** Three page headers, each with a different media. */
export const Mixed: Story = {
  render: () => (
    <div className="flex flex-col gap-8 p-6">
      <PageHeader
        title="Small Avatar"
        subtitle="Queue"
        media={
          <Avatar size="sm" shape="square">
            <AvatarFallback>SA</AvatarFallback>
          </Avatar>
        }
      />
      <PageHeader
        title="Large Avatar"
        subtitle="Queue"
        media={
          <Avatar size="xl" shape="square">
            <AvatarFallback>LA</AvatarFallback>
          </Avatar>
        }
      />
      <PageHeader
        title="Wide Logo"
        subtitle="Queue"
        media={
          <svg width="96" height="60" viewBox="0 0 96 60" aria-hidden="true">
            <circle cx="30" cy="30" r="30" fill="#eb001b" />
            <circle cx="66" cy="30" r="30" fill="#f79e1b" fillOpacity="0.9" />
          </svg>
        }
      />
    </div>
  ),
}

/**
 * The same page header in a narrow pane (`#narrow`, 448 wide) and a wide one (`#wide`), on a desktop screen. Its Edit
 * Case cannot be used, and gives its reason in a ReasonTooltip.
 */
export const NarrowPane: Story = {
  render: () => {
    const header = (
      <PageHeader
        title="Foreign Card Dispute"
        actions={
          <>
            <Button variant="outline">Open in VisionWeb</Button>
            <ReasonTooltip reason="Closed cases cannot change.">
              <Button disabled>Edit Case</Button>
            </ReasonTooltip>
          </>
        }
        properties={[
          ["Status", "Open"],
          ["Priority", "High"],
          ["Owner", "Dana Reyes"],
        ]}
      />
    )
    return (
      <div className="flex gap-6 p-6">
        <div id="narrow" className="w-[28rem] shrink-0">
          {header}
        </div>
        <div id="wide" className="w-[56rem] shrink-0">
          {header}
        </div>
      </div>
    )
  },
}

// The parts the app writes in its own components, so the header finds them by context, not by reading its children.
function CaseTitle() {
  return (
    <>
      <PageHeaderTitle>Foreign Card Dispute</PageHeaderTitle>
      <PageHeaderSubtitle>
        Case #4410 for <a href="#account">Account 2201</a>
      </PageHeaderSubtitle>
    </>
  )
}

const media = (
  <Avatar size="xl" shape="square">
    <AvatarFallback>FD</AvatarFallback>
  </Avatar>
)
const actions = (
  <>
    <Button variant="outline">Open in VisionWeb</Button>
    <Button>Edit Case</Button>
  </>
)
const menu = (
  <Button variant="outline" size="icon" aria-label="More Actions">
    …
  </Button>
)

/**
 * The same header twice, at a wide (`#wide`, 896) and a narrow (`#narrow`, 448) width: `#props-*` from its props and
 * `#parts-*` from its parts, the title and subtitle inside a component of the app's own.
 */
export const PropsAndParts: Story = {
  render: () => {
    const byProps = (
      <PageHeader
        title="Foreign Card Dispute"
        subtitle={
          <>
            Case #4410 for <a href="#account">Account 2201</a>
          </>
        }
        media={media}
        actions={actions}
        menu={menu}
        properties={[
          ["Status", "Open"],
          ["Owner", "Dana Reyes"],
        ]}
      />
    )
    const byParts = (
      <PageHeader>
        <PageHeaderMedia>{media}</PageHeaderMedia>
        <CaseTitle />
        <PageHeaderActions>{actions}</PageHeaderActions>
        <PageHeaderMenu>{menu}</PageHeaderMenu>
        <PageHeaderProperties>
          <PageProperty label="Status">Open</PageProperty>
          <PageProperty label="Owner">Dana Reyes</PageProperty>
        </PageHeaderProperties>
      </PageHeader>
    )
    return (
      <div className="flex flex-col gap-10 p-6">
        {(["wide", "narrow"] as const).map((width) => (
          <div
            key={width}
            className={width === "wide" ? "w-[56rem]" : "w-[28rem]"}
          >
            <div id={`props-${width}`}>{byProps}</div>
            <div id={`parts-${width}`} className="mt-10">
              {byParts}
            </div>
          </div>
        ))}
      </div>
    )
  },
}

class Caught extends React.Component<
  { children: React.ReactNode },
  { message?: string }
> {
  state: { message?: string } = {}
  static getDerivedStateFromError(error: Error) {
    return { message: error.message }
  }
  render() {
    return this.state.message ? (
      <p role="alert">{this.state.message}</p>
    ) : (
      this.props.children
    )
  }
}

/** A part outside any page header, which throws. */
export const PartOutside: Story = {
  render: () => (
    <Caught>
      <PageHeaderTitle>Cases</PageHeaderTitle>
    </Caught>
  ),
}

/** A page header given both a prop and parts, which throws. */
export const PropAndParts: Story = {
  render: () => {
    // The types refuse both, checked here by `npm run typecheck`:
    // @ts-expect-error a PageHeader takes its props or its parts, not both
    void (<PageHeader title="Cases">{actions}</PageHeader>)
    // Typed out of the way on purpose, to reach the runtime error.
    const Header = PageHeader as React.ComponentType<
      Record<string, unknown> & { children?: React.ReactNode }
    >
    return (
      <Caught>
        <Header title="Cases">
          <PageHeaderActions>{actions}</PageHeaderActions>
        </Header>
      </Caught>
    )
  },
}

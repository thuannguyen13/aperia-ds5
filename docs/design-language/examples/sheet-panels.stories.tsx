import { useEffect } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Button,
  Card,
  Item,
  ItemContent,
  ItemGroup,
  ItemTitle,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "aperia-ds5"

// Open sheets for the Sheet page's states, each in its own frame (inline: false), so the dim and the fixed position stay
// inside the example. Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Sheet Panels",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

// An open panel takes focus on load, which would scroll the docs page to the frame.
const keepFocus = (event: Event) => event.preventDefault()

function Page() {
  return <div className="h-svh bg-background" />
}

const DOCUMENTS = [
  "Merchant agreement",
  "Pricing schedule",
  "Risk review",
  "Underwriting notes",
  "Bank letter",
  "Processing statement",
  "Tax form",
  "Site inspection",
  "Owner identification",
  "Voided check",
  "Lease agreement",
  "Insurance certificate",
]

function Documents({ count }: { count: number }) {
  return (
    <Card>
      <ItemGroup>
        {DOCUMENTS.slice(0, count).map((name) => (
          <Item key={name} size="sm" className="rounded-none px-4">
            <ItemContent>
              <ItemTitle>{name}</ItemTitle>
            </ItemContent>
          </Item>
        ))}
      </ItemGroup>
    </Card>
  )
}

const close = (
  <SheetFooter className="flex-row justify-end">
    <SheetClose asChild>
      <Button variant="outline">Close</Button>
    </SheetClose>
  </SheetFooter>
)

/** A sheet of four documents, open. */
export const Open: Story = {
  render: () => (
    <>
      <Page />
      <Sheet open>
        <SheetContent onOpenAutoFocus={keepFocus}>
          <SheetHeader>
            <SheetTitle>Documents</SheetTitle>
            <SheetDescription>Northwind Payments, 4 files.</SheetDescription>
          </SheetHeader>
          <Documents count={4} />
          {close}
        </SheetContent>
      </Sheet>
    </>
  ),
}

// Scrolls the body partway, so the frame shows the header and footer in place while the list moves.
function Scrolled() {
  useEffect(() => {
    const frame = setTimeout(() => {
      document.querySelector("[data-slot=sheet-body]")?.scrollTo({ top: 120 })
    }, 200)
    return () => clearTimeout(frame)
  }, [])
  return null
}

/** The same sheet with twelve documents, scrolled: the header and the footer stay, and the list moves. */
export const Taller: Story = {
  render: () => (
    <>
      <Page />
      <Scrolled />
      <Sheet open>
        <SheetContent onOpenAutoFocus={keepFocus}>
          <SheetHeader>
            <SheetTitle>Documents</SheetTitle>
            <SheetDescription>Northwind Payments, 12 files.</SheetDescription>
          </SheetHeader>
          <Documents count={12} />
          {close}
        </SheetContent>
      </Sheet>
    </>
  ),
}

/** A narrower sheet opened from inside the first: its own dimmed layer, over the first sheet. */
export const OverSheet: Story = {
  render: () => (
    <>
      <Page />
      <Sheet open>
        <SheetContent onOpenAutoFocus={keepFocus}>
          <SheetHeader>
            <SheetTitle>Documents</SheetTitle>
          </SheetHeader>
          <Documents count={4} />
          {close}
        </SheetContent>
      </Sheet>
      <Sheet open>
        <SheetContent onOpenAutoFocus={keepFocus} className="sm:max-w-sm">
          <SheetHeader>
            <SheetTitle>Risk review</SheetTitle>
            <SheetDescription>Opened from Documents.</SheetDescription>
          </SheetHeader>
          <p>Reviewed on November 24, 2026.</p>
          {close}
        </SheetContent>
      </Sheet>
    </>
  ),
}

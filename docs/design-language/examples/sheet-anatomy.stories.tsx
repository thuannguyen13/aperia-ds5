import { useEffect, useState } from "react"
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
import { WithoutDim } from "./anatomy-panel"

// A sheet open and alone in its frame, drawn in its own frame for the Sheet page's Anatomy drawing (anatomy.tsx,
// `story`). The sheet renders outside an inline drawing. Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Anatomy Sheet",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

const DOCUMENTS = [
  "Merchant agreement",
  "Pricing schedule",
  "Risk review",
  "Underwriting notes",
]

function DocumentsSheet() {
  const [open, setOpen] = useState(true)
  // The sheet takes the keyboard focus into this frame. Hand it back to the docs page around the frame.
  useEffect(() => {
    const release = setTimeout(() => {
      if (document.activeElement instanceof HTMLElement)
        document.activeElement.blur()
      ;(window.frameElement as HTMLElement | null)?.blur()
    }, 300)
    return () => clearTimeout(release)
  }, [])
  return (
    <div>
      <WithoutDim />
      {/* The frame is wide enough for the sheet's own layout (sm and up); the sheet sits in its middle. */}
      <style>{`[data-slot="sheet-content"] { right: auto !important; left: calc(50% - 12rem) !important; }`}</style>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Documents</SheetTitle>
            <SheetDescription>Northwind Payments, 4 files.</SheetDescription>
          </SheetHeader>
          <Card>
            <ItemGroup>
              {DOCUMENTS.map((name) => (
                <Item key={name} size="sm" className="rounded-none px-4">
                  <ItemContent>
                    <ItemTitle>{name}</ItemTitle>
                  </ItemContent>
                </Item>
              ))}
            </ItemGroup>
          </Card>
          <SheetFooter className="flex-row justify-end">
            <SheetClose asChild>
              <Button variant="outline">Close</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  )
}

/** A sheet of documents, open: header with its divider and ×, the list in a card, and the footer. */
export const Open: Story = {
  render: () => <DocumentsSheet />,
}

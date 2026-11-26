import { useEffect, useRef, useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Field, FieldLabel } from "aperia-ds5"
import { PROSPECTS, ProspectPicker } from "./pickers"

// A record picker with its list open, drawn in its own frame for an Anatomy drawing (anatomy.tsx, `story`). Hidden
// from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Anatomy Pickers",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

function OpenPicker() {
  const [value, setValue] = useState<number | null>(1)
  // The drawing shows the list, so it opens once on load. It is the real picker: a pick changes the field.
  const root = useRef<HTMLDivElement>(null)
  const opened = useRef(false)
  useEffect(() => {
    if (opened.current) return
    opened.current = true
    root.current
      ?.querySelector<HTMLButtonElement>("[data-slot=input-group] button")
      ?.click()
    // The open list takes the keyboard focus into this frame. Hand it back to the docs page around the frame.
    const release = setTimeout(() => {
      if (document.activeElement instanceof HTMLElement)
        document.activeElement.blur()
      ;(window.frameElement as HTMLElement | null)?.blur()
    }, 100)
    return () => clearTimeout(release)
  }, [])
  return (
    <div ref={root} className="p-10">
      <Field className="w-[28rem] max-w-full">
        <FieldLabel htmlFor="anatomy-prospect">Prospect</FieldLabel>
        <ProspectPicker
          id="anatomy-prospect"
          prospects={PROSPECTS.slice(0, 3)}
          value={value}
          onChange={setValue}
          onAdd={() => {}}
        />
      </Field>
    </div>
  )
}

/** A record picker with First National Bank picked and its list open, ending in the Add Prospect row. */
export const Pickers: Story = {
  render: () => <OpenPicker />,
}

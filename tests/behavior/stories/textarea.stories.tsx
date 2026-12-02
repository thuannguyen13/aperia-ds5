import type { Meta, StoryObj } from "@storybook/react-vite"
import { InputGroup, InputGroupTextarea } from "@/components/ui/input-group/input-group"
import { Textarea } from "@/components/ui/textarea/textarea"

// Test-only stories for tests/behavior/textarea.spec.ts: the starting heights no story in components/ui/textarea shows.
const meta: Meta = {
  title: "Tests/Textarea",
  tags: ["!dev", "!autodocs", "behavior-test"],
}

export default meta
type Story = StoryObj

/**
 * Textareas side by side: one with no `rows`, one with `rows={6}`, one with `rows={20}` (taller than the 240 cap), one
 * with `rows={6}` and the app's own `min-h-32`, and an input group's textarea with `rows={6}`.
 */
export const Heights: Story = {
  render: () => (
    <div className="flex w-[56rem] items-start gap-4">
      <Textarea id="none" aria-label="No Rows" />
      <Textarea id="six" aria-label="Six Rows" rows={6} />
      <Textarea id="twenty" aria-label="Twenty Rows" rows={20} />
      <Textarea id="own" aria-label="Own Height" rows={6} className="min-h-32" />
      <InputGroup>
        <InputGroupTextarea id="group" aria-label="In a Group" rows={6} />
      </InputGroup>
    </div>
  ),
}

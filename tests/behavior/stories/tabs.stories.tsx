import type { Meta, StoryObj } from "@storybook/react-vite"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs/tabs"

// Test-only stories for tests/behavior/tabs.spec.ts: states no story in components/ui/tabs shows.
const meta: Meta = {
  title: "Tests/Tabs",
  tags: ["!dev", "!autodocs", "behavior-test"],
}

export default meta
type Story = StoryObj

const VIEWS = ["Violated Parameters", "Parameter Violation History", "Transaction History", "Related Cases"]
const value = (label: string) => label.toLowerCase().replaceAll(" ", "-")

function LongTabs({ variant, selected }: { variant?: "default" | "line"; selected?: string }) {
  return (
    // A container narrower than the row of tabs, as a card on a phone is.
    <div data-testid="container" className="w-[300px] max-w-full bg-card p-4 ring-[0.5px] ring-border">
      <Tabs defaultValue={value(selected ?? VIEWS[0])}>
        <TabsList variant={variant}>
          {VIEWS.map((label) => (
            <TabsTrigger key={label} value={value(label)}>
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
        {VIEWS.map((label) => (
          <TabsContent key={label} value={value(label)}>
            {label}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

/** Four tabs with long labels in a container 300 wide, the first selected. */
export const LongLabels: Story = { render: () => <LongTabs /> }

/** The same, as `variant="line"`. */
export const LongLabelsLine: Story = { render: () => <LongTabs variant="line" /> }

/** The same, with the last tab selected when the page opens. */
export const LongLabelsLastSelected: Story = { render: () => <LongTabs selected={VIEWS[VIEWS.length - 1]} /> }

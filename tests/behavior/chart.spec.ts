import type { Page } from "@playwright/test"
import { test, expect, openStory, PHONE } from "../support"

// Chart: docs/design-language/pages/components/chart.md, Behavior. Each title is the page's sentence.
// Stories: Tests/Chart (tests/behavior/stories/chart.stories.tsx).

const root = (page: Page) => page.locator("#storybook-root")

const SENTENCE =
  "The y-axis is as wide as its longest label, so the labels start on the card's content edge, in line with the title."

for (const [input, use] of [
  ["a mouse", { viewport: { width: 1280, height: 800 } }],
  ["touch", PHONE],
] as const)
  test.describe(input, () => {
    test.use(use)
    test(`${SENTENCE} (${input})`, async ({ page }) => {
      await openStory(page, "tests-chart--chart-in-card")
      // The y labels are the numbers among the chart's texts; the x labels are months.
      await root(page)
        .locator("svg text", { hasText: "1000" })
        .first()
        .waitFor()
      const edges = await root(page).evaluate((element) => {
        const labels = [...element.querySelectorAll("svg text")].filter(
          (text) => /^\d+$/.test(text.textContent ?? "")
        )
        return {
          title: Math.round(
            element
              .querySelector("[data-slot=card-title]")!
              .getBoundingClientRect().left
          ),
          labels: Math.round(
            Math.min(
              ...labels.map((label) => label.getBoundingClientRect().left)
            )
          ),
        }
      })
      // Within 3px: text draws up to 3px wider on Linux (CI) than on a Mac, with the font loaded and nothing moving
      // after. The bug this catches, recharts' fixed 60px axis, puts the labels tens of pixels in.
      expect(Math.abs(edges.labels - edges.title)).toBeLessThanOrEqual(3)
    })
  })

import { test, expect, openStory, componentStory, TOUCH, MOUSE, isCoarse, sizeOf, tapAreaOf } from "../support"

// Toggle: docs/design-language/pages/components/toggle.md, Behavior. Each title is the page's sentence.
// Stories (components/ui/toggle): Sizes (sm, default and lg).
//
// Not tested yet (open for porting): every other Behavior sentence.
const SIZES = componentStory("Toggle", "sizes")
const TOGGLE = "[data-slot=toggle]"
const SENTENCE = "On a touch screen, a toggle looks at least 36 wide and tall and takes taps on 40. With a mouse, each size keeps its height."

test.describe("Layout and sizing, on a touch screen", () => {
  test.use(TOUCH)
  test(SENTENCE, async ({ page }) => {
    await openStory(page, SIZES)
    expect(await isCoarse(page)).toBe(true)
    for (const toggle of await page.locator(TOGGLE).all()) {
      const box = await sizeOf(toggle)
      expect(box.height).toBe(36)
      expect(box.width).toBeGreaterThanOrEqual(36)
      expect((await tapAreaOf(toggle)).height).toBe(40)
    }
  })
})

test.describe("Layout and sizing, with a mouse", () => {
  test.use(MOUSE)
  test(SENTENCE, async ({ page }) => {
    await openStory(page, SIZES)
    const heights = await page.locator(TOGGLE).evaluateAll((all) => all.map((t) => Math.round(t.getBoundingClientRect().height)))
    expect(heights).toEqual([28, 32, 36])
  })
})

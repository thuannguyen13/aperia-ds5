import { test, expect, openStory, componentStory, TOUCH, isCoarse, sizeOf } from "../support"

// Accordion: docs/design-language/pages/components/accordion.md, Behavior. Each title is the page's sentence.
// Stories (components/ui/accordion): Default. A one-line heading is 42 tall with a mouse already (its padding around
// its line), so the touch floor of 36 only holds a heading that would be shorter.
//
// Not tested yet (open for porting): every other Behavior sentence.
const DEFAULT = componentStory("Accordion", "default")
const TRIGGER = "[data-slot=accordion-trigger]"
const SENTENCE = "On a touch screen, each heading is at least 36 tall."

test.describe("Layout and sizing, on a touch screen", () => {
  test.use(TOUCH)
  test(SENTENCE, async ({ page }) => {
    await openStory(page, DEFAULT)
    expect(await isCoarse(page)).toBe(true)
    for (const trigger of await page.locator(TRIGGER).all()) expect((await sizeOf(trigger)).height).toBeGreaterThanOrEqual(36)
  })
})

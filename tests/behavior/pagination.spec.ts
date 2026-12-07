import { test, expect, openStory, componentStory, TOUCH, MOUSE, isCoarse, sizeOf, tapAreaOf, gapsOf } from "../support"

// Pagination: docs/design-language/pages/components/pagination.md, Behavior. Each title is the page's sentence.
// Stories (components/ui/pagination): Default (Previous, pages 1 to 3, Next).
//
// Not tested yet (open for porting): every other Behavior sentence.
const DEFAULT = componentStory("Pagination", "default")
const LINK = "[data-slot=pagination-link]"
const SENTENCE = "On a touch screen, every link looks at least 36 wide and tall and takes taps on 40, with 4 between links."

test.describe("Layout and sizing, on a touch screen", () => {
  test.use(TOUCH)
  test(SENTENCE, async ({ page }) => {
    await openStory(page, DEFAULT)
    expect(await isCoarse(page)).toBe(true)
    for (const link of await page.locator(LINK).all()) {
      const box = await sizeOf(link)
      expect(box.height).toBe(36)
      expect(box.width).toBeGreaterThanOrEqual(36)
      expect((await tapAreaOf(link)).height).toBe(40)
    }
    expect(new Set(await gapsOf(page.locator(LINK), "x"))).toEqual(new Set([4]))
  })

  test.describe("on a phone, where Previous and Next show only their arrows", () => {
    test.use({ viewport: { width: 390, height: 844 } })
    test(SENTENCE, async ({ page }) => {
      await openStory(page, DEFAULT)
      const widths = await page.locator(LINK).evaluateAll((all) => all.map((l) => Math.round(l.getBoundingClientRect().width)))
      expect(Math.min(...widths)).toBe(36)
    })
  })
})

test.describe("Layout and sizing, with a mouse", () => {
  test.use(MOUSE)
  test(SENTENCE, async ({ page }) => {
    await openStory(page, DEFAULT)
    expect((await sizeOf(page.locator(LINK).nth(1))).height).toBe(32)
    expect(new Set(await gapsOf(page.locator(LINK), "x"))).toEqual(new Set([2]))
  })
})

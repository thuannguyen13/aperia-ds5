import { test, expect, openStory, TOUCH, MOUSE, isCoarse, sizeOf } from "../support"

// Tabs: docs/design-language/pages/components/tabs.md, Behavior. Each title is the page's sentence.
// Stories (components/ui/tabs): Default (a gray track) and Line.
//
// Not tested yet (open for porting): every other Behavior sentence.
const STORIES = ["components-containment-tabs--default", "components-containment-tabs--line"]
const SENTENCE = "On a touch screen, each tab is 36 tall, and the track grows around the tabs. With a mouse, the track is 32."

test.describe("Layout and sizing, on a touch screen", () => {
  test.use(TOUCH)
  test(SENTENCE, async ({ page }) => {
    for (const story of STORIES) {
      await openStory(page, story)
      expect(await isCoarse(page)).toBe(true)
      for (const tab of await page.locator("[data-slot=tabs-trigger]").all()) expect((await sizeOf(tab)).height).toBe(36)
      expect((await sizeOf(page.locator("[data-slot=tabs-list]"))).height, `${story}: the track holds the tabs`).toBe(42)
    }
  })
})

test.describe("Layout and sizing, with a mouse", () => {
  test.use(MOUSE)
  test(SENTENCE, async ({ page }) => {
    for (const story of STORIES) {
      await openStory(page, story)
      expect((await sizeOf(page.locator("[data-slot=tabs-list]"))).height).toBe(32)
    }
  })
})

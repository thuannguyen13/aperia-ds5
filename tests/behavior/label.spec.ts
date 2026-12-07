import { test, expect, openStory, componentStory, TOUCH, MOUSE, isCoarse, sizeOf } from "../support"

// Label: docs/design-language/pages/components/label.md, Behavior. Each title is the page's sentence.
// Stories (components/ui/label): With Checkbox (a label around a checkbox and its words).
//
// Not tested yet (open for porting): every other Behavior sentence.
const WITH_CHECKBOX = componentStory("Label", "with-checkbox")
const SENTENCE = "A label around a checkbox, a radio button, or a switch is a row 36 tall on a touch screen, so a finger lands on it."

test.describe("Behavior, on a touch screen", () => {
  test.use(TOUCH)
  test(SENTENCE, async ({ page }) => {
    await openStory(page, WITH_CHECKBOX)
    expect(await isCoarse(page)).toBe(true)
    expect((await sizeOf(page.locator("[data-slot=label]"))).height).toBe(36)
  })
})

test.describe("Behavior, with a mouse", () => {
  test.use(MOUSE)
  test(SENTENCE, async ({ page }) => {
    await openStory(page, WITH_CHECKBOX)
    expect((await sizeOf(page.locator("[data-slot=label]"))).height).toBeLessThan(36)
  })
})

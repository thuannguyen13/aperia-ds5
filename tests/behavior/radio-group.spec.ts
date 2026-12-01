import { test, expect, openStory, TOUCH, MOUSE, isCoarse, sizeOf, gapsOf, tapAreaOf } from "../support"

// Radio Group: docs/design-language/pages/components/radio-group.md, Behavior. Each title is the page's sentence.
// Stories: Tests/Touch Targets' Option Lists (a radio group and a checkbox list of Email, Phone and Text Message, each
// option in its Field row).
//
// Not tested yet (open for porting): every other Behavior sentence.
const LISTS = "tests-touch-targets--option-lists"
const ROW = "[role=radiogroup] > [data-slot=field]"
const SENTENCE = "Options in a column are 4 apart with a mouse. On a touch screen they sit flush, because each option's row is 36 tall, as a menu's items are."

test.describe("Layout and sizing, on a touch screen", () => {
  test.use(TOUCH)
  test(SENTENCE, async ({ page }) => {
    await openStory(page, LISTS)
    expect(await isCoarse(page)).toBe(true)
    for (const row of await page.locator(ROW).all()) expect((await sizeOf(row)).height).toBe(36)
    expect(await gapsOf(page.locator(ROW))).toEqual([0, 0])
  })
})

test.describe("Layout and sizing, with a mouse", () => {
  test.use(MOUSE)
  test(SENTENCE, async ({ page }) => {
    await openStory(page, LISTS)
    expect(await gapsOf(page.locator(ROW))).toEqual([4, 4])
  })
})

test.describe("Layout and sizing, the area that takes a tap", () => {
  const AREA = "A click or a tap lands on a radio button from a little past its border, on every side. Alone in a table cell on a touch screen, that area is 40 wide and tall."
  test.describe("on a touch screen", () => {
    test.use(TOUCH)
    test(AREA, async ({ page }) => {
      await openStory(page, "tests-touch-targets--row-pick")
      expect(await tapAreaOf(page.locator("[data-slot=table-cell] [data-slot=radio-group-item]")), "alone in a table cell").toEqual({ width: 40, height: 40 })
      await openStory(page, LISTS)
      expect(await tapAreaOf(page.locator("[data-slot=radio-group-item]")), "in a list, where its row is the target").toEqual({ width: 40, height: 32 })
    })
  })
  test.describe("with a mouse", () => {
    test.use(MOUSE)
    test(AREA, async ({ page }) => {
      await openStory(page, "tests-touch-targets--row-pick")
      expect(await tapAreaOf(page.locator("[data-slot=table-cell] [data-slot=radio-group-item]"))).toEqual({ width: 40, height: 32 })
    })
  })
})

import { test, expect, openStory, TOUCH, MOUSE, isCoarse, sizeOf } from "../support"

// RecordLink: docs/design-language/pages/components/table.md, Behavior (the record's name). Each title is the page's
// sentence. Stories: Tests/Touch Targets' Record Name (a row with Blue Harbor Coffee as a RecordLink, and a row of
// plain text).
const RECORD = "tests-touch-targets--record-name"
const SENTENCE = "On a touch screen, a record's name takes taps on a band 40 tall, and its row does not grow."

test.describe("Layout and sizing, on a touch screen", () => {
  test.use(TOUCH)
  test(SENTENCE, async ({ page }) => {
    await openStory(page, RECORD)
    expect(await isCoarse(page)).toBe(true)
    expect((await sizeOf(page.locator("[data-slot=record-link]"))).height).toBe(40)
    const rows = await page.locator("[data-slot=table-row]").evaluateAll((all) => all.map((r) => Math.round(r.getBoundingClientRect().height)))
    expect(rows[0], "the name's row is as tall as a row of plain text").toBeLessThanOrEqual(rows[1])
  })
})

test.describe("Layout and sizing, with a mouse", () => {
  test.use(MOUSE)
  test(SENTENCE, async ({ page }) => {
    await openStory(page, RECORD)
    expect((await sizeOf(page.locator("[data-slot=record-link]"))).height).toBeLessThan(40)
  })
})

test.describe("Layout and sizing, with a mouse, the underline's room", () => {
  test.use(MOUSE)
  test("A row with a record's name is as tall as a row of plain text.", async ({ page }) => {
    await openStory(page, RECORD)
    const rows = await page.locator("[data-slot=table-row]").evaluateAll((all) => all.map((r) => (r as HTMLElement).offsetHeight))
    expect(rows[0]).toBe(rows[1])
    const link = page.locator("[data-slot=record-link]")
    expect(await link.evaluate((l) => getComputedStyle(l).paddingBottom), "room under the text for the underline").toBe("2px")
  })
})

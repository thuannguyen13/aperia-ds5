import type { Page } from "@playwright/test"
import { test, expect, openStory, boxOf, windowOf } from "../support"

// Hover Card: docs/design-language/pages/components/hover-card.md, Behavior. Each title is the page's sentence.
// Stories: Tests/Hover Card (tests/behavior/stories/hover-card.stories.tsx) has Tall Summary (40 notes) and At the
// Edges (a link at each edge of the screen, its card aligned toward the other). Both open at once.
//
// Not tested yet (open for porting): the side and the flip; the 288 width; the open and close delays; moving the
// pointer onto the card; Escape, Tab and a press closing it; focus staying on the trigger; touch; the screen reader.

const TALL = "tests-hover-card--tall-summary"
const EDGES = "tests-hover-card--at-the-edges"

const card = (page: Page) => page.locator("[data-slot=hover-card-content]")

test.describe("Layout and sizing", () => {
  test("A card is as tall as its summary up to the room on the screen, 8 short of its edge, and its summary scrolls inside past it", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 500 })
    await openStory(page, TALL)
    await page.getByRole("link", { name: "40 notes" }).hover()
    await expect(card(page)).toBeVisible()
    const box = await boxOf(page, "[data-slot=hover-card-content]")
    expect(500 - box.bottom, "8 short of the bottom").toBeGreaterThanOrEqual(8)
    expect(await card(page).evaluate((c) => c.scrollHeight > c.clientHeight), "the summary scrolls").toBe(true)
    await card(page).hover()
    await page.mouse.wheel(0, 300)
    await expect.poll(() => card(page).evaluate((c) => c.scrollTop)).toBeGreaterThan(0)
    await expect(card(page), "pointing at the card keeps it open").toBeVisible()
  })

  test.describe("on a narrow screen", () => {
    test.use(windowOf(390, 844))

    for (const [link, edge] of [
      ["Luis Ortega", "right"],
      ["Dana Whitfield", "left"],
    ] as const) {
      test(`On a narrow screen, a card keeps 8 from the screen's ${edge} edge`, async ({ page }) => {
        await openStory(page, EDGES)
        await page.getByRole("link", { name: link }).hover()
        await expect(card(page)).toBeVisible()
        const box = await boxOf(page, "[data-slot=hover-card-content]")
        if (edge === "right") expect(390 - box.right).toBeGreaterThanOrEqual(8)
        else expect(box.x).toBeGreaterThanOrEqual(8)
      })
    }
  })
})

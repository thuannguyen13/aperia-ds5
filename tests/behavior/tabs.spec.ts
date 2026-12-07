import { test, expect, openStory, componentStory, TOUCH, MOUSE, PHONE, isCoarse, sizeOf } from "../support"

// Tabs: docs/design-language/pages/components/tabs.md, Behavior. Each title is the page's sentence.
// Stories (components/ui/tabs): Default (a gray track) and Line.
//
// Not tested yet (open for porting): every other Behavior sentence.
const STORIES = [componentStory("Tabs", "default"), componentStory("Tabs", "line")]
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

// A row of tabs wider than its container: Tests/Tabs (tests/behavior/stories/tabs.stories.tsx) has four long labels in a
// container 300 wide, as a card on a phone is.
const LONG = "tests-tabs--long-labels"
const LONG_LINE = "tests-tabs--long-labels-line"
const LONG_LAST = "tests-tabs--long-labels-last-selected"

/** Where the list and the container sit, and whether the tabs overflow the list. */
const measure = (page: import("@playwright/test").Page) =>
  page.locator("[data-slot=tabs-list]").evaluate((list) => {
    const container = document.querySelector("[data-testid=container]")!
    const inner = container.getBoundingClientRect()
    const style = getComputedStyle(container)
    return {
      list: list.getBoundingClientRect().toJSON() as DOMRect,
      room: inner.right - parseFloat(style.paddingRight),
      scrolls: list.scrollWidth > list.clientWidth,
      cutVertically: list.scrollHeight > list.clientHeight,
      pageScrolls: document.documentElement.scrollWidth > innerWidth,
    }
  })

/** Whether the tab is wholly inside the list's visible part. */
const shownWhole = (page: import("@playwright/test").Page, name: string) =>
  page.getByRole("tab", { name }).evaluate((tab) => {
    const box = tab.getBoundingClientRect()
    const list = tab.closest("[data-slot=tabs-list]")!.getBoundingClientRect()
    return box.left >= list.left - 0.5 && box.right <= list.right + 0.5
  })

for (const [screen, device] of [["a phone", PHONE], ["a desktop", MOUSE]] as const)
  test.describe(`A row wider than its container, on ${screen}`, () => {
    test.use(device)

    test("A row of tabs wider than its container fills the container and no more, and its tabs scroll sideways inside it", async ({ page }) => {
      for (const story of [LONG, LONG_LINE]) {
        await openStory(page, story)
        const found = await measure(page)
        expect(Math.round(found.list.right), `${story}: the row ends at the container's edge`).toBe(Math.round(found.room))
        expect(found.scrolls, `${story}: the tabs scroll inside the row`).toBe(true)
        expect(found.cutVertically, `${story}: nothing is cut above or below, the line's underline included`).toBe(false)
        expect(found.pageScrolls, `${story}: the page does not scroll sideways`).toBe(false)
      }
    })

    test("Selecting a tab past the row's edge, by a click or the arrow keys, scrolls it into view, without moving the page", async ({ page }) => {
      await openStory(page, LONG)
      const before = await page.evaluate(() => [scrollX, scrollY])
      await page.getByRole("tab", { name: "Violated Parameters" }).focus()
      await page.keyboard.press("End")
      await expect(page.getByRole("tab", { name: "Related Cases" })).toHaveAttribute("data-state", "active")
      await expect.poll(() => shownWhole(page, "Related Cases"), "the last tab, by End").toBe(true)
      await page.keyboard.press("Home")
      await expect.poll(() => shownWhole(page, "Violated Parameters"), "the first tab, by Home").toBe(true)
      // A tab partly past the edge, clicked where it shows.
      const second = page.getByRole("tab", { name: "Parameter Violation History" })
      await second.click({ position: { x: 8, y: 8 } })
      await expect.poll(() => shownWhole(page, "Parameter Violation History"), "a tab clicked at its visible part").toBe(true)
      expect(await page.evaluate(() => [scrollX, scrollY]), "the page stays").toEqual(before)
    })

    test("A tab selected when the page opens shows in the row", async ({ page }) => {
      await openStory(page, LONG_LAST)
      await expect.poll(() => shownWhole(page, "Related Cases")).toBe(true)
      expect(await page.evaluate(() => scrollY), "the page stays at its top").toBe(0)
    })
  })

test.describe("A row that fits", () => {
  test.use(MOUSE)
  test("A row that fits its container is as wide as its tabs", async ({ page }) => {
    await openStory(page, STORIES[0])
    const widths = await page.locator("[data-slot=tabs-list]").evaluate((list) => ({
      list: list.getBoundingClientRect().width,
      tabs: [...list.children].reduce((sum, tab) => sum + tab.getBoundingClientRect().width, 0),
      scrolls: list.scrollWidth > list.clientWidth,
    }))
    expect(widths.scrolls).toBe(false)
    expect(Math.round(widths.list - widths.tabs), "the track's 3 on each side").toBe(6)
  })
})

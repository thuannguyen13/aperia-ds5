import type { Page } from "@playwright/test"
import { test, expect, openStory, componentStory, settle, linesOf, endsInEllipsis, TOUCH, MOUSE, isCoarse, sizeOf } from "../support"
import { COMMANDS, tenRows, heightOf } from "../support/long-lists"

// Command: docs/design-language/pages/components/command.md, Behavior. Each title is the page's sentence.
// Stories: Components/Navigation/Command's Default (a menu on a page: Calendar, Dashboard, Search, Team, Settings, and
// "No results found."). Tests/Command (tests/behavior/stories/command.stories.tsx) adds Search Dialog (a top bar's
// Search opens a `CommandDialog` from the app's state, on a click and on ⌘K; a pick writes "Opened <name>") and Long
// Items (a narrow menu with two items longer than it is wide). App Shell's List opens the same dialog from
// the sidebar's Search entry.
//
// Not tested yet (open for porting): the dialog's width and place; the phone layout; filtering,
// the mark, the arrow keys, Home and End; Tab in a dialog; a disabled item; Escape on a page; the screen reader's names.

const DEFAULT = componentStory("Command", "default")
const SEARCH = "tests-command--search-dialog"
const LONG_ITEMS = "tests-command--long-items"
const SIDEBAR = componentStory("App Shell", "list")

const dialog = (page: Page) => page.locator("[data-slot=dialog-content]")
const search = (page: Page) => page.locator("#storybook-root").getByRole("button", { name: /^Search/ })

async function openSearch(page: Page) {
  await search(page).click()
  await expect(dialog(page)).toBeVisible()
  await expect(page.getByRole("combobox")).toBeFocused()
  await settle(page)
}

test.describe("Layout and sizing", () => {
  test("An item's text stays on one line and ends in \"…\" when it is longer than the list is wide", async ({ page }) => {
    await openStory(page, LONG_ITEMS)
    for (const name of [/^Northwind Payments/, /^Harbor Lane Bistro/]) {
      const item = page.getByRole("option", { name })
      const text = item.locator(":scope > span").filter({ hasText: name })
      await expect(text).toBeVisible()
      expect(await linesOf(text), `${name} lines`).toBe(1)
      expect(await endsInEllipsis(text), `${name} cut with …`).toBe(true)
    }
    // The shortcut stays whole at the item's end.
    const shortcut = page.locator("[data-slot=command-shortcut]")
    const item = await page.getByRole("option", { name: /^Harbor Lane Bistro/ }).boundingBox()
    const box = await shortcut.boundingBox()
    expect(box!.x + box!.width).toBeLessThanOrEqual(item!.x + item!.width)
  })
})

test.describe("Interaction", () => {
  test("Escape closes the dialog and gives focus back to the Search button that opened it", async ({ page }) => {
    await openStory(page, SEARCH)
    await openSearch(page)
    await page.keyboard.press("Escape")
    await expect(dialog(page)).toHaveCount(0)
    await expect(search(page)).toBeFocused()
  })

  test("A pick closes the dialog and gives focus back to the Search button that opened it", async ({ page }) => {
    await openStory(page, SEARCH)
    await openSearch(page)
    await page.keyboard.type("park")
    await page.keyboard.press("Enter")
    await expect(page.getByText("Opened Parkway Auto")).toBeVisible()
    await expect(dialog(page)).toHaveCount(0)
    await expect(search(page)).toBeFocused()
  })

  test("A dialog opened with ⌘K gives focus back to the field people were in", async ({ page }) => {
    await openStory(page, SEARCH)
    const note = page.getByRole("textbox", { name: "Note" })
    await note.click()
    await page.keyboard.press("ControlOrMeta+k")
    await expect(dialog(page)).toBeVisible()
    await settle(page)
    await page.keyboard.press("Escape")
    await expect(dialog(page)).toHaveCount(0)
    await expect(note).toBeFocused()
  })

  test("The sidebar's Search gets focus back when its dialog closes", async ({ page }) => {
    await openStory(page, SIDEBAR)
    const entry = page.locator("[data-slot=sidebar]").getByRole("button", { name: "Search", exact: true })
    await entry.click()
    await expect(dialog(page)).toBeVisible()
    await settle(page)
    await page.keyboard.press("Escape")
    await expect(dialog(page)).toHaveCount(0)
    await expect(entry).toBeFocused()
  })

  test("A screen reader hears the line for no match as it appears", async ({ page }) => {
    await openStory(page, DEFAULT)
    // A polite status line in the menu, outside its list, there before anything is typed so the change is announced.
    const status = page.locator("[data-slot=command]").getByRole("status")
    await expect(status).toHaveCount(1)
    await expect(status).toHaveText("")
    await page.getByRole("combobox").fill("zzzz")
    await expect(page.locator("[data-slot=command-empty]")).toHaveText("No results found.")
    await expect(status).toHaveText("No results found.")
    expect(await status.evaluate((node) => node.closest("[role=listbox]")), "not inside the list").toBeNull()
    await page.getByRole("combobox").fill("cal")
    await expect(page.getByRole("option", { name: "Calendar" })).toBeVisible()
    await expect(status).toHaveText("")
  })
})

// Touch targets. Stories (components/ui/command): Default.
const TOUCH_SENTENCE = "On a touch screen, the search field is 36 tall and takes taps on 40, and each item is at least 36 tall. With a mouse, they are 32."
const COMMAND = componentStory("Command", "default")
const FIELD = "[data-slot=command-input-wrapper] [data-slot=input-group]"

test.describe("Layout and sizing, on a touch screen", () => {
  test.use(TOUCH)
  test(TOUCH_SENTENCE, async ({ page }) => {
    await openStory(page, COMMAND)
    expect(await isCoarse(page)).toBe(true)
    expect((await sizeOf(page.locator(FIELD))).height).toBe(36)
    expect((await sizeOf(page.locator("[data-slot=command-input]"))).height, "the input takes taps 2 past the field's border").toBe(40)
    for (const item of await page.locator("[data-slot=command-item]").all()) expect((await sizeOf(item)).height).toBeGreaterThanOrEqual(36)
  })
})

test.describe("Layout and sizing, with a mouse", () => {
  test.use(MOUSE)
  test(TOUCH_SENTENCE, async ({ page }) => {
    await openStory(page, COMMAND)
    expect((await sizeOf(page.locator(FIELD))).height).toBe(32)
    expect((await sizeOf(page.locator("[data-slot=command-item]"))).height).toBe(32)
  })
})

// The 10-row cap (tests/support/long-lists.ts). Story: Tests/Long Lists, Commands (24 results and 5).
for (const [input, device] of [
  ["with a mouse", { viewport: { width: 1280, height: 900 }, hasTouch: false, isMobile: false }],
  ["on a touch screen", { viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true }],
] as const) {
  test.describe(`Ten rows, ${input}`, () => {
    test.use(device)

    test("The list shows at most 10 items under the search field, and scrolls the rest.", async ({ page }) => {
      await openStory(page, COMMANDS)
      const long = await heightOf(page, "[data-count='24'] [data-slot=command-list]")
      expect(long.height, "10 rows and the padding").toBe(tenRows(device.hasTouch))
      expect(long.scrolls, "the rest scroll").toBe(true)
      const short = await heightOf(page, "[data-count='5'] [data-slot=command-list]")
      expect(short.height, "5 rows hug their content").toBeLessThan(tenRows(device.hasTouch))
      expect(short.scrolls).toBe(false)
      await expect(page.getByPlaceholder("Search 24"), "the search field stays above the list").toBeInViewport()
    })
  })
}

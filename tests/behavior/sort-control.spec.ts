import type { Page } from "@playwright/test"
import { test, expect, openStory, settle, boxOf } from "../support"

// Sort Control: docs/design-language/pages/patterns/sort.md, Behavior. Each title is the page's sentence.
// Stories: Pattern Components/SortControl (components/ui/sort-control) has Default (the list's own order) and Sorted
// (Open Alerts, descending); Tests/SortControl (tests/behavior/stories/sort-control.stories.tsx) has Many Columns: 24
// columns, the Sort button halfway down a page taller than the screen, at the right end of its row; Many Columns At
// Start has it at the left of its row. Column 2's long name widens the button when picked.
//
// While the menu is open, Radix hides the rest of the page from a screen reader, so the button is found by its slot.

const DEFAULT = "pattern-components-sortcontrol--default"
const SORTED = "pattern-components-sortcontrol--sorted"
const MANY = "tests-sortcontrol--many-columns"
const MANY_AT_START = "tests-sortcontrol--many-columns-at-start"

const trigger = (page: Page) => page.locator("[data-slot=dropdown-menu-trigger]")
const menu = (page: Page) => page.locator("[data-slot=dropdown-menu-content]")
const item = (page: Page, name: string) => page.getByRole("menuitemradio", { name, exact: true })

const SCREENS = [
  // A touch screen wider than a phone keeps the menu; a phone's Sort is a sheet (below).
  ["a touch tablet", { viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true }],
  ["a desktop", { viewport: { width: 1280, height: 720 }, hasTouch: false, isMobile: false }],
] as const

test.describe("Interaction", () => {
  test("Picking a column or a direction applies it at once and keeps the menu open, so the button's label changes as users pick. Escape or a click outside closes it", async ({ page }) => {
    await openStory(page, DEFAULT)
    await trigger(page).click()
    await item(page, "Open Alerts").click()
    await expect(menu(page), "open after a column").toBeVisible()
    await expect(trigger(page)).toHaveAttribute("aria-label", "Sort by Open Alerts, ascending")
    await expect(trigger(page)).toHaveText("Sort: Open Alerts")
    await item(page, "Descending").click()
    await expect(menu(page), "open after a direction").toBeVisible()
    await expect(trigger(page)).toHaveAttribute("aria-label", "Sort by Open Alerts, descending")
    await page.keyboard.press("Escape")
    await expect(menu(page)).toBeHidden()
    await trigger(page).click()
    await expect(menu(page)).toBeVisible()
    await settle(page)
    await page.mouse.click(5, 5)
    await expect(menu(page), "a click outside closes it").toBeHidden()
  })

  test("Picking a column from Default Order sorts it ascending, for every column, numbers and dates too. Switching to another column keeps the direction, which changes only when users pick one", async ({ page }) => {
    await openStory(page, DEFAULT)
    await trigger(page).click()
    // Open Alerts is a number, and still starts ascending.
    await item(page, "Open Alerts").click()
    await expect(trigger(page)).toHaveAttribute("aria-label", "Sort by Open Alerts, ascending")
    await item(page, "Descending").click()
    await item(page, "Oldest Alert").click()
    await expect(trigger(page), "switching keeps descending").toHaveAttribute("aria-label", "Sort by Oldest Alert, descending")
    await item(page, "Name").click()
    await expect(trigger(page)).toHaveAttribute("aria-label", "Sort by Name, descending")
    await item(page, "Default Order").click()
    await item(page, "Open Alerts").click()
    await expect(trigger(page), "from Default Order, ascending again").toHaveAttribute("aria-label", "Sort by Open Alerts, ascending")
  })

  test("The direction that is on stays on when picked again", async ({ page }) => {
    await openStory(page, SORTED)
    await trigger(page).click()
    await item(page, "Descending").click()
    await expect(item(page, "Descending")).toHaveAttribute("aria-checked", "true")
    await expect(trigger(page)).toHaveAttribute("aria-label", "Sort by Open Alerts, descending")
  })

  test(`In the list's own order, Ascending and Descending stay in their place, disabled, with the reason "Pick a column to choose a direction."`, async ({ page }) => {
    await openStory(page, DEFAULT)
    await trigger(page).click()
    const ascending = item(page, "Ascending")
    const before = await boxOf(page, "[data-slot=dropdown-menu-content]")
    for (const name of ["Ascending", "Descending"]) {
      await expect(item(page, name)).toHaveAttribute("aria-disabled", "true")
      await expect(item(page, name)).toHaveAttribute("aria-checked", "false")
    }
    await ascending.hover()
    await expect(page.getByRole("tooltip")).toHaveText("Pick a column to choose a direction.")
    // Playwright holds back a click on an aria-disabled item; users can still press it.
    await ascending.click({ force: true })
    await expect(menu(page), "picking it keeps the menu open").toBeVisible()
    await expect(trigger(page), "and changes nothing").toHaveAttribute("aria-label", "Sort")
    await item(page, "Name").click()
    await expect(ascending).not.toHaveAttribute("aria-disabled")
    await expect(ascending).toHaveAttribute("aria-checked", "true")
    const after = await boxOf(page, "[data-slot=dropdown-menu-content]")
    expect(after, "nothing moves or grows once a column is picked").toEqual(before)
  })

  test("From the tablet width up, Sort is a menu. Under Sort By come Default Order and each column, and under Direction come Ascending and Descending", async ({ page }) => {
    await openStory(page, DEFAULT)
    await trigger(page).click()
    const labels = menu(page).locator("[data-slot=dropdown-menu-label]")
    await expect(labels).toHaveText(["Sort By", "Direction"])
    const top = async (name: string) => (await item(page, name).boundingBox())!.y
    const label = async (index: number) => (await labels.nth(index).boundingBox())!.y
    expect(await label(0)).toBeLessThan(await top("Default Order"))
    expect(await label(1)).toBeGreaterThan(await top("Default Order"))
    expect(await label(1)).toBeLessThan(await top("Ascending"))
  })

  test("The arrow keys move through the columns and the directions, and typing a column's first letters moves to it", async ({ page }) => {
    await openStory(page, SORTED)
    await trigger(page).focus()
    await page.keyboard.press("Enter")
    // Opened from the keyboard, the menu focuses its first item. Each step waits for Radix's focus, as a person would.
    await expect(item(page, "Default Order")).toBeFocused()
    await page.keyboard.press("ArrowDown")
    await expect(item(page, "Name")).toBeFocused()
    await page.keyboard.type("Old")
    await expect(item(page, "Oldest Alert")).toBeFocused()
    await page.keyboard.press("ArrowDown")
    await expect(item(page, "Ascending"), "on from the columns to the directions").toBeFocused()
    await page.keyboard.press("Enter")
    await expect(trigger(page)).toHaveAttribute("aria-label", "Sort by Open Alerts, ascending")
    await page.keyboard.press("ArrowUp")
    await expect(item(page, "Oldest Alert")).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(trigger(page)).toHaveAttribute("aria-label", "Sort by Oldest Alert, ascending")
  })

  test("A screen reader hears each column and direction as a choice, checked or not, and a disabled direction as unavailable", async ({ page }) => {
    await openStory(page, SORTED)
    await trigger(page).click()
    await expect(page.getByRole("group", { name: "Sort by" }).getByRole("menuitemradio")).toHaveCount(4)
    await expect(item(page, "Open Alerts")).toHaveAttribute("aria-checked", "true")
    await expect(item(page, "Name")).toHaveAttribute("aria-checked", "false")
    await expect(page.getByRole("group", { name: "Direction" }).getByRole("menuitemradio")).toHaveCount(2)
    await expect(item(page, "Descending")).toHaveAttribute("aria-checked", "true")
    await item(page, "Default Order").click()
    await expect(item(page, "Descending")).toHaveAttribute("aria-disabled", "true")
  })
})

for (const [screen, device] of SCREENS) {
  test.describe(`Many columns on ${screen}`, () => {
    test.use(device)

    /** Opens the menu with the Sort button in the middle of the screen, the page scrolled down to it. */
    async function openMany(page: Page, at: "middle" | "top" = "middle", story = MANY) {
      await openStory(page, story)
      const button = trigger(page)
      await button.evaluate(
        (element, at) => window.scrollBy(0, element.getBoundingClientRect().top - (at === "top" ? 16 : innerHeight / 2)),
        at
      )
      await settle(page)
      if (device.hasTouch) await button.tap()
      else await button.click()
      await expect(menu(page)).toBeVisible()
      await settle(page)
    }

    const press = (page: Page, name: string) =>
      device.hasTouch ? item(page, name).tap() : item(page, name).click()

    test("The Sort menu shows at most 10 columns at a time and is never taller than the room on the screen. Its columns scroll between Sort By and the direction, so Ascending and Descending stay in view however many columns the list has", async ({ page }) => {
      // The button near the top of the screen, so there is room for more than 10 columns under it.
      await openMany(page, "top")
      const box = await boxOf(page, "[data-slot=dropdown-menu-content]")
      expect(box.y, "inside the top").toBeGreaterThanOrEqual(0)
      expect(box.bottom, "inside the bottom").toBeLessThanOrEqual(device.viewport.height)
      const columns = page.locator("[data-slot=sort-control-columns]")
      expect(await columns.evaluate((list) => list.scrollHeight > list.clientHeight), "the columns scroll").toBe(true)
      // 10 rows of columns (`--list-row`: 32 with a mouse, 36 on touch), whatever sits above and below them.
      expect(await columns.evaluate((list) => (list as HTMLElement).offsetHeight), "10 columns").toBe((device.hasTouch ? 36 : 32) * 10)
      for (const end of ["start", "end"]) {
        await columns.evaluate((list, end) => (list.scrollTop = end === "start" ? 0 : list.scrollHeight), end)
        for (const name of ["Ascending", "Descending"])
          await expect(item(page, name), `${name} with the columns at their ${end}`).toBeInViewport({ ratio: 1 })
        await expect(page.getByText("Sort By", { exact: true }), "Sort By stays at the top").toBeInViewport()
      }
      // The keys reach a column past the scrolled part, and it scrolls into view.
      // Radix moves focus a moment after each key, so each step waits for it, as a person's next key would.
      await page.keyboard.press("End")
      await expect(item(page, "Descending")).toBeFocused()
      await page.keyboard.press("ArrowUp")
      await expect(item(page, "Ascending")).toBeFocused()
      await page.keyboard.press("ArrowUp")
      await expect(item(page, "Column 24")).toBeFocused()
      await expect(item(page, "Column 24")).toBeInViewport({ ratio: 1 })
      await page.keyboard.press("Home")
      await expect(item(page, "Default Order")).toBeInViewport({ ratio: 1 })
    })

    test("Picking a column applies it without moving the page or the menu", async ({ page }) => {
      await openMany(page)
      const before = await page.evaluate(() => window.scrollY)
      const box = await boxOf(page, "[data-slot=dropdown-menu-content]")
      for (const name of ["Column 3", "Column 12", "Default Order", "Column 20", "Descending"]) {
        // Scroll the columns, not the page, to the item, as a finger would.
        await item(page, name).evaluate((element) => {
          const list = element.closest("[data-slot=sort-control-columns]")
          if (list) list.scrollTop += element.getBoundingClientRect().top - list.getBoundingClientRect().top - 40
        })
        await press(page, name)
        await settle(page)
        expect(await page.evaluate(() => window.scrollY), `the page after ${name}`).toBe(before)
        expect(await boxOf(page, "[data-slot=dropdown-menu-content]"), `the menu after ${name}`).toEqual(box)
      }
      await expect(trigger(page)).toHaveAttribute("aria-label", "Sort by Column 20, descending")
    })

    for (const [where, story] of [["at the right end of its row", MANY], ["at the left of its row", MANY_AT_START]] as const)
      test(`Picking a column applies it without moving the page or the menu, with the Sort button ${where}, as its label grows and shrinks`, async ({ page }) => {
        await openMany(page, "middle", story)
        const box = await boxOf(page, "[data-slot=dropdown-menu-content]")
        for (const name of ["Column 2 With a Much Longer Name", "Column 3", "Default Order"]) {
          await item(page, name).scrollIntoViewIfNeeded()
          await press(page, name)
          await settle(page)
          expect(await boxOf(page, "[data-slot=dropdown-menu-content]"), `the menu after ${name}`).toEqual(box)
        }
      })

    test("On a touch screen, each item is at least 36 tall. With a mouse, it is 32.", async ({ page }) => {
      await openMany(page)
      const heights = await page.getByRole("menuitemradio").evaluateAll((all) => all.slice(0, 6).map((each) => (each as HTMLElement).offsetHeight))
      for (const height of heights)
        if (device.hasTouch) expect(height).toBeGreaterThanOrEqual(36)
        else expect(height).toBe(32)
    })
  })
}

// A phone-width screen: Sort opens a bottom sheet, as Filter does (the same `sm` signal as List Toolbar's phone row).
test.describe("Many columns on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })

  const sheet = (page: Page) => page.locator("[data-slot=sheet-content]")
  const radio = (page: Page, name: string) => sheet(page).getByRole("radio", { name, exact: true })

  async function openSheet(page: Page) {
    await openStory(page, MANY)
    await trigger(page).or(page.getByRole("button", { name: /^Sort/ })).first().tap()
    await expect(sheet(page)).toBeVisible()
    await settle(page)
  }

  test("On a phone, Sort opens as a sheet from the bottom, as Filter does, titled Sort, with Sort By and its columns, Direction pinned under them, and Apply Sort", async ({ page }) => {
    await openSheet(page)
    await expect(page.locator("[data-slot=dropdown-menu-content]"), "no menu").toHaveCount(0)
    await expect(sheet(page)).toHaveAttribute("data-side", "bottom")
    await expect(sheet(page).getByRole("heading", { name: "Sort", exact: true }), "titled as its Apply button").toBeVisible()
    await expect(sheet(page).getByText("Sort By", { exact: true }), "the columns' label").toBeVisible()
    await expect(sheet(page).getByText("Direction", { exact: true }), "the directions' label").toBeVisible()
    await expect(sheet(page).getByRole("radiogroup", { name: "Sort by" }).getByRole("radio")).toHaveCount(25)
    const columns = page.locator("[data-slot=sort-control-columns]")
    expect(await columns.evaluate((list) => list.scrollHeight > list.clientHeight), "the columns scroll").toBe(true)
    // With the columns scrolled to either end, the direction and Done stay in view.
    for (const end of ["start", "end"]) {
      await columns.evaluate((list, end) => (list.scrollTop = end === "start" ? 0 : list.scrollHeight), end)
      for (const name of ["Ascending", "Descending", "Apply Sort"])
        await expect(sheet(page).getByRole(name === "Apply Sort" ? "button" : "radio", { name, exact: true }), `${name}, columns at their ${end}`).toBeInViewport({ ratio: 1 })
    }
  })

  test("On a phone, in the list's own order, the direction is disabled, with no line under it; a tap on it opens its reason in a tooltip", async ({ page }) => {
    await openSheet(page)
    const ascending = radio(page, "Ascending")
    await expect(ascending).toBeDisabled()
    await expect(sheet(page).getByText("Pick a column to choose a direction.")).toHaveCount(0)
    await sheet(page).getByRole("group", { name: "Direction" }).tap()
    await expect(page.getByRole("tooltip")).toHaveText("Pick a column to choose a direction.")
    await radio(page, "Column 3").tap()
    await expect(ascending).toBeEnabled()
    await expect(ascending).toBeChecked()
  })

  test("On a phone, picks change a draft. Apply Sort applies it and closes the sheet; × or Escape drops it, and the list keeps its sort", async ({ page }) => {
    await openSheet(page)
    await radio(page, "Column 3").tap()
    await radio(page, "Descending").tap()
    // Nothing applies yet: the button still reads Sort. The sheet hides the page from the accessibility tree, so the
    // button is found by its slot.
    await expect(page.locator("[data-slot=sheet-trigger]").first(), "not applied before Apply Sort").toHaveAttribute("aria-label", "Sort")
    await sheet(page).getByRole("button", { name: "Close" }).tap()
    await expect(sheet(page)).toBeHidden()
    await expect(page.getByRole("button", { name: "Sort", exact: true }).first(), "× drops the draft").toBeVisible()
    // Opening again starts from the list's sort, not the dropped draft.
    await page.getByRole("button", { name: "Sort", exact: true }).first().tap()
    await expect(radio(page, "Default Order")).toBeChecked()
    await radio(page, "Column 3").tap()
    await radio(page, "Descending").tap()
    await radio(page, "Column 20").tap()
    await sheet(page).getByRole("button", { name: "Apply Sort" }).tap()
    await expect(sheet(page)).toBeHidden()
    await expect(page.getByRole("button", { name: "Sort by Column 20, descending" }), "applied, and switching kept descending").toBeVisible()
  })

})

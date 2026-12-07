import type { Page } from "@playwright/test"
import { test, expect, openStory, componentStory, focused } from "../support"

// Table: docs/design-language/pages/components/table.md, Behavior. Each title is the page's sentence.
// Stories (components/ui/table): Default (no links), Opens From Its Name (each invoice number links to "#invoice-<id>"),
// Opens In A Sheet (each invoice number is a button that opens a sheet titled "Invoice <id>").
//
// Not tested yet (open for porting): the layout and sizing sentences; a menu returning focus to the row's button; the
// screen reader's names.

const story = (name: string) => componentStory("Table", name)
const LINKS = story("opens-from-its-name")
const SHEET = story("opens-in-a-sheet")

const root = (page: Page) => page.locator("#storybook-root")
const row = (page: Page, id: string) =>
  root(page).locator("[data-slot=table-body] [data-slot=table-row]").filter({ hasText: id })
const sheet = (page: Page) => page.getByRole("dialog")
const hash = (page: Page) => page.evaluate(() => window.location.hash)

/** The look users see on a name: its color, weight, and underline at rest. */
const lookOf = (page: Page, name: string) =>
  root(page)
    .locator("[data-slot=record-link]")
    .filter({ hasText: name })
    .evaluate((el) => {
      const style = getComputedStyle(el)
      return {
        color: style.color,
        weight: style.fontWeight,
        size: style.fontSize,
        underline: style.textDecorationLine,
        cursor: style.cursor,
      }
    })

test.describe("Interaction", () => {
  test("A table does nothing by itself. Only the links and controls the app puts in its cells take focus or respond to a click.", async ({
    page,
  }) => {
    await openStory(page, story("default"))
    await row(page, "1001").click()
    await page.keyboard.press("Tab")
    const inTable = await page.evaluate(() => !!document.activeElement?.closest("[data-slot=table]"))
    expect(inTable, "Tab reaches nothing in a table with no links").toBe(false)
  })

  test("A record opens from its name, which links to the record's page, so users can also open it in a new tab.", async ({
    page,
  }) => {
    await openStory(page, LINKS)
    const name = root(page).getByRole("link", { name: "1001" })
    await expect(name, "a real link, which a new tab can open").toHaveAttribute("href", "#invoice-1001")
    await name.click()
    expect(await hash(page)).toBe("#invoice-1001")
  })

  test("A name that opens its record in a sheet is a button that looks the same as a link.", async ({ page }) => {
    await openStory(page, LINKS)
    const link = await lookOf(page, "1001")
    await openStory(page, SHEET)
    const name = root(page).getByRole("button", { name: "1001" })
    await expect(name).toHaveAttribute("type", "button")
    expect(await lookOf(page, "1001"), "the same color, weight, size, underline and pointer").toEqual(link)
    await name.click()
    await expect(sheet(page)).toBeVisible()
    await expect(sheet(page).getByRole("heading", { name: "Invoice 1001" })).toBeVisible()
  })

  test("A click elsewhere on the row does nothing.", async ({ page }) => {
    await openStory(page, SHEET)
    await row(page, "1001").getByRole("cell", { name: "Paid" }).click()
    await row(page, "1001").getByRole("cell", { name: "$250" }).click()
    await expect(sheet(page)).toHaveCount(0)

    await openStory(page, LINKS)
    await row(page, "1002").getByRole("cell", { name: "Pending" }).click()
    expect(await hash(page), "no link followed").toBe("")
  })

  test("Each name is one Tab stop, and Enter on it opens the record.", async ({ page }) => {
    await openStory(page, SHEET)
    await page.keyboard.press("Tab")
    await expect(focused(page)).toHaveAccessibleName("1001")
    await page.keyboard.press("Tab")
    await expect(focused(page), "the row itself is no Tab stop").toHaveAccessibleName("1002")
    await page.keyboard.press("Enter")
    await expect(sheet(page).getByRole("heading", { name: "Invoice 1002" })).toBeVisible()

    await openStory(page, LINKS)
    await page.keyboard.press("Tab")
    await page.keyboard.press("Enter")
    await expect.poll(() => hash(page)).toBe("#invoice-1001")
  })

  test("A row shows a light fill under the pointer, which helps users follow it across the columns. The pointer stays an arrow over the row and turns to a hand only over a link or a button.", async ({
    page,
  }) => {
    await openStory(page, LINKS)
    const target = row(page, "1003")
    const fill = () => target.evaluate((el) => getComputedStyle(el).backgroundColor)
    const resting = await fill()
    const status = target.getByRole("cell", { name: "Unpaid" })
    await status.hover()
    await expect.poll(fill, "a fill under the pointer").not.toBe(resting)
    expect(await status.evaluate((el) => getComputedStyle(el).cursor), "the arrow over the row's text").toBe("default")
    expect((await lookOf(page, "1003")).cursor, "the hand over the name").toBe("pointer")
  })
})

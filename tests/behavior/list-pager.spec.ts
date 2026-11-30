import type { Page } from "@playwright/test"
import { test, expect, openStory, PHONE, windowOf, boxOf } from "../support"

// List Pager: docs/design-language/pages/components/list-pager.md, Behavior, and the address rule on
// docs/design-language/pages/patterns/paging.md. Each title is the page's sentence.
// Stories (components/ui/list-pager): Pages (312 merchants on page 2 at 25), Larger Pages (312 at 50), One Page (6
// merchants, no Rows per Page handler). Tests/List Pager adds In the Address (312 merchants whose page and size live in
// the address, as an app keeps them).

const story = (name: string) => `pattern-components-listpager--${name}`
const root = (page: Page) => page.locator("#storybook-root")
const picker = (page: Page) => root(page).getByRole("combobox", { name: "Rows per Page" })
const count = (page: Page) => root(page).getByText(/merchants?$/)

test.describe("Layout and sizing", () => {
  test.use(windowOf(1200))

  test("The count sits at the left end, the pages in the middle, and Rows per Page at the right end. The pages stay centered whatever the count and Rows per Page hold", async ({
    page,
  }) => {
    for (const name of ["pages", "larger-pages"]) {
      await openStory(page, story(name))
      const footer = await boxOf(page, "[data-slot=list-pager]")
      const pages = await boxOf(page, "[data-slot=list-pager] nav")
      const countBox = await boxOf(page, "[data-slot=list-pager] p")
      const size = await boxOf(page, "[data-slot=list-pager-size]")
      // One line: the three parts share a row.
      expect(Math.abs(countBox.y + countBox.height / 2 - (pages.y + pages.height / 2))).toBeLessThanOrEqual(2)
      expect(Math.abs(size.y + size.height / 2 - (pages.y + pages.height / 2))).toBeLessThanOrEqual(2)
      expect(countBox.x).toBeLessThanOrEqual(footer.x + 1)
      expect(size.right).toBeGreaterThanOrEqual(footer.right - 1)
      expect(countBox.right).toBeLessThan(pages.x)
      expect(pages.right).toBeLessThan(size.x)
      const middle = (box: { x: number; width: number }) => box.x + box.width / 2
      expect(Math.abs(middle(pages) - middle(footer))).toBeLessThanOrEqual(3)
    }
  })

  test("When the footer is too narrow for one line, the pages move to a centered line of their own, under the count and Rows per Page", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 768, height: 900 })
    await openStory(page, story("pages"))
    const footer = await boxOf(page, "[data-slot=list-pager]")
    const pages = await boxOf(page, "[data-slot=list-pager] nav")
    const countBox = await boxOf(page, "[data-slot=list-pager] p")
    const size = await boxOf(page, "[data-slot=list-pager-size]")
    expect(pages.y).toBeGreaterThanOrEqual(Math.max(countBox.bottom, size.bottom))
    expect(Math.abs(pages.x + pages.width / 2 - (footer.x + footer.width / 2))).toBeLessThanOrEqual(3)
    // Nothing overlaps, and nothing runs past the footer.
    expect(countBox.right).toBeLessThan(size.x)
    expect(size.right).toBeLessThanOrEqual(footer.right + 1)
    expect(pages.right).toBeLessThanOrEqual(footer.right + 1)
  })

  test.describe("a phone", () => {
    test.use(PHONE)
    test("On a phone, Rows per Page is hidden", async ({ page }) => {
      await openStory(page, story("pages"))
      await expect(root(page).getByRole("navigation", { name: "Pages" })).toBeVisible()
      await expect(picker(page)).toBeHidden()
    })
  })

  test("A list that fits one page of 25 shows its count alone", async ({ page }) => {
    await openStory(page, story("pages"))
    await expect(picker(page)).toBeVisible()
    await openStory(page, "tests-list-pager--fits-one-page")
    await expect(count(page)).toHaveText("20 merchants")
    await expect(picker(page)).toHaveCount(0)
    await expect(root(page).getByRole("navigation", { name: "Pages" })).toHaveCount(0)
  })

  test("Once users pick a larger size, Rows per Page stays while the list has records, so they can go back to 25", async ({
    page,
  }) => {
    await openStory(page, "tests-list-pager--fits-one-page", { args: { pageSize: 50 } })
    await expect(count(page)).toHaveText("20 merchants")
    await expect(picker(page)).toHaveText("50")
    await picker(page).click()
    await page.getByRole("option", { name: "25" }).click()
    await expect(picker(page)).toHaveCount(0)
  })
})

test('The count names the records with the list\'s noun, such as "26–50 of 312 merchants". With no noun from the app, it says items, such as "1–25 of 312 items"', async ({
  page,
}) => {
  await openStory(page, story("pages"))
  await expect(count(page)).toHaveText("26–50 of 312 merchants")
  await openStory(page, "tests-list-pager--no-noun")
  await expect(root(page).getByText("1–25 of 312 items")).toBeVisible()
  await openStory(page, "tests-list-pager--no-noun", { args: { total: 3 } })
  await expect(root(page).getByText(/^3 items$/)).toBeVisible()
})

test.describe("Interaction", () => {
  test.use(windowOf(1200))

  test("Rows per Page offers 25, 50, 75, and 100, with 25 chosen. A screen reader names it Rows per Page", async ({
    page,
  }) => {
    await openStory(page, story("pages"))
    await expect(picker(page)).toHaveAccessibleName("Rows per Page")
    await expect(picker(page)).toHaveText("25")
    await picker(page).click()
    await expect(page.getByRole("option")).toHaveText(["25", "50", "75", "100"])
    await expect(page.getByRole("option", { name: "25" })).toHaveAttribute("aria-selected", "true")
  })

  test("Picking a size returns the list to page 1 at that size, and the count follows", async ({ page }) => {
    await openStory(page, story("pages"))
    await expect(count(page)).toHaveText("26–50 of 312 merchants")
    await picker(page).click()
    await page.getByRole("option", { name: "50" }).click()
    await expect(count(page)).toHaveText("1–50 of 312 merchants")
    await expect(root(page).locator("[aria-current=page]")).toHaveText("1")
    await expect(root(page).getByRole("link", { name: "Page 7" })).toBeVisible()
    await expect(root(page).getByRole("link", { name: "Page 13" })).toHaveCount(0)
  })
})

test.describe("Keep the page in the address (Paging)", () => {
  test.use(windowOf(1200))
  const rows = (page: Page) => root(page).getByTestId("rows").locator("li")
  const params = (page: Page) => new URL(page.url()).searchParams

  test("Keep the page size there too, beside the page: picking 50 shows 50 rows from page 1 and puts the size in the address", async ({
    page,
  }) => {
    await openStory(page, "tests-list-pager--in-the-address")
    await root(page).getByRole("link", { name: "Page 3" }).click()
    expect(params(page).get("page")).toBe("3")
    await picker(page).click()
    await page.getByRole("option", { name: "50" }).click()
    await expect(rows(page)).toHaveCount(50)
    await expect(rows(page).first()).toHaveText("Merchant 1")
    await expect(count(page)).toHaveText("1–50 of 312 merchants")
    expect(params(page).get("size")).toBe("50")
    expect(params(page).get("page")).toBeNull()
    // Each page's link carries the size too.
    await expect(root(page).getByRole("link", { name: "Page 2" })).toHaveAttribute("href", /[?&]page=2&size=50(&|$)|[?&]size=50&page=2/)
  })

  test("A link or the browser's Back button then returns to the same page at the same size: reloading the address keeps 50", async ({
    page,
  }) => {
    await openStory(page, "tests-list-pager--in-the-address")
    await picker(page).click()
    await page.getByRole("option", { name: "50" }).click()
    await root(page).getByRole("link", { name: "Page 2" }).click()
    await expect(count(page)).toHaveText("51–100 of 312 merchants")
    await page.reload()
    await expect(count(page)).toHaveText("51–100 of 312 merchants")
    await expect(rows(page)).toHaveCount(50)
    await expect(picker(page)).toHaveText("50")
  })

  test("Leave the page out of the address for page 1, and the size for 25 records", async ({ page }) => {
    await openStory(page, "tests-list-pager--in-the-address")
    await picker(page).click()
    await page.getByRole("option", { name: "75" }).click()
    expect(params(page).get("size")).toBe("75")
    await picker(page).click()
    await page.getByRole("option", { name: "25" }).click()
    expect(params(page).get("size")).toBeNull()
    expect(params(page).get("page")).toBeNull()
  })
})

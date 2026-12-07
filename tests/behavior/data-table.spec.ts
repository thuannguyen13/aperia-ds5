import type { Page } from "@playwright/test"
import { test, expect, openStory, componentStory, boxOf, PHONE } from "../support"

// Data Table: docs/design-language/pages/components/data-table.md, Behavior. Each title is the page's sentence.
// Stories (components/ui/data-table): Default (12 merchants; Volume stored as a number, shown as "$482,150"), Many
// Rows (57 merchants on pages of 25), Search One Column (looks in Email only), Heading Sort, With Columns Menu, Empty,
// No Results (the search "zzzzzz" typed by its play function). Tests/Data Table adds invoices whose cells show other
// text than they store (Shown Text) and a table whose app owns the search (App Owns the Search).
//
// Not tested yet (open for porting): the toolbar, box and footer layout; a wide table scrolling sideways; plain text
// cut at 320; the phone toolbar; page 1 after a filter; the fill under the pointer (tested on Table); the Selected state.

const story = (name: string) =>
  componentStory("Data Table", name)

const root = (page: Page) => page.locator("#storybook-root")
const search = (page: Page) =>
  root(page).getByRole("textbox", { name: /^Search/ })
/** The merchant names of the rows on screen, in order: the cells under the Merchant heading. */
async function merchantsShown(page: Page) {
  const headings = root(page).locator("[data-slot=table-header] th")
  const index = await headings.evaluateAll((all) =>
    all.findIndex((th) => th.textContent?.trim() === "Merchant")
  )
  return root(page).locator(
    `[data-slot=table-body] [data-slot=table-row] td:nth-child(${index + 1})`
  )
}
const count = (page: Page) => root(page).getByText(/\bitems?$/)

test.describe("Search", () => {
  test("Search narrows the rows as people type and ignores capitals", async ({
    page,
  }) => {
    await openStory(page, story("default"))
    await search(page).pressSequentially("HARBOR")
    await expect(await merchantsShown(page)).toHaveText(["Harbor Coffee"])
  })

  test("It looks in every column", async ({ page }) => {
    await openStory(page, story("default"))
    await search(page).fill("gmail")
    await expect(await merchantsShown(page)).toHaveText(["Cedar Street Deli"])
  })

  test("It looks in the one column the app names", async ({ page }) => {
    await openStory(page, story("search-one-column"))
    await search(page).fill("Pharmacy")
    await expect(root(page).getByText("No Results")).toBeVisible()
    await search(page).fill("lumenrx")
    await expect(
      root(page).locator("[data-slot=table-body] [data-slot=table-row]")
    ).toHaveCount(1)
    await expect(root(page).locator("[data-slot=table-body]")).toContainText(
      "Lumen Pharmacy"
    )
  })

  test('Search finds a row by the values its cells store: a Volume shown as "$482,150" is found by "482150"', async ({
    page,
  }) => {
    await openStory(page, story("default"))
    await search(page).fill("482150")
    await expect(await merchantsShown(page)).toHaveText(["Harbor Coffee"])
  })

  for (const typed of ["$482", "482,150", "$482,150"]) {
    test(`Search finds a row by the text its cells show: "${typed}" finds the Volume shown as "$482,150"`, async ({
      page,
    }) => {
      // Fixed from component-bugs.md A: search compared only the stored value, so these found nothing.
      await openStory(page, story("default"))
      await search(page).fill(typed)
      await expect(await merchantsShown(page)).toHaveText(["Harbor Coffee"])
    })
  }

  test("Search ignores the spaces around the text", async ({ page }) => {
    await openStory(page, story("default"))
    await search(page).fill(" Harbor ")
    await expect(await merchantsShown(page)).toHaveText(["Harbor Coffee"])
    await search(page).fill("   ")
    await expect(
      await merchantsShown(page),
      "spaces alone leave every row"
    ).toHaveCount(12)
  })

  test("Search ignores accents and punctuation, as list search does. The spaces between words count", async ({
    page,
  }) => {
    await openStory(page, story("default"))
    await search(page).fill("ops harborcoffee")
    await expect(
      root(page).getByText("No Results"),
      "spaces still count"
    ).toBeVisible()
    await search(page).fill("opsharborcoffee.com")
    await expect(await merchantsShown(page)).toHaveText(["Harbor Coffee"])
    await search(page).fill("Hárbor")
    await expect(await merchantsShown(page)).toHaveText(["Harbor Coffee"])
  })

  test("The search in the one column the app names ignores capitals and the spaces around it too", async ({
    page,
  }) => {
    await openStory(page, story("search-one-column"))
    await search(page).fill("  LUMENRX ")
    await expect(
      root(page).locator("[data-slot=table-body] [data-slot=table-row]")
    ).toHaveCount(1)
    await expect(root(page).locator("[data-slot=table-body]")).toContainText(
      "Lumen Pharmacy"
    )
  })

  test.describe("a cell that shows other text than it stores", () => {
    const SHOWN = "tests-data-table--shown-text"
    const invoices = (page: Page) =>
      root(page).locator(
        "[data-slot=table-body] [data-slot=table-row] td:first-child"
      )

    for (const [typed, found] of [
      ["11/25/2026", "INV-1001"],
      ["2026-11-25", "INV-1001"],
      ["$12.50", "INV-1001"],
      ["$1,840,000.25", "INV-1002"],
      ["($125.50)", "INV-1003"],
    ] as const) {
      test(`A day or an amount is found as it shows: "${typed}" finds ${found}`, async ({
        page,
      }) => {
        await openStory(page, SHOWN)
        await search(page).fill(typed)
        await expect(invoices(page)).toHaveText([found])
      })
    }

    test("A column that names its own search text is found by it, and by the value it stores", async ({
      page,
    }) => {
      await openStory(page, SHOWN)
      await search(page).fill("In Review")
      await expect(invoices(page)).toHaveText(["INV-1001"])
      await search(page).fill("voided")
      await expect(invoices(page)).toHaveText(["INV-1003"])
      await search(page).fill("void")
      await expect(invoices(page), "the stored code still matches").toHaveText([
        "INV-1003",
      ])
    })
  })

  test("A search the app owns reaches the app as typed, and the table leaves the rows to the app", async ({
    page,
  }) => {
    // Server-side search: the app's state holds the text, spaces and all, and the table narrows nothing itself.
    await openStory(page, "tests-data-table--app-owns-the-search")
    await search(page).fill("  INV-1001  ")
    await expect(page.locator("#sent")).toHaveText('"  INV-1001  "')
    await expect(
      root(page).locator("[data-slot=table-body] [data-slot=table-row]")
    ).toHaveCount(3)
  })
})

test.describe("Pages and sort", () => {
  test("The list returns to page 1 after a new search", async ({ page }) => {
    await openStory(page, story("many-rows"))
    await root(page).getByRole("link", { name: "Page 2" }).click()
    await expect(root(page).getByText("26–50 of 57 items")).toBeVisible()
    await search(page).fill("o")
    await expect(root(page).getByText(/^1–25 of \d+ items$/)).toBeVisible()
  })

  test("The list returns to page 1 after a new sort", async ({ page }) => {
    await openStory(page, story("many-rows"))
    await root(page).getByRole("link", { name: "Page 2" }).click()
    await expect(root(page).getByText("26–50 of 57 items")).toBeVisible()
    await root(page).getByRole("button", { name: "Sort" }).click()
    await page.getByRole("menuitemradio", { name: "Volume" }).click()
    await page.keyboard.press("Escape")
    await expect(root(page).getByText("1–25 of 57 items")).toBeVisible()
  })

  test("The list returns to page 1 after a new page size", async ({ page }) => {
    await openStory(page, story("many-rows"))
    await root(page).getByRole("link", { name: "Page 2" }).click()
    await expect(root(page).getByText("26–50 of 57 items")).toBeVisible()
    await root(page).getByRole("combobox", { name: "Rows per Page" }).click()
    await page.getByRole("option", { name: "50" }).click()
    await expect(root(page).locator("[aria-current=page]")).toHaveText("1")
  })

  test('Picking 50 in Rows per Page shows 50 rows on each page, and the count follows, such as "1–50 of 57 items"', async ({
    page,
  }) => {
    await openStory(page, story("many-rows"))
    const rows = root(page).locator(
      "[data-slot=table-body] [data-slot=table-row]"
    )
    await expect(rows).toHaveCount(25)
    await root(page).getByRole("combobox", { name: "Rows per Page" }).click()
    await page.getByRole("option", { name: "50" }).click()
    await expect(rows).toHaveCount(50)
    await expect(root(page).getByText("1–50 of 57 items")).toBeVisible()
    await root(page).getByRole("link", { name: "Page 2" }).click()
    await expect(rows).toHaveCount(7)
    await expect(root(page).getByText("51–57 of 57 items")).toBeVisible()
  })

  test("The box's footer, under a divider, is a List Pager: the pager sits inside the table's box, after the table", async ({
    page,
  }) => {
    await openStory(page, story("many-rows"))
    const card = root(page).locator("[data-slot=card]")
    await expect(card).toHaveCount(1)
    const footer = card.locator(":scope > [data-slot=card-footer]")
    await expect(footer.locator("[data-slot=list-pager]")).toBeVisible()
    // The footer comes after the table in the card, and is not a row of the table.
    const order = await card.evaluate((el) =>
      [...el.children].map((child) => child.getAttribute("data-slot"))
    )
    expect(order.indexOf("card-footer")).toBeGreaterThan(
      order.indexOf("table-container")
    )
    await expect(
      root(page).locator("tfoot [data-slot=list-pager]")
    ).toHaveCount(0)
    const table = await boxOf(
      page,
      "[data-slot=card] [data-slot=table-container]"
    )
    const pager = await boxOf(page, "[data-slot=card] [data-slot=card-footer]")
    expect(pager.y).toBeGreaterThanOrEqual(table.bottom - 1)
  })

  test("A list that fits one page shows its count alone in the box's footer", async ({
    page,
  }) => {
    await openStory(page, story("default"))
    const footer = root(page).locator(
      "[data-slot=card] > [data-slot=card-footer]"
    )
    await expect(footer).toHaveText("12 items")
    await expect(
      footer.getByRole("combobox", { name: "Rows per Page" })
    ).toHaveCount(0)
  })

  test("The footer has the count at its left end, the pages in the middle, and Rows per Page at its right end", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1200, height: 900 })
    await openStory(page, story("many-rows"))
    const footer = await boxOf(page, "[data-slot=list-pager]")
    const pages = await boxOf(page, "[data-slot=list-pager] nav")
    const counted = await boxOf(page, "[data-slot=list-pager] p")
    const size = await boxOf(page, "[data-slot=list-pager-size]")
    expect(counted.x).toBeLessThanOrEqual(footer.x + 1)
    expect(size.right).toBeGreaterThanOrEqual(footer.right - 1)
    expect(
      Math.abs(pages.x + pages.width / 2 - (footer.x + footer.width / 2))
    ).toBeLessThanOrEqual(3)
  })

  test("Headings sort by default. Pressing a heading sorts by that column, first ascending, then descending, for every column, numbers and dates too", async ({
    page,
  }) => {
    await openStory(page, story("default"))
    const heading = root(page).getByRole("columnheader", { name: "Merchant" })
    const button = heading.getByRole("button", {
      name: "Merchant",
      exact: true,
    })
    await expect(heading).toHaveAttribute("aria-sort", "none")
    await button.click()
    await expect(heading).toHaveAttribute("aria-sort", "ascending")
    await button.click()
    await expect(heading).toHaveAttribute("aria-sort", "descending")
    // Every column starts ascending, a number column too.
    const volume = root(page).getByRole("columnheader", { name: "Volume" })
    await volume.getByRole("button", { name: "Volume", exact: true }).click()
    await expect(volume).toHaveAttribute("aria-sort", "ascending")
    await expect(heading).toHaveAttribute("aria-sort", "none")
  })

  test("A third press returns the list to its own order, and the Sort button reads Sort", async ({
    page,
  }) => {
    await openStory(page, story("heading-sort"))
    const shown = await merchantsShown(page)
    const own = await shown.allTextContents()
    const heading = root(page).getByRole("columnheader", { name: "Merchant" })
    const button = heading.getByRole("button", {
      name: "Merchant",
      exact: true,
    })
    await button.click()
    await expect(heading).toHaveAttribute("aria-sort", "ascending")
    await expect(shown.first()).toHaveText("Blue Fern Florist")
    await expect(
      root(page).getByRole("button", { name: "Sort by Merchant, ascending" })
    ).toBeVisible()
    await button.click()
    await expect(heading).toHaveAttribute("aria-sort", "descending")
    await expect(shown.first()).toHaveText("Tidewater Books")
    await button.click()
    await expect(heading).toHaveAttribute("aria-sort", "none")
    await expect(shown).toHaveText(own)
    await expect(
      root(page).getByRole("button", { name: "Sort", exact: true })
    ).toBeVisible()
    // Sort's Default Order returns it too.
    await button.click()
    await root(page)
      .getByRole("button", { name: "Sort by Merchant, ascending" })
      .click()
    await page.getByRole("menuitemradio", { name: "Default Order" }).click()
    await page.keyboard.press("Escape")
    await expect(heading).toHaveAttribute("aria-sort", "none")
  })

  test("With no Sort button too, a third press on the heading returns the list to its own order", async ({
    page,
  }) => {
    await openStory(page, story("plain-columns"))
    await expect(root(page).getByRole("button", { name: /^Sort/ })).toHaveCount(
      0
    )
    const shown = await merchantsShown(page)
    const own = await shown.allTextContents()
    const heading = root(page).getByRole("columnheader", { name: "Merchant" })
    const button = heading.getByRole("button", {
      name: "Merchant",
      exact: true,
    })
    await button.click()
    await expect(heading).toHaveAttribute("aria-sort", "ascending")
    await expect(shown.first()).toHaveText("Blue Fern Florist")
    await button.click()
    await expect(heading).toHaveAttribute("aria-sort", "descending")
    await expect(shown.first()).toHaveText("Tidewater Books")
    await button.click()
    await expect(heading).toHaveAttribute("aria-sort", "none")
    await expect(shown).toHaveText(own)
  })

  test("A sort picked in Sort shows on its column's heading, with its direction", async ({
    page,
  }) => {
    await openStory(page, story("default"))
    await root(page).getByRole("button", { name: /^Sort/ }).click()
    await page.getByRole("menuitemradio", { name: "Volume" }).click()
    await page.keyboard.press("Escape")
    const volume = root(page).getByRole("columnheader", { name: "Volume" })
    // A number column picked from Default Order starts ascending, as every column does.
    await expect(volume).toHaveAttribute("aria-sort", "ascending")
    await expect(
      volume.locator("svg.lucide-arrow-up-narrow-wide")
    ).toBeVisible()
    await root(page)
      .getByRole("button", { name: /^Sort by Volume/ })
      .click()
    await page.getByRole("menuitemradio", { name: "Descending" }).click()
    await page.keyboard.press("Escape")
    await expect(volume).toHaveAttribute("aria-sort", "descending")
    await expect(
      volume.locator("svg.lucide-arrow-down-wide-narrow")
    ).toBeVisible()
  })

  test("headingSort={false} keeps the headings plain text", async ({
    page,
  }) => {
    await openStory(page, story("plain-headings"))
    await expect(
      root(page).locator("[data-slot=table-header] [data-slot=button]")
    ).toHaveCount(0)
    await expect(
      root(page).getByRole("columnheader", { name: "Merchant" })
    ).not.toHaveAttribute("aria-sort")
  })

  test("A heading and Sort show the same sort at once, and a pressed heading keeps focus", async ({
    page,
  }) => {
    await openStory(page, story("heading-sort"))
    const button = root(page)
      .getByRole("columnheader", { name: "Merchant" })
      .getByRole("button", { name: "Merchant", exact: true })
    await button.click()
    await expect(
      root(page).getByRole("button", { name: "Sort by Merchant, ascending" })
    ).toBeVisible()
    await expect(button).toBeFocused()
    await root(page)
      .getByRole("button", { name: "Sort by Merchant, ascending" })
      .click()
    await page.getByRole("menuitemradio", { name: "Descending" }).click()
    await page.keyboard.press("Escape")
    await expect(
      root(page).getByRole("columnheader", { name: "Merchant" })
    ).toHaveAttribute("aria-sort", "descending")
  })

  test("A screen reader hears each sorting heading as ascending, descending, or not sorted", async ({
    page,
  }) => {
    await openStory(page, story("heading-sort"))
    await expect(
      root(page).getByRole("columnheader", { name: "Merchant" })
    ).toHaveAttribute("aria-sort", "none")
    await expect(
      root(page).getByRole("columnheader", { name: "Volume" })
    ).toHaveAttribute("aria-sort", "none")
    await expect(
      root(page).getByRole("columnheader", { name: "Email" })
    ).toHaveAttribute("aria-sort", "none")
    // The checkbox column holds no value, so it cannot sort.
    await openStory(page, story("default"))
    await expect(
      root(page).getByRole("columnheader").first(),
      "a heading that does not sort"
    ).not.toHaveAttribute("aria-sort")
  })
})

test.describe("Columns", () => {
  test("Columns opens a list of checkboxes with a column in each. The list stays open while people tick several, and Escape closes it and returns focus to Columns", async ({
    page,
  }) => {
    await openStory(page, story("with-columns-menu"))
    const columns = root(page).getByRole("button", { name: "Columns" })
    await columns.click()
    const menu = page.getByRole("menu", { name: "Columns" })
    await expect(menu.getByRole("menuitemcheckbox")).toHaveText([
      "Merchant",
      "Status",
      "Email",
      "Volume",
    ])
    await menu.getByRole("menuitemcheckbox", { name: "Email" }).click()
    await menu.getByRole("menuitemcheckbox", { name: "Status" }).click()
    await expect(menu).toBeVisible()
    await expect(
      root(page).getByRole("columnheader", { name: "Email" })
    ).toHaveCount(0)
    await expect(
      root(page).getByRole("columnheader", { name: "Status" })
    ).toHaveCount(0)
    await page.keyboard.press("Escape")
    await expect(menu).toHaveCount(0)
    await expect(columns).toBeFocused()
  })
})

test.describe("States", () => {
  test('The count says items, and a list with no rows at all reads "No Items"', async ({
    page,
  }) => {
    await openStory(page, "tests-data-table--invoices")
    await expect(root(page).locator("[data-slot=list-pager] p")).toHaveText(
      "3 items"
    )
    await openStory(page, "tests-data-table--invoices", {
      args: { empty: true },
    })
    await expect(
      root(page).getByText("No Items", { exact: true })
    ).toBeVisible()
  })

  test("A list with no rows at all shows only its empty state in the white box, with no toolbar, headings, or footer", async ({
    page,
  }) => {
    await openStory(page, story("empty"))
    await expect(
      root(page).getByText("No Items", { exact: true })
    ).toBeVisible()
    await expect(search(page)).toHaveCount(0)
    await expect(root(page).getByRole("columnheader")).toHaveCount(0)
    await expect(
      root(page).getByRole("navigation", { name: "Pages" })
    ).toHaveCount(0)
    await expect(count(page)).toHaveCount(0)
  })

  test("When a search or filters match nothing, the toolbar stays, and the white box holds only No Results, with no headings or footer", async ({
    page,
  }) => {
    await openStory(page, story("no-results"))
    await expect(
      root(page).locator("[data-slot=data-table-toolbar]")
    ).toBeVisible()
    await expect(search(page)).toHaveValue("zzzzzz")
    const card = root(page).locator("[data-slot=card]")
    await expect(card.getByText("No Results")).toBeVisible()
    await expect(
      card.getByText("Modify your criteria and search again.")
    ).toBeVisible()
    await expect(card.getByRole("columnheader")).toHaveCount(0)
    await expect(
      card.locator("[data-slot=table-header], [data-slot=table]")
    ).toHaveCount(0)
    await expect(card.locator("[data-slot=card-footer]")).toHaveCount(0)
    await expect(count(page)).toHaveCount(0)
  })

  test("Narrowed: only the rows that the search leaves, with the count of those", async ({
    page,
  }) => {
    await openStory(page, story("default"))
    await expect(count(page)).toHaveText("12 items")
    await search(page).fill("active")
    await expect(await merchantsShown(page)).toHaveCount(7)
    await expect(count(page)).toHaveText("7 items")
  })
})

test.describe("Clear Filters", () => {
  // The Simple Filters story: Status picked to Closed and a search that matches nothing shows No Results with Clear
  // Filters. Pressed, the button goes with the empty state, which used to drop focus to the page (component-bugs.md C).
  async function noResults(page: Page) {
    await openStory(page, story("simple-filters"))
    await root(page).getByRole("combobox", { name: "Filter by Status" }).click()
    await page.getByRole("option", { name: "Closed" }).click()
    await search(page).fill("zzzzzz")
    await expect(
      root(page).getByText("Modify your criteria and search again.")
    ).toBeVisible()
    return root(page).getByRole("button", { name: "Clear Filters" })
  }

  test("Clear Filters empties the search and every filter at once, and focus moves to the search", async ({
    page,
  }) => {
    const clear = await noResults(page)
    await clear.click()
    await expect(clear).toHaveCount(0)
    await expect(search(page)).toHaveValue("")
    await expect(await merchantsShown(page)).toHaveCount(12)
    await expect(search(page)).toBeFocused()
  })

  test("Clear Filters pressed with Enter moves focus to the search", async ({
    page,
  }) => {
    const clear = await noResults(page)
    await clear.focus()
    await page.keyboard.press("Enter")
    await expect(clear).toHaveCount(0)
    await expect(search(page)).toBeFocused()
  })
})

test.describe("Opening a record", () => {
  test("A record opens from its name, a link in its row, and a click elsewhere on the row does nothing.", async ({
    page,
  }) => {
    // Default's Merchant column links each name to "#merchant-<id>".
    await openStory(page, story("default"))
    const row = root(page)
      .locator("[data-slot=table-body] [data-slot=table-row]")
      .filter({ hasText: "Harbor Coffee" })
    await row.locator("td").filter({ hasText: "@" }).click()
    expect(
      await page.evaluate(() => window.location.hash),
      "a click on the email opens nothing"
    ).toBe("")
    const name = row.getByRole("link", { name: "Harbor Coffee" })
    await expect(name).toHaveAttribute("href", /^#merchant-/)
    await name.click()
    await expect
      .poll(() => page.evaluate(() => window.location.hash))
      .toMatch(/^#merchant-/)
  })
})

test.describe("Sort and the headings", () => {
  /** The names of the headings that sort: those holding a button. */
  const sortingHeadings = (page: Page) =>
    root(page)
      .locator("[data-slot=table-header] th:has([data-slot=button])")
      .evaluateAll((all) => all.map((th) => th.textContent?.trim() ?? ""))
  const opacityOf = (page: Page, heading: string) =>
    root(page)
      .getByRole("columnheader", { name: heading })
      .locator("svg[data-sort-icon]")
      .evaluate((svg) => Number(getComputedStyle(svg).opacity))

  test("Every column that can sort sorts from its heading, and the Sort button's menu lists the same columns", async ({
    page,
  }) => {
    await openStory(page, story("default"))
    const headings = await sortingHeadings(page)
    expect(headings.length).toBeGreaterThan(2)
    await root(page).getByRole("button", { name: /^Sort/ }).click()
    const listed = (
      await page
        .getByRole("group", { name: "Sort by" })
        .getByRole("menuitemradio")
        .evaluateAll((all) => all.map((item) => item.textContent?.trim() ?? ""))
    ).filter((name) => name !== "Default Order")
    expect([...listed].sort()).toEqual([...headings].sort())
  })

  test("With a Sort button, an unsorted heading shows its sort icon only under the pointer or with keyboard focus", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await openStory(page, story("default"))
    expect(await opacityOf(page, "Merchant")).toBe(0)
    await root(page).getByRole("columnheader", { name: "Merchant" }).hover()
    expect(await opacityOf(page, "Merchant")).toBe(1)
    await page.mouse.move(0, 0)
    expect(await opacityOf(page, "Merchant")).toBe(0)
    await root(page)
      .getByRole("columnheader", { name: "Email" })
      .getByRole("button")
      .focus()
    expect(await opacityOf(page, "Email")).toBe(1)
  })

  test("A sorted heading always shows the arrow of its direction", async ({
    page,
  }) => {
    await openStory(page, story("default"))
    const volume = root(page).getByRole("columnheader", { name: "Volume" })
    await volume.getByRole("button").click()
    await page.mouse.move(0, 0)
    await page.locator("body").click({ position: { x: 1, y: 1 } })
    await expect(volume.locator("svg[data-sort-icon=asc]")).toBeVisible()
    expect(await opacityOf(page, "Volume")).toBe(1)
  })

  test("With no Sort button, every unsorted heading shows a muted sort icon at rest", async ({
    page,
  }) => {
    await openStory(page, story("plain-columns"))
    for (const heading of await sortingHeadings(page)) {
      const icon = root(page)
        .getByRole("columnheader", { name: heading })
        .locator("svg[data-sort-icon=none]")
      expect(
        await icon.evaluate((svg) => Number(getComputedStyle(svg).opacity))
      ).toBe(1)
      await expect(icon).toHaveClass(/text-muted-foreground/)
    }
  })

  test.describe("a touch screen", () => {
    test.use(PHONE)
    test("On a touch screen with a Sort button, unsorted headings show no sort icon, and a tap on a heading still sorts", async ({
      page,
    }) => {
      await openStory(page, story("default"))
      const merchant = root(page).getByRole("columnheader", {
        name: "Merchant",
      })
      await merchant.getByRole("button").tap()
      await expect(merchant).toHaveAttribute("aria-sort", "ascending")
      for (const heading of await sortingHeadings(page)) {
        if (heading === "Merchant") continue
        expect(await opacityOf(page, heading), heading).toBe(0)
      }
    })
  })
})

// A heading lines up with its column's values (docs/design-language/pages/components/data-table.md, Behavior and the
// rule "Line up a heading with its column's values"). Default story: Merchant at the left, Volume at the right.
test.describe("A heading lines up with its column's values", () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  /** The left and right edges of the text inside an element, without its icon or padding. */
  const textEdges = (locator: ReturnType<Page["locator"]>) =>
    locator.evaluate((element) => {
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
      const range = document.createRange()
      let first: Text | null = null
      let last: Text | null = null
      for (let node = walker.nextNode(); node; node = walker.nextNode())
        if (node.textContent?.trim()) {
          first ??= node as Text
          last = node as Text
        }
      range.setStart(first!, 0)
      range.setEnd(last!, last!.length)
      const box = range.getBoundingClientRect()
      return { left: box.left, right: box.right }
    })
  const heading = (page: Page, name: string) =>
    root(page).getByRole("columnheader", { name })
  const firstValue = async (page: Page, name: string) => {
    const index = await root(page)
      .locator("[data-slot=table-header] th")
      .evaluateAll(
        (all, name) => all.findIndex((th) => th.textContent?.trim() === name),
        name
      )
    return root(page).locator(
      `[data-slot=table-body] tr:first-child td:nth-child(${index + 1})`
    )
  }

  test("In a column that lines up at the right, the heading's text ends on the values' right edge, at rest, on hover, and when sorted", async ({
    page,
  }) => {
    await openStory(page, story("default"))
    const value = await firstValue(page, "Volume")
    const button = heading(page, "Volume").getByRole("button")
    const check = async (state: string) => {
      const [text, cell] = [await textEdges(button), await textEdges(value)]
      expect(Math.abs(text.right - cell.right), state).toBeLessThanOrEqual(1)
    }
    await check("at rest")
    await heading(page, "Volume").hover()
    await check("on hover")
    await button.click()
    await page.mouse.move(0, 0)
    await check("when sorted")
    // The icon sits before the text.
    const icon = await button
      .locator("svg")
      .evaluate((e) => e.getBoundingClientRect().right)
    expect(icon).toBeLessThanOrEqual((await textEdges(button)).left)
  })

  test("In a column that lines up at the left, the heading's text starts on the values' left edge, with the icon after it", async ({
    page,
  }) => {
    await openStory(page, story("default"))
    const value = await firstValue(page, "Merchant")
    const button = heading(page, "Merchant").getByRole("button")
    const [text, cell] = [await textEdges(button), await textEdges(value)]
    expect(Math.abs(text.left - cell.left)).toBeLessThanOrEqual(1)
    const icon = await button
      .locator("svg")
      .evaluate((e) => e.getBoundingClientRect().left)
    expect(icon).toBeGreaterThanOrEqual(text.right)
  })
})

// Cells have 16 at each side, so columns sit 32 apart and a card's edge cells meet its 16px line.
test.describe("Cell padding", () => {
  test.use({ viewport: { width: 1280, height: 800 } })
  test("Each cell has 16 at its sides, and the first cell's text starts 16 in from the card's edge", async ({
    page,
  }) => {
    await openStory(page, story("plain-columns"))
    const pads = await root(page)
      .locator("[data-slot=table-body] tr:first-child td")
      .evaluateAll((cells) =>
        cells.map((cell) => [
          getComputedStyle(cell).paddingLeft,
          getComputedStyle(cell).paddingRight,
        ])
      )
    for (const [left, right] of pads)
      expect([left, right]).toEqual(["16px", "16px"])
    const card = await root(page)
      .locator("[data-slot=card]")
      .first()
      .evaluate((e) => e.getBoundingClientRect().left)
    const cell = await root(page)
      .locator("[data-slot=table-body] tr:first-child td:first-child")
      .evaluate((e) => e.getBoundingClientRect().left)
    expect(Math.round(cell - card)).toBe(0)
  })
})

// A row's actions stay in view (docs/design-language/pages/components/data-table.md, Behavior and the rule "Keep a
// row's actions in view"). Tests/Data Table's Wide Table puts eight columns and More Actions in a 720 box; Table That
// Fits gives them room.
test.describe("The actions column", () => {
  const WIDE = "tests-data-table--wide-table"
  const FITS = "tests-data-table--table-that-fits"
  const box = (page: Page) =>
    root(page).locator("[data-slot=table-container]").first()
  const pinned = (page: Page) =>
    root(page).locator(
      "[data-slot=table-body] tr:first-child [data-pinned=end]"
    )
  const heading = (page: Page) =>
    root(page).locator("[data-slot=table-header] [data-pinned=end]")
  const scrollTo = (page: Page, where: "middle" | "end") =>
    box(page).evaluate((element, where) => {
      const end = element.scrollWidth - element.clientWidth
      element.scrollLeft = where === "end" ? end : Math.round(end / 2)
      element.dispatchEvent(new Event("scroll"))
    }, where)
  const right = (page: Page, locator: ReturnType<Page["locator"]>) =>
    locator.evaluate((element) =>
      Math.round(element.getBoundingClientRect().right)
    )
  const divider = (page: Page) =>
    pinned(page).evaluate(
      (element) => getComputedStyle(element).boxShadow !== "none"
    )

  for (const [input, use] of [
    ["a mouse", { viewport: { width: 1280, height: 800 } }],
    ["touch", PHONE],
  ] as const)
    test.describe(input, () => {
      test.use(use)

      test(`When a table is wider than its box and scrolls sideways, its actions column stays at the right edge, its heading too (${input})`, async ({
        page,
      }) => {
        await openStory(page, WIDE)
        expect(
          await box(page).evaluate((e) => e.scrollWidth > e.clientWidth),
          "the table overflows"
        ).toBe(true)
        const edge = await right(page, box(page))
        const [cellAt, headAt] = [
          await right(page, pinned(page)),
          await right(page, heading(page)),
        ]
        expect(cellAt).toBe(edge)
        expect(headAt).toBe(edge)
        await scrollTo(page, "middle")
        expect(await right(page, pinned(page))).toBe(cellAt)
        expect(await right(page, heading(page))).toBe(headAt)
        // The pinned cell is as tall as the row's other cells, and its button sits whole inside it.
        const sizes = await pinned(page).evaluate((cell) => {
          const button = cell.querySelector("button")!.getBoundingClientRect()
          const box = cell.getBoundingClientRect()
          const first =
            cell.parentElement!.firstElementChild!.getBoundingClientRect()
          return {
            same: Math.abs(box.height - first.height) < 1,
            inside: button.top >= box.top && button.bottom <= box.bottom,
          }
        })
        expect(sizes).toEqual({ same: true, inside: true })
      })

      test(`A divider on its left shows while content scrolls under it, and not when the table is scrolled to its right end or fits (${input})`, async ({
        page,
      }) => {
        await openStory(page, WIDE)
        expect(await divider(page), "at the start, content sits under it").toBe(
          true
        )
        await scrollTo(page, "middle")
        expect(await divider(page), "mid-scroll").toBe(true)
        // The divider runs along the body rows only: the pinned heading has none.
        expect(
          await heading(page).evaluate(
            (element) => getComputedStyle(element).boxShadow
          ),
          "the pinned heading has no divider"
        ).toBe("none")
        await scrollTo(page, "end")
        await expect
          .poll(() => divider(page), { message: "scrolled to the right end" })
          .toBe(false)
        await openStory(page, FITS)
        expect(await divider(page), "a table that fits").toBe(false)
      })
    })

  test.describe("with a mouse", () => {
    test.use({ viewport: { width: 1280, height: 800 } })
    test("The pinned cells take their row's fill, under the pointer and when selected, so nothing shows through", async ({
      page,
    }) => {
      await openStory(page, WIDE)
      const fill = () =>
        pinned(page).evaluate(
          (element) => getComputedStyle(element).backgroundColor
        )
      const rest = await fill()
      expect(rest, "opaque at rest").not.toMatch(/rgba\(.*, 0\)$/)
      await root(page)
        .locator("[data-slot=table-body] tr")
        .first()
        .locator("td")
        .first()
        .hover()
      const hovered = await fill()
      expect(hovered, "the row's fill under the pointer").not.toBe(rest)
      expect(hovered).not.toMatch(/rgba\(.*, 0\)$/)
    })

    test("A pinned cell fades with its row, so its hover fill never lags behind the rest of the row", async ({
      page,
    }) => {
      await openStory(page, WIDE)
      const timing = (selector: "row" | "cell") =>
        pinned(page).evaluate((element, which) => {
          const target = which === "row" ? element.closest("tr")! : element
          const style = getComputedStyle(target)
          return `${style.transitionProperty} ${style.transitionDuration} ${style.transitionTimingFunction}`
        }, selector)
      expect(await timing("cell")).toBe(await timing("row"))
    })
  })
})

// A heading hugs an icon button only, not a sorting heading's button with words (table.tsx, hugsControlHead): when the
// sortable headings hugged too, the table spread its room over every column, and the actions column grew past 100.
test.describe("The actions column's width", () => {
  test.use({ viewport: { width: 1280, height: 800 } })
  test("A cell that holds only a checkbox, a button, or a menu button takes the width of that control. So does a heading that holds only a checkbox or an icon button, or nothing", async ({
    page,
  }) => {
    await openStory(page, story("default"))
    const widths = await root(page)
      .locator("[data-slot=table-header] th")
      .evaluateAll((all) =>
        all.map((th) => Math.round(th.getBoundingClientRect().width))
      )
    // The last column holds More Actions: 28 wide plus 16 at each side.
    expect(widths.at(-1)).toBeLessThanOrEqual(64)
    // The row's actions sit at its end: the button's right edge is the card's less the cell's 16.
    const gap = await root(page).evaluate((element) => {
      const card = element
        .querySelector("[data-slot=card]")!
        .getBoundingClientRect()
      const button = element
        .querySelector(
          "[data-slot=table-body] tr:first-child [data-pinned=end] button"
        )!
        .getBoundingClientRect()
      return Math.round(card.right - button.right)
    })
    expect(gap).toBe(16)
  })
})

// The titled list card (docs/design-language/pages/components/data-table.md, the rule "Leave out the divider under a
// list's title"): in a plain Card, the title, the toolbar, the headings and the pager sit 16 apart by the card's gap
// alone, none adding padding of its own. Tests/Data Table's Titled List In Plain Card. Measured from the controls users
// see: the search field and the buttons, the header row, the last row and the pager.
test.describe("A list in a titled card", () => {
  for (const [input, use] of [
    ["a mouse", { viewport: { width: 1280, height: 800 } }],
    ["touch", PHONE],
  ] as const)
    test.describe(input, () => {
      test.use(use)
      test(`The title, the toolbar, the column headings and the pager are 16px apart, from the card's gap alone (${input})`, async ({
        page,
      }) => {
        await openStory(page, "tests-data-table--titled-list-in-plain-card")
        const gaps = await root(page).evaluate((element) => {
          const card = element.querySelector("[data-slot=card]")!
          const box = (e: Element) => e.getBoundingClientRect()
          const shown = (e: Element) => box(e).height > 0
          const controls = [
            ...card.querySelectorAll(
              "[data-slot=data-table-toolbar] [data-slot=input-group], [data-slot=data-table-toolbar] button"
            ),
          ]
            .filter(shown)
            .map(box)
          const rows = card.querySelectorAll("[data-slot=table-body] tr")
          const pager = box(card.querySelector("[data-slot=list-pager]")!)
          return {
            titleToToolbar: Math.round(
              Math.min(...controls.map((b) => b.top)) -
                box(card.querySelector("[data-slot=card-title]")!).bottom
            ),
            toolbarToHeadings: Math.round(
              box(card.querySelector("[data-slot=table-header] tr")!).top -
                Math.max(...controls.map((b) => b.bottom))
            ),
            lastRowToPager: Math.round(
              pager.top - box(rows[rows.length - 1]).bottom
            ),
            pagerToCardBottom: Math.round(box(card).bottom - pager.bottom),
          }
        })
        expect(gaps).toEqual({
          titleToToolbar: 16,
          toolbarToHeadings: 16,
          lastRowToPager: 16,
          pagerToCardBottom: 16,
        })
      })
    })
})

// The titled-card spacing applies only to the card's direct parts. A list one wrapper deeper, such as a tab's body,
// keeps its toolbar's own padding and its pager's footer: a divider over a row-tall pager. Tests/Data Table's List
// Nested In Card.
test("A list nested in a card keeps its toolbar's padding and its pager's divider", async ({ page }) => {
  await openStory(page, "tests-data-table--list-nested-in-card")
  const look = await root(page).evaluate((element) => {
    const toolbar = getComputedStyle(element.querySelector("[data-slot=data-table-toolbar]")!)
    const footer = getComputedStyle(element.querySelector("[data-slot=card-footer]")!)
    return {
      toolbarTop: toolbar.paddingTop,
      toolbarBottom: toolbar.paddingBottom,
      footerDivider: footer.borderTopWidth,
      footerTop: footer.paddingTop,
      footerBottom: footer.paddingBottom,
    }
  })
  expect(look).toEqual({
    toolbarTop: "16px",
    toolbarBottom: "16px",
    footerDivider: "1px",
    footerTop: "8px",
    footerBottom: "8px",
  })
})


// Data Table, "Show the actions column only when a row has an action": an actions column whose cells are all empty is
// not drawn, its heading included, so no blank pinned strip shows; one row with an action keeps the column.
test("An actions column where no row has an action is not drawn, its heading included, and one row with an action keeps it.", async ({ page }) => {
  const shown = () =>
    root(page)
      .locator("[data-pinned=end]")
      .evaluateAll((cells) => cells.filter((cell) => cell.getBoundingClientRect().width > 0).length)
  await openStory(page, "tests-data-table--no-row-has-an-action")
  expect(await shown()).toBe(0)
  await openStory(page, "tests-data-table--one-row-has-an-action")
  expect(await shown()).toBeGreaterThan(1)
})

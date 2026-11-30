import type { Page } from "@playwright/test"
import { test, expect, openStory } from "../support"

// Data Table: docs/design-language/pages/components/data-table.md, Behavior. Each title is the page's sentence.
// Stories (components/ui/data-table): Default (12 merchants; Volume stored as a number, shown as "$482,150"), Many
// Rows (57 merchants on pages of 25), Search One Column (looks in Email only), Heading Sort, With Columns Menu, Empty,
// No Results (the search "zzzzzz" typed by its play function). Tests/Data Table adds invoices whose cells show other
// text than they store (Shown Text) and a table whose app owns the search (App Owns the Search).
//
// Not tested yet (open for porting): the toolbar, box and footer layout; a wide table scrolling sideways; plain text
// cut at 320; the phone toolbar; page 1 after a filter; the fill under the pointer (tested on Table); the Selected state.

const story = (name: string) =>
  `components-lists-and-tables-data-table--${name}`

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
const count = (page: Page) => root(page).getByText(/merchants?$/)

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
    await expect(root(page).getByText("26–50 of 57 merchants")).toBeVisible()
    await search(page).fill("o")
    await expect(root(page).getByText(/^1–25 of \d+ merchants$/)).toBeVisible()
  })

  test("The list returns to page 1 after a new sort", async ({ page }) => {
    await openStory(page, story("many-rows"))
    await root(page).getByRole("link", { name: "Page 2" }).click()
    await expect(root(page).getByText("26–50 of 57 merchants")).toBeVisible()
    await root(page).getByRole("button", { name: "Sort" }).click()
    await page.getByRole("radio", { name: "Volume" }).click()
    await page.keyboard.press("Escape")
    await expect(root(page).getByText("1–25 of 57 merchants")).toBeVisible()
  })

  test("When headings sort too, pressing a heading sorts by that column, first in the column's own direction and then in the other. A heading never returns the list to its default order", async ({
    page,
  }) => {
    await openStory(page, story("heading-sort"))
    const heading = root(page).getByRole("columnheader", { name: "Merchant" })
    const button = heading.getByRole("button", {
      name: "Merchant",
      exact: true,
    })
    await expect(heading).toHaveAttribute("aria-sort", "none")
    await button.click()
    await expect(heading).toHaveAttribute("aria-sort", "ascending")
    await expect((await merchantsShown(page)).first()).toHaveText(
      "Blue Fern Florist"
    )
    await button.click()
    await expect(heading).toHaveAttribute("aria-sort", "descending")
    await expect((await merchantsShown(page)).first()).toHaveText(
      "Tidewater Books"
    )
    await button.click()
    await expect(heading).toHaveAttribute("aria-sort", "ascending")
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
    await page.getByRole("radio", { name: "Descending" }).click()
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
      root(page).getByRole("columnheader", { name: "Email" }),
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
  test("A list with no rows at all shows only its empty state in the white box, with no toolbar, headings, or footer", async ({
    page,
  }) => {
    await openStory(page, story("empty"))
    await expect(root(page).getByText("No Merchants")).toBeVisible()
    await expect(search(page)).toHaveCount(0)
    await expect(root(page).getByRole("columnheader")).toHaveCount(0)
    await expect(
      root(page).getByRole("navigation", { name: "Pages" })
    ).toHaveCount(0)
    await expect(count(page)).toHaveCount(0)
  })

  test('No results: the toolbar stays, the box holds "No Results" and a line that names the search, and the footer is gone', async ({
    page,
  }) => {
    await openStory(page, story("no-results"))
    await expect(search(page)).toHaveValue("zzzzzz")
    await expect(root(page).getByText("No Results")).toBeVisible()
    await expect(
      root(page).getByText("Modify your criteria and search again.")
    ).toBeVisible()
    await expect(count(page)).toHaveCount(0)
  })

  test("Narrowed: only the rows that the search leaves, with the count of those", async ({
    page,
  }) => {
    await openStory(page, story("default"))
    await expect(count(page)).toHaveText("12 merchants")
    await search(page).fill("active")
    await expect(await merchantsShown(page)).toHaveCount(7)
    await expect(count(page)).toHaveText("7 merchants")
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
    expect(await page.evaluate(() => window.location.hash), "a click on the email opens nothing").toBe("")
    const name = row.getByRole("link", { name: "Harbor Coffee" })
    await expect(name).toHaveAttribute("href", /^#merchant-/)
    await name.click()
    await expect.poll(() => page.evaluate(() => window.location.hash)).toMatch(/^#merchant-/)
  })
})

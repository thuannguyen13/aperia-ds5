import { test, expect, openStory, settle, PHONE } from "../support"
import { OPERATORS, operatorsOf } from "../../components/ui/list-toolbar/filters"

// Operator labels come from OPERATORS, never typed here, so a relabel changes components/ui/list-toolbar/filters.ts alone.
const labelOf = (type: keyof typeof OPERATORS, value: string) =>
  OPERATORS[type].find((each) => each.value === value)!.label

// List Toolbar: a pattern component, so its page (site/content/patterns/list-toolbar.md) has
// Principles and Rules but no Behavior section; the titles come from the component's JSDoc and its stories.
// Stories (components/ui/list-toolbar, "Pattern Components/ListToolbar"): Phone (two filters on: Stage, and Annual
// Volume at least $1,000,000).
//
// Not tested yet (open for porting): everything else. This spec covers the phone's filter step (Operator and Value),
// the choices as boxes to tick with a search only past 8, and Clear Filters.

const PHONE_STORY = "pattern-components-listtoolbar--phone"
const PHONE_STORY_COUNTED = "tests-list-toolbar--counted"

test.describe("On a phone", () => {
  test.use(PHONE)

  test("A step has Back to Filters, the column's name, then Operator, a select, when the column has more than one operator, and Value", async ({
    page,
  }) => {
    await openStory(page, PHONE_STORY)
    await page.getByRole("button", { name: "Filter, 2 on" }).tap()
    await page.getByRole("button", { name: /^Annual Volume/ }).tap()
    const step = page.getByRole("region", { name: "Annual Volume" })
    await expect(
      step.getByRole("button", { name: "Back to Filters" })
    ).toBeVisible()
    const operator = step.getByRole("combobox", { name: "Operator" })
    await expect(operator).toHaveText(labelOf("money", "gte"))
    await operator.tap()
    await page
      .getByRole("option", { name: labelOf("money", "lte"), exact: true })
      .tap()
    await expect(operator).toHaveText(labelOf("money", "lte"))
    await expect(step.getByRole("spinbutton", { name: "Value" })).toHaveValue(
      "1000000"
    )
    // A column of choices: its value is a group of boxes named Value, the picked ones ticked.
    await step.getByRole("button", { name: "Back to Filters" }).tap()
    await page
      .getByRole("button", { name: /^Stage/ })
      .first()
      .tap()
    const stage = page.getByRole("region", { name: "Stage" })
    const boxes = stage
      .getByRole("group", { name: "Value" })
      .getByRole("checkbox")
    await expect(boxes).toHaveCount(4)
    await expect(
      stage.getByRole("checkbox", { name: "Proposal" })
    ).toBeChecked()
    await expect(stage.getByRole("checkbox", { name: "Won" })).not.toBeChecked()
  })
})

test.describe("Clear Filters", () => {
  // Tests/List Toolbar's Filters Match Nothing: a list with a Stage filter on and no search. NoResults' Clear Filters
  // goes with the empty state, which used to drop focus to the page (component-bugs.md C).
  test("With no search, Clear Filters moves focus to the toolbar's first control", async ({
    page,
  }) => {
    await openStory(page, "tests-list-toolbar--filters-match-nothing")
    const clear = page.getByRole("button", { name: "Clear Filters" })
    await clear.click()
    await expect(clear).toHaveCount(0)
    await expect(page.getByText("Harbor Coffee")).toBeVisible()
    await expect(
      page.getByRole("combobox", { name: "Filter by Stage" })
    ).toBeFocused()
  })
})

// A filter's choices (site/content/patterns/filters.md#interaction and the rule "Show a filter's choices
// as boxes to tick"). Tests/List Toolbar's Choice Lists: State has 10 choices, Status 2, and Active is a yes or no.
test.describe("A filter's choices", () => {
  test.use({ viewport: { width: 1280, height: 800 } })
  const open = async (page: import("@playwright/test").Page, name: RegExp) => {
    await openStory(page, "tests-list-toolbar--choice-lists")
    await page.getByRole("button", { name: /^Filter/ }).click()
    await page.getByRole("button", { name }).click()
    return page.getByRole("dialog").last()
  }

  test("The button opens the choices as boxes to tick, with a search above them only when there are more than 8 (2 choices)", async ({
    page,
  }) => {
    const list = await open(page, /^Status:/)
    await expect(list.getByRole("searchbox")).toHaveCount(0)
    await expect(list.getByRole("textbox")).toHaveCount(0)
    const open_ = list.getByRole("checkbox", { name: "Open" })
    await expect(open_).not.toBeChecked()
    await list.getByText("Open", { exact: true }).click()
    await expect(open_).toBeChecked()
    // The list stays open, so users can tick several.
    await list.getByText("Closed", { exact: true }).click()
    await expect(list.getByRole("checkbox", { name: "Closed" })).toBeChecked()
    await page.keyboard.press("Escape")
    await expect(
      page.getByRole("button", { name: "Status: Open, Closed" })
    ).toBeVisible()
  })

  test("The button opens the choices as boxes to tick, with a search above them only when there are more than 8 (10 choices)", async ({
    page,
  }) => {
    const list = await open(page, /^State:/)
    const search = list.getByRole("textbox", { name: "Search State" })
    await expect(search).toBeVisible()
    await expect(search).toHaveAttribute("placeholder", "Search state")
    await expect(list.getByRole("checkbox")).toHaveCount(10)
    await expect(list.getByRole("checkbox", { name: "Alaska" })).toBeChecked()
    await search.fill("ark")
    await expect(list.getByRole("checkbox")).toHaveCount(1)
    await expect(list.getByRole("checkbox", { name: "Arkansas" })).toBeVisible()
    await search.fill("zz")
    await expect(list.getByText("No Results")).toBeVisible()
  })

  test("A yes or no is a pair of radio buttons, Yes and No", async ({
    page,
  }) => {
    const list = await open(page, /^Active:/)
    const yes = list.getByRole("radio", { name: "Yes" })
    await expect(list.getByRole("radio")).toHaveCount(2)
    await list.getByText("Yes", { exact: true }).click()
    await expect(yes).toBeChecked()
  })
})

// The phone's filter sheet (site/content/patterns/filters.md, Layout and Interaction): a fixed footer
// with Clear All at its left and Apply Filters at its right, on the list of filters and on a filter's own step. The
// sheet works on a draft: the list changes only on Apply Filters, and closing it any other way drops the draft.
// Tests/List Toolbar's Counted shows "N rows" under the toolbar (13 of 40 with Stage on Proposal); Long Filter List has
// 12 filters on.
test.describe("The phone's filter sheet", () => {
  test.use(PHONE)
  const LONG = "tests-list-toolbar--long-filter-list"
  type P = import("@playwright/test").Page
  const sheet = (page: P) => page.getByRole("dialog")
  const footer = (page: P) => sheet(page).locator("[data-sheet-bar]")
  const shown = (page: P) => page.locator("[data-rows-shown]")
  const inView = (page: P) =>
    footer(page).evaluate((element) => {
      const box = element.getBoundingClientRect()
      return box.top >= 0 && box.bottom <= window.innerHeight
    })
  const openSheet = async (page: P, story = PHONE_STORY_COUNTED) => {
    await openStory(page, story)
    await page.getByRole("button", { name: /^Filter/ }).tap()
    await settle(page)
  }
  // Ticks Won in the Stage step, which adds rows to the draft (13 to 26).
  const tickWon = async (page: P) => {
    await sheet(page)
      .getByRole("button", { name: /^Stage/ })
      .first()
      .tap()
    await sheet(page).getByText("Won", { exact: true }).tap()
    await sheet(page).getByRole("button", { name: "Back to Filters" }).tap()
  }

  test("The sheet has a fixed footer, with Clear All at its left and Apply Filters at its right, that stays in view as the filters scroll", async ({
    page,
  }) => {
    await openSheet(page, LONG)
    const body = sheet(page).locator("[data-sheet-body]")
    expect(
      await body.evaluate(
        (element) => element.scrollHeight > element.clientHeight
      ),
      "the list scrolls"
    ).toBe(true)
    await body.evaluate((element) => element.scrollTo(0, element.scrollHeight))
    // The last filter is whole and in view, not cut off inside the card.
    await expect(
      sheet(page)
        .getByRole("button", { name: "Remove Annual Volume filter" })
        .last()
    ).toBeInViewport({ ratio: 1 })
    expect(await inView(page)).toBe(true)
    const [clear, apply] = [
      footer(page).getByRole("button", { name: "Clear All" }),
      footer(page).getByRole("button", { name: "Apply Filters" }),
    ]
    expect((await clear.boundingBox())!.x).toBeLessThan(
      (await apply.boundingBox())!.x
    )
    expect(
      await sheet(page).getByRole("button", { name: "Clear All" }).count(),
      "Clear All only in the footer"
    ).toBe(1)
  })

  test("On a phone, the filters apply when users press Apply Filters, which closes the sheet", async ({
    page,
  }) => {
    await openSheet(page)
    await expect(shown(page)).toHaveText("13 rows")
    await tickWon(page)
    await expect(shown(page), "a pick changes only the draft").toHaveText(
      "13 rows"
    )
    await footer(page).getByRole("button", { name: "Apply Filters" }).tap()
    await expect(sheet(page)).toHaveCount(0)
    await expect(shown(page)).toHaveText("26 rows")
  })

  test("Closing the sheet any other way drops the changes, and the list keeps its filters", async ({
    page,
  }) => {
    await openSheet(page)
    await tickWon(page)
    await sheet(page).getByRole("button", { name: "Close" }).tap()
    await expect(sheet(page)).toHaveCount(0)
    await expect(shown(page)).toHaveText("13 rows")
    // Opened again, the sheet starts from the list's filters, not the dropped draft.
    await page.getByRole("button", { name: /^Filter/ }).tap()
    await sheet(page)
      .getByRole("button", { name: /^Stage/ })
      .first()
      .tap()
    await expect(
      sheet(page).getByRole("checkbox", { name: "Won" })
    ).not.toBeChecked()
  })

  test("Clear All empties every filter in the sheet, to apply with Apply Filters. It is dimmed with the same reason while there is nothing to clear", async ({
    page,
  }) => {
    await openSheet(page)
    const clear = footer(page).getByRole("button", { name: "Clear All" })
    await expect(clear).toBeEnabled()
    await clear.tap()
    await expect(sheet(page).getByText("No filters applied.")).toBeVisible()
    await expect(clear).toBeDisabled()
    await expect(shown(page)).toHaveText("13 rows")
    await sheet(page).getByRole("button", { name: "Close" }).tap()
    await expect(shown(page)).toHaveText("13 rows")
    // Cleared and applied, the list shows every row.
    await page.getByRole("button", { name: /^Filter/ }).tap()
    await footer(page).getByRole("button", { name: "Clear All" }).tap()
    await footer(page).getByRole("button", { name: "Apply Filters" }).tap()
    await expect(shown(page)).toHaveText("40 rows")
  })

  test("A filter's own step has the same footer", async ({ page }) => {
    await openSheet(page)
    await sheet(page)
      .getByRole("button", { name: /^Stage/ })
      .first()
      .tap()
    await expect(page.getByRole("region", { name: "Stage" })).toBeVisible()
    await settle(page)
    await expect(
      footer(page).getByRole("button", { name: "Clear All" })
    ).toBeVisible()
    await expect(
      footer(page).getByRole("button", { name: "Apply Filters" })
    ).toBeVisible()
    expect(await inView(page)).toBe(true)
  })
})

// The choices' panel on a desktop (site/content/patterns/filters.md, Layout): menu rows, a shadow on every
// side, and a width that hugs its longest choice up to a menu's 20rem. Tests/List Toolbar's Choice Lists: Status has 2
// short choices, Parameter 12 long ones, and Rule the same 12 with the cap off.
test.describe("A filter's choices panel", () => {
  test.use({ viewport: { width: 1280, height: 800 } })
  type P = import("@playwright/test").Page
  const openPanel = async (page: P, name: RegExp) => {
    await openStory(page, "tests-list-toolbar--choice-lists")
    await page.getByRole("button", { name: /^Filter/ }).click()
    await page.getByRole("button", { name }).click()
    const panel = page.locator("[data-slot=popover-content]").last()
    await expect(panel.getByRole("checkbox").first()).toBeVisible()
    // Measured once the panel has finished opening, not while it zooms in.
    await settle(page)
    return panel
  }

  test("Each choice is a row as tall as a menu's, 32 with a mouse, with no space between rows", async ({
    page,
  }) => {
    const panel = await openPanel(page, /^Parameter:/)
    const rows = await panel.locator("[data-slot=field]").evaluateAll((all) =>
      all.slice(0, 3).map((row) => {
        const box = row.getBoundingClientRect()
        return { top: box.top, height: box.height }
      })
    )
    for (const row of rows) expect(row.height).toBe(32)
    expect(rows[1].top - rows[0].top).toBe(32)
  })

  /** Each choice's box and words, against the middle of its row: how far off each sits, rounded to a pixel. */
  const offCenter = (panel: import("@playwright/test").Locator) =>
    panel.locator("[data-slot=field]").evaluateAll((all) =>
      all.slice(0, 3).map((row) => {
        const middle = (element: Element) => {
          const box = element.getBoundingClientRect()
          return box.top + box.height / 2
        }
        const words = row.querySelector("[data-slot=field-label] span")!
        const range = document.createRange()
        range.selectNodeContents(words)
        const text = range.getBoundingClientRect()
        return {
          box: Math.round(middle(row.querySelector("[role=checkbox]")!) - middle(row)),
          words: Math.round(text.top + text.height / 2 - middle(row)),
        }
      })
    )

  test("Each choice's box and words sit in the middle of its row", async ({ page }) => {
    const panel = await openPanel(page, /^Parameter:/)
    for (const row of await offCenter(panel)) {
      expect(Math.abs(row.box), "the box").toBeLessThanOrEqual(1)
      expect(Math.abs(row.words), "the words").toBeLessThanOrEqual(1)
    }
  })

  test.describe("on a touch screen", () => {
    test.use({ viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true })
    test("Each choice's box and words sit in the middle of its row, 36 tall on touch", async ({ page }) => {
      await openStory(page, "tests-list-toolbar--choice-lists")
      await page.getByRole("button", { name: /^Filter/ }).tap()
      await page.getByRole("button", { name: /^Parameter:/ }).tap()
      const panel = page.locator("[data-slot=popover-content]").last()
      await expect(panel.getByRole("checkbox").first()).toBeVisible()
      await settle(page)
      expect(await panel.locator("[data-slot=field]").first().evaluate((row) => row.getBoundingClientRect().height)).toBe(36)
      for (const row of await offCenter(panel)) {
        expect(Math.abs(row.box), "the box").toBeLessThanOrEqual(1)
        expect(Math.abs(row.words), "the words").toBeLessThanOrEqual(1)
      }
    })
  })

  test("The panel's shadow shows on every side: nothing around it clips it, and it keeps 8 from the screen's edge", async ({
    page,
  }) => {
    const panel = await openPanel(page, /^Parameter:/)
    const found = await panel.evaluate((element) => {
      const clipped: string[] = []
      for (
        let node = element.parentElement;
        node && node !== document.body;
        node = node.parentElement
      ) {
        const style = getComputedStyle(node)
        if (style.overflow !== "visible" || style.overflowX !== "visible")
          clipped.push(node.tagName)
      }
      const box = element.getBoundingClientRect()
      return {
        clipped,
        shadow: getComputedStyle(element).boxShadow,
        room: Math.min(box.left, window.innerWidth - box.right),
      }
    })
    expect(found.clipped, "no ancestor clips the panel").toEqual([])
    expect(found.shadow).toMatch(/[1-9]\d*px [1-9]\d*px/)
    expect(found.room).toBeGreaterThanOrEqual(8)
    // The first box sits inside the list's padding, not on the scroller's edge, so its own edge is whole.
    const inset = await panel.evaluate((element) => {
      const scroller = element
        .querySelector("[role=group]")!
        .parentElement!.getBoundingClientRect()
      const box = element
        .querySelector("[role=checkbox]")!
        .getBoundingClientRect()
      return Math.round(box.left - scroller.left)
    })
    expect(inset).toBeGreaterThanOrEqual(8)
  })

  test("The panel is as wide as its longest choice, up to 20rem, where a longer choice ends in an ellipsis", async ({
    page,
  }) => {
    const short = await openPanel(page, /^Status:/)
    const shortWidth = await short.evaluate(
      (element) => element.getBoundingClientRect().width
    )
    expect(shortWidth, "short choices: the panel hugs them").toBeLessThan(320)
    const long = await openPanel(page, /^Parameter:/)
    const capped = await long.evaluate((element) => ({
      width: Math.round(element.getBoundingClientRect().width),
      cut: [...element.querySelectorAll("[data-slot=field-label] span")].some(
        (span) => span.scrollWidth > span.clientWidth + 1
      ),
    }))
    expect(capped).toEqual({ width: 320, cut: true })
  })

  // A long name once squeezed its count onto two lines, 102 as "10" over "2": the name ends in "…", the count stays whole.
  test("A choice's count stays whole on one line beside a name that ends in an ellipsis", async ({ page }) => {
    const long = await openPanel(page, /^Parameter:/)
    const counts = await long.evaluate((element) =>
      [...element.querySelectorAll("[data-slot=field-label] > span:last-child")].map((span) => ({
        text: span.textContent,
        whole: span.scrollWidth <= span.clientWidth,
        oneLine: span.getClientRects().length === 1 && span.getBoundingClientRect().height < 24,
      }))
    )
    expect(counts.length).toBe(12)
    for (const count of counts) expect(count, `count ${count.text}`).toMatchObject({ whole: true, oneLine: true })
  })

  test("With maxWidth false, the panel grows to its longest choice, never past the screen", async ({
    page,
  }) => {
    const panel = await openPanel(page, /^Rule:/)
    const grown = await panel.evaluate((element) => ({
      width: element.getBoundingClientRect().width,
      cut: [...element.querySelectorAll("[data-slot=field-label] span")].some(
        (span) => span.scrollWidth > span.clientWidth + 1
      ),
      fits: element.getBoundingClientRect().right <= window.innerWidth,
    }))
    expect(grown.width).toBeGreaterThan(320)
    expect(grown.cut).toBe(false)
    expect(grown.fits).toBe(true)
  })
})

// ListToolbar takes its props or its parts (docs/guidelines/components.md#principles, principle 4). Below sm it renders each of the
// phone's two rows on its own, so each is read in the order it shows: the search, Filter and Sort, then the app's
// controls and the actions.
test.describe("The list toolbar's parts", () => {
  const PARTS = "tests-list-toolbar-parts--props-and-parts"
  // The visible controls of a toolbar, each with its name and its box from the toolbar's corner, in the markup's order.
  const controls = (page: import("@playwright/test").Page, id: string) =>
    page.locator(`#${id}`).evaluate((root) => {
      const bar = [...root.querySelectorAll("[data-slot=list-toolbar]")].find(
        (each) => each.getClientRects().length > 0
      )!
      const edge = bar.getBoundingClientRect()
      return [...bar.querySelectorAll<HTMLElement>("input, button")]
        .filter((each) => each.getClientRects().length > 0)
        .map((each) => {
          const box = each.getBoundingClientRect()
          return {
            name: each.getAttribute("aria-label") || each.textContent!.trim(),
            x: Math.round(box.left - edge.left),
            y: Math.round(box.top - edge.top),
            w: Math.round(box.width),
            right: Math.round(edge.right - box.right),
          }
        })
    })

  for (const [screen, width] of [
    ["a desktop", 1280],
    ["a phone", 390],
  ] as const)
    test(`A toolbar written with its parts, its end inside the app's own component, lays out as one written with its props, on ${screen}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 800 })
      await openStory(page, PARTS)
      expect(await controls(page, "parts")).toEqual(
        await controls(page, "props")
      )
    })

  test("On a phone, the search, Filter and Sort share the first row; the app's control and the actions follow, each once, and are read in the order they show", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 800 })
    await openStory(page, PARTS)
    const shown = await controls(page, "parts")
    expect(shown.map((each) => each.name)).toEqual([
      "Search prospects",
      "Filter",
      "Sort",
      "Table",
      "Board",
      "Import",
      "Add Prospect",
    ])
    const rows = [...new Set(shown.map((each) => each.y))]
    expect(rows, "three rows, top to bottom in the order read").toEqual(
      [...rows].sort((a, b) => a - b)
    )
    for (const row of rows) {
      const xs = shown.filter((each) => each.y === row).map((each) => each.x)
      expect(xs, "left to right in the order read").toEqual(
        [...xs].sort((a, b) => a - b)
      )
    }
    expect(
      shown
        .filter((each) => each.name !== "Table" && each.name !== "Board")
        .slice(0, 3)
        .every((each) => each.y === shown[0].y),
      "the search, Filter and Sort on the first row"
    ).toBe(true)
  })

  test("On a phone, the actions take a row of their own, each the same width, in the desktop's order with the primary last", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 800 })
    await openStory(page, PARTS)
    const shown = await controls(page, "parts")
    const [importButton, add] = shown.slice(-2)
    expect(importButton.name).toBe("Import")
    expect(add.name).toBe("Add Prospect")
    expect(importButton.y, "one row").toBe(add.y)
    expect(importButton.x, "from the toolbar's left edge").toBe(0)
    expect(add.right, "to its right edge").toBe(0)
    expect(
      Math.abs(importButton.w - add.w),
      "the same width"
    ).toBeLessThanOrEqual(1)
  })

  for (const [screen, width, names] of [
    [
      "a desktop",
      1280,
      ["Search prospects", "Filter", "Archived", "Table", "Board", "Sort", "Import", "Add Prospect"],
    ],
    [
      "a phone",
      390,
      ["Search prospects", "Filter", "Sort", "Archived", "Table", "Board", "Import", "Add Prospect"],
    ],
  ] as const)
    test(`A part inside an element of the app's own shows once, in its place, on ${screen}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 800 })
      await openStory(page, "tests-list-toolbar-parts--wrapped-parts")
      const shown = await controls(page, "wrapped")
      expect(shown.map((each) => each.name)).toEqual(names)
      if (width === 1280) return
      expect(
        new Set(shown.slice(0, 3).map((each) => each.y)).size,
        "the search, Filter and Sort on one row"
      ).toBe(1)
      expect(shown[2].right, "the search fills the row up to Filter and Sort").toBe(0)
    })

  for (const [held, id] of [
    ["the search alone in an element", "alone"],
    ["a form in an element that wraps its lines, in a toolbar with a wider gap", "deep"],
    ["a Field, and ListToolbarEnd in an element", "field"],
  ])
    test(`On a phone, parts of the first row inside elements of the app's own (${held}) take one row, filled by the search`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 390, height: 800 })
      await openStory(page, "tests-list-toolbar-parts--wrapped-parts")
      const bar = page
        .locator(`#${id} [data-slot=list-toolbar]`)
        .filter({ visible: true })
      expect(
        await bar.evaluate((each) => Math.round(each.getBoundingClientRect().height))
      ).toBe(32)
      const shown = await controls(page, id)
      expect(shown[shown.length - 1].right, "the row reaches the right edge").toBe(0)
    })

  test("On a phone, an empty element of the app's own that draws something, such as a status dot, still shows", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 800 })
    await openStory(page, "tests-list-toolbar-parts--wrapped-parts")
    await expect(
      page.locator("#dot").getByTestId("dot").filter({ visible: true })
    ).toHaveCount(1)
  })

  test("On a phone, the toolbar wraps its lines whatever its className says", async ({
    page,
  }) => {
    // This and the next two were fixed in the review of 0.5.0-beta.4.
    await page.setViewportSize({ width: 390, height: 800 })
    await openStory(page, "tests-list-toolbar-parts--wrapped-parts")
    const shown = await controls(page, "nowrap")
    expect(shown[0].name).toBe("Search prospects")
    expect(shown[0].w, "the search keeps its room").toBeGreaterThan(150)
    expect(new Set(shown.map((each) => each.y)).size, "lines").toBeGreaterThan(1)
  })

  for (const [hidden, id] of [
    ["hidden sm:flex", "off-phone-1"],
    ["max-sm:hidden", "off-phone-2"],
    ["max-md:hidden", "off-phone-3"],
    ["max-lg:hidden", "off-phone-4"],
    ["max-2xl:hidden", "off-phone-5"],
    ["hidden max-w-xs max-md:gap-1 sm:flex", "off-phone-6"],
    ["not-sm:hidden", "off-phone-7"],
    ["max-[700px]:hidden", "off-phone-8"],
  ])
    test(`On a phone, an element the app hides there (${hidden}) stays hidden with its part`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 390, height: 800 })
      await openStory(page, "tests-list-toolbar-parts--wrapped-parts")
      await expect(
        page.locator(`#${id}`).getByText("Sort by").filter({ visible: true })
      ).toHaveCount(0)
      await page.setViewportSize({ width: 1600, height: 800 })
      await expect(
        page.locator(`#${id}`).getByText("Sort by").filter({ visible: true }),
        "it shows on a desktop"
      ).toHaveCount(1)
    })

  for (const [held, id] of [
    ["a hidden input beside the search", "hidden-input"],
    ["Sort in an element that shows only there (max-sm:flex)", "phone-only-1"],
    ["Sort in an element that shows only there (max-sm:block)", "phone-only-2"],
    ["Sort in an element that shows only there (max-md:inline-flex)", "phone-only-3"],
    ["Sort in an element that shows only there (max-lg:grid)", "phone-only-4"],
    ["Sort beside a label the app hides there", "label-off-phone"],
    ["Sort one element deeper in one that shows only there", "left-empty-1"],
    ["Sort in ListToolbarEnd, in an element that shows only there", "left-empty-2"],
    ["Sort beside a hidden label, in an element hidden on a wide screen", "left-empty-3"],
    ["Sort beside a button the app hides there", "left-empty-4"],
  ])
    test(`On a phone, ${held} leaves no empty line`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 800 })
      await openStory(page, "tests-list-toolbar-parts--wrapped-parts")
      const height = await page
        .locator(`#${id} [data-slot=list-toolbar]`)
        .filter({ visible: true })
        .evaluate((bar) => Math.round(bar.getBoundingClientRect().height))
      expect(height).toBe(32)
    })

  test("On a phone, a toolbar with no app control and no actions is one row", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 800 })
    await openStory(page, PHONE_STORY)
    const height = await page
      .locator("[data-slot=list-toolbar]")
      .filter({ visible: true })
      .evaluate((bar) => Math.round(bar.getBoundingClientRect().height))
    expect(height).toBe(32)
  })

  test("A part outside a list toolbar, and a toolbar given both its props and a part, each stop with an error that says what to do", async ({
    page,
  }) => {
    await openStory(page, "tests-list-toolbar-parts--part-outside")
    await expect(page.getByRole("alert")).toHaveText(
      "ListToolbarActions must be inside a ListToolbar."
    )
    await openStory(page, "tests-list-toolbar-parts--prop-and-parts")
    await expect(page.getByRole("alert")).toContainText(
      "ListToolbar takes its props or its parts, not both"
    )
  })
})

// The Filter popover on a desktop (this file is the spec, since site/content/patterns/filters.md keeps only what readers act on; Surfaces and Elevation's
// rule on a panel's title): Tests/List Toolbar's Choice Lists.
test.describe("The Filter popover", () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test("The popover has no title, since the Filter button above it names it, and a screen reader hears it as Filters", async ({ page }) => {
    await openStory(page, "tests-list-toolbar--choice-lists")
    await page.getByRole("button", { name: /^Filter/ }).click()
    const panel = page.getByRole("dialog", { name: "Filters" })
    await expect(panel).toBeVisible()
    await expect(panel.getByText("Filters", { exact: true }), "no title").toHaveCount(0)
  })

  test("Until a row has its column, its Operator and Value are disabled, with the reason \"Pick a column first.\"", async ({ page }) => {
    for (const name of ["Operator", "Value"]) {
      // Each from a fresh page, so one reason's tooltip is not taken for the other's.
      await openStory(page, "tests-list-toolbar--choice-lists")
      await page.getByRole("button", { name: /^Filter/ }).click()
      const panel = page.getByRole("dialog", { name: "Filters" })
      await panel.getByRole("button", { name: "Add Filter" }).click()
      const control = panel.getByRole("combobox", { name, exact: true }).last()
      await expect(control, name).toBeDisabled()
      await control.hover({ force: true })
      await expect(page.getByRole("tooltip").filter({ hasText: "Pick a column first." }), `${name}'s reason`).toBeVisible()
    }
  })

  // Tests/List Toolbar's Counted: Annual Volume is an amount, and number and money share one list of operators
  // (filters.test.mjs checks that).
  test("Every operator reads as words, never a symbol, and shows in full in the Operator select and its list, with no label ending in \"…\"", async ({ page }) => {
    const labels = operatorsOf({ type: "money" }).map((each) => each.label)
    // Whether any element in `box`, itself included, holds more text than it shows.
    const cut = (box: import("@playwright/test").Locator) =>
      box.evaluate((root) =>
        [root, ...root.querySelectorAll("*")].some((each) => each.scrollWidth > each.clientWidth)
      )
    await openStory(page, "tests-list-toolbar--counted")
    await page.getByRole("button", { name: /^Filter/ }).click()
    const panel = page.getByRole("dialog", { name: "Filters" })
    await panel.getByRole("button", { name: "Add Filter" }).click()
    await panel.getByRole("combobox", { name: "Column" }).last().click()
    await page.getByRole("option", { name: "Annual Volume" }).click()
    const operator = panel.getByRole("combobox", { name: "Annual Volume operator" })
    await operator.click()
    const options = page.getByRole("option")
    await expect(options).toHaveText(labels)
    for (const label of labels) {
      expect(label, "lowercase words").toMatch(/^[a-z]+( [a-z]+)*$/)
      expect(await cut(options.filter({ hasText: label }).first()), `"${label}" in the list`).toBe(false)
    }
    await page.keyboard.press("Escape")
    for (const label of labels) {
      await operator.click()
      await page.getByRole("option", { name: label, exact: true }).click()
      await expect(operator).toHaveText(label)
      expect(await cut(operator), `"${label}" in the closed select`).toBe(false)
    }
  })
})

// Is empty and is not empty (site/content/patterns/filters.md, Operators by column type): Tests/List Toolbar's Blank Days, where
// three of eight leads have no Created day. Created is nullable; Stage is not.
test.describe("Is empty and is not empty", () => {
  const BLANK = "tests-list-toolbar--blank-days"
  const BLANK_LEADS = ["Parkway Auto", "Summit Dental", "Cedar Florist"]
  type P = import("@playwright/test").Page
  const leads = (page: P) => page.getByRole("list", { name: "Leads" }).getByRole("listitem")

  test.describe("with a mouse", () => {
    test.use({ viewport: { width: 1280, height: 800 } })

    test("Under is empty, the row leaves Value empty with its × at the row's end, the list keeps the rows with no value, and the Filter button counts it", async ({ page }) => {
      await openStory(page, BLANK)
      await expect(leads(page)).toHaveCount(8)
      await page.getByRole("button", { name: /^Filter/ }).click()
      const panel = page.getByRole("dialog", { name: "Filters" })
      await panel.getByRole("combobox", { name: "Column" }).click()
      await page.getByRole("option", { name: "Created" }).click()
      const row = panel.getByRole("group", { name: "Created filter" })
      const remove = row.getByRole("button", { name: "Remove Created filter" })
      const before = await remove.boundingBox()
      const operator = panel.getByRole("combobox", { name: "Created operator" })
      await operator.click()
      const empty = labelOf("day", "empty")
      await page.getByRole("option", { name: empty, exact: true }).click()
      await expect(operator).toHaveText(empty)
      // Only Column, Operator and × are left, with nothing to fill in and no reason to hover for.
      await expect(row.getByRole("combobox")).toHaveCount(2)
      await expect(row.getByRole("textbox")).toHaveCount(0)
      await expect(row.getByRole("button")).toHaveCount(1)
      expect(await remove.boundingBox(), "× in its place").toEqual(before)
      await expect(leads(page)).toHaveText(BLANK_LEADS)
      await expect(page.getByRole("button", { name: "Filter 1 filters on" })).toBeVisible()
    })

    test("A column that is never blank does not offer is empty or is not empty", async ({ page }) => {
      await openStory(page, BLANK)
      await page.getByRole("button", { name: /^Filter/ }).click()
      const panel = page.getByRole("dialog", { name: "Filters" })
      await panel.getByRole("combobox", { name: "Column" }).click()
      await page.getByRole("option", { name: "Stage" }).click()
      await panel.getByRole("combobox", { name: "Stage operator" }).click()
      await expect(page.getByRole("option")).toHaveText(operatorsOf({ type: "enum" }).map((each) => each.label))
    })
  })

  test.describe("on a phone", () => {
    test.use(PHONE)

    test("Under is empty, the filter's step holds Operator alone, its row reads Created is empty, and Apply Filters keeps the rows with no value", async ({ page }) => {
      await openStory(page, BLANK)
      await page.getByRole("button", { name: "Filter" }).tap()
      const sheet = page.getByRole("dialog")
      await sheet.getByRole("button", { name: "Add Filter" }).tap()
      await sheet.getByRole("button", { name: "Created" }).tap()
      const step = page.getByRole("region", { name: "Created" })
      await step.getByRole("combobox", { name: "Operator" }).tap()
      const empty = labelOf("day", "empty")
      await page.getByRole("option", { name: empty, exact: true }).tap()
      await expect(step.getByText("Value", { exact: true }), "no Value under is empty").toHaveCount(0)
      await step.getByRole("button", { name: "Back to Filters" }).tap()
      await expect(sheet.getByRole("button", { name: `Created ${empty}` })).toBeVisible()
      await sheet.getByRole("button", { name: "Apply Filters" }).tap()
      await expect(leads(page)).toHaveText(BLANK_LEADS)
      await expect(page.getByRole("button", { name: "Filter, 1 on" })).toBeVisible()
    })
  })
})

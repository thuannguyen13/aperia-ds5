import type { Page } from "@playwright/test"
import { test, expect, openStory, componentStory, boxOf, settle } from "../support"

// App Shell: site/content/foundations/app-shell.md#principles ("A sheet, a dialog, and a toast belong to
// the window, not to a pane"). Each title is the page's sentence.
// Stories: Tests/App Shell (tests/behavior/stories/app-shell.stories.tsx) has a sidebar and two panes side by side,
// with the buttons that open a sheet, a dialog and a toast in the first pane. The window is 1440 x 900.

const SPLIT_VIEW = "tests-app-shell--split-view"
const WINDOW = { width: 1440, height: 900 }

const press = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true }).click()

test.describe("Overlays belong to the window", () => {
  test("A sheet opens from the window's right edge, over the second pane", async ({
    page,
  }) => {
    await openStory(page, SPLIT_VIEW)
    const second = await boxOf(page, "[data-slot=app-pane]:nth-of-type(2)")
    await press(page, "Open sheet")
    await expect(page.locator("[data-slot=sheet-content]")).toBeVisible()
    const sheet = await boxOf(page, "[data-slot=sheet-content]")
    expect(
      WINDOW.width - sheet.right,
      "from the window's right edge"
    ).toBeLessThanOrEqual(16)
    expect(
      sheet.x,
      "starts at or past the second pane's left edge"
    ).toBeGreaterThanOrEqual(second.x)
    expect(
      sheet.right,
      "ends inside the window, past the second pane's middle"
    ).toBeGreaterThan(second.x + second.width / 2)
  })

  test("A dialog opens in the middle of the window, not in the middle of its pane", async ({
    page,
  }) => {
    await openStory(page, SPLIT_VIEW)
    const first = await boxOf(page, "[data-slot=app-pane]")
    await press(page, "Open dialog")
    await expect(page.locator("[data-slot=dialog-content]")).toBeVisible()
    const dialog = await boxOf(page, "[data-slot=dialog-content]")
    expect(
      Math.abs(dialog.x + dialog.width / 2 - WINDOW.width / 2),
      "horizontal center off the window's"
    ).toBeLessThanOrEqual(1)
    expect(
      Math.abs(dialog.y + dialog.height / 2 - WINDOW.height / 2),
      "vertical center off the window's"
    ).toBeLessThanOrEqual(1)
    const firstCenter = first.x + first.width / 2
    expect(
      Math.abs(dialog.x + dialog.width / 2 - firstCenter),
      "away from the first pane's center"
    ).toBeGreaterThan(100)
  })

  for (const [overlay, trigger, selector] of [
    ["sheet", "Open sheet", "[data-slot=sheet-overlay]"],
    ["dialog", "Open dialog", "[data-slot=dialog-overlay]"],
  ] as const) {
    test(`The window dims behind a ${overlay}, including the sidebar and every pane`, async ({
      page,
    }) => {
      await openStory(page, SPLIT_VIEW)
      await press(page, trigger)
      await expect(page.locator(selector)).toBeVisible()
      const dim = await boxOf(page, selector)
      expect(dim).toMatchObject({
        x: 0,
        y: 0,
        width: WINDOW.width,
        height: WINDOW.height,
      })
      // The dim is the topmost layer at points in the sidebar, in each pane, and in the shell's gaps.
      const covered = await page.evaluate((sel) => {
        const dimEl = document.querySelector(sel)
        // A point just under each pane's top edge, which a floating sheet (16px from the top) does not cover.
        const probe = (index: number) => {
          const rect = document
            .querySelectorAll("[data-slot=app-pane]")
            [index].getBoundingClientRect()
          return (
            document.elementFromPoint(rect.x + rect.width / 2, rect.y + 4) ===
            dimEl
          )
        }
        const sidebar =
          document.querySelector("[data-slot=sidebar-container]") ??
          document.querySelector("[data-slot=sidebar]")
        const sRect = sidebar!.getBoundingClientRect()
        return {
          sidebar:
            document.elementFromPoint(sRect.x + 20, sRect.y + 20) === dimEl,
          first: probe(0),
          second: probe(1),
        }
      }, selector)
      expect(covered).toEqual({ sidebar: true, first: true, second: true })
    })
  }

  test("A toast sits at the top right of the window", async ({ page }) => {
    await openStory(page, SPLIT_VIEW)
    const second = await boxOf(page, "[data-slot=app-pane]:nth-of-type(2)")
    await press(page, "Show toast")
    await expect(page.locator("[data-sonner-toast]")).toHaveCount(1)
    await settle(page)
    const toast = await boxOf(page, "[data-sonner-toast]")
    expect(
      WINDOW.width - toast.right,
      "from the window's right edge"
    ).toBeLessThanOrEqual(32)
    expect(toast.y, "from the window's top").toBeLessThanOrEqual(32)
    expect(
      toast.x,
      "over the second pane, not inside the first"
    ).toBeGreaterThan(second.x)
  })
})

// Touch targets in the pane header and the top bar (site/content/components/app-shell.md and
// top-bar.md, Behavior). A Chromium context with `isMobile` and `hasTouch` reports `pointer: coarse`. Heights are the
// inner box (`clientHeight`), without the pane header's divider.
const BESIDE = componentStory("App Shell", "top-bar-beside-a-sidebar")
const PHONE_SHELL = componentStory("App Shell", "phone")
const heightOf = (page: Page, selector: string) =>
  page
    .locator(selector)
    .first()
    .evaluate((element) => element.clientHeight)
const sideOf = (page: Page, selector: string) =>
  page
    .locator(selector)
    .first()
    .evaluate((element) => {
      const box = element.getBoundingClientRect()
      return { width: Math.round(box.width), height: Math.round(box.height) }
    })
// Search's height in the top bar, and how far its center sits from the bar's (rounded).
const searchInBar = (page: Page) =>
  page
    .locator("[data-slot=top-bar]")
    .first()
    .evaluate((bar) => {
      const middle = (box: DOMRect) => box.top + box.height / 2
      const search = [...bar.querySelectorAll("button")]
        .find((b) => /search/i.test(b.textContent ?? ""))!
        .getBoundingClientRect()
      return {
        height: Math.round(search.height),
        offCenter: Math.round(
          Math.abs(middle(search) - middle(bar.getBoundingClientRect()))
        ),
      }
    })

test.describe("Touch targets in the bars, on a touch screen", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  })

  test("The pane header is 48 tall at every width, with its breadcrumb centered in the 40 row inside it (touch)", async ({
    page,
  }) => {
    await openStory(page, PHONE_SHELL)
    expect(await heightOf(page, "[data-slot=app-header]")).toBe(48)
  })

  test("On a touch screen, the phone bar's sidebar button is 40", async ({
    page,
  }) => {
    await openStory(page, PHONE_SHELL)
    expect(
      await sideOf(page, "[data-phone-bar] [data-slot=sidebar-trigger]")
    ).toEqual({ width: 40, height: 40 })
  })

  test("From the medium width, the bar is 48 tall, 4 around a 40 row (touch)", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1024, height: 768 })
    await openStory(page, BESIDE)
    expect(await heightOf(page, "[data-slot=top-bar]")).toBe(48)
  })

  test("Search is 40 tall on a touch screen and 32 with a mouse or a trackpad, centered in the row (touch)", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1024, height: 768 })
    await openStory(page, BESIDE)
    expect(await searchInBar(page)).toEqual({ height: 40, offCenter: 0 })
  })
})

test.describe("Touch targets in the bars, with a mouse", () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test("The pane header is 48 tall at every width, with its breadcrumb centered in the 40 row inside it (a mouse)", async ({
    page,
  }) => {
    await openStory(page, componentStory("App Shell", "sidebar-and-pane"))
    expect(await heightOf(page, "[data-slot=app-header]")).toBe(48)
    const offCenter = await page
      .locator("[data-slot=app-header]")
      .evaluate((header) => {
        const middle = (box: DOMRect) => box.top + box.height / 2
        const crumb = header
          .querySelector("[data-slot=breadcrumb]")!
          .getBoundingClientRect()
        return Math.abs(
          middle(crumb) - (header.getBoundingClientRect().top + 24)
        )
      })
    expect(offCenter).toBeLessThanOrEqual(1)
  })

  test("With a mouse or a trackpad, it is 32", async ({ page }) => {
    await page.setViewportSize({ width: 700, height: 800 })
    await openStory(page, PHONE_SHELL)
    expect(
      await sideOf(page, "[data-phone-bar] [data-slot=sidebar-trigger]")
    ).toEqual({ width: 32, height: 32 })
  })

  test("From the medium width, the bar is 48 tall, 4 around a 40 row (a mouse)", async ({
    page,
  }) => {
    await openStory(page, BESIDE)
    expect(await heightOf(page, "[data-slot=top-bar]")).toBe(48)
  })

  test("Search is 40 tall on a touch screen and 32 with a mouse or a trackpad, centered in the row (a mouse)", async ({
    page,
  }) => {
    await openStory(page, BESIDE)
    expect(await searchInBar(page)).toEqual({ height: 32, offCenter: 0 })
  })
})

// The phone bar (site/content/foundations/app-shell.md and components/top-bar.md): below md, AppMain
// shows a TopBar in the shell color above the pane, the sidebar's trigger first, then the app's `phoneBar`. The Sales
// Portal record page (Design Language/Examples/Screens) passes the logo, Search, Notifications and the account.
const RECORD = "design-language-examples-screens--record-page"
const BAR = "[data-phone-bar]"
const boxOf2 = (page: Page, selector: string) =>
  page
    .locator(selector)
    .first()
    .evaluate((element) => {
      const box = element.getBoundingClientRect()
      return {
        x: box.x,
        y: box.y,
        right: box.right,
        bottom: box.bottom,
        width: box.width,
        height: box.height,
      }
    })

test.describe("The phone bar", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  })

  test("Below 768 wide, a bar in the shell's color sits above the pane, 56 tall, 8 around its 40 row", async ({
    page,
  }) => {
    await openStory(page, RECORD)
    const bar = page.locator(BAR)
    await expect(bar).toBeVisible()
    expect(await heightOf(page, BAR)).toBe(56)
    const colors = await bar.evaluate((element) => {
      const shell = element.closest("[data-slot=app-main]")!
      return [
        getComputedStyle(shell).backgroundColor,
        getComputedStyle(element).backgroundColor,
      ]
    })
    // The bar has no fill of its own: the shell's color shows through it.
    expect(colors[1]).toBe("rgba(0, 0, 0, 0)")
    expect(colors[0]).not.toBe("rgba(0, 0, 0, 0)")
  })

  test("The sidebar's button sits at the bar's start, 4 from the screen's edge, and opens the sidebar", async ({
    page,
  }) => {
    await openStory(page, RECORD)
    const trigger = page.locator(`${BAR} [data-slot=sidebar-trigger]`)
    const box = await boxOf2(page, `${BAR} [data-slot=sidebar-trigger]`)
    expect(Math.round(box.x)).toBe(4)
    await trigger.tap()
    await expect(page.getByRole("dialog", { name: "Sidebar" })).toBeVisible()
  })

  test("The bar's content sits at its left, right after the button, and its buttons at its right end", async ({
    page,
  }) => {
    await openStory(page, RECORD)
    const trigger = await boxOf2(page, `${BAR} [data-slot=sidebar-trigger]`)
    const content = await boxOf2(page, `${BAR} [data-slot=top-bar-content]`)
    const end = await boxOf2(page, `${BAR} [data-slot=top-bar-end]`)
    expect(
      content.x - trigger.right,
      "the logo follows the button, 8 after it"
    ).toBeLessThanOrEqual(9)
    expect(Math.round(390 - end.right)).toBe(8)
    await expect(
      page.locator(`${BAR} [data-slot=top-bar-content]`)
    ).toContainText("Aperia Sales Portal")
  })

  test("On a phone, the page runs edge to edge under the bar, with rounded top corners", async ({
    page,
  }) => {
    await openStory(page, RECORD)
    const pane = await boxOf2(page, "[data-slot=app-pane]")
    const bar = await boxOf2(page, BAR)
    expect(Math.round(pane.x)).toBe(0)
    expect(Math.round(pane.right)).toBe(390)
    expect(Math.round(pane.bottom)).toBe(844)
    expect(Math.round(pane.y)).toBe(Math.round(bar.bottom))
    const corners = await page.locator("[data-slot=app-pane]").evaluate((e) => {
      const style = getComputedStyle(e)
      return [
        style.borderTopLeftRadius,
        style.borderTopRightRadius,
        style.borderBottomLeftRadius,
        style.borderBottomRightRadius,
        style.boxShadow,
      ]
    })
    expect(corners[0]).not.toBe("0px")
    expect(corners[1]).not.toBe("0px")
    expect(corners.slice(2, 4)).toEqual(["0px", "0px"])
  })

  test("On a phone, the trigger's icon, the breadcrumb's way back and the page's content start 16 from the screen's edge", async ({
    page,
  }) => {
    await openStory(page, RECORD)
    const icon = await boxOf2(page, `${BAR} [data-slot=sidebar-trigger] svg`)
    const chevron = await boxOf2(page, "[data-slot=breadcrumb-back] svg")
    const title = await boxOf2(page, "[data-slot=page-header]")
    for (const [what, box] of [
      ["the trigger's icon", icon],
      ["the back link's chevron", chevron],
      ["the page header", title],
    ] as const)
      expect(Math.abs(box.x - 16), what).toBeLessThanOrEqual(1)
  })

  test("The pane header shows no sidebar button, and its breadcrumb follows the phone rule on Breadcrumb", async ({
    page,
  }) => {
    await openStory(page, RECORD)
    await expect(
      page.locator("[data-slot=app-header] [data-slot=sidebar-trigger]")
    ).toHaveCount(0)
    const back = page.locator("[data-slot=breadcrumb-back]")
    await expect(back).toBeVisible()
    await expect(back).toHaveText("Prospects")
    await expect(back).toHaveAttribute("href", "/prospects")
    await expect(
      page.locator("[data-slot=app-header] [data-slot=breadcrumb-list]")
    ).toBeHidden()
  })

  test("Only the pane scrolls; the bar stays in place", async ({ page }) => {
    await openStory(page, RECORD)
    const before = await boxOf2(page, BAR)
    const scrolled = await page
      .locator("[data-slot=app-content]")
      .evaluate((element) => {
        element.scrollTop = 400
        return element.scrollTop
      })
    expect(scrolled).toBeGreaterThan(0)
    expect(await page.evaluate(() => window.scrollY)).toBe(0)
    expect(await boxOf2(page, BAR)).toEqual(before)
  })
})

test.describe("The phone bar, from 768 wide", () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test("From 768 wide, there is no phone bar, and the pane header shows the breadcrumb", async ({
    page,
  }) => {
    await openStory(page, RECORD)
    await expect(page.locator(BAR)).toBeHidden()
    await expect(page.locator("[data-slot=breadcrumb-back]")).toBeHidden()
    await expect(
      page.locator("[data-slot=app-header] [data-slot=breadcrumb]")
    ).toBeVisible()
    const pane = await boxOf2(page, "[data-slot=app-pane]")
    expect(Math.round(pane.y)).toBe(8)
  })
})

// A shell with a sidebar and a top bar (App Shell's With Top Bar example): Search and Notifications in the top bar,
// the pages in the sidebar. On a phone the top bar is the phone bar (the fallback), with the sidebar's button first.
const WITH_TOP_BAR = componentStory("App Shell", "with-top-bar")

test.describe("A shell with a sidebar and a top bar", () => {
  test.use({ viewport: { width: 1280, height: 800 } })
  test("Search and Notifications sit in the top bar, and the sidebar holds the pages", async ({
    page,
  }) => {
    await openStory(page, WITH_TOP_BAR)
    const bar = page.locator("[data-slot=top-bar]").first()
    await expect(bar.getByRole("button", { name: /^Search/ })).toBeVisible()
    await expect(
      bar.getByRole("button", { name: /^Notifications/ })
    ).toBeVisible()
    const sidebar = page.locator("[data-slot=sidebar-content]")
    await expect(sidebar.getByRole("button", { name: /^Search/ })).toHaveCount(
      0
    )
    await expect(sidebar.getByText("Notifications")).toHaveCount(0)
    await expect(sidebar.getByText("Prospects")).toBeVisible()
  })
})

test.describe("A shell with a sidebar and a top bar, on a phone", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  })
  test("On a phone, the top bar is the phone bar: the sidebar's button first, then Search and Notifications", async ({
    page,
  }) => {
    await openStory(page, WITH_TOP_BAR)
    const bar = page.locator("[data-slot=top-bar]").first()
    await expect(bar).toBeVisible()
    await expect(bar.locator("[data-slot=sidebar-trigger]")).toBeVisible()
    await expect(bar.getByRole("button", { name: /^Search/ })).toBeVisible()
    await expect(
      bar.getByRole("button", { name: /^Notifications/ })
    ).toBeVisible()
    expect(
      await bar
        .getByRole("button", { name: /^Notifications/ })
        .evaluate((e) => Math.round(e.getBoundingClientRect().height))
    ).toBe(40)
  })
})

// The pane header's breadcrumb (site/content/components/app-shell.md#behavior): the Breadcrumb as it
// ships, text-sm at normal weight, links muted and the current page in the foreground; on a phone the way back too.
test.describe("The pane header's breadcrumb", () => {
  const RECORD_SHELL = componentStory("App Shell", "record")
  const look = (page: Page, selector: string) =>
    page
      .locator(selector)
      .first()
      .evaluate((element) => {
        const style = getComputedStyle(element)
        return {
          size: style.fontSize,
          weight: style.fontWeight,
          color: style.color,
          tracking: style.letterSpacing,
        }
      })
  const muted = (page: Page) =>
    page.evaluate(() => {
      const probe = document.createElement("span")
      probe.className = "text-muted-foreground"
      document.body.append(probe)
      const color = getComputedStyle(probe).color
      probe.remove()
      return color
    })

  test("The pane header's breadcrumb is the Breadcrumb as it ships, with no look of its own (1280)", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await openStory(page, RECORD_SHELL)
    const link = await look(
      page,
      "[data-slot=app-header] [data-slot=breadcrumb-link]"
    )
    const current = await look(
      page,
      "[data-slot=app-header] [data-slot=breadcrumb-page]"
    )
    for (const crumb of [link, current])
      expect(crumb).toMatchObject({
        size: "14px",
        weight: "400",
        tracking: "normal",
      })
    expect(link.color, "a link is muted").toBe(await muted(page))
    expect(current.color, "the current page is in the foreground").not.toBe(
      link.color
    )
  })

  test.describe("on a phone", () => {
    test.use({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    })
    test("The pane header's breadcrumb is the Breadcrumb as it ships, with no look of its own (the way back, 390)", async ({
      page,
    }) => {
      await openStory(page, RECORD_SHELL)
      const back = await look(
        page,
        "[data-slot=app-header] [data-slot=breadcrumb-back]"
      )
      expect(back).toMatchObject({
        size: "14px",
        weight: "400",
        tracking: "normal",
        color: await muted(page),
      })
    })
  })
})

// A blocked menu item (BlockedMenuItem), from Disabled With a Reason (foundations/disabled-with-a-reason.md, Behavior).
// Story: Record Actions, whose Delete is blocked; below the large width the actions fold into the More Actions menu,
// which sits at the screen's right edge.
test.describe("A blocked menu item on a phone", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  })

  test("A blocked menu item stays in its place in the menu. Its reason opens above it. Selecting the item does nothing, and the menu stays open.", async ({
    page,
  }) => {
    await openStory(
      page,
      componentStory("App Shell", "record-actions-menu")
    )
    await page.getByRole("button", { name: "More Actions" }).tap()
    const del = page.getByRole("menuitem", { name: "Delete" })
    await expect(del).toHaveAttribute("aria-disabled", "true")
    // Playwright holds back a tap on an aria-disabled item; users can still tap it.
    await del.tap({ force: true })
    const reason = page.getByRole("tooltip")
    await expect(reason).toBeVisible()
    await expect(
      page.locator("[data-slot=dropdown-menu-content]"),
      "the menu stays open"
    ).toBeVisible()
    await settle(page)
    const tip = await boxOf(page, "[data-slot=tooltip-content]")
    const item = await del.boundingBox()
    expect(tip.x, "inside the screen's left edge").toBeGreaterThanOrEqual(0)
    expect(tip.right, "inside the screen's right edge").toBeLessThanOrEqual(390)
    expect(tip.bottom, "above the item").toBeLessThanOrEqual(
      Math.round(item!.y) + 1
    )
  })
})

// The page header's media sits in a fixed 48px box and scales to fit it (app-header.tsx), so a title never shifts with
// the size of its picture.
test.describe("The page header's media", () => {
  test("Every media fits the same 48px box, so each title starts at the same place", async ({
    page,
  }) => {
    await openStory(page, "tests-page-header-media--mixed")
    const boxes = await page
      .locator("[data-slot=page-header-media]")
      .evaluateAll((all) =>
        all.map((box) => {
          const outer = box.getBoundingClientRect()
          const inner = box.firstElementChild!.getBoundingClientRect()
          return {
            w: outer.width,
            h: outer.height,
            innerW: inner.width,
            innerH: inner.height,
          }
        })
      )
    expect(boxes).toHaveLength(3)
    for (const box of boxes) {
      expect(box.w).toBe(48)
      expect(box.h).toBe(48)
      expect(
        box.innerW,
        "the media fills the box, not more"
      ).toBeLessThanOrEqual(48)
      expect(box.innerH).toBeLessThanOrEqual(48)
    }
    const titles = await page
      .locator("[data-slot=page-header] h1")
      .evaluateAll((all) =>
        all.map((h) => Math.round(h.getBoundingClientRect().left))
      )
    expect(new Set(titles).size, `title starts: ${titles}`).toBe(1)
  })
})

// The page header wraps by its own width, not the screen's (owner, 2026-12-02; reported by Titan: in a 512px pane on a
// desktop screen the actions stayed on the title's line and cut the title short).
test.describe("The page header in a narrow pane", () => {
  test("Below 640px wide, as on a phone, the page's actions leave the title's line and share a row under it in equal columns, in the same order with the primary action last", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await openStory(page, "tests-page-header-media--narrow-pane")
    const look = (pane: string) =>
      page.locator(`#${pane} [data-slot=page-header]`).evaluate((header) => {
        const title = header.querySelector("h1")!
        const all = [...header.querySelectorAll("button")]
        const buttons = all.map((b) => b.getBoundingClientRect())
        const t = title.getBoundingClientRect()
        const list = header.querySelector("dl")!
        return {
          below: buttons.every((b) => b.top >= t.bottom),
          widths: buttons.map((b) => Math.round(b.width)),
          // The buttons' names, left to right.
          order: all
            .map((b, at) => [b.textContent!.trim(), buttons[at].left] as const)
            .sort((a, b) => a[1] - b[1])
            .map(([name]) => name),
          row: Math.round(header.getBoundingClientRect().width),
          cut: title.scrollWidth > title.clientWidth,
          properties: getComputedStyle(list).display,
        }
      })
    const narrow = await look("narrow")
    expect(
      narrow.below,
      "in a narrow pane, the actions sit under the title"
    ).toBe(true)
    expect(narrow.cut, "and the title is not cut short").toBe(false)
    // A button in a ReasonTooltip takes its share too (reported by Titan, 2026-12-02: it kept its own width).
    expect(
      Math.abs(narrow.widths[0] + narrow.widths[1] + 8 - narrow.row),
      `the buttons fill the row: ${narrow.widths}`
    ).toBeLessThanOrEqual(2)
    expect(
      Math.abs(narrow.widths[0] - narrow.widths[1]),
      "in equal shares"
    ).toBeLessThanOrEqual(1)
    expect(narrow.order, "in the same order, the primary last").toEqual([
      "Open in VisionWeb",
      "Edit Case",
    ])
    expect(narrow.properties, "the properties sit in two columns").toBe("grid")
    const wide = await look("wide")
    expect(wide.below, "in a wide pane they stay on the title's line").toBe(
      false
    )
    expect(wide.properties).toBe("flex")
  })
})

// The pane header's slots (site/content/components/app-shell.md#behavior): AppPaneHeaderContent takes the
// room left and lets the breadcrumb shrink, and AppPaneHeaderEnd never shrinks. Tests/App Shell's Pane Header Slots.
test.describe("The pane header's slots", () => {
  test.use({ viewport: { width: 1280, height: 800 } })
  test(`In the pane header, a long breadcrumb ends in "…", and the controls at its end stay whole.`, async ({
    page,
  }) => {
    await openStory(page, "tests-app-shell--pane-header-slots")
    const header = page.locator("[data-slot=app-header]")
    const look = await header.evaluate((element) => {
      const crumb = element.querySelector(
        "[data-slot=breadcrumb-page]"
      ) as HTMLElement
      const close = element.querySelector(
        "[data-slot=app-header-end] button"
      ) as HTMLElement
      const bar = element.getBoundingClientRect()
      return {
        cut: crumb.scrollWidth > crumb.clientWidth,
        closeWhole: close.scrollWidth <= close.clientWidth,
        closeInside: close.getBoundingClientRect().right <= bar.right,
        oneRow: Math.round(bar.height) <= 49,
      }
    })
    expect(look).toEqual({
      cut: true,
      closeWhole: true,
      closeInside: true,
      oneRow: true,
    })
  })
})

// The deprecated AppHeader keeps 0.4's behavior, so apps on it keep working until they move to AppPaneHeader: the
// breadcrumb from \`crumbs\`, and the page inside it, whose PageHeader title fills the last crumb.
test("The deprecated AppHeader still builds the breadcrumb, and the page's title fills its last crumb", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await openStory(page, "tests-app-shell--deprecated-app-header")
  await expect(
    page.locator("[data-slot=app-header] [data-slot=breadcrumb-link]")
  ).toHaveText("Prospects")
  await expect(
    page.locator("[data-slot=app-header] [data-slot=breadcrumb-page]")
  ).toHaveText("Northwind Payments")
})

// PageHeader takes its props or its parts (docs/guidelines/components.md#principles, principle 4). Its grid places each part, so the
// header never reads its children and finds a part inside a component of the app's own.
test.describe("The page header's parts", () => {
  const boxes = (page: import("@playwright/test").Page, id: string) =>
    page.locator(`#${id} [data-slot=page-header]`).evaluate((header) => {
      const top = header.getBoundingClientRect()
      return [
        "page-header-media",
        "page-header-title",
        "page-header-subtitle",
        "page-header-actions",
        "page-header-menu",
        "page-header-properties",
      ].map((slot) => {
        const box = header
          .querySelector(`[data-slot=${slot}]`)!
          .getBoundingClientRect()
        return [
          slot,
          Math.round(box.left - top.left),
          Math.round(box.top - top.top),
          Math.round(box.width),
          Math.round(box.height),
        ]
      })
    })

  test("A header written with its parts, even inside the app's own component, lays out exactly as one written with its props, at a wide and a narrow width", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await openStory(page, "tests-page-header-media--props-and-parts")
    for (const width of ["wide", "narrow"]) {
      expect(
        await boxes(page, `parts-${width}`),
        `the ${width} header's parts`
      ).toEqual(await boxes(page, `props-${width}`))
    }
  })

  test("The media, actions and menu center on the title and subtitle; in a narrow header the actions take a row of their own and the menu stays on the title's line", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await openStory(page, "tests-page-header-media--props-and-parts")
    const at = async (id: string) =>
      Object.fromEntries(
        (await boxes(page, id)).map(([slot, , top, , height]) => [
          slot,
          {
            top: top as number,
            middle: (top as number) + (height as number) / 2,
          },
        ])
      )
    const wide = await at("parts-wide")
    const block =
      (wide["page-header-title"].top +
        wide["page-header-subtitle"].top +
        2 *
          (wide["page-header-subtitle"].middle -
            wide["page-header-subtitle"].top)) /
      2
    for (const slot of [
      "page-header-media",
      "page-header-actions",
      "page-header-menu",
    ])
      expect(
        Math.abs(wide[slot].middle - block),
        `${slot} centers on the title and subtitle`
      ).toBeLessThanOrEqual(1)
    const narrow = await at("parts-narrow")
    expect(
      narrow["page-header-actions"].top,
      "the actions sit under the subtitle"
    ).toBeGreaterThan(narrow["page-header-subtitle"].top)
    expect(
      Math.abs(
        narrow["page-header-menu"].middle - narrow["page-header-media"].middle
      ),
      "the menu stays on the title's line"
    ).toBeLessThanOrEqual(1)
  })

  test("Screen readers and Tab meet the parts in the order they are written: the title, the subtitle's link, the actions, the menu", async ({
    page,
  }) => {
    await openStory(page, "tests-page-header-media--props-and-parts")
    const order = await page
      .locator("#parts-wide [data-slot=page-header]")
      .evaluate((header) =>
        [...header.querySelectorAll("h1, a, button")].map(
          (el) => el.getAttribute("aria-label") || el.textContent?.trim()
        )
      )
    expect(order).toEqual([
      "Foreign Card Dispute",
      "Account 2201",
      "Open in VisionWeb",
      "Edit Case",
      "More Actions",
    ])
  })

  test("A part outside a page header, and a page header given both a prop and parts, each stop with an error that says what to do", async ({
    page,
  }) => {
    await openStory(page, "tests-page-header-media--part-outside")
    await expect(page.getByRole("alert")).toHaveText(
      "PageHeaderTitle must be inside a PageHeader."
    )
    await openStory(page, "tests-page-header-media--prop-and-parts")
    await expect(page.getByRole("alert")).toContainText(
      "PageHeader takes its props or its parts as children, not both."
    )
  })
})

test.describe("The stories' theme", () => {
  test("Record (Dark) shows in Dark", async ({ page }) => {
    // Fixed in the review of 0.5.0-beta.4: the toolbar's Light, its default, took the story's own Dark off.
    await openStory(page, componentStory("App Shell", "record-dark"))
    await settle(page)
    await expect(page.locator("html")).toHaveClass(/(^| )dark( |$)/)
  })
})

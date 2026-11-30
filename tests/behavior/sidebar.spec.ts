import type { Page } from "@playwright/test"
import { test, expect, openStory, settle, PHONE } from "../support"

// Sidebar: docs/design-language/pages/components/sidebar.md, Behavior. Each title is the page's sentence.
// Stories (components/ui/app-shell): Phone (the app shell on a phone, its sidebar closed behind "Open sidebar").
//
// Not tested yet (open for porting): every other Behavior sentence. This spec starts with the phone panel giving focus
// back to the button that opened it (component-bugs.md C), which the Sheet's fix for a sheet opened from the app's own
// state brought: the phone panel is a sheet with no trigger of its own. It closes by its button and by a tap outside,
// not by Escape, whose first press an entry's tooltip still takes (component-bugs.md C).

const PHONE_SHELL = "components-navigation-app-shell--phone"

const panel = (page: Page) => page.getByRole("dialog", { name: "Sidebar" })
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true })

test.describe("Interaction, on a phone", () => {
  test.use(PHONE)

  const WAYS = {
    "its Close sidebar button": (page: Page) => page.keyboard.press("Enter"),
    "a tap outside": (page: Page) => page.mouse.click(380, 420),
  }

  for (const [way, close] of Object.entries(WAYS)) {
    test(`Focus then returns to the button that opened it (${way})`, async ({ page }) => {
      await openStory(page, PHONE_SHELL)
      await button(page, "Open sidebar").focus()
      await page.keyboard.press("Enter")
      await expect(panel(page)).toBeVisible()
      await settle(page)
      await expect(button(page, "Close sidebar"), "the panel opens with focus on its Close sidebar button").toBeFocused()
      await close(page)
      await expect(panel(page)).toHaveCount(0)
      await expect(button(page, "Open sidebar")).toBeFocused()
    })
  }
})

// Touch targets: a touch screen (`pointer: coarse`, which a Chromium context with `isMobile` and `hasTouch` reports)
// against a mouse. The heights are the inner box (`clientHeight`), without the pane header's 0.5px divider.
const SHELL = "components-navigation-sidebar--default"
const TOUCH_TABLET = { viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true }
const sizeOf = (page: Page, selector: string) =>
  page
    .locator(selector)
    .first()
    .evaluate((element) => ({ width: Math.round(element.getBoundingClientRect().width), height: element.clientHeight }))
const HEADER_TRIGGER = "[data-slot=sidebar-header] [data-slot=sidebar-trigger]"
const ENTRY = "[data-slot=sidebar-content] [data-slot=sidebar-menu-button]"

test.describe("Touch targets, on a touch screen", () => {
  test.use(TOUCH_TABLET)

  test("On a touch screen, the header's buttons are 40 wide and tall, each entry is 40 tall with 4 between entries, and the header's band is 48", async ({
    page,
  }) => {
    await openStory(page, SHELL)
    expect(await page.evaluate(() => matchMedia("(pointer: coarse)").matches), "the context is a touch screen").toBe(true)
    expect(await sizeOf(page, HEADER_TRIGGER)).toEqual({ width: 40, height: 40 })
    expect((await sizeOf(page, ENTRY)).height).toBe(40)
    expect((await sizeOf(page, "[data-slot=sidebar-header]")).height).toBe(48)
    const tops = await page
      .locator("[data-slot=sidebar-content] [data-slot=sidebar-menu-item]")
      .evaluateAll((items) => items.slice(0, 2).map((item) => item.getBoundingClientRect().top))
    expect(tops[1] - tops[0], "40 entries with 4 between them").toBe(44)
  })

  test("On a touch screen, a tap on a header button shows no tooltip, and a screen reader still hears its name", async ({
    page,
  }) => {
    await openStory(page, SHELL)
    const trigger = page.locator(HEADER_TRIGGER)
    await expect(trigger).toHaveAccessibleName("Close sidebar")
    await trigger.tap()
    await settle(page)
    await expect(page.locator(HEADER_TRIGGER)).toHaveAccessibleName("Open sidebar")
    await expect(page.getByRole("tooltip")).toHaveCount(0)
    // Focus on the button, as a keyboard on a tablet gives it, shows none either.
    await page.locator(HEADER_TRIGGER).focus()
    await page.waitForTimeout(800)
    await expect(page.getByRole("tooltip")).toHaveCount(0)
  })

  test.describe("a phone", () => {
    test.use(PHONE)
    test("On a phone, the phone bar's button, the panel's header button and its entries are 40, and its header's band is 48", async ({ page }) => {
      await openStory(page, PHONE_SHELL)
      expect(await sizeOf(page, "[data-phone-bar] [data-slot=sidebar-trigger]")).toEqual({ width: 40, height: 40 })
      await button(page, "Open sidebar").tap()
      await expect(panel(page)).toBeVisible()
      await settle(page)
      expect(await sizeOf(page, `[role=dialog] ${HEADER_TRIGGER}`)).toEqual({ width: 40, height: 40 })
      expect((await sizeOf(page, `[role=dialog] ${ENTRY}`)).height).toBe(40)
      expect((await sizeOf(page, "[role=dialog] [data-slot=sidebar-header]")).height).toBe(48)
    })

    test("On a phone, the panel is 288 wide", async ({ page }) => {
      await openStory(page, PHONE_SHELL)
      await button(page, "Open sidebar").tap()
      await expect(panel(page)).toBeVisible()
      await settle(page)
      expect(await panel(page).evaluate((element) => element.getBoundingClientRect().width)).toBe(288)
    })

    test("An entry's count sits centered on the entry, at every height", async ({ page }) => {
      await openStory(page, PHONE_SHELL)
      await button(page, "Open sidebar").tap()
      await expect(panel(page)).toBeVisible()
      await settle(page)
      const middles = await page
        .locator("[role=dialog] [data-slot=sidebar-menu-badge]")
        .first()
        .evaluate((badge) => {
          const middle = (box: DOMRect) => box.top + box.height / 2
          const entry = badge.closest("[data-slot=sidebar-menu-item]")!.querySelector("[data-sidebar=menu-button]")!
          return { badge: middle(badge.getBoundingClientRect()), entry: middle(entry.getBoundingClientRect()), height: entry.getBoundingClientRect().height }
        })
      expect(middles.height).toBe(40)
      expect(Math.abs(middles.badge - middles.entry)).toBeLessThanOrEqual(1)
    })
  })
})

test.describe("Touch targets, with a mouse", () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test("With a mouse or a trackpad they are 32, 32, and 40", async ({ page }) => {
    await openStory(page, SHELL)
    expect(await page.evaluate(() => matchMedia("(pointer: fine)").matches)).toBe(true)
    expect(await sizeOf(page, HEADER_TRIGGER)).toEqual({ width: 32, height: 32 })
    expect((await sizeOf(page, ENTRY)).height).toBe(32)
    expect((await sizeOf(page, "[data-slot=sidebar-header]")).height).toBe(40)
    const tops = await page
      .locator("[data-slot=sidebar-content] [data-slot=sidebar-menu-item]")
      .evaluateAll((items) => items.slice(0, 2).map((item) => item.getBoundingClientRect().top))
    expect(tops[1] - tops[0], "32 entries that touch").toBe(32)
  })

  test("With a mouse, its tooltip shows on hover", async ({ page }) => {
    await openStory(page, SHELL)
    await page.locator(HEADER_TRIGGER).hover()
    await expect(page.getByRole("tooltip", { name: "Close sidebar" })).toBeVisible()
  })
})

// The account row is a recipe built on `SidebarMenuButton size="lg"`, which hugs its content (docs/design-language/
// pages/components/sidebar.md, Composition): 52 with a text detail, never under 48, with no height class.
test.describe("The account row", () => {
  test.use({ viewport: { width: 1280, height: 800 } })
  const ROW = "[data-slot=sidebar-footer] [data-sidebar=menu-button][data-size=lg]"

  test("The lg entry hugs the row, 52 with a detail, so it takes no height class", async ({ page }) => {
    await openStory(page, "design-language-recipes-appsidebar--default")
    const row = page.locator(ROW)
    expect(await row.evaluate((element) => element.getBoundingClientRect().height)).toBe(52)
    // The header's logo button and the entries keep the default size, 32.
    expect(await page.locator("[data-slot=sidebar-header] [data-sidebar=menu-button]").first().evaluate((e) => e.getBoundingClientRect().height)).toBe(32)
  })

  test("The account's menu opens to the right of the row, with the name over the detail at its top", async ({ page }) => {
    await openStory(page, "design-language-recipes-appsidebar--default")
    const row = page.locator(ROW)
    await row.click()
    const menu = page.getByRole("menu")
    await expect(menu).toBeVisible()
    await expect(menu).toContainText("Dana Whitfield")
    await expect(menu).toContainText("dana.whitfield@aperia.com")
    await expect(menu.getByRole("menuitem", { name: "Log Out" })).toBeVisible()
    const [rowBox, menuBox] = [await row.boundingBox(), await menu.boundingBox()]
    expect(menuBox!.x).toBeGreaterThanOrEqual(rowBox!.x + rowBox!.width)
  })
})

// The header's row is balanced: the trigger's box sits as far in from the panel's right edge as the logo's mark sits
// from its left (docs/design-language/pages/components/sidebar.md, Layout and sizing).
const headerInsets = (page: Page, scope = "") =>
  page.evaluate((scope) => {
    const header = document.querySelector(`${scope} [data-slot=sidebar-header]`)!
    const panel = header.closest("[data-sidebar=sidebar]")!.getBoundingClientRect()
    const mark = header.querySelector("[data-sidebar=menu-button] span")!.getBoundingClientRect()
    const trigger = header.querySelector("[data-slot=sidebar-trigger]")!.getBoundingClientRect()
    return { mark: mark.left - panel.left, trigger: panel.right - trigger.right }
  }, scope)

test.describe("The header's row", () => {
  test("The header's button sits as far in from the right edge as the logo's mark does from the left (a mouse, 1280)", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await openStory(page, SHELL)
    const { mark, trigger } = await headerInsets(page)
    expect(Math.abs(mark - trigger)).toBeLessThanOrEqual(1)
  })

  test.describe("touch, 1280", () => {
    test.use(TOUCH_TABLET)
    test("The header's button sits as far in from the right edge as the logo's mark does from the left (touch, 1024)", async ({
      page,
    }) => {
      await openStory(page, SHELL)
      const { mark, trigger } = await headerInsets(page)
      expect(Math.abs(mark - trigger)).toBeLessThanOrEqual(1)
    })
  })

  test.describe("the phone's panel", () => {
    test.use(PHONE)
    test("The header's button sits as far in from the right edge as the logo's mark does from the left (the phone's panel)", async ({
      page,
    }) => {
      await openStory(page, PHONE_SHELL)
      await button(page, "Open sidebar").tap()
      await expect(panel(page)).toBeVisible()
      await settle(page)
      const { mark, trigger } = await headerInsets(page, "[role=dialog]")
      expect(Math.abs(mark - trigger)).toBeLessThanOrEqual(1)
    })
  })
})

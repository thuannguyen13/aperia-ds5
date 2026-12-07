import type { Page } from "@playwright/test"
import { test, expect, openStory, settle, PHONE } from "../support"

// Sidebar: docs/design-language/pages/components/sidebar.md, Behavior. Each title is the page's sentence.
// Stories (components/ui/app-shell): Phone (the app shell on a phone, its sidebar closed behind "Open Sidebar").
//
// Not tested yet (open for porting): every other Behavior sentence. This spec starts with the phone panel giving focus
// back to the button that opened it (component-bugs.md C), which the Sheet's fix for a sheet opened from the app's own
// state brought: the phone panel is a sheet with no trigger of its own. It closes by its button and by a tap outside,
// not by Escape, whose first press an entry's tooltip still takes (component-bugs.md C).

const PHONE_SHELL = "components-navigation-app-shell--phone"

const panel = (page: Page) => page.getByRole("dialog", { name: "Sidebar" })
const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true })

test.describe("Interaction, on a phone", () => {
  test.use(PHONE)

  const WAYS = {
    "its Close Sidebar button": (page: Page) => page.keyboard.press("Enter"),
    "a tap outside": (page: Page) => page.mouse.click(380, 420),
  }

  for (const [way, close] of Object.entries(WAYS)) {
    test(`Focus then returns to the button that opened it (${way})`, async ({
      page,
    }) => {
      await openStory(page, PHONE_SHELL)
      await button(page, "Open Sidebar").focus()
      await page.keyboard.press("Enter")
      await expect(panel(page)).toBeVisible()
      await settle(page)
      await expect(
        button(page, "Close Sidebar"),
        "the panel opens with focus on its Close Sidebar button"
      ).toBeFocused()
      await close(page)
      await expect(panel(page)).toHaveCount(0)
      await expect(button(page, "Open Sidebar")).toBeFocused()
    })
  }
})

// Touch targets: a touch screen (`pointer: coarse`, which a Chromium context with `isMobile` and `hasTouch` reports)
// against a mouse. The heights are the inner box (`clientHeight`), without the pane header's 0.5px divider.
const SHELL = "components-navigation-sidebar--default"
const TOUCH_TABLET = {
  viewport: { width: 1024, height: 768 },
  hasTouch: true,
  isMobile: true,
}
const sizeOf = (page: Page, selector: string) =>
  page
    .locator(selector)
    .first()
    .evaluate((element) => ({
      width: Math.round(element.getBoundingClientRect().width),
      height: element.clientHeight,
    }))
const HEADER_TRIGGER = "[data-slot=sidebar-header] [data-slot=sidebar-trigger]"
const ENTRY = "[data-slot=sidebar-content] [data-slot=sidebar-menu-button]"

test.describe("Touch targets, on a touch screen", () => {
  test.use(TOUCH_TABLET)

  test("On a touch screen, the header's button is 40 wide and tall, and each entry is 40 tall with 4 between entries", async ({
    page,
  }) => {
    await openStory(page, SHELL)
    expect(
      await page.evaluate(() => matchMedia("(pointer: coarse)").matches),
      "the context is a touch screen"
    ).toBe(true)
    expect(await sizeOf(page, HEADER_TRIGGER)).toEqual({
      width: 40,
      height: 40,
    })
    expect((await sizeOf(page, ENTRY)).height).toBe(40)
    expect((await sizeOf(page, "[data-slot=sidebar-header]")).height).toBe(48)
    const tops = await page
      .locator("[data-slot=sidebar-content] [data-slot=sidebar-menu-item]")
      .evaluateAll((items) =>
        items.slice(0, 2).map((item) => item.getBoundingClientRect().top)
      )
    expect(tops[1] - tops[0], "40 entries with 4 between them").toBe(44)
  })

  test("On a touch screen, a tap on a header button shows no tooltip, and a screen reader still hears its name", async ({
    page,
  }) => {
    await openStory(page, SHELL)
    const trigger = page.locator(HEADER_TRIGGER)
    await expect(trigger).toHaveAccessibleName("Close Sidebar")
    await trigger.tap()
    await settle(page)
    await expect(page.locator(HEADER_TRIGGER)).toHaveAccessibleName(
      "Open Sidebar"
    )
    await expect(page.getByRole("tooltip")).toHaveCount(0)
    // Focus on the button, as a keyboard on a tablet gives it, shows none either.
    await page.locator(HEADER_TRIGGER).focus()
    await page.waitForTimeout(800)
    await expect(page.getByRole("tooltip")).toHaveCount(0)
  })

  test.describe("a phone", () => {
    test.use(PHONE)
    test("On a phone, the phone bar's button, the panel's header button and its entries are 40, and its header's band is 56", async ({
      page,
    }) => {
      await openStory(page, PHONE_SHELL)
      expect(
        await sizeOf(page, "[data-phone-bar] [data-slot=sidebar-trigger]")
      ).toEqual({ width: 40, height: 40 })
      await button(page, "Open Sidebar").tap()
      await expect(panel(page)).toBeVisible()
      await settle(page)
      expect(await sizeOf(page, `[role=dialog] ${HEADER_TRIGGER}`)).toEqual({
        width: 40,
        height: 40,
      })
      expect((await sizeOf(page, `[role=dialog] ${ENTRY}`)).height).toBe(40)
      expect(
        (await sizeOf(page, "[role=dialog] [data-slot=sidebar-header]")).height
      ).toBe(56)
    })

    test("On a phone, the panel is 288 wide", async ({ page }) => {
      await openStory(page, PHONE_SHELL)
      await button(page, "Open Sidebar").tap()
      await expect(panel(page)).toBeVisible()
      await settle(page)
      expect(
        await panel(page).evaluate(
          (element) => element.getBoundingClientRect().width
        )
      ).toBe(288)
    })

    test("An entry's count sits centered on the entry, at every height", async ({
      page,
    }) => {
      await openStory(page, PHONE_SHELL)
      await button(page, "Open Sidebar").tap()
      await expect(panel(page)).toBeVisible()
      await settle(page)
      const middles = await page
        .locator("[role=dialog] [data-slot=sidebar-menu-badge]")
        .first()
        .evaluate((badge) => {
          const middle = (box: DOMRect) => box.top + box.height / 2
          const entry = badge
            .closest("[data-slot=sidebar-menu-item]")!
            .querySelector("[data-sidebar=menu-button]")!
          return {
            badge: middle(badge.getBoundingClientRect()),
            entry: middle(entry.getBoundingClientRect()),
            height: entry.getBoundingClientRect().height,
          }
        })
      expect(middles.height).toBe(40)
      expect(Math.abs(middles.badge - middles.entry)).toBeLessThanOrEqual(1)
    })
  })
})

test.describe("Touch targets, with a mouse", () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test("With a mouse or a trackpad, both are 32", async ({ page }) => {
    await openStory(page, SHELL)
    expect(
      await page.evaluate(() => matchMedia("(pointer: fine)").matches)
    ).toBe(true)
    expect(await sizeOf(page, HEADER_TRIGGER)).toEqual({
      width: 32,
      height: 32,
    })
    expect((await sizeOf(page, ENTRY)).height).toBe(32)
    const tops = await page
      .locator("[data-slot=sidebar-content] [data-slot=sidebar-menu-item]")
      .evaluateAll((items) =>
        items.slice(0, 2).map((item) => item.getBoundingClientRect().top)
      )
    expect(tops[1] - tops[0], "32 entries that touch").toBe(32)
  })

  test("With a mouse, its tooltip shows on hover", async ({ page }) => {
    await openStory(page, SHELL)
    await page.locator(HEADER_TRIGGER).hover()
    await expect(
      page.getByRole("tooltip", { name: "Close Sidebar" })
    ).toBeVisible()
  })
})

// The account row is a recipe built on `SidebarMenuButton size="lg"`, which hugs its content (docs/design-language/
// pages/components/sidebar.md, Composition): 52 with a text detail, never under 48, with no height class.
test.describe("The account row", () => {
  test.use({ viewport: { width: 1280, height: 800 } })
  const ROW =
    "[data-slot=sidebar-footer] [data-sidebar=menu-button][data-size=lg]"

  test("The lg entry hugs the row, 52 with a detail, so it takes no height class", async ({
    page,
  }) => {
    await openStory(page, "design-language-recipes-appsidebar--default")
    const row = page.locator(ROW)
    expect(
      await row.evaluate((element) => element.getBoundingClientRect().height)
    ).toBe(52)
    // The header's logo button is the header's 40 row.
    expect(
      await page
        .locator("[data-slot=sidebar-header] [data-sidebar=menu-button]")
        .first()
        .evaluate((e) => e.getBoundingClientRect().height)
    ).toBe(40)
  })

  test("The account's menu opens to the right of the row, with the name over the detail at its top", async ({
    page,
  }) => {
    await openStory(page, "design-language-recipes-appsidebar--default")
    const row = page.locator(ROW)
    await row.click()
    const menu = page.getByRole("menu")
    await expect(menu).toBeVisible()
    await expect(menu).toContainText("Dana Whitfield")
    await expect(menu).toContainText("dana.whitfield@aperia.com")
    await expect(menu.getByRole("menuitem", { name: "Log Out" })).toBeVisible()
    const [rowBox, menuBox] = [
      await row.boundingBox(),
      await menu.boundingBox(),
    ]
    expect(menuBox!.x).toBeGreaterThanOrEqual(rowBox!.x + rowBox!.width)
  })
})

// The header's row is balanced: the trigger's box sits as far in from the panel's right edge as the logo's mark sits
// from its left (docs/design-language/pages/components/sidebar.md, Layout and sizing).
const headerInsets = (page: Page, scope = "") =>
  page.evaluate((scope) => {
    const header = document.querySelector(
      `${scope} [data-slot=sidebar-header]`
    )!
    const panel = header
      .closest("[data-sidebar=sidebar]")!
      .getBoundingClientRect()
    const mark = header
      .querySelector("[data-sidebar=menu-button] span")!
      .getBoundingClientRect()
    const trigger = header
      .querySelector("[data-slot=sidebar-trigger]")!
      .getBoundingClientRect()
    return {
      mark: mark.left - panel.left,
      trigger: panel.right - trigger.right,
    }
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
      await button(page, "Open Sidebar").tap()
      await expect(panel(page)).toBeVisible()
      await settle(page)
      const { mark, trigger } = await headerInsets(page, "[role=dialog]")
      expect(Math.abs(mark - trigger)).toBeLessThanOrEqual(1)
    })
  })
})

// The header's band (docs/design-language/pages/components/sidebar.md, Layout and sizing): 48 from md at every input, 4
// around the logo's 40 row, and the phone bar's 56 on a phone, 8 around it; with the trigger centered in it; the row's center is the pane header's, and the first entry sits 12
// below the header. App Shell/List is the shell with no top bar.
const SIDEBAR_AND_PANE = "components-navigation-app-shell--list"
const band = (page: Page, scope = "") =>
  page.evaluate((scope) => {
    const middle = (box: DOMRect) => box.top + box.height / 2
    const header = document.querySelector(
      `${scope} [data-slot=sidebar-header]`
    )!
    const logo = header
      .querySelector("[data-sidebar=menu-button]:not([data-sidebar=trigger])")!
      .getBoundingClientRect()
    const trigger = header
      .querySelector("[data-slot=sidebar-trigger]")!
      .getBoundingClientRect()
    const entry = header
      .closest("[data-sidebar=sidebar]")!
      .querySelector(
        "[data-slot=sidebar-content] [data-slot=sidebar-menu-button]"
      )!
    const crumb = document.querySelector("[data-slot=app-header]")
    const row = crumb
      ?.querySelector("[data-slot=breadcrumb]")
      ?.getBoundingClientRect()
    return {
      band: header.clientHeight,
      logo: logo.height,
      logoMiddle: middle(logo),
      triggerMiddle: middle(trigger),
      crumbMiddle: crumb ? crumb.getBoundingClientRect().top + 4 + 20 : null,
      breadcrumbMiddle: row ? middle(row) : null,
      gap:
        entry.getBoundingClientRect().top -
        header.getBoundingClientRect().bottom,
    }
  }, scope)

test.describe("The header's band", () => {
  const check = async (page: Page, scope = "", pane = true, height = 48) => {
    const b = await band(page, scope)
    expect(b.band, "the band").toBe(height)
    expect(b.logo, "the logo's row").toBe(40)
    expect(
      Math.abs(b.triggerMiddle - b.logoMiddle),
      "the trigger centered in the row"
    ).toBeLessThanOrEqual(0.5)
    expect(Math.round(b.gap), "the first entry 12 below the header").toBe(12)
    if (pane) {
      expect(
        Math.abs(b.logoMiddle - b.crumbMiddle!),
        "the pane header's row center"
      ).toBeLessThanOrEqual(0.5)
      expect(
        Math.abs(b.breadcrumbMiddle! - b.crumbMiddle!),
        "the breadcrumb centered in the row"
      ).toBeLessThanOrEqual(1)
    }
  }

  test("The header's band is 48, 4 around a 40 row that holds the logo, and its button is centered in that row. The row's center is the pane header's, and the first entry sits 12 below the header (a mouse, 1280)", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await openStory(page, SIDEBAR_AND_PANE)
    await check(page)
  })

  test.describe("touch, 1024", () => {
    test.use(TOUCH_TABLET)
    test("The header's band is 48, 4 around a 40 row that holds the logo, and its button is centered in that row. The row's center is the pane header's, and the first entry sits 12 below the header (touch, 1024)", async ({
      page,
    }) => {
      await openStory(page, SIDEBAR_AND_PANE)
      await check(page)
    })
  })

  test.describe("the phone's panel", () => {
    test.use(PHONE)
    test("On a phone, the panel's header takes the phone bar's band, 56, 8 around the 40 row, so its logo sits on the bar's line (the phone's panel)", async ({
      page,
    }) => {
      await openStory(page, PHONE_SHELL)
      await button(page, "Open Sidebar").tap()
      await expect(panel(page)).toBeVisible()
      await settle(page)
      await check(page, "[role=dialog]", false, 56)
      const lines = await page.evaluate(() => {
        const middle = (el: Element) => {
          const box = el.getBoundingClientRect()
          return box.top + box.height / 2
        }
        return {
          logo: middle(
            document.querySelector(
              "[role=dialog] [data-slot=sidebar-header] [data-sidebar=menu-button]:not([data-sidebar=trigger])"
            )!
          ),
          bar: middle(
            document.querySelector(
              "[data-phone-bar] [data-slot=sidebar-trigger]"
            )!
          ),
        }
      })
      expect(
        Math.abs(lines.logo - lines.bar),
        "the logo on the phone bar's line"
      ).toBeLessThanOrEqual(0.5)
    })
  })
})

// The logo (docs/design-language/pages/components/sidebar.md, Layout and sizing): no fill on hover or press, a pointer,
// and the focus ring on Tab. App Shell/List has the logo as a link beside the trigger.
test.describe("The header's logo", () => {
  test.use({ viewport: { width: 1280, height: 800 } })
  const LOGO =
    "[data-slot=sidebar-header] [data-sidebar=menu-button]:not([data-sidebar=trigger])"

  test("The logo in the header has no fill on hover or press, so a brand's mark sits on the sidebar's color alone. Keyboard focus still shows its ring", async ({
    page,
  }) => {
    await openStory(page, "components-navigation-app-shell--list")
    const logo = page.locator(LOGO).first()
    const look = () =>
      logo.evaluate((element) => {
        const style = getComputedStyle(element)
        return {
          fill: style.backgroundColor,
          cursor: style.cursor,
          ring: style.boxShadow,
        }
      })
    await logo.hover()
    expect((await look()).fill, "on hover").toBe("rgba(0, 0, 0, 0)")
    expect((await look()).cursor).toBe("pointer")
    const box = (await logo.boundingBox())!
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    await page.mouse.down()
    expect((await look()).fill, "pressed").toBe("rgba(0, 0, 0, 0)")
    await page.mouse.up()
    await page.mouse.move(600, 400)
    // Focus by keyboard: from the header's button beside it, Shift Tab moves back to the logo.
    await page
      .locator("[data-slot=sidebar-header] [data-slot=sidebar-trigger]")
      .focus()
    await page.keyboard.press("Shift+Tab")
    await expect(logo).toBeFocused()
    expect((await look()).ring, "the 2px focus ring").toContain(
      "0px 0px 0px 2px"
    )
    // The ring is not clipped: the header, its sidebar and their parents leave room around the logo's box.
    const clipped = await logo.evaluate((element) => {
      const box = element.getBoundingClientRect()
      for (
        let parent = element.parentElement;
        parent;
        parent = parent.parentElement
      ) {
        const style = getComputedStyle(parent)
        if (style.overflow === "visible" && style.overflowX === "visible")
          continue
        const edge = parent.getBoundingClientRect()
        if (
          box.left - 2 < edge.left ||
          box.top - 2 < edge.top ||
          box.right + 2 > edge.right ||
          box.bottom + 2 > edge.bottom
        )
          return parent.getAttribute("data-slot") ?? parent.tagName
      }
      return null
    })
    expect(clipped, "a parent that clips the 2px ring").toBeNull()
  })
})

// The account on the collapsed rail (owner's bug, 0.4.2): `SidebarMenuButton size="lg"` kept its 48 height and its row,
// so a 40 picture sat 4px right of the entries. Tests/Sidebar Rail's Account starts collapsed, with a 40 or a 32 avatar.
test.describe("The account on the rail", () => {
  test.use({ viewport: { width: 1280, height: 800 } })
  for (const avatar of ["lg", "default"])
    test(`Collapsed to the rail, the account's picture is centered under the entries (${avatar} avatar)`, async ({
      page,
    }) => {
      await openStory(page, "tests-sidebar-rail--account", { args: { avatar } })
      const m = await page.evaluate(() => {
        const mid = (e: Element) => {
          const b = e.getBoundingClientRect()
          return (b.left + b.right) / 2
        }
        const button = document.querySelector(
          "[data-slot=sidebar-footer] [data-sidebar=menu-button]"
        )!
        return {
          entry: mid(
            document.querySelector(
              "[data-slot=sidebar-content] [data-sidebar=menu-button]"
            )!
          ),
          avatar: mid(
            document.querySelector(
              "[data-slot=sidebar-footer] [data-slot=avatar]"
            )!
          ),
          height: Math.round(button.getBoundingClientRect().height),
        }
      })
      expect(Math.abs(m.avatar - m.entry)).toBeLessThanOrEqual(0.5)
      expect(m.height, "the rail's 32 square").toBe(32)
    })
})

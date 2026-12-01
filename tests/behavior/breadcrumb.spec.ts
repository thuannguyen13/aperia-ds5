import type { Page } from "@playwright/test"
import { test, expect, openStory, settle, PHONE } from "../support"

// Breadcrumb: docs/design-language/pages/components/breadcrumb.md, Behavior. Each title is the page's sentence.
// Stories: Tests/Breadcrumb (tests/behavior/stories/breadcrumb.stories.tsx) has Deep (Settings › Roles › Admin), One
// Level (Prospects › Northwind Payments), Long Parent and No Parent, each in a box with 16 of padding on a phone.

const story = (name: string) => `tests-breadcrumb--${name}`
const back = (page: Page) => page.locator("[data-slot=breadcrumb-back]")
const more = (page: Page) => page.getByRole("button", { name: "More pages" })
const boxOf = (page: Page, selector: string) =>
  page
    .locator(selector)
    .first()
    .evaluate((element) => {
      const box = element.getBoundingClientRect()
      return {
        x: box.x,
        right: box.right,
        width: box.width,
        height: box.height,
      }
    })

test.describe("On a phone", () => {
  test.use(PHONE)

  test("On a phone, the trail shows the way back to the page above, such as ‹ Prospects", async ({
    page,
  }) => {
    await openStory(page, story("one-level"))
    await expect(back(page)).toBeVisible()
    await expect(back(page)).toHaveText("Prospects")
    await expect(back(page)).toHaveAttribute("href", "#prospects")
    await expect(more(page)).toHaveCount(0)
    await expect(page.locator("[data-slot=breadcrumb-list]")).toBeHidden()
  })

  test("The way back is 40 tall on a touch screen, and its chevron sits on the content's edge", async ({
    page,
  }) => {
    await openStory(page, story("one-level"))
    expect((await boxOf(page, "[data-slot=breadcrumb-back]")).height).toBe(40)
    const chevron = await boxOf(page, "[data-slot=breadcrumb-back] svg")
    expect(Math.abs(chevron.x - 16)).toBeLessThanOrEqual(1)
  })

  test("When levels sit above the page users go back to, an ellipsis button comes first, and its menu lists them, top first", async ({
    page,
  }) => {
    await openStory(page, story("deep"))
    await expect(back(page)).toHaveText("Roles")
    await expect(more(page)).toBeVisible()
    const dots = await boxOf(page, "[data-slot=breadcrumb-more]")
    const way = await boxOf(page, "[data-slot=breadcrumb-back]")
    expect(dots).toMatchObject({ width: 40, height: 40 })
    expect(way.height).toBe(40)
    expect(
      way.x - dots.right,
      "4 or more between the two targets"
    ).toBeGreaterThanOrEqual(4)
    const icon = await boxOf(page, "[data-slot=breadcrumb-more] svg")
    expect(
      Math.abs(icon.x - 16),
      "the first target's icon sits on the content's edge"
    ).toBeLessThanOrEqual(1)
    await more(page).tap()
    const item = page.getByRole("menuitem", { name: "Settings" })
    await expect(item).toBeVisible()
    await expect(item).toHaveAttribute("href", "#settings")
    await expect(page.getByRole("menuitem")).toHaveCount(1)
  })

  test("A long name ends in “…” on one line", async ({ page }) => {
    await openStory(page, story("long-parent"))
    // One line: the name never wraps, and the link's content stays its 40 height.
    expect(
      await back(page).evaluate((e) => [
        getComputedStyle(e).whiteSpace,
        e.scrollHeight,
      ])
    ).toEqual(["nowrap", 40])
    expect(
      await back(page).evaluate(
        (e) =>
          e.scrollWidth > e.clientWidth &&
          getComputedStyle(e).textOverflow === "ellipsis"
      )
    ).toBe(true)
  })

  test("A page with no level above it shows its own name, with no way back", async ({
    page,
  }) => {
    await openStory(page, story("no-parent"))
    await expect(back(page)).toHaveCount(0)
    await expect(page.locator("[data-slot=breadcrumb-page]")).toHaveText(
      "Prospects"
    )
  })
})

test.describe("On a phone, the way back's feedback", () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test("The way back has no fill and looks like a crumb's link. Its label darkens on hover and dims on press, and keyboard focus shows the focus ring", async ({
    page,
  }) => {
    await openStory(page, story("one-level"))
    const look = () =>
      back(page).evaluate((e) => ({
        fill: getComputedStyle(e).backgroundColor,
        color: getComputedStyle(e).color,
        opacity: getComputedStyle(e).opacity,
      }))
    const rest = await look()
    expect(rest.fill).toBe("rgba(0, 0, 0, 0)")
    await back(page).hover()
    await settle(page)
    const hovered = await look()
    expect(hovered.fill, "no fill on hover").toBe("rgba(0, 0, 0, 0)")
    expect(hovered.color, "the label darkens on hover").not.toBe(rest.color)
    await page.mouse.down()
    await settle(page)
    const pressed = await look()
    expect(pressed.fill, "no fill on press").toBe("rgba(0, 0, 0, 0)")
    expect(pressed.opacity, "the label dims on press").toBe("0.6")
    await page.mouse.up()
    // A fresh page, so the keyboard's first Tab lands on the way back.
    await openStory(page, story("one-level"))
    await page.keyboard.press("Tab")
    await expect(back(page)).toBeFocused()
    expect(
      await back(page).evaluate((e) => getComputedStyle(e).boxShadow)
    ).not.toBe("none")
  })
})

test.describe("From 768 wide", () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test("From 768 wide, the trail shows every level", async ({ page }) => {
    await openStory(page, story("deep"))
    await expect(back(page)).toBeHidden()
    await expect(more(page)).toBeHidden()
    await expect(page.locator("[data-slot=breadcrumb-list]")).toBeVisible()
    await expect(page.locator("[data-slot=breadcrumb-list]")).toContainText(
      "Settings"
    )
    await expect(page.locator("[data-slot=breadcrumb-list]")).toContainText(
      "Roles"
    )
  })
})

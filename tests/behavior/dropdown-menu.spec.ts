import type { Page } from "@playwright/test"
import { test, expect, openStory, componentStory, boxOf, PHONE } from "../support"
import { fakeVisualViewport, openKeyboard, boxInView } from "../support/keyboard"
import { TOUCH, MOUSE, isCoarse, sizeOf } from "../support/touch"
import { LONG_LISTS, LITTLE_ROOM, tenRows, heightOf } from "../support/long-lists"

// Dropdown Menu: docs/design-language/pages/components/dropdown-menu.md, Behavior. Each title is the page's sentence.
// Stories: Components/Actions/Dropdown Menu's Default. Tests/Dropdown Menu (tests/behavior/stories/dropdown-menu.stories.tsx)
// adds At the Edges: Left Menu at the left edge, its menu lined up with its end, and Right Menu at the right edge,
// lined up with its start, so each menu is pushed toward the edge it would cross.
//
// Not tested yet (open for porting): the widths and "…"; the scroll; the submenu; the keyboard; Escape and a click
// outside; blocked items; the screen reader.

const DEFAULT = componentStory("Dropdown Menu", "default")
const EDGES = "tests-dropdown-menu--at-the-edges"

const menu = (page: Page) => page.locator("[data-slot=dropdown-menu-content]")

test.describe("Layout and sizing", () => {
  test("A menu opens under its button, lined up with the button's start edge", async ({ page }) => {
    await openStory(page, DEFAULT)
    const trigger = page.locator("[data-slot=dropdown-menu-trigger]")
    await trigger.click()
    await expect(menu(page)).toBeVisible()
    const button = (await trigger.boundingBox())!
    const box = await boxOf(page, "[data-slot=dropdown-menu-content]")
    expect(box.x).toBe(Math.round(button.x))
    expect(box.y).toBeGreaterThan(button.y + button.height)
  })

  test.describe("on a phone", () => {
    test.use(PHONE)

    for (const [trigger, edge] of [
      ["Right Menu", "right"],
      ["Left Menu", "left"],
    ] as const) {
      test(`On a phone, a menu moves sideways to stay inside the screen, 8 from its ${edge} edge`, async ({ page }) => {
        await openStory(page, EDGES)
        await page.getByRole("button", { name: trigger }).tap()
        await expect(menu(page)).toBeVisible()
        const box = await boxOf(page, "[data-slot=dropdown-menu-content]")
        if (edge === "right") expect(390 - box.right).toBeGreaterThanOrEqual(8)
        else expect(box.x).toBeGreaterThanOrEqual(8)
      })
    }
  })
})

// A software keyboard, simulated (tests/support/keyboard.ts), over the bottom 400 of a phone's screen. The button sits a
// little above the middle (Tests/Software Keyboard, Low On The Screen), so the room under it is covered. Floating UI
// reads the visual viewport, which is what this proves; it cannot prove what Safari reports.
const PHONE_SCREEN = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }
const LOW = "tests-software-keyboard--low-on-the-screen"

test.describe("With a software keyboard open", () => {
  test.use(PHONE_SCREEN)

  for (const when of ["before", "after"] as const) {
    test(`A menu taller than the room under its button scrolls inside the screen (the keyboard opens ${when} it)`, async ({ page }) => {
      await fakeVisualViewport(page)
      await openStory(page, LOW)
      if (when === "before") await openKeyboard(page, 400)
      await page.getByRole("button", { name: "Actions" }).click()
      await expect(page.locator("[data-slot=dropdown-menu-content]")).toBeVisible()
      if (when === "after") await openKeyboard(page, 400)
      await expect
        .poll(async () => {
          const box = await boxInView(page, "[data-slot=dropdown-menu-content]")
          return box.top >= 0 && box.bottom <= box.visible
        }, { message: "inside the part of the screen above the keyboard" })
        .toBe(true)
    })
  }
})

// Touch targets. Stories (components/ui/dropdown-menu): Default (items), With Checkbox Items, With Radio Items and With
// Submenu (a submenu's trigger).
const TOUCH_SENTENCE = "On a touch screen, each item is at least 36 tall. With a mouse, it is 32."
const MENUS = [
  [componentStory("Dropdown Menu", "default"), "Open Menu", "menuitem"],
  [componentStory("Dropdown Menu", "with-checkbox-items"), null, "menuitemcheckbox"],
  [componentStory("Dropdown Menu", "with-radio-items"), null, "menuitemradio"],
  [componentStory("Dropdown Menu", "with-submenu"), "More Options", "menuitem"],
] as const

async function itemHeights(page: Page, story: string, trigger: string | null, role: string, tap: boolean) {
  await openStory(page, story)
  const button = trigger ? page.getByRole("button", { name: trigger }) : page.locator("[data-slot=dropdown-menu-trigger]")
  if (tap) await button.tap()
  else await button.click()
  const items = page.getByRole(role as "menuitem")
  await expect(items.first()).toBeVisible()
  return Promise.all((await items.all()).map(async (item) => (await sizeOf(item)).height))
}

test.describe("Layout and sizing, on a touch screen", () => {
  test.use(TOUCH)
  test(TOUCH_SENTENCE, async ({ page }) => {
    for (const [story, trigger, role] of MENUS) {
      const heights = await itemHeights(page, story, trigger, role, true)
      expect(await isCoarse(page)).toBe(true)
      for (const height of heights) expect(height, `${story} ${role}`).toBeGreaterThanOrEqual(36)
    }
  })
})

test.describe("Layout and sizing, with a mouse", () => {
  test.use(MOUSE)
  test(TOUCH_SENTENCE, async ({ page }) => {
    for (const [story, trigger, role] of MENUS) {
      const heights = await itemHeights(page, story, trigger, role, false)
      for (const height of heights) expect(height, `${story} ${role}`).toBe(32)
    }
  })
})

// The 10-row cap (tests/support/long-lists.ts). Stories: Tests/Long Lists.
const TEN_ROWS = "A menu shows at most 10 items, and scrolls the rest."

for (const [input, device] of [
  ["with a mouse", { viewport: { width: 1280, height: 900 }, hasTouch: false, isMobile: false }],
  ["on a touch screen", { viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true }],
] as const) {
  test.describe(`Ten rows, ${input}`, () => {
    test.use(device)

    test(TEN_ROWS, async ({ page }) => {
      const coarse = device.hasTouch
      await openStory(page, LONG_LISTS)
      await page.getByRole("button", { name: "Long Menu" }).click()
      await expect(page.locator("[data-slot=dropdown-menu-content]").first()).toBeVisible()
      const long = await heightOf(page, "[data-slot=dropdown-menu-content]", "[data-slot=dropdown-menu-content]")
      expect(long.height, "10 rows and the padding").toBe(tenRows(coarse))
      expect(long.scrolls, "the rest scroll").toBe(true)
      await page.keyboard.press("Escape")
      await expect(page.locator("[data-slot=dropdown-menu-content]")).toHaveCount(0)
      await page.getByRole("button", { name: "Short Menu" }).click()
      await expect(page.locator("[data-slot=dropdown-menu-content]").first()).toBeVisible()
      const short = await heightOf(page, "[data-slot=dropdown-menu-content]", "[data-slot=dropdown-menu-content]")
      expect(short.height, "5 rows hug their content").toBeLessThan(tenRows(coarse))
      expect(short.scrolls).toBe(false)
    })
  })
}

test("A menu taller than the room under its button scrolls inside the screen (with less room than 10 items)", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 400 })
  await openStory(page, LITTLE_ROOM)
  await page.getByRole("button", { name: "Long Menu" }).click()
  await expect(page.locator("[data-slot=dropdown-menu-content]")).toBeVisible()
  const menu = await heightOf(page, "[data-slot=dropdown-menu-content]")
  expect(menu.height, "the room on the screen wins").toBeLessThan(tenRows(false))
  const box = await page.locator("[data-slot=dropdown-menu-content]").boundingBox()
  expect(box!.y).toBeGreaterThanOrEqual(0)
  expect(box!.y + box!.height).toBeLessThanOrEqual(400)
  expect(menu.scrolls).toBe(true)
})

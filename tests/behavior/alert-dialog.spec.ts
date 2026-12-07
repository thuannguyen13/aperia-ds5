import type { Page } from "@playwright/test"
import { test, expect, openStory, componentStory, boxOf, settle, PHONE } from "../support"
import { fakeVisualViewport, openKeyboard, boxInView } from "../support/keyboard"

// Alert Dialog: docs/design-language/pages/components/alert-dialog.md, Behavior. Each title is the page's sentence.
// Stories: Components/Containment/Alert Dialog's Default (Open Alert Dialog) and Small Size (Small Dialog). Tests/Alert
// Dialog (tests/behavior/stories/alert-dialog.stories.tsx) adds Long Description (a consequence of several lines in
// the header, open on load) and Widened (`sm:max-w-lg` from the app, open on load).
//
// Not tested yet (open for porting): the window dimming; the title and the consequence lined up, the stacked footer on
// a phone; the icon; first focus on Cancel, Tab, the screen reader; Escape, a click outside and Cancel by state; the
// working, refused and done states.

const DEFAULT = componentStory("Alert Dialog", "default")
const SMALL = componentStory("Alert Dialog", "small-size")
const LONG = "tests-alert-dialog--long-description"
const WIDENED = "tests-alert-dialog--widened"

const dialog = (page: Page) => page.locator("[data-slot=alert-dialog-content]")

async function openFrom(page: Page, trigger: string) {
  await page.getByRole("button", { name: trigger, exact: true }).click()
  await expect(dialog(page)).toBeVisible()
}

test.describe("Layout and sizing", () => {
  test("Its height fits its content, and stops 24 short of the screen's top and bottom, with the footer in view, however long the consequence", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1200, height: 300 })
    await openStory(page, LONG)
    await expect(dialog(page)).toBeVisible()
    const content = await boxOf(page, "[data-slot=alert-dialog-content]")
    expect(content.y, "24 under the top").toBeGreaterThanOrEqual(24)
    expect(300 - content.bottom, "24 over the bottom").toBeGreaterThanOrEqual(
      24
    )
    const footer = await boxOf(page, "[data-slot=alert-dialog-footer]")
    expect(footer.bottom, "the footer inside the dialog").toBeLessThanOrEqual(
      content.bottom
    )
    for (const name of ["Cancel", "Delete"]) {
      const button = (await page.getByRole("button", { name }).boundingBox())!
      expect(
        button.y + button.height,
        `${name} on the screen`
      ).toBeLessThanOrEqual(300)
    }
    // The header and its consequence scroll between the dialog's top and the footer.
    const header = page.locator("[data-slot=alert-dialog-header]")
    expect(
      await header.evaluate((h) => h.scrollHeight > h.clientHeight),
      "the header scrolls"
    ).toBe(true)
    await header.hover()
    await page.mouse.wheel(0, 200)
    await expect
      .poll(() => header.evaluate((h) => h.scrollTop))
      .toBeGreaterThan(0)
  })

  test("A consequence that scrolls is reached by Tab, so the arrow keys scroll it, and focus still starts on Cancel", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1200, height: 300 })
    await openStory(page, LONG)
    await expect(page.getByRole("button", { name: "Cancel" })).toBeFocused()
    const header = page.locator("[data-slot=alert-dialog-header]")
    await page.keyboard.press("Shift+Tab")
    await expect(header, "the stop before Cancel").toBeFocused()
    await page.keyboard.press("ArrowDown")
    await expect
      .poll(() => header.evaluate((h) => h.scrollTop))
      .toBeGreaterThan(0)
  })

  test("A consequence that fits does not scroll and is not a Tab stop", async ({
    page,
  }) => {
    await openStory(page, DEFAULT)
    await openFrom(page, "Open Alert Dialog")
    const header = page.locator("[data-slot=alert-dialog-header]")
    expect(await header.evaluate((h) => h.scrollHeight <= h.clientHeight)).toBe(
      true
    )
    await expect(header).not.toHaveAttribute("tabindex")
  })

  for (const [story, trigger, width] of [
    [DEFAULT, "Open Alert Dialog", 384],
    [SMALL, "Small Dialog", 320],
  ] as const) {
    test(`On a tablet or a desktop, the default size is 384 wide and the small size is 320 (${width})`, async ({
      page,
    }) => {
      await openStory(page, story)
      await openFrom(page, trigger)
      expect(
        (await boxOf(page, "[data-slot=alert-dialog-content]")).width
      ).toBe(width)
    })
  }

  test("A width the app sets from the tablet width up replaces the size's", async ({
    page,
  }) => {
    await openStory(page, WIDENED)
    await expect(dialog(page)).toBeVisible()
    expect((await boxOf(page, "[data-slot=alert-dialog-content]")).width).toBe(
      512
    )
  })

  test.describe("on a phone", () => {
    test.use(PHONE)

    test("On a phone, both are 320", async ({ page }) => {
      for (const [story, trigger] of [
        [DEFAULT, "Open Alert Dialog"],
        [SMALL, "Small Dialog"],
      ] as const) {
        await openStory(page, story)
        await page.getByRole("button", { name: trigger, exact: true }).tap()
        await expect(dialog(page)).toBeVisible()
        expect(
          (await boxOf(page, "[data-slot=alert-dialog-content]")).width,
          trigger
        ).toBe(320)
      }
    })
  })
})

// A software keyboard, simulated (tests/support/keyboard.ts): what this can and cannot prove is in dialog.spec.ts.
const SCREENS = [
  ["a phone", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, 340],
  ["an iPad", { viewport: { width: 1024, height: 768 }, hasTouch: true }, 360],
] as const

for (const [screen, device, keyboard] of SCREENS) {
  test.describe(`With a software keyboard on ${screen}`, () => {
    test.use(device)

    test("When a software keyboard opens over the page, the dialog moves above it and fits there", async ({ page }) => {
      await fakeVisualViewport(page)
      await openStory(page, "tests-software-keyboard--alert-dialog-with-field")
      await page.getByLabel("Account Name").focus()
      await openKeyboard(page, keyboard)
      await settle(page)
      const panel = await boxInView(page, "[data-slot=alert-dialog-content]")
      expect(panel.top, "below the top of the screen").toBeGreaterThanOrEqual(0)
      expect(panel.bottom, "above the keyboard").toBeLessThanOrEqual(panel.visible)
      await expect(page.getByLabel("Account Name")).toBeInViewport()
    })
  })
}

import type { Page } from "@playwright/test"
import {
  test,
  expect,
  openStory,
  boxOf,
  focused,
  linesOf,
  PHONE,
} from "../support"

// Toast: docs/design-language/pages/components/sonner.md, Behavior. Each title is the page's sentence.
// Stories (components/ui/sonner): Default ("Note added."), Error, Error With an Action (Try Again), Notifications (each
// press adds the next person's notification), Variants (Default, Success, Error, Warning, Info). Tests/Toast
// (tests/behavior/stories/sonner.stories.tsx) adds a toast set to stay and notifications whose actions show on the page.
//
// The timing tests run on Playwright's clock (page.clock): `install` before the story opens, then `fastForward` jumps
// past a toast's 4 seconds instead of waiting for them.

const DEFAULT = "components-communication-toast--default"
const VARIANTS = "components-communication-toast--all-variants"
const WITH_ACTION = "components-communication-toast--error-with-action"
const NOTIFICATIONS = "components-communication-toast--notifications"
const THAT_OPEN = "tests-toast--notifications-that-open"

const toasts = (page: Page) => page.locator("[data-sonner-toast]")
const front = (page: Page) =>
  page.locator("[data-sonner-toast][data-front=true]")
const closeX = (page: Page) => page.getByRole("button", { name: "Close toast" })
const press = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true }).click()

test.describe("Layout and sizing", () => {
  test("The stack of toasts sits at the top right of the window", async ({
    page,
  }) => {
    await openStory(page, DEFAULT)
    await press(page, "Show toast")
    await expect(toasts(page)).toHaveCount(1)
    const box = await boxOf(page, "[data-sonner-toast]")
    expect(1440 - box.right, "from the right edge").toBeLessThanOrEqual(32)
    expect(box.y, "from the top").toBeLessThanOrEqual(32)
  })

  test.describe("on a phone", () => {
    test.use(PHONE)

    test("On a narrow screen, it spans the top of the screen, with a margin at each side", async ({
      page,
    }) => {
      await openStory(page, DEFAULT)
      await page.getByRole("button", { name: "Show toast" }).tap()
      await expect(toasts(page)).toHaveCount(1)
      const box = await boxOf(page, "[data-sonner-toast]")
      expect({ left: box.x, right: 390 - box.right }).toEqual({
        left: 16,
        right: 16,
      })
      expect(box.y).toBeLessThanOrEqual(32)
    })
  })

  test("Three toasts show at most, the newest in front", async ({ page }) => {
    await openStory(page, VARIANTS)
    for (const kind of ["Default", "Success", "Warning", "Info", "Error"])
      await press(page, kind)
    await expect(toasts(page)).toHaveCount(5)
    await expect(
      page.locator("[data-sonner-toast][data-visible=true]")
    ).toHaveCount(3)
    await expect(front(page)).toHaveText("Failed to save changes. Try again.")
  })

  test("Three toasts show at most, the newest in front: a second new notification shows in front of the first, which stays", async ({
    page,
  }) => {
    // component-bugs.md A listed "a second toastNotification removes the first and the stack unmounts". It is not a
    // bug: the probe clicked the first button in the story's root, which by then was the first notification (a button
    // that opens its record and closes the toast), not New notification.
    await openStory(page, NOTIFICATIONS)
    await press(page, "New notification")
    await expect(toasts(page)).toHaveCount(1)
    await press(page, "New notification")
    await expect(toasts(page)).toHaveCount(2)
    // A notification's text starts with its picture's initials ("LO").
    await expect(front(page)).toHaveText(
      /Luis Ortega assigned you Parkway Auto\.$/
    )
    await expect(
      page.getByRole("button", {
        name: "Dana Whitfield assigned you Harbor Coffee.",
      })
    ).toHaveCount(1)
  })

  test('Past three new notifications, one toast counts the extra ones, such as "2 more new notifications."', async ({
    page,
  }) => {
    await openStory(page, NOTIFICATIONS)
    for (let i = 1; i <= 5; i++) {
      await press(page, "New notification")
      await expect(toasts(page)).toHaveCount(Math.min(i, 4))
    }
    await expect(front(page)).toHaveText("2 more new notifications.")
    await expect(
      page.locator("[data-sonner-toast][data-visible=true]")
    ).toHaveCount(3)
  })

  test("A toast's text takes the free width and wraps, so a long message makes the toast taller", async ({
    page,
  }) => {
    await openStory(page, VARIANTS)
    await press(page, "Info")
    await expect(toasts(page)).toHaveCount(1)
    const short = await boxOf(page, "[data-sonner-toast]")
    await openStory(page, VARIANTS)
    await press(page, "Warning")
    await expect(toasts(page)).toHaveCount(1)
    const long = await boxOf(page, "[data-sonner-toast]")
    expect(
      await linesOf(page.locator("[data-sonner-toast] [data-title]")),
      "lines of the warning"
    ).toBeGreaterThan(1)
    expect(long.height).toBeGreaterThan(short.height)
    expect(long.width, "the same width").toBe(short.width)
  })

  test("Its actions and its × end at the right edge, with the × last", async ({
    page,
  }) => {
    await openStory(page, WITH_ACTION)
    await press(page, "Error toast")
    await expect(closeX(page)).toBeVisible()
    const toast = await boxOf(page, "[data-sonner-toast]")
    const action = await boxOf(page, "[data-sonner-toast] [data-button]")
    const close = await boxOf(page, "[data-sonner-toast] [data-close-button]")
    expect(close.x, "the × after the action").toBeGreaterThanOrEqual(
      action.right
    )
    expect(
      toast.right - close.right,
      "the × at the right edge"
    ).toBeLessThanOrEqual(16)
  })

  // The action was Sonner's own solid black button, which Sales Portal restyled by hand (component-bugs.md B). It is
  // the library's small Outline button, as an Alert's action is. Tests/Toast's With Actions has one beside the button
  // that shows the toasts, to compare with.
  test("A toast's action is a small Outline button, in the toast's text color", async ({
    page,
  }) => {
    await openStory(page, "tests-toast--with-actions")
    await press(page, "Show toasts")
    const undo = page
      .locator("[data-sonner-toast]")
      .getByRole("button", { name: "Undo" })
    await expect(undo).toBeVisible()
    const look = (selector: string) =>
      page.evaluate((sel) => {
        const element = [...document.querySelectorAll<HTMLElement>(sel)].find(
          (each) => each.getClientRects().length
        )!
        const style = getComputedStyle(element)
        return {
          background: style.backgroundColor,
          height: style.height,
          radius: style.borderRadius,
          font: `${style.fontSize} ${style.fontWeight}`,
          padding: `${style.paddingLeft} ${style.paddingRight}`,
          border: style.borderTopWidth,
          edge: style.boxShadow,
        }
      }, selector)
    const action = await look("[data-sonner-toast] [data-button]")
    const reference = await look("#storybook-root button[data-size=sm]")
    expect(action).toEqual(reference)
    const colors = await page.evaluate(() => {
      const button = document.querySelector(
        "[data-sonner-toast] [data-button]"
      )!
      return {
        text: getComputedStyle(button).color,
        toast: getComputedStyle(button.closest("[data-sonner-toast]")!).color,
      }
    })
    expect(colors.text, "the toast's text color").toBe(colors.toast)
  })
})

test.describe("Interaction", () => {
  test("A toast appears without taking focus", async ({ page }) => {
    await openStory(page, DEFAULT)
    const button = page.getByRole("button", { name: "Show toast" })
    await button.focus()
    await page.keyboard.press("Enter")
    await expect(toasts(page)).toHaveCount(1)
    await expect(button).toBeFocused()
  })

  test("A screen reader hears it through a polite live region named Notifications", async ({
    page,
  }) => {
    await openStory(page, DEFAULT)
    await press(page, "Show toast")
    const region = page.getByRole("region", { name: /^Notifications/ })
    await expect(region).toHaveAttribute("aria-live", "polite")
    await expect(region.locator("[data-sonner-toast]")).toHaveText(
      "Note added."
    )
  })

  test("A success, info, warning, or plain toast closes about 4 seconds after it appears", async ({
    page,
  }) => {
    await page.clock.install()
    for (const kind of ["Default", "Success", "Info", "Warning"]) {
      await openStory(page, VARIANTS)
      await press(page, kind)
      await expect(toasts(page), kind).toHaveCount(1)
      await page.clock.fastForward(3_000)
      await expect(
        toasts(page),
        `${kind} is still there after 3 seconds`
      ).toHaveCount(1)
      await page.clock.fastForward(1_500)
      await expect(
        toasts(page),
        `${kind} is gone after 4.5 seconds`
      ).toHaveCount(0)
    }
  })

  test("Hovering over the stack holds it open, and it closes a few seconds after the pointer leaves", async ({
    page,
  }) => {
    await page.clock.install()
    await openStory(page, DEFAULT)
    await press(page, "Show toast")
    await toasts(page).hover()
    await expect(toasts(page)).toHaveAttribute("data-expanded", "true")
    await page.clock.fastForward(10_000)
    await expect(
      toasts(page),
      "held open while the pointer is over it"
    ).toHaveCount(1)
    await page.mouse.move(5, 600)
    await expect(toasts(page)).toHaveAttribute("data-expanded", "false")
    await page.clock.fastForward(5_000)
    await expect(
      toasts(page),
      "gone a few seconds after the pointer left"
    ).toHaveCount(0)
  })

  test("A toast that is an error stays until it is closed, and has a ×", async ({
    page,
  }) => {
    await page.clock.install()
    await openStory(page, VARIANTS)
    await press(page, "Error")
    await expect(closeX(page)).toBeVisible()
    await page.clock.fastForward(30_000)
    await expect(toasts(page)).toHaveCount(1)
    await closeX(page).click()
    await expect(toasts(page)).toHaveCount(0)
  })

  test("Any toast set to stay has a × too", async ({ page }) => {
    await page.clock.install()
    await openStory(page, "tests-toast--set-to-stay")
    await press(page, "Show toast")
    await expect(closeX(page)).toBeVisible()
    await page.clock.fastForward(30_000)
    await expect(toasts(page)).toHaveCount(1)
  })

  test("Alt and T move focus to the stack. Tab then reaches each toast, its ×, and its actions, in that order", async ({
    page,
  }) => {
    await openStory(page, WITH_ACTION)
    await press(page, "Error toast")
    await expect(toasts(page)).toHaveCount(1)
    await page.keyboard.press("Alt+KeyT")
    await expect(page.locator("ol[data-sonner-toaster]")).toBeFocused()
    await page.keyboard.press("Tab")
    await expect(toasts(page)).toBeFocused()
    await page.keyboard.press("Tab")
    await expect(focused(page)).toHaveAccessibleName("Close toast")
    await page.keyboard.press("Tab")
    await expect(focused(page)).toHaveAccessibleName("Try Again")
  })

  test("Pressing the ×, or an action, closes the toast", async ({ page }) => {
    await openStory(page, WITH_ACTION)
    await press(page, "Error toast")
    await closeX(page).click()
    await expect(toasts(page), "the ×").toHaveCount(0)
    await press(page, "Error toast")
    await press(page, "Try Again")
    await expect(toasts(page), "the action").toHaveCount(0)
  })

  test("Pressing a notification toast opens its record and closes the toast", async ({
    page,
  }) => {
    await openStory(page, THAT_OPEN)
    await press(page, "New notification")
    await page
      .getByRole("button", {
        name: "Dana Whitfield assigned you Harbor Coffee.",
      })
      .click()
    await expect(page.locator("#opened")).toHaveText("Opened Harbor Coffee")
    await expect(toasts(page)).toHaveCount(0)
  })

  test("Pressing the count of the extra ones runs the app's action for it, such as opening the Notifications panel", async ({
    page,
  }) => {
    await openStory(page, THAT_OPEN)
    for (let i = 1; i <= 4; i++) {
      await press(page, "New notification")
      await expect(toasts(page)).toHaveCount(i)
    }
    await expect(front(page)).toHaveText("1 more new notification.")
    await front(page).getByRole("button").click()
    await expect(page.locator("#opened")).toHaveText(
      "Opened the Notifications panel"
    )
    await expect(page.getByText("1 more new notification.")).toHaveCount(0)
    await expect(toasts(page)).toHaveCount(3)
  })
})

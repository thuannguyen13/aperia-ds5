import type { Page } from "@playwright/test"
import {
  test,
  expect,
  openStory, componentStory,
  settle,
  boxOf,
  linesOf,
  endsInEllipsis,
  PHONE,
} from "../support"
import { fakeVisualViewport, openKeyboard, boxInView } from "../support/keyboard"

// Dialog: site/content/components/dialog.md#behavior. Each title is the page's sentence.
// Stories: components/ui/dialog/dialog.stories.tsx. Sizes has three triggers (Default, Large, Extra Large); Unsaved
// Input opens Send Back on load with `dirty` set once something is typed, and its action runs for 1.5 seconds; Working
// holds Send Back in `pending`.
//
// Not tested yet (open for porting): the dialog in the middle of the screen over a dimmed page that does not scroll;
// its height fitting short content; the Refused and Done states.

const SIZES = componentStory("Dialog", "sizes")
const UNSAVED = componentStory("Dialog", "unsaved-input")
const WORKING = componentStory("Dialog", "working")
const NO_CLOSE = componentStory("Dialog", "without-close-button")
const REVIEW = componentStory("Dialog", "default")

/** The dialog's panel. Found by its slot, since Unsaved Changes hides it from the accessibility tree while it asks. */
const dialog = (page: Page) => page.locator("[data-slot=dialog-content]")
const discardAsk = (page: Page) =>
  page.getByRole("alertdialog", { name: "Unsaved Changes" })
const reason = (page: Page) => page.locator("#send-back-reason")
/** The × at the dialog's top right (not a Cancel in the footer, which is a DialogClose too). */
const closeX = (page: Page) =>
  page.locator("[data-slot=dialog-content] > [data-slot=dialog-close]")
const clickOutside = (page: Page) => page.mouse.click(5, 5)

async function openFrom(page: Page, trigger: string) {
  await page.getByRole("button", { name: trigger, exact: true }).click()
  await expect(dialog(page)).toBeVisible()
  await settle(page)
}

const WAYS = {
  Escape: (page: Page) => page.keyboard.press("Escape"),
  "a click outside": clickOutside,
  "the ×": (page: Page) => closeX(page).click(),
  Cancel: (page: Page) => page.getByRole("button", { name: "Cancel" }).click(),
}

test.describe("Layout and sizing", () => {
  // Width of each size from `sm` (640) up: 384, 672, 1152, and never closer than 16 to an edge.
  const SIZE_WIDTHS = { Default: 384, Large: 672, "Extra Large": 1152 }

  for (const width of [1440, 1000]) {
    test(`On a tablet or a desktop, a dialog takes the width of its size, 384, 672, or 1152 wide, and stops 16 from each edge of a narrower screen (${width} wide)`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 })
      for (const [trigger, cap] of Object.entries(SIZE_WIDTHS)) {
        await openStory(page, SIZES)
        await openFrom(page, trigger)
        const box = await boxOf(page, "[data-slot=dialog-content]")
        expect(box.width, `${trigger} at ${width}`).toBe(
          Math.min(cap, width - 32)
        )
        expect(box.x, `${trigger} left margin`).toBeGreaterThanOrEqual(16)
        expect(
          width - box.right,
          `${trigger} right margin`
        ).toBeGreaterThanOrEqual(16)
      }
    })
  }

  test.describe("on a phone", () => {
    test.use(PHONE)

    test("On a phone, every size spans the screen less 16 on each side", async ({
      page,
    }) => {
      for (const trigger of ["Default", "Large", "Extra Large"]) {
        await openStory(page, SIZES)
        await page.getByRole("button", { name: trigger, exact: true }).tap()
        await expect(dialog(page)).toBeVisible()
        const box = await boxOf(page, "[data-slot=dialog-content]")
        expect({ left: box.x, width: box.width }, trigger).toEqual({
          left: 16,
          width: 390 - 32,
        })
      }
    })

    test("On a phone, the footer's buttons stack, with the action on top", async ({
      page,
    }) => {
      await openStory(page, SIZES)
      await page.getByRole("button", { name: "Default", exact: true }).tap()
      await expect(dialog(page)).toBeVisible()
      await settle(page)
      const action = await page
        .getByRole("button", { name: "Send Flag" })
        .boundingBox()
      const cancel = await page
        .getByRole("button", { name: "Cancel" })
        .boundingBox()
      expect(action!.y + action!.height).toBeLessThanOrEqual(cancel!.y)
      expect(Math.round(action!.width)).toBe(Math.round(cancel!.width))
    })
  })

  test("Its header and footer stay in view, and only the content between them scrolls", async ({
    page,
  }) => {
    // Review Import's table is taller than a 320 high window allows.
    await page.setViewportSize({ width: 1440, height: 320 })
    await openStory(page, REVIEW)
    await openFrom(page, "Review Import")
    const body = page.locator("[data-slot=dialog-body]")
    const scrolls = await body.evaluate((b) => b.scrollHeight > b.clientHeight)
    expect(scrolls, "the body scrolls").toBe(true)
    // Its height fits the screen less 24 above and below.
    const content = await boxOf(page, "[data-slot=dialog-content]")
    expect(content.y).toBeGreaterThanOrEqual(24)
    expect(320 - content.bottom).toBeGreaterThanOrEqual(24)
    const header = await boxOf(page, "[data-slot=dialog-header]")
    await body.hover()
    await page.mouse.wheel(0, 400)
    await expect
      .poll(() => body.evaluate((b) => b.scrollTop))
      .toBeGreaterThan(0)
    expect(
      await boxOf(page, "[data-slot=dialog-header]"),
      "the header did not move"
    ).toEqual(header)
    const footer = await boxOf(page, "[data-slot=dialog-footer]")
    expect(footer.bottom).toBeLessThanOrEqual(content.bottom)
    expect(
      await dialog(page).evaluate((d) => d.scrollTop),
      "the dialog itself does not scroll"
    ).toBe(0)
  })
})

test.describe("Interaction", () => {
  test("Opening moves focus to the first control in the dialog", async ({
    page,
  }) => {
    await openStory(page, SIZES)
    await openFrom(page, "Default")
    await expect(page.locator("#flag-note")).toBeFocused()
  })

  test("When the content scrolls and holds no control, Tab reaches the content, so the arrow keys scroll it", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 320 })
    await openStory(page, REVIEW)
    await openFrom(page, "Review Import")
    const body = page.locator("[data-slot=dialog-body]")
    await expect(body).toBeFocused()
    await page.keyboard.press("ArrowDown")
    await expect
      .poll(() => body.evaluate((b) => b.scrollTop))
      .toBeGreaterThan(0)
  })

  test("Tab and Shift+Tab move between the dialog's controls and never leave the dialog while it is open", async ({
    page,
  }) => {
    await openStory(page, SIZES)
    await openFrom(page, "Default")
    for (const key of [
      ...Array(6).fill("Tab"),
      ...Array(6).fill("Shift+Tab"),
    ]) {
      await page.keyboard.press(key)
      await expect(dialog(page).locator(":focus"), `after ${key}`).toHaveCount(
        1
      )
    }
  })

  test("A screen reader hears the dialog's title as its name, and its description when it has one", async ({
    page,
  }) => {
    await openStory(page, UNSAVED)
    const named = page.getByRole("dialog", { name: "Send Back" })
    await expect(named).toBeVisible()
    await expect(named).toHaveAccessibleDescription(
      /Send Harbor Lane Bistro back to an earlier stage/
    )
  })

  test("Closing gives focus back to the button that opened the dialog through its trigger", async ({
    page,
  }) => {
    for (const [way, close] of Object.entries(WAYS)) {
      await openStory(page, SIZES)
      await openFrom(page, "Large")
      await close(page)
      await expect(dialog(page), way).toHaveCount(0)
      await expect(
        page.getByRole("button", { name: "Large", exact: true }),
        `focus after ${way}`
      ).toBeFocused()
    }
  })

  // Tests/Dialog's Opened From App State: a Flag button and a menu item open the dialog with no trigger.
  const FROM_STATE = "tests-dialog--opened-from-app-state"
  const CLOSES = {
    ...WAYS,
    "its action": (page: Page) =>
      dialog(page).getByRole("button", { name: "Send Flag" }).click(),
  }

  for (const [way, close] of Object.entries(CLOSES)) {
    test(`A dialog the app opens from its own state gives focus back to the button that opened it (${way})`, async ({
      page,
    }) => {
      await openStory(page, FROM_STATE)
      await openFrom(page, "Flag")
      await close(page)
      await expect(dialog(page)).toHaveCount(0)
      await expect(
        page.getByRole("button", { name: "Flag", exact: true })
      ).toBeFocused()
    })
  }

  test("A dialog opened from a menu item gives focus back to the menu's button", async ({
    page,
  }) => {
    await openStory(page, FROM_STATE)
    await page.getByRole("button", { name: "More Actions" }).click()
    await page.getByRole("menuitem", { name: "Flag for Review" }).click()
    await expect(dialog(page)).toBeVisible()
    await settle(page)
    await expect(
      dialog(page).locator(":focus"),
      "focus is in the dialog"
    ).toHaveCount(1)
    await page.keyboard.press("Escape")
    await expect(dialog(page)).toHaveCount(0)
    await expect(
      page.getByRole("button", { name: "More Actions" })
    ).toBeFocused()
  })

  test("A dialog opened from the keyboard gives focus back to the button that opened it", async ({
    page,
  }) => {
    await openStory(page, FROM_STATE)
    await page.getByRole("button", { name: "Flag", exact: true }).focus()
    await page.keyboard.press("Enter")
    await expect(dialog(page)).toBeVisible()
    await settle(page)
    await page.keyboard.press("Escape")
    await expect(dialog(page)).toHaveCount(0)
    await expect(
      page.getByRole("button", { name: "Flag", exact: true })
    ).toBeFocused()
  })
})

test.describe("Closing, by the dialog's state", () => {
  for (const [way, close] of Object.entries(WAYS)) {
    test(`Nothing typed: ${way} closes the dialog at once`, async ({
      page,
    }) => {
      await openStory(page, UNSAVED)
      await expect(dialog(page)).toBeVisible()
      await close(page)
      await expect(dialog(page)).toHaveCount(0)
      await expect(discardAsk(page)).toHaveCount(0)
    })

    test(`Something typed and not saved: ${way} opens Unsaved Changes over the dialog first`, async ({
      page,
    }) => {
      await openStory(page, UNSAVED)
      await reason(page).fill("The bank letter is missing.")
      await close(page)
      await expect(discardAsk(page)).toBeVisible()
      await expect(dialog(page)).toBeVisible()
      await expect(discardAsk(page)).toContainText(
        "You have unsaved changes. Do you want to discard your changes?"
      )
    })
  }

  test("Its action running: Escape, a click outside, the ×, or Cancel does nothing. The × is hidden, and Cancel and the action are disabled.", async ({
    page,
  }) => {
    await openStory(page, WORKING)
    await expect(closeX(page)).toBeHidden()
    await expect(page.getByRole("button", { name: "Cancel" })).toBeDisabled()
    await expect(page.getByRole("button", { name: "Send Back" })).toBeDisabled()
    await page.keyboard.press("Escape")
    await clickOutside(page)
    await settle(page)
    await expect(dialog(page)).toBeVisible()
    await expect(discardAsk(page)).toHaveCount(0)
  })

  test("The app closes the dialog under Unsaved Changes: both go, and the dialog opens again without asking", async ({
    page,
  }) => {
    await openStory(page, "tests-dialog--closed-by-the-app")
    await page.getByLabel("Reason").fill("The bank letter is missing.")
    await page.keyboard.press("Escape")
    await expect(discardAsk(page)).toBeVisible()
    await page.evaluate(() => window.dispatchEvent(new Event("app-close")))
    await expect(dialog(page)).toHaveCount(0)
    await expect(discardAsk(page)).toHaveCount(0)
    await openFrom(page, "Send Back")
    await expect(discardAsk(page)).toHaveCount(0)
    await page.keyboard.press("Escape")
    await expect(dialog(page)).toHaveCount(0)
  })

  test("Something typed while a check before close waits is asked about before the dialog closes", async ({
    page,
  }) => {
    // Fixed in the review of 0.5.0-beta.4: the close kept what was true when users asked, so the text was lost.
    await openStory(page, "tests-dialog--slow-check")
    await page.keyboard.press("Escape")
    await page.getByLabel("Reason").fill("The bank letter is missing.")
    await page.evaluate(() => window.dispatchEvent(new Event("check-answer")))
    await expect(discardAsk(page)).toBeVisible()
    await discardAsk(page).getByRole("button", { name: "Continue Editing" }).click()
    await expect(page.getByLabel("Reason")).toHaveValue("The bank letter is missing.")
  })

  test("A save started while a check before close waits keeps the dialog open until it ends", async ({
    page,
  }) => {
    await openStory(page, "tests-dialog--slow-check")
    await page.keyboard.press("Escape")
    await page.getByRole("button", { name: "Send Back" }).click()
    await page.evaluate(() => window.dispatchEvent(new Event("check-answer")))
    await settle(page)
    await expect(dialog(page)).toBeVisible()
  })

  test("A close while a save runs is ignored, not held until the save ends, in a dialog with a check too", async ({
    page,
  }) => {
    await openStory(page, "tests-dialog--slow-check")
    await page.getByRole("button", { name: "Send Back" }).click()
    await page.keyboard.press("Escape")
    await page.evaluate(() => window.dispatchEvent(new Event("check-answer")))
    await settle(page)
    await page.evaluate(() => window.dispatchEvent(new Event("save-failed")))
    await page.waitForTimeout(300)
    await expect(dialog(page)).toBeVisible()
    await page.keyboard.press("Escape")
    await page.evaluate(() => window.dispatchEvent(new Event("check-answer")))
    await expect(dialog(page), "the next close works").toHaveCount(0)
  })

  test("A check turned off while it waits does nothing with its answer once a second close took over", async ({
    page,
  }) => {
    // Fixed in the review of 0.5.0-beta.4: the late answer asked again, or closed the dialog once the text was cleared.
    await openStory(page, "tests-dialog--slow-check")
    await page.getByLabel("Reason").fill("The bank letter is missing.")
    await page.keyboard.press("Escape")
    await page.evaluate(() => window.dispatchEvent(new Event("check-off")))
    // Escape before the page draws the check as off still finds it on.
    await expect(dialog(page)).toHaveAttribute("data-checks", "false")
    await page.keyboard.press("Escape")
    await discardAsk(page).getByRole("button", { name: "Continue Editing" }).click()
    await expect(discardAsk(page)).toHaveCount(0)
    await page.getByLabel("Reason").fill("")
    await page.evaluate(() => window.dispatchEvent(new Event("check-answer")))
    await page.waitForTimeout(300)
    await expect(dialog(page)).toBeVisible()
    await expect(discardAsk(page)).toHaveCount(0)
  })

  test("The footer's own Close is a Cancel to the dialog's checks, whatever users pressed before it", async ({
    page,
  }) => {
    await openStory(page, "tests-dialog--footer-close")
    await page.getByLabel("Reason").fill("The bank letter is missing.")
    await page.keyboard.press("Escape")
    await expect(page.getByText("Asked by: escape")).toBeVisible()
    await discardAsk(page).getByRole("button", { name: "Continue Editing" }).click()
    await expect(discardAsk(page)).toHaveCount(0)
    await dialog(page)
      .locator("[data-slot=dialog-footer]")
      .getByRole("button", { name: "Close" })
      .click()
    await expect(page.getByText("Asked by: cancel")).toBeVisible()
  })

  for (const [when, story] of [
    ["with its answer", "check-that-saves"],
    ["a moment after its answer", "check-that-saves-late"],
  ])
    test(`A check before close that saves closes the dialog, when \`pending\` ends ${when}`, async ({
      page,
    }) => {
      await openStory(page, `tests-dialog--${story}`)
      await page.keyboard.press("Escape")
      await expect(dialog(page)).toHaveCount(0)
      await expect(page.getByText("Saves: 1")).toBeVisible()
    })

  test("In Unsaved Changes, Continue Editing keeps the dialog and what was typed, and gives focus back to where it was", async ({
    page,
  }) => {
    await openStory(page, UNSAVED)
    await reason(page).fill("The bank letter is missing.")
    await page.keyboard.press("Escape")
    await discardAsk(page)
      .getByRole("button", { name: "Continue Editing" })
      .click()
    await expect(discardAsk(page)).toHaveCount(0)
    await expect(dialog(page)).toBeVisible()
    await expect(reason(page)).toHaveValue("The bank letter is missing.")
    await expect(
      reason(page),
      "after Escape, focus is back in the field"
    ).toBeFocused()

    await closeX(page).click()
    await discardAsk(page)
      .getByRole("button", { name: "Continue Editing" })
      .click()
    await expect(
      closeX(page),
      "after the ×, focus is back on the ×"
    ).toBeFocused()

    await page.getByRole("button", { name: "Cancel" }).click()
    await page.keyboard.press("Escape") // Escape on the ask is Continue Editing
    await expect(discardAsk(page)).toHaveCount(0)
    await expect(
      page.getByRole("button", { name: "Cancel" }),
      "after Cancel, focus is back on Cancel"
    ).toBeFocused()
  })

  test("Discard Changes closes both", async ({ page }) => {
    await openStory(page, UNSAVED)
    await reason(page).fill("The bank letter is missing.")
    await page.getByRole("button", { name: "Cancel" }).click()
    await discardAsk(page)
      .getByRole("button", { name: "Discard Changes" })
      .click()
    await expect(discardAsk(page)).toHaveCount(0)
    await expect(dialog(page)).toHaveCount(0)
    await expect(
      page.getByRole("button", { name: "Send Back" }),
      "focus returns to the trigger"
    ).toBeFocused()
  })

  test("An action that goes through closes the dialog with no question, even with something typed", async ({
    page,
  }) => {
    await openStory(page, UNSAVED)
    await reason(page).fill("The bank letter is missing.")
    await dialog(page).getByRole("button", { name: "Send Back" }).click()
    // While it runs (1.5 seconds in the story), the dialog is working: no ×, and Escape does nothing.
    await expect(closeX(page)).toBeHidden()
    await expect(page.getByRole("button", { name: "Cancel" })).toBeDisabled()
    await page.keyboard.press("Escape")
    await expect(discardAsk(page)).toHaveCount(0)
    await expect(dialog(page)).toBeVisible()
    await expect(dialog(page)).toHaveCount(0, { timeout: 5_000 })
    await expect(discardAsk(page)).toHaveCount(0)
  })

  test("A dialog with no × still closes on Escape and on a click outside", async ({
    page,
  }) => {
    await openStory(page, NO_CLOSE)
    await openFrom(page, "Open Dialog")
    await expect(closeX(page)).toHaveCount(0)
    await page.keyboard.press("Escape")
    await expect(dialog(page)).toHaveCount(0)
    await openFrom(page, "Open Dialog")
    await clickOutside(page)
    await expect(dialog(page)).toHaveCount(0)
  })
})

test('A long title stays on one line and ends in "…"', async ({ page }) => {
  await openStory(page, "tests-dialog--long-title")
  const title = page.locator("[data-slot=dialog-title]")
  await expect(title).toBeVisible()
  expect(await linesOf(title), "lines").toBe(1)
  expect(await endsInEllipsis(title), "cut with …").toBe(true)
})

// A software keyboard, simulated (tests/support/keyboard.ts): the visual viewport shrinks from the bottom and the layout
// viewport keeps its size, as on iPad and iPhone Safari. This proves the dialog places itself by what the visual viewport
// reports; it cannot prove what Safari reports, or how Safari scrolls to a field on its own.
const SCREENS = [
  ["a phone", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, 340],
  ["an iPad", { viewport: { width: 1024, height: 768 }, hasTouch: true }, 360],
] as const

for (const [screen, device, keyboard] of SCREENS) {
  test.describe(`With a software keyboard on ${screen}`, () => {
    test.use(device)

    test("When a software keyboard opens over the page, the dialog moves above it and fits there, and the field being typed in scrolls into view", async ({ page }) => {
      await fakeVisualViewport(page)
      await openStory(page, "tests-software-keyboard--dialog-with-form")
      await page.getByLabel("Email").focus()
      await openKeyboard(page, keyboard)
      await settle(page)
      const panel = await boxInView(page, "[data-slot=dialog-content]")
      expect(panel.top, "below the top of the screen").toBeGreaterThanOrEqual(0)
      expect(panel.bottom, "above the keyboard").toBeLessThanOrEqual(panel.visible)
      await expect(page.getByRole("button", { name: "Save" }), "the footer shows").toBeInViewport()
      // Once the panel has eased to its new size.
      await expect
        .poll(async () => {
          const field = await boxInView(page, "#email")
          const body = await boxInView(page, "[data-slot=dialog-body]")
          return field.top >= body.top && field.bottom <= body.bottom
        }, { message: "the field shows in full in the panel's body" })
        .toBe(true)
      await openKeyboard(page, 0)
      await settle(page)
      expect((await boxInView(page, "[data-slot=dialog-content]")).height, "taller again once it closes").toBeGreaterThan(panel.height)
    })
  })
}

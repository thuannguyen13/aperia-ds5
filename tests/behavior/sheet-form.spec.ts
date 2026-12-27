import type { Page } from "@playwright/test"
import { test, expect, openStory, settle } from "../support"

// Sheet Form in a plain Sheet: site/content/patterns/forms-in-sheets.md#behavior, and the check before
// close every SheetForm adds to the sheet it sits in (components/ui/before-close). Stories: Tests/Sheet Form
// (tests/behavior/stories/sheet-form.stories.tsx), a plain Sheet holding the app's own form component, as apps write
// it with no FormSheet.

const GUARDED = "tests-sheet-form--guarded"
const UNGUARDED = "tests-sheet-form--unguarded"
const APP_CHECK = "tests-sheet-form--with-app-check"
const DIALOG_IN_SHEET = "tests-sheet-form--dialog-in-sheet"

const sheet = (page: Page) => page.locator("[data-slot=sheet-content]")
const ask = (page: Page) =>
  page.getByRole("alertdialog", { name: "Unsaved Changes" })
const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true })

async function open(page: Page, id: string) {
  await openStory(page, id)
  await expect(sheet(page)).toBeVisible()
  await settle(page)
}

/** Closes the sheet the way users choose. */
async function close(page: Page, way: string) {
  if (way === "Cancel") await button(page, "Cancel").click()
  else if (way === "the ×")
    await sheet(page)
      .getByRole("button", { name: "Close", exact: true })
      .click()
  else if (way === "Escape") await page.keyboard.press("Escape")
  else await page.mouse.click(10, 300)
}

const WAYS = ["Cancel", "the ×", "Escape", "a click outside"]

test.describe("Behavior", () => {
  for (const way of WAYS)
    test(`Closing after typing shows "Unsaved Changes" first, whether by Cancel, the ×, Escape, or a click outside (${way})`, async ({
      page,
    }) => {
      await open(page, GUARDED)
      await page.getByLabel("Note", { exact: true }).fill("Call back on Monday")
      await close(page, way)
      await expect(ask(page)).toBeVisible()
      await expect(sheet(page)).toBeVisible()
    })

  test("Continue Editing keeps the sheet open with what was typed", async ({
    page,
  }) => {
    await open(page, GUARDED)
    await page.getByLabel("Note", { exact: true }).fill("Call back on Monday")
    await page.keyboard.press("Escape")
    await ask(page).getByRole("button", { name: "Continue Editing" }).click()
    await expect(ask(page)).toHaveCount(0)
    await expect(page.getByLabel("Note", { exact: true })).toHaveValue(
      "Call back on Monday"
    )
  })

  test("Discard Changes closes the sheet", async ({
    page,
  }) => {
    await open(page, GUARDED)
    await page.getByLabel("Note", { exact: true }).fill("Call back on Monday")
    await page.keyboard.press("Escape")
    await ask(page).getByRole("button", { name: "Discard Changes" }).click()
    await expect(ask(page)).toHaveCount(0)
    await expect(sheet(page)).toHaveCount(0)
    await expect
      .poll(() =>
        page.evaluate(() => getComputedStyle(document.body).pointerEvents)
      )
      .not.toBe("none")
    await button(page, "Add Note").click()
    await expect(sheet(page)).toBeVisible()
  })

  test("With nothing typed, the sheet closes at once", async ({ page }) => {
    await open(page, GUARDED)
    await page.keyboard.press("Escape")
    await expect(sheet(page)).toHaveCount(0)
    await expect(ask(page)).toHaveCount(0)
  })

  test("While the save runs, the sheet does not close", async ({ page }) => {
    await open(page, GUARDED)
    await page.getByLabel("Note", { exact: true }).fill("Call back on Monday")
    await button(page, "Save Note").click()
    await page.keyboard.press("Escape")
    await page.waitForTimeout(300)
    await expect(sheet(page)).toBeVisible()
    await expect(ask(page)).toHaveCount(0)
  })
})

test.describe("Checks before close", () => {
  test("A SheetForm with guard={false} lets the sheet close with something typed", async ({
    page,
  }) => {
    await open(page, UNGUARDED)
    await page.getByLabel("Note", { exact: true }).fill("Call back on Monday")
    await page.keyboard.press("Escape")
    await expect(sheet(page)).toHaveCount(0)
    await expect(ask(page)).toHaveCount(0)
  })

  for (const [way, reason] of [
    ["Cancel", "cancel"],
    ["the ×", "close-button"],
    ["Escape", "escape"],
    ["a click outside", "outside"],
  ])
    test(`An app's own check hears how users asked to close (${way})`, async ({
      page,
    }) => {
      await open(page, APP_CHECK)
      await close(page, way)
      await expect(sheet(page)).toHaveCount(0)
      await page.getByRole("button", { name: "Add Note" }).click()
      await expect(page.getByLabel("Asked by")).toHaveText("")
      // The output was reset with the sheet; read the reason from a close the check refuses instead.
      await page.getByLabel("Upload Running").check()
      await close(page, way)
      await expect(sheet(page)).toBeVisible()
      await expect(page.getByLabel("Asked by")).toHaveText(reason)
    })

  test("An app's check that says no keeps the sheet open, and the form's check still asks once it says yes", async ({
    page,
  }) => {
    await open(page, APP_CHECK)
    await page.getByLabel("Upload Running").check()
    await page.getByLabel("Note", { exact: true }).fill("Call back on Monday")
    await page.keyboard.press("Escape")
    await expect(sheet(page)).toBeVisible()
    await expect(ask(page)).toHaveCount(0)
    await page.getByLabel("Upload Running").uncheck()
    await page.keyboard.press("Escape")
    await expect(ask(page)).toBeVisible()
  })

  test("A check in a dialog opened from the sheet guards the dialog, not the sheet", async ({
    page,
  }) => {
    await open(page, DIALOG_IN_SHEET)
    await button(page, "Open Dialog").click()
    const dialog = page.getByRole("dialog", { name: "Pick a Template" })
    await expect(dialog).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(dialog, "the dialog's check keeps it open").toBeVisible()
    await dialog.getByRole("button", { name: "Cancel" }).click()
    await expect(dialog).toHaveCount(0)
    await page.keyboard.press("Escape")
    await expect(
      sheet(page),
      "the sheet has no check of its own and closes"
    ).toHaveCount(0)
  })
})

test.describe("The app acts while a check before close waits for its answer", () => {
  const send = (page: Page, name: string) =>
    page.evaluate((event) => window.dispatchEvent(new Event(event)), name)
  const note = (page: Page) => page.getByLabel("Note", { exact: true })

  test("The app closes the sheet under Unsaved Changes: the sheet opens again, and every way to close it works", async ({
    page,
  }) => {
    await open(page, GUARDED)
    await note(page).fill("Call back on Monday")
    await page.keyboard.press("Escape")
    await expect(ask(page)).toBeVisible()
    await send(page, "app-close")
    await expect(ask(page)).toHaveCount(0)
    await expect(sheet(page)).toHaveCount(0)
    for (const way of WAYS) {
      await button(page, "Add Note").click()
      await expect(sheet(page)).toBeVisible()
      await settle(page)
      await close(page, way)
      await expect(sheet(page), way).toHaveCount(0)
    }
  })

  test("The app swaps the form under Unsaved Changes: the sheet stays open and still closes", async ({
    page,
  }) => {
    await open(page, "tests-sheet-form--swapped-form")
    await note(page).fill("Call back on Monday")
    await page.keyboard.press("Escape")
    await expect(ask(page)).toBeVisible()
    await send(page, "next-record")
    await expect(ask(page)).toHaveCount(0)
    await expect(note(page)).toHaveValue("")
    await settle(page)
    await close(page, "Cancel")
    await expect(sheet(page)).toHaveCount(0)
  })

  test("An answer that comes after the app closed the sheet does not close it when it is open again", async ({
    page,
  }) => {
    await open(page, "tests-sheet-form--with-slow-check")
    await page.keyboard.press("Escape")
    await send(page, "app-close")
    await expect(sheet(page)).toHaveCount(0)
    await button(page, "Add Note").click()
    await expect(sheet(page)).toBeVisible()
    await send(page, "check-answer")
    await settle(page)
    await page.waitForTimeout(300)
    await expect(sheet(page)).toBeVisible()
    await page.keyboard.press("Escape")
    await send(page, "check-answer")
    await expect(sheet(page)).toHaveCount(0)
  })

  test("An answer that comes after the app replaced the sheet does not close the one that took its place", async ({
    page,
  }) => {
    await open(page, "tests-sheet-form--sheet-per-record")
    await page.keyboard.press("Escape")
    await send(page, "next-record")
    const next = page.getByRole("dialog", { name: "Record 2" })
    await expect(next).toBeVisible()
    await send(page, "check-answer")
    await page.waitForTimeout(300)
    await expect(next).toBeVisible()
    await page.keyboard.press("Escape")
    await send(page, "check-answer")
    await expect(sheet(page)).toHaveCount(0)
  })

  test("The app swaps the form while another check waits: what was typed in the new form is asked about", async ({
    page,
  }) => {
    await open(page, "tests-sheet-form--slow-check-and-swapped-form")
    await note(page).fill("Call back on Monday")
    await page.keyboard.press("Escape")
    await send(page, "next-record")
    await expect(note(page)).toHaveValue("")
    await note(page).fill("Send the contract")
    await send(page, "check-answer")
    await expect(ask(page)).toBeVisible()
    await ask(page).getByRole("button", { name: "Discard Changes" }).click()
    await expect(sheet(page)).toHaveCount(0)
  })

  test("A check whose part goes while it waits is dropped: its answer does nothing, and the sheet still closes", async ({
    page,
  }) => {
    await open(page, "tests-sheet-form--slow-check-and-swapped-form")
    await page.keyboard.press("Escape")
    await send(page, "next-check")
    await expect(sheet(page)).toContainText("upload 2")
    await send(page, "check-answer")
    await page.waitForTimeout(300)
    await expect(sheet(page)).toBeVisible()
    await page.keyboard.press("Escape")
    await send(page, "check-answer")
    await expect(sheet(page)).toHaveCount(0)
  })

  for (const [whose, story] of [
    ["a part's check", "slow-check-turned-off"],
    ["the sheet's own `onBeforeClose`", "own-check-turned-off"],
  ])
    test(`The app turns off ${whose} while it waits: the sheet stays open, and the next close works`, async ({
      page,
    }) => {
      // Fixed in the review of 0.5.0-beta.4: the check stayed waiting, and no close worked from then on.
      await open(page, `tests-sheet-form--${story}`)
      await page.keyboard.press("Escape")
      await send(page, "upload-done")
      await settle(page)
      await expect(sheet(page)).toBeVisible()
      await page.keyboard.press("Escape")
      await expect(sheet(page)).toHaveCount(0)
    })

  test("The app turns a check off under its question: a yes still closes the sheet", async ({
    page,
  }) => {
    await open(page, "tests-sheet-form--guard-turned-off")
    await note(page).fill("Call back on Monday")
    await page.keyboard.press("Escape")
    await expect(ask(page)).toBeVisible()
    await send(page, "guard-off")
    await ask(page).getByRole("button", { name: "Discard Changes" }).click()
    await expect(sheet(page)).toHaveCount(0)
  })

  test("A check that says yes and takes its own part away closes the sheet", async ({
    page,
  }) => {
    await open(page, "tests-sheet-form--check-that-leaves")
    await page.keyboard.press("Escape")
    await button(page, "Leave").click()
    await expect(sheet(page)).toHaveCount(0)
  })

  test("The app closes the sheet and opens it again at once: Unsaved Changes is gone, not left over it", async ({
    page,
  }) => {
    await open(page, GUARDED)
    await note(page).fill("Call back on Monday")
    await page.keyboard.press("Escape")
    await expect(ask(page)).toBeVisible()
    // Both within the sheet's exit animation, while its form is still mounted.
    await page.evaluate(async () => {
      window.dispatchEvent(new Event("app-close"))
      await new Promise((resolve) => setTimeout(resolve, 50))
      window.dispatchEvent(new Event("app-open"))
    })
    await expect(sheet(page)).toBeVisible()
    await expect(ask(page)).toHaveCount(0)
  })
})

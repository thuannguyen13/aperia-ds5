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

import type { Page } from "@playwright/test"
import { test, expect, openStory, componentStory, settle, boxOf, linesOf, endsInEllipsis, TOUCH, MOUSE, isCoarse, sizeOf, tapAreaOf } from "../support"
import { fakeVisualViewport, openKeyboard, boxInView } from "../support/keyboard"
import { LONG_LISTS, tenRows, heightOf } from "../support/long-lists"

// Combobox: site/content/components/combobox.md#behavior. Each title is the page's sentence.
// Stories (components/ui/combobox): Default (State, nothing picked), With Clear (Texas picked, a clear button),
// Multiple (California and Texas chips), Several Records (Ask Nanci is a chip that cannot be removed, Payout Insights
// an option that cannot be picked), With Trigger (a button that opens a search), Disabled, In a Sheet, In a Dialog.
// Tests/Combobox adds a field before another, a dialog with unsaved input, a sheet whose app keeps the pick, options
// longer than the list, and a disabled combobox between two fields.
//
// Not tested yet (open for porting): the list opening above the field with no room below; a list of more than about
// 12 options scrolling inside itself, and on its own in a sheet or a dialog; a field of chips
// growing taller, with its list as wide as the whole field; the phone layout; the States table (Searching, No match,
// Nothing to pick yet, Invalid).

const DEFAULT = componentStory("Combobox", "default")
const WITH_CLEAR = componentStory("Combobox", "with-clear")
const MULTIPLE = componentStory("Combobox", "multiple")
const RECORDS = componentStory("Combobox", "several-records")

const field = (page: Page) => page.getByRole("combobox").first()
const list = (page: Page) => page.getByRole("listbox")
const option = (page: Page, name: string) => page.getByRole("option", { name, exact: true })
/** An option of Several Records, whose name starts with its picture's letters ("PIPayout Insights"). */
const record = (page: Page, name: string) => page.getByRole("option", { name: new RegExp(name) })
const chips = (page: Page) => page.locator("[data-slot=combobox-chip]")
/** The chevron button at the end of the field. */
const chevron = (page: Page) => page.locator("[data-slot=input-group-button]:not([data-slot=combobox-clear])")

test.describe("Layout and sizing", () => {
  test("The list opens just under the field and is as wide as the field", async ({ page }) => {
    await openStory(page, DEFAULT)
    await field(page).click()
    await expect(list(page)).toBeVisible()
    const group = await boxOf(page, "[data-slot=input-group]")
    const content = await boxOf(page, "[data-slot=combobox-content]")
    expect(content.y).toBeGreaterThanOrEqual(group.bottom)
    expect(content.y - group.bottom).toBeLessThanOrEqual(8)
    expect(Math.abs(content.width - group.width), "same width, give or take a rounding pixel").toBeLessThanOrEqual(1)
  })
})

test.describe("Layout and sizing, long options", () => {
  test("An option longer than the list ends in \"…\" on one line", async ({ page }) => {
    // Fixed from component-bugs.md B: a long option wrapped onto more lines.
    await openStory(page, "tests-combobox--long-options")
    await field(page).click()
    await expect(list(page)).toBeVisible()
    // The list zooms in as it opens, so a row measured before it settles is a fraction of its height.
    await settle(page)
    const short = page.getByRole("option", { name: /Alaska/ })
    const oneRow = (await short.boundingBox())!.height
    for (const name of ["Commonwealth", "Northern Mariana"]) {
      const row = page.getByRole("option", { name: new RegExp(name) })
      const text = row.locator("span.truncate")
      expect(await linesOf(text), `${name} stays on one line`).toBe(1)
      expect((await row.boundingBox())!.height, `${name} is one row tall`).toBe(oneRow)
      expect(await endsInEllipsis(text), `${name} ends in …`).toBe(true)
    }
    expect(await endsInEllipsis(short.locator("span.truncate")), "a short option is whole").toBe(false)
  })
})

test.describe("Interaction", () => {
  test("A click on the field or its chevron opens the list, and so does the Down arrow. Focus stays in the field, so typing narrows the list at once", async ({ page }) => {
    await openStory(page, DEFAULT)
    await field(page).click()
    await expect(list(page)).toBeVisible()
    await expect(field(page)).toBeFocused()
    await page.keyboard.type("co")
    await expect(page.getByRole("option")).toHaveText(["Colorado"])

    await openStory(page, DEFAULT)
    await chevron(page).click()
    await expect(list(page), "the chevron opens it").toBeVisible()

    await openStory(page, DEFAULT)
    await field(page).focus()
    await page.keyboard.press("ArrowDown")
    await expect(list(page), "the Down arrow opens it").toBeVisible()
  })

  test("The chevron is not a Tab stop", async ({ page }) => {
    await openStory(page, DEFAULT)
    await expect(chevron(page)).toHaveAttribute("tabindex", "-1")
  })

  test("Focus selects the picked name as the field takes it, so typing replaces the pick", async ({ page }) => {
    await openStory(page, WITH_CLEAR)
    await field(page).click()
    const selection = await field(page).evaluate((i: HTMLInputElement) => [i.selectionStart, i.selectionEnd, i.value.length])
    expect(selection).toEqual([0, 5, 5])
    await page.keyboard.type("Ge")
    await expect(field(page)).toHaveValue("Ge")
  })

  test("The arrow keys move through the options. Enter, or a click, picks the highlighted option and closes the list, and focus stays in the field", async ({ page }) => {
    await openStory(page, DEFAULT)
    await field(page).click()
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("ArrowDown")
    await expect(option(page, "California")).toHaveAttribute("data-highlighted", "")
    await page.keyboard.press("Enter")
    await expect(list(page)).toHaveCount(0)
    await expect(field(page)).toHaveValue("California")
    await expect(field(page)).toBeFocused()

    await field(page).click()
    await option(page, "Florida").click()
    await expect(list(page)).toHaveCount(0)
    await expect(field(page)).toHaveValue("Florida")
    await expect(field(page)).toBeFocused()
  })

  test("With no option highlighted, Enter closes the list and drops the typed text", async ({ page }) => {
    await openStory(page, DEFAULT)
    await field(page).click()
    await page.keyboard.type("co")
    await page.keyboard.press("Enter")
    await expect(list(page)).toHaveCount(0)
    await expect(field(page)).toHaveValue("")
  })

  for (const way of ["Escape", "a click outside", "Tab"]) {
    test(`${way} closes the list, drops text that was not picked, and puts back the picked name`, async ({ page }) => {
      // Texas is picked, and a City field follows.
      await openStory(page, "tests-combobox--before-another-field")
      await field(page).click()
      await page.keyboard.type("Ar")
      await expect(list(page)).toBeVisible()
      if (way === "Escape") await page.keyboard.press("Escape")
      else if (way === "Tab") await page.keyboard.press("Tab")
      else await page.mouse.click(5, 5)
      await expect(list(page)).toHaveCount(0)
      await expect(field(page)).toHaveValue("Texas")
      if (way === "Tab") await expect(page.locator("#city"), "Tab then moves on to the next control").toBeFocused()
    })
  }

  for (const panel of ["Sheet", "Dialog"]) {
    test(`Escape with the list already closed, in a ${panel.toLowerCase()}, closes the panel`, async ({ page }) => {
      await openStory(page, componentStory("Combobox", `in-a-${panel.toLowerCase()}`))
      await page.getByRole("button", { name: "Edit Address" }).click()
      await expect(page.getByRole("dialog")).toBeVisible()
      await settle(page)
      await field(page).click()
      await option(page, "Alaska").click()
      await expect(field(page)).toHaveValue("Alaska")
      await page.keyboard.press("Escape")
      await expect(page.getByRole("dialog")).toHaveCount(0)
    })
  }

  test("Escape with the list already closed, in a dialog, keeps the pick", async ({ page }) => {
    // The dialog has unsaved input, so Escape asks first, and Continue Editing shows the field as it was.
    await openStory(page, "tests-combobox--in-a-dialog-with-unsaved-input")
    await field(page).focus()
    await page.keyboard.press("Escape")
    await page.getByRole("button", { name: "Continue Editing" }).click()
    await expect(field(page)).toHaveValue("Alaska")
  })

  test("Escape with the list already closed keeps the pick on a page", async ({ page }) => {
    // Fixed from component-bugs.md A: Base UI emptied the field here; only a sheet or a dialog kept the pick.
    await openStory(page, WITH_CLEAR)
    await field(page).focus()
    await expect(list(page)).toHaveCount(0)
    await page.keyboard.press("Escape")
    await settle(page)
    await expect(field(page)).toHaveValue("Texas")
    await expect(list(page), "the list stays closed").toHaveCount(0)
    await expect(field(page), "focus stays in the field").toBeFocused()
    await expect(page.locator("[data-slot=combobox-clear]"), "the clear button still shows the pick").toBeVisible()
  })

  test("Escape with the list already closed keeps every chip on a page", async ({ page }) => {
    await openStory(page, MULTIPLE)
    await expect(chips(page)).toHaveText(["California", "Texas"])
    await page.locator("[data-slot=combobox-chip-input]").focus()
    await expect(list(page)).toHaveCount(0)
    await page.keyboard.press("Escape")
    await settle(page)
    await expect(chips(page)).toHaveText(["California", "Texas"])
  })

  // Guards the fix above on the path a person takes most: Escape once to close the list, then once more.
  test("A second Escape, after the first closed the list, keeps the pick", async ({ page }) => {
    await openStory(page, WITH_CLEAR)
    await field(page).click()
    await page.keyboard.type("Ar")
    await expect(list(page)).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(list(page)).toHaveCount(0)
    await expect(field(page)).toHaveValue("Texas")
    await page.keyboard.press("Escape")
    await settle(page)
    await expect(field(page)).toHaveValue("Texas")

    await openStory(page, MULTIPLE)
    await page.locator("[data-slot=combobox-chip-input]").click()
    await expect(list(page)).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(list(page)).toHaveCount(0)
    await page.keyboard.press("Escape")
    await settle(page)
    await expect(chips(page), "with several picks too").toHaveText(["California", "Texas"])
  })

  test("Escape with the list already closed, in a sheet, closes the panel and keeps the pick", async ({ page }) => {
    // The app holds the pick outside the sheet and shows it on the page, so it can be read once the sheet is gone.
    await openStory(page, "tests-combobox--in-a-sheet-keeping-the-pick")
    await expect(page.getByRole("dialog")).toBeVisible()
    await settle(page)
    await field(page).focus()
    await page.keyboard.press("Escape")
    await expect(page.getByRole("dialog")).toHaveCount(0)
    await expect(page.locator("#picked")).toHaveText("Alaska")
  })

  test("The arrow keys reach an option that cannot be picked. Enter and a click leave it unpicked, and the list stays open", async ({ page }) => {
    await openStory(page, RECORDS)
    await field(page).click()
    await expect(list(page)).toBeVisible()
    const unavailable = record(page, "Payout Insights")
    for (let i = 0; i < 5; i++) {
      if ((await unavailable.getAttribute("data-highlighted")) !== null) break
      await page.keyboard.press("ArrowDown")
    }
    await expect(unavailable).toHaveAttribute("data-highlighted", "")
    await page.keyboard.press("Enter")
    await unavailable.click({ force: true })
    await settle(page)
    await expect(list(page)).toBeVisible()
    await expect(chips(page)).toHaveText([/Ask Nanci/, /Chargeback Shield/])
    await expect(unavailable).toHaveAttribute("aria-disabled", "true")
  })

  test("With the keyboard on an option that cannot be picked, its reason shows in a tooltip, and a screen reader hears it with the option", async ({ page }) => {
    // Fixed from component-bugs.md C: the reason showed on hover only.
    await openStory(page, RECORDS)
    await field(page).click()
    await expect(list(page)).toBeVisible()
    const unavailable = record(page, "Payout Insights")
    const reason = "Not offered in this region. Pick another product."
    for (let i = 0; i < 6; i++) {
      if ((await unavailable.getAttribute("data-highlighted")) !== null) break
      await page.keyboard.press("ArrowDown")
    }
    await expect(unavailable).toHaveAttribute("data-highlighted", "")
    await expect(page.getByRole("tooltip")).toHaveText(reason)
    await expect(unavailable).toHaveAccessibleDescription(reason)
    await expect(field(page), "focus stays in the field").toBeFocused()
    await page.keyboard.press("ArrowDown")
    await expect(unavailable).not.toHaveAttribute("data-highlighted", "")
    await expect(page.getByRole("tooltip"), "the reason closes as the keyboard moves on").toHaveCount(0)
  })

  // Guards the fix: the pointer keeps the hover rule (the reason opens over the option's text), as on a Select.
  test("A pointer on an option that cannot be picked, away from its text, does not open its reason", async ({ page }) => {
    await openStory(page, RECORDS)
    await field(page).click()
    const unavailable = record(page, "Payout Insights")
    await expect(unavailable).toBeVisible()
    const box = (await unavailable.boundingBox())!
    await page.mouse.move(box.x + box.width - 12, box.y + box.height / 2)
    await page.waitForTimeout(800)
    await expect(page.getByRole("tooltip")).toHaveCount(0)
  })

  test("Escape with an option's reason open closes the list", async ({ page }) => {
    await openStory(page, RECORDS)
    await field(page).click()
    const unavailable = record(page, "Payout Insights")
    for (let i = 0; i < 6; i++) {
      if ((await unavailable.getAttribute("data-highlighted")) !== null) break
      await page.keyboard.press("ArrowDown")
    }
    await expect(page.getByRole("tooltip")).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(list(page)).toHaveCount(0)
    await expect(page.getByRole("tooltip")).toHaveCount(0)
    await expect(chips(page)).toHaveText([/Ask Nanci/, /Chargeback Shield/])
  })

  test("With several picks, Enter or a click on an option adds a chip, and on a picked option removes it. The list stays open after a pick made without typing", async ({ page }) => {
    await openStory(page, MULTIPLE)
    await page.locator("[data-slot=combobox-chip-input]").click()
    await option(page, "Florida").click()
    await expect(chips(page)).toHaveText(["California", "Texas", "Florida"])
    await expect(list(page)).toBeVisible()
    await option(page, "Texas").click()
    await expect(chips(page)).toHaveText(["California", "Florida"])
    await expect(list(page)).toBeVisible()
  })

  test("With several picks, a pick made from typed text closes the list, and the text clears", async ({ page }) => {
    await openStory(page, MULTIPLE)
    const input = page.locator("[data-slot=combobox-chip-input]")
    await input.click()
    await page.keyboard.type("Geo")
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("Enter")
    await expect(chips(page)).toHaveText(["California", "Texas", "Georgia"])
    await expect(list(page)).toHaveCount(0)
    await expect(input).toHaveValue("")
  })

  test("With several picks, Backspace in the empty field removes the last chip that can be removed, and skips a chip with no remove button", async ({ page }) => {
    await openStory(page, MULTIPLE)
    await page.locator("[data-slot=combobox-chip-input]").focus()
    await page.keyboard.press("Backspace")
    await expect(chips(page)).toHaveText(["California"])

    await openStory(page, RECORDS)
    await field(page).focus()
    await page.keyboard.press("Backspace")
    await expect(chips(page)).toHaveText([/Ask Nanci/])
    await page.keyboard.press("Backspace")
    await settle(page)
    await expect(chips(page), "the chip with no remove button stays").toHaveText([/Ask Nanci/])
  })

  test("The Left arrow moves focus to the chips, and Backspace on a focused chip removes it", async ({ page }) => {
    await openStory(page, MULTIPLE)
    await page.locator("[data-slot=combobox-chip-input]").focus()
    await page.keyboard.press("ArrowLeft")
    await expect(chips(page).last()).toBeFocused()
    await page.keyboard.press("ArrowLeft")
    await expect(chips(page).first()).toBeFocused()
    await page.keyboard.press("Backspace")
    await expect(chips(page)).toHaveText(["Texas"])
  })

  test("A clear button empties the pick, and focus stays in the field. The clear button takes the chevron's place while something is picked", async ({ page }) => {
    await openStory(page, WITH_CLEAR)
    await expect(chevron(page)).toBeHidden()
    await page.locator("[data-slot=combobox-clear]").click()
    await expect(field(page)).toHaveValue("")
    await expect(field(page)).toBeFocused()
    await expect(page.locator("[data-slot=combobox-clear]")).toBeHidden()
    await expect(chevron(page)).toBeVisible()
  })

  test("A combobox shown as a button opens its list with a search field inside, and focus moves into the search. Picking, or Escape, closes the list, and focus returns to the button", async ({ page }) => {
    await openStory(page, componentStory("Combobox", "with-trigger"))
    const button = page.locator("[data-slot=combobox-trigger]")
    await expect(button).toHaveText(/Florida/)
    await button.click()
    const search = page.getByPlaceholder("Search states")
    await expect(search).toBeFocused()
    await page.keyboard.type("ari")
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("Enter")
    await expect(list(page)).toHaveCount(0)
    await expect(button).toHaveText(/Arizona/)
    await expect(button).toBeFocused()

    await button.press("Enter")
    await expect(search).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(list(page)).toHaveCount(0)
    await expect(button).toBeFocused()
  })

  test("A screen reader hears the field as a combobox, expanded or collapsed, and hears each option, with a disabled option as unavailable", async ({ page }) => {
    await openStory(page, RECORDS)
    const products = page.getByRole("combobox", { name: "Products" })
    await expect(products).toHaveAttribute("aria-expanded", "false")
    await products.click()
    await expect(products).toHaveAttribute("aria-expanded", "true")
    await expect(record(page, "Merchant Portal")).toBeVisible()
    await expect(record(page, "Payout Insights")).toBeDisabled()
  })

  test("Tab still reaches a disabled combobox, and a screen reader hears it as unavailable, with its reason", async ({ page }) => {
    // Fixed from component-bugs.md C: Tab skipped it, so its reason was out of reach.
    await openStory(page, "tests-combobox--disabled-between-fields")
    const state = page.locator("#state")
    await page.locator("#before").focus()
    await page.keyboard.press("Tab")
    await expect(state).toBeFocused()
    await expect(state).toHaveAttribute("aria-disabled", "true")
    await expect(state).toHaveAccessibleDescription("Pick a country first.")
    await expect(state).toHaveValue("Texas")
    await page.keyboard.press("Tab")
    await expect(page.locator("#after"), "Tab moves on, past its chevron and clear button").toBeFocused()
    await page.keyboard.press("Shift+Tab")
    await expect(state, "and back").toBeFocused()

    await openStory(page, componentStory("Combobox", "disabled"))
    await page.keyboard.press("Tab")
    await expect(page.locator("#contact"), "the component's own story too").toBeFocused()
    await expect(page.locator("#contact")).toHaveAccessibleDescription("Pick a prospect first.")

    // A chips field too, disabled on Combobox (reported by Titan, 2026-12-02: it was left out of the Tab order).
    await openStory(page, "tests-combobox--disabled-chips-between-fields")
    const issues = page.locator("#issues")
    await page.locator("#before").focus()
    await page.keyboard.press("Tab")
    await expect(issues, "a chips field").toBeFocused()
    await expect(issues).toHaveAttribute("aria-disabled", "true")
    await expect(issues).toHaveAccessibleDescription("Closed cases cannot change.")
    for (const key of ["ArrowDown", "Enter", "Backspace"]) await page.keyboard.press(key)
    await page.keyboard.type("Ar")
    await page.locator("[data-slot=combobox-chips]").click({ force: true })
    await settle(page)
    await expect(list(page), "it does not open").toHaveCount(0)
    await expect(page.locator("[data-slot=combobox-chip]"), "and keeps its picks").toHaveCount(2)
    await page.keyboard.press("Tab")
    await expect(page.locator("#after")).toBeFocused()
  })

  test("A disabled combobox does not open, by a click, the Down or Up arrow, Enter, or typing, and its pick does not change", async ({ page }) => {
    await openStory(page, "tests-combobox--disabled-between-fields")
    const state = page.locator("#state")
    await state.click({ force: true })
    await page.locator("[data-slot=combobox-clear]").click({ force: true })
    await state.focus()
    for (const key of ["ArrowDown", "ArrowUp", "Enter", "Alt+ArrowDown", "Backspace", "Delete", "Escape"]) await page.keyboard.press(key)
    await page.keyboard.type("Ar")
    await settle(page)
    await expect(list(page)).toHaveCount(0)
    await expect(state).toHaveValue("Texas")
  })

  for (const theme of ["Light", "Dark"])
    test(`Disabled: the chips stand apart from the field, in ${theme}`, async ({ page }) => {
      // Fixed (owner, 2026-12-26): in Light a chip's gray was the disabled field's gray, so only its text showed.
      await openStory(page, "tests-combobox--disabled-chips-between-fields")
      await page.evaluate((dark) => document.documentElement.classList.toggle("dark", dark), theme === "Dark")
      await settle(page)
      /** The gray an element is drawn in, 0 to 255: its fill over the fills behind it. */
      const gray = (selector: string) =>
        page.locator(selector).first().evaluate((element) => {
          const canvas = document.createElement("canvas").getContext("2d")!
          const layers: string[] = []
          for (let e: Element | null = element; e; e = e.parentElement) layers.unshift(getComputedStyle(e).backgroundColor)
          for (const fill of layers) {
            canvas.fillStyle = fill
            canvas.fillRect(0, 0, 1, 1)
          }
          return canvas.getImageData(0, 0, 1, 1).data[1]
        })
      const step = Math.abs((await gray("[data-slot=combobox-chip]")) - (await gray("[data-slot=combobox-chips]")))
      expect(step, "steps of gray between a chip and its field").toBeGreaterThanOrEqual(8)
    })

  test("Disabled: the field dimmed, with its reason under it", async ({ page }) => {
    await openStory(page, "tests-combobox--disabled-between-fields")
    const look = (selector: string) =>
      page.locator(selector).evaluate((e) => [getComputedStyle(e).backgroundColor, getComputedStyle(e).cursor].join(" "))
    const off = await look("[data-slot=input-group]:has(#state)")
    const on = await look("[data-slot=input-group]:has(#before), [data-slot=input]#before")
    expect(off).not.toBe(on)
    expect(off).toContain("not-allowed")
    const label = await page.locator('label[for="state"]').evaluate((l) => getComputedStyle(l).opacity)
    expect(label, "the label dims with it").toBe("0.5")

    // A chips field takes the same look (reported by Titan, 2026-12-02: it kept the white fill of an enabled field).
    await openStory(page, "tests-combobox--disabled-chips-between-fields")
    const chips = await look("[data-slot=combobox-chips]")
    expect(chips, "a chips field looks like the disabled combobox above").toBe(off)
    const chipsLabel = await page.locator('label[for="issues"]').evaluate((l) => getComputedStyle(l).opacity)
    expect(chipsLabel, "its label dims too").toBe("0.5")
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
    test(`The list opens just under the field and is as wide as the field. When there is no room below, it opens above the field (the keyboard opens ${when} it)`, async ({ page }) => {
      await fakeVisualViewport(page)
      await openStory(page, LOW)
      if (when === "before") await openKeyboard(page, 400)
      await page.getByRole("combobox", { name: "State" }).click()
      await expect(page.locator("[data-slot=combobox-content]")).toBeVisible()
      if (when === "after") await openKeyboard(page, 400)
      await expect
        .poll(async () => {
          const box = await boxInView(page, "[data-slot=combobox-content]")
          return box.top >= 0 && box.bottom <= box.visible
        }, { message: "inside the part of the screen above the keyboard" })
        .toBe(true)
    })
  }
})

// Touch targets. Stories (components/ui/combobox): Default and Multiple.
const TOUCH_SENTENCE =
  "On a touch screen, the field and each option are at least 36 tall, and a chip's remove button takes taps on an area 40 wide and tall. With a mouse, the field and each option are 32."

test.describe("Layout and sizing, on a touch screen", () => {
  test.use(TOUCH)
  test(TOUCH_SENTENCE, async ({ page }) => {
    await openStory(page, componentStory("Combobox", "multiple"))
    expect(await isCoarse(page)).toBe(true)
    expect((await sizeOf(page.locator("[data-slot=combobox-chips]"))).height).toBe(36)
    expect(await tapAreaOf(page.locator("[data-slot=combobox-chip-remove]"))).toEqual({ width: 40, height: 40 })
    await openStory(page, componentStory("Combobox", "default"))
    const field = page.locator("[data-slot=input-group]").first()
    expect((await sizeOf(field)).height).toBe(36)
    await page.getByRole("combobox").first().tap()
    const options = page.getByRole("option")
    await expect(options.first()).toBeVisible()
    expect((await sizeOf(options.first())).height).toBeGreaterThanOrEqual(36)
  })
})

test.describe("Layout and sizing, with a mouse", () => {
  test.use(MOUSE)
  test(TOUCH_SENTENCE, async ({ page }) => {
    await openStory(page, componentStory("Combobox", "multiple"))
    expect((await sizeOf(page.locator("[data-slot=combobox-chips]"))).height).toBe(32)
    expect(await tapAreaOf(page.locator("[data-slot=combobox-chip-remove]"))).toEqual({ width: 24, height: 24 })
    await openStory(page, componentStory("Combobox", "default"))
    expect((await sizeOf(page.locator("[data-slot=input-group]"))).height, "the field").toBe(32)
    await page.getByRole("combobox").first().click()
    const options = page.getByRole("option")
    await expect(options.first()).toBeVisible()
    for (const option of await options.all()) expect((await sizeOf(option)).height, "an option").toBe(32)
  })
})

// The 10-row cap (tests/support/long-lists.ts). Stories: Tests/Long Lists.
const TEN_ROWS = "A list shows at most 10 options and scrolls the rest, and is never taller than the room on the screen."

for (const [input, device] of [
  ["with a mouse", { viewport: { width: 1280, height: 900 }, hasTouch: false, isMobile: false }],
  ["on a touch screen", { viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true }],
] as const) {
  test.describe(`Ten rows, ${input}`, () => {
    test.use(device)

    test(TEN_ROWS, async ({ page }) => {
      const coarse = device.hasTouch
      await openStory(page, LONG_LISTS)
      await page.getByRole("combobox", { name: "Long Combobox" }).click()
      await expect(page.locator("[data-slot=combobox-list]").first()).toBeVisible()
      const long = await heightOf(page, "[data-slot=combobox-list]", "[data-slot=combobox-list]")
      expect(long.height, "10 rows and the padding").toBe(tenRows(coarse))
      expect(long.scrolls, "the rest scroll").toBe(true)
      await page.keyboard.press("Escape")
      await expect(page.locator("[data-slot=combobox-list]")).toHaveCount(0)
      await page.getByRole("combobox", { name: "Short Combobox" }).click()
      await expect(page.locator("[data-slot=combobox-list]").first()).toBeVisible()
      const short = await heightOf(page, "[data-slot=combobox-list]", "[data-slot=combobox-list]")
      expect(short.height, "5 rows hug their content").toBeLessThan(tenRows(coarse))
      expect(short.scrolls).toBe(false)
    })
  })
}

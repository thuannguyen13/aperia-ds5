import type { Page } from "@playwright/test"
import { test, expect, openStory, componentStory, boxOf, settle, PHONE, windowOf } from "../support"
import { fakeVisualViewport, openKeyboard, boxInView } from "../support/keyboard"

// Sheet: docs/design-language/pages/components/sheet.md, Behavior. Each title is the page's sentence.
// Stories: Components/Containment/Sheet's Default (right), From Left and From Bottom, each opened by its button.
// Tests/Sheet (tests/behavior/stories/sheet.stories.tsx) has Footer With Action (open on load, Cancel and Reassign in a
// plain `SheetFooter`), Opened From App State (a View All button and a More Actions menu item open the sheet with no
// trigger), From Top (no component story opens a sheet from the top) and Tall From Top and Tall From Bottom (content
// taller than the 85% cap). Pattern Components/SheetForm's Add Contact and Refused Above Buttons check the form sheet,
// which lays out its own footer.
//
// Not tested yet (open for porting): the scrolling body; the long title and description; a widened sheet; first focus;
// Tab order; the screen reader's name; a sheet over a sheet.

const FOOTER = "tests-sheet--footer-with-action"
const FROM_STATE = "tests-sheet--opened-from-app-state"
const SHEET_FORM = "pattern-components-sheetform--add-contact"
const SHEET_FORM_REFUSED = "pattern-components-sheetform--refused-above-buttons"
const DEFAULT = componentStory("Sheet", "default")
const NESTED_FORM = "tests-sheet--nested-sheet-form"

const sheet = (page: Page) => page.locator("[data-slot=sheet-content]")
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true })

type Side = "right" | "left" | "bottom" | "top"
/** A short sheet from each edge, and how to open it: the component's stories, and a test-only one for the top. */
const SHORT: Record<Side, { id: string; open?: string }> = {
  right: { id: DEFAULT, open: "View Details" },
  left: { id: componentStory("Sheet", "from-left"), open: "Open Left Sheet" },
  bottom: { id: componentStory("Sheet", "from-bottom"), open: "Open Bottom Sheet" },
  top: { id: "tests-sheet--from-top" },
}
/** A sheet from the top or the bottom whose content is taller than its cap. */
const TALL = { top: "tests-sheet--tall-from-top", bottom: "tests-sheet--tall-from-bottom" }

/** Opens the story's sheet and returns its box once it has stopped moving. */
async function openSheet(page: Page, id: string, open?: string) {
  await openStory(page, id)
  if (open) await button(page, open).click()
  await expect(sheet(page)).toBeVisible()
  return boxOf(page, "[data-slot=sheet-content]")
}

/**
 * What the sheet holds against its height: the empty room left in its body under the last thing it holds (0 when the
 * sheet is as tall as its content), and whether the body scrolls.
 */
const content = (page: Page) =>
  sheet(page).evaluate((element) => {
    const body = element.querySelector<HTMLElement>("[data-slot=sheet-body]")!
    const last = body.lastElementChild!.getBoundingClientRect().bottom
    const end = body.getBoundingClientRect().bottom - parseFloat(getComputedStyle(body).paddingBottom)
    return { room: Math.round(end - last), scrolls: body.scrollHeight > body.clientHeight }
  })

/** A tablet and a desktop window: the tablet width is the sheet's `sm`, 640. */
const WIDE = [
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
]
/** The margin a floating sheet keeps to every edge of the screen it faces. */
const MARGIN = 16

/** The footer's top edge and the header's bottom edge: width and color. */
const dividers = (page: Page) =>
  page.evaluate(() => {
    const footer = getComputedStyle(document.querySelector("[data-slot=sheet-footer]")!)
    const header = getComputedStyle(document.querySelector("[data-slot=sheet-header]")!)
    return {
      footer: { width: footer.borderTopWidth, color: footer.borderTopColor, style: footer.borderTopStyle },
      header: { width: header.borderBottomWidth, color: header.borderBottomColor, style: header.borderBottomStyle },
    }
  })

test.describe("Layout and sizing", () => {
  test.describe("on a phone, from every edge", () => {
    test.use(PHONE)

    for (const side of Object.keys(SHORT) as Side[]) {
      test(`On a phone, a sheet from any edge fills the screen (${side})`, async ({ page }) => {
        const { width, height } = page.viewportSize()!
        const box = await openSheet(page, SHORT[side].id, SHORT[side].open)
        expect(box).toMatchObject({ x: 0, y: 0, width, height })
      })
    }
  })

  for (const window of WIDE) {
    test.describe(`from the tablet width up, at ${window.width} wide`, () => {
      test.use(windowOf(window.width, window.height))
      const { width: W, height: H } = window

      for (const side of ["left", "right"] as const) {
        test(`From the tablet width up, a sheet from the left or right is 576 wide and as tall as the screen less its margin, however little it holds (${side}, ${W} wide)`, async ({ page }) => {
          const box = await openSheet(page, SHORT[side].id, SHORT[side].open)
          expect(box.width, "576 wide").toBe(576)
          expect({ top: box.y, bottom: H - box.bottom }, "as tall as the screen less its margin").toEqual({ top: MARGIN, bottom: MARGIN })
          expect(side === "left" ? box.x : W - box.right, `a margin to the ${side} edge`).toBe(MARGIN)
          const held = await content(page)
          expect(held.scrolls, "it holds little").toBe(false)
          expect(held.room, "however little it holds, it keeps its height").toBeGreaterThan(H / 2)
        })
      }

      for (const side of ["top", "bottom"] as const) {
        test(`From the tablet width up, a sheet from the top or bottom spans the screen's width less its margin and is as tall as its content (${side}, ${W} wide)`, async ({ page }) => {
          const box = await openSheet(page, SHORT[side].id, SHORT[side].open)
          expect({ left: box.x, right: W - box.right }, "the screen's width less its margin").toEqual({ left: MARGIN, right: MARGIN })
          expect(side === "top" ? box.y : H - box.bottom, `a margin to the ${side} edge`).toBe(MARGIN)
          const held = await content(page)
          expect(held.scrolls, "the content fits").toBe(false)
          expect(held.room, "as tall as its content, with no empty room under it").toBe(0)
          expect(box.height, "under the cap").toBeLessThan(H * 0.85)
        })

        test(`From the tablet width up, a sheet from the top or bottom is no taller than 85% of the screen's height, with content taller than that (${side}, ${W} wide)`, async ({ page }) => {
          const box = await openSheet(page, TALL[side])
          expect(Math.abs(box.height - H * 0.85), `85% of ${H} is ${H * 0.85}`).toBeLessThanOrEqual(1)
          expect({ left: box.x, right: W - box.right }, "the screen's width less its margin").toEqual({ left: MARGIN, right: MARGIN })
          expect(side === "top" ? box.y : H - box.bottom, `a margin to the ${side} edge`).toBe(MARGIN)
          expect((await content(page)).scrolls, "the content past the cap scrolls in the body").toBe(true)
        })
      }
    })
  }

  test("The footer's buttons sit in a row at its end, under a divider like the header's", async ({ page }) => {
    await openStory(page, FOOTER)
    await expect(sheet(page)).toBeVisible()
    const footer = await boxOf(page, "[data-slot=sheet-footer]")
    const cancel = (await button(page, "Cancel").boundingBox())!
    const action = (await button(page, "Reassign").boundingBox())!
    expect(Math.round(cancel.y), "one row").toBe(Math.round(action.y))
    expect(cancel.x + cancel.width, "Cancel before the action").toBeLessThanOrEqual(action.x)
    expect(Math.round(footer.right - (action.x + action.width)), "the action ends at the footer's padding").toBe(16)
    const { footer: top, header: bottom } = await dividers(page)
    expect(top, "the footer's divider is the header's").toEqual(bottom)
    expect(parseFloat(top.width), "a divider shows").toBeGreaterThan(0)
  })

  test.describe("on a phone", () => {
    test.use(PHONE)

    test("On a phone, the footer's buttons stack, with the action on top", async ({ page }) => {
      await openStory(page, FOOTER)
      await expect(sheet(page)).toBeVisible()
      await settle(page)
      const footer = await boxOf(page, "[data-slot=sheet-footer]")
      const cancel = (await button(page, "Cancel").boundingBox())!
      const action = (await button(page, "Reassign").boundingBox())!
      expect(action.y + action.height, "the action is on top").toBeLessThanOrEqual(cancel.y)
      expect(Math.round(action.width), "both span the footer").toBe(footer.width - 32)
      expect(Math.round(cancel.width)).toBe(footer.width - 32)
    })

    // SheetForm lays its own footer out (a row that wraps a Delete above the buttons), so the default must not
    // change it.
    test("On a phone, a form sheet keeps Cancel and its save on one row", async ({ page }) => {
      await openStory(page, SHEET_FORM)
      await expect(sheet(page)).toBeVisible()
      await settle(page)
      const cancel = (await button(page, "Cancel").boundingBox())!
      const save = (await page.locator("[data-slot=sheet-footer] button[type=submit]").boundingBox())!
      expect(Math.round(cancel.y)).toBe(Math.round(save.y))
      expect(cancel.x + cancel.width).toBeLessThanOrEqual(save.x)
    })
  })

  test("A form sheet's footer has one divider, which moves above a refusal that no field shows", async ({ page }) => {
    await openStory(page, SHEET_FORM_REFUSED)
    await expect(sheet(page)).toBeVisible()
    const before = await dividers(page)
    expect(parseFloat(before.footer.width), "a divider above the buttons").toBeGreaterThan(0)
    await button(page, "Save Changes").click()
    const refusal = page.locator("[data-slot=sheet-content] [data-slot=field-error]")
    await expect(refusal).toBeVisible({ timeout: 5_000 })
    const after = await page.evaluate(() => ({
      refusal: getComputedStyle(document.querySelector("[data-slot=sheet-content] [data-slot=field-error]")!).borderTopWidth,
      footer: getComputedStyle(document.querySelector("[data-slot=sheet-footer]")!).borderTopWidth,
    }))
    expect(parseFloat(after.refusal), "the divider sits above the refusal").toBeGreaterThan(0)
    expect(after.footer, "and not again between the refusal and the buttons").toBe("0px")
  })
})

// A plain Sheet holding the app's form component, whose root is a SheetForm: the form sat in the sheet's padded,
// scrolling body, so its fields took 16px twice and its footer scrolled away with them (Sales Portal, 0.4.2).
test(`A form in a sheet, even one the app writes as its own component, takes the sheet's padding once, and its footer stays at the bottom while its fields scroll.`, async ({ page }) => {
  await openStory(page, NESTED_FORM)
  await expect(sheet(page)).toBeVisible()
  await settle(page)
  const content = await boxOf(page, "[data-slot=sheet-content]")
  const field = (await page.getByLabel("Line 1", { exact: true }).boundingBox())!
  expect(Math.round(field.x - content.x), "the fields sit 16 from the sheet's edge, once").toBe(16)
  const footer = page.locator("[data-slot=sheet-footer]")
  const before = (await footer.boundingBox())!
  expect(Math.abs(before.y + before.height - (content.y + content.height)), "the footer ends at the sheet's bottom").toBeLessThanOrEqual(1)
  await page.getByLabel("Line 30", { exact: true }).scrollIntoViewIfNeeded()
  const after = (await footer.boundingBox())!
  expect(Math.round(after.y), "the footer stays put while the fields scroll").toBe(Math.round(before.y))
})

test.describe("Interaction", () => {
  test("When a sheet that was opened from its trigger button closes, focus returns to that button", async ({ page }) => {
    await openStory(page, DEFAULT)
    await button(page, "View Details").click()
    await expect(sheet(page)).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(sheet(page)).toHaveCount(0)
    await expect(button(page, "View Details")).toBeFocused()
  })

  const WAYS = {
    Escape: (page: Page) => page.keyboard.press("Escape"),
    "the ×": (page: Page) => page.locator("[data-slot=sheet-content] > [data-slot=sheet-close]").click(),
    "a click outside": (page: Page) => page.mouse.click(5, 5),
    Close: (page: Page) => page.locator("[data-slot=sheet-footer]").getByRole("button", { name: "Close" }).click(),
  }

  for (const [way, close] of Object.entries(WAYS)) {
    test(`A sheet the app opens from its own state gives focus back to the button that opened it (${way})`, async ({ page }) => {
      await openStory(page, FROM_STATE)
      await button(page, "View All").click()
      await expect(sheet(page)).toBeVisible()
      await settle(page)
      await close(page)
      await expect(sheet(page)).toHaveCount(0)
      await expect(button(page, "View All")).toBeFocused()
    })
  }

  test("A sheet opened from a menu item gives focus back to the menu's button", async ({ page }) => {
    await openStory(page, FROM_STATE)
    await button(page, "More Actions").click()
    await page.getByRole("menuitem", { name: "View Notes" }).click()
    await expect(sheet(page)).toBeVisible()
    await settle(page)
    await expect(sheet(page).locator(":focus"), "focus is in the sheet").toHaveCount(1)
    await page.keyboard.press("Escape")
    await expect(sheet(page)).toHaveCount(0)
    await expect(button(page, "More Actions")).toBeFocused()
  })

  test("A sheet opened from the keyboard gives focus back to the button that opened it", async ({ page }) => {
    await openStory(page, FROM_STATE)
    await button(page, "View All").focus()
    await page.keyboard.press("Enter")
    await expect(sheet(page)).toBeVisible()
    await settle(page)
    await page.keyboard.press("Escape")
    await expect(sheet(page)).toHaveCount(0)
    await expect(button(page, "View All")).toBeFocused()
  })
})

test.describe("Stacked sheets", () => {
  test.use(windowOf(1280, 800))
  const STACKED = "tests-sheet--stacked"
  const byId = (page: Page, id: string) => page.getByTestId(id)
  /** The sheet's push: its `translate` and `scale` once the transition has ended. */
  async function pushOf(page: Page, id: string) {
    await settle(page)
    return byId(page, id).evaluate((element) => {
      const style = getComputedStyle(element)
      return { translate: style.translate, scale: style.scale, stacked: element.hasAttribute("data-stacked") }
    })
  }
  const STILL = { translate: "none", scale: "none", stacked: false }

  test("From the tablet width up, a sheet from the left or right that has another sheet open over it moves 16 away from its edge and shrinks a little", async ({
    page,
  }) => {
    await openStory(page, STACKED)
    expect(await pushOf(page, "first")).toEqual(STILL)
    await button(page, "Open Second Sheet").click()
    await expect(byId(page, "second")).toBeVisible()
    expect(await pushOf(page, "first")).toEqual({ translate: "-16px", scale: "0.98", stacked: true })
    expect((await pushOf(page, "second")).stacked).toBe(false)

    await openStory(page, "tests-sheet--stacked-from-left")
    await button(page, "Open Second Sheet").click()
    await expect(byId(page, "second")).toBeVisible()
    expect(await pushOf(page, "first")).toEqual({ translate: "16px", scale: "0.98", stacked: true })
  })

  test("It returns when that sheet closes", async ({ page }) => {
    await openStory(page, STACKED)
    await button(page, "Open Second Sheet").click()
    await expect(byId(page, "second")).toBeVisible()
    await button(page, "Close Second Sheet").click()
    await expect(byId(page, "second")).toHaveCount(0)
    expect(await pushOf(page, "first")).toEqual(STILL)
  })

  test("Each sheet under the top one is pushed back once, by the same amount", async ({ page }) => {
    await openStory(page, STACKED)
    await button(page, "Open Second Sheet").click()
    await button(page, "Open Third Sheet").click()
    await expect(byId(page, "third")).toBeVisible()
    const pushed = { translate: "-16px", scale: "0.98", stacked: true }
    expect(await pushOf(page, "first")).toEqual(pushed)
    expect(await pushOf(page, "second")).toEqual(pushed)
    expect((await pushOf(page, "third")).stacked).toBe(false)
  })

  test("A sheet from the top or bottom stays in place", async ({ page }) => {
    await openStory(page, "tests-sheet--stacked-from-bottom")
    await button(page, "Open Second Sheet").click()
    await expect(byId(page, "second")).toBeVisible()
    const first = await pushOf(page, "first")
    expect(first.stacked).toBe(true)
    expect({ translate: first.translate, scale: first.scale }).toEqual({ translate: "none", scale: "none" })
  })

  test("With reduced motion, the sheet underneath stays in place", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    await openStory(page, STACKED)
    await button(page, "Open Second Sheet").click()
    await expect(byId(page, "second")).toBeVisible()
    const first = await pushOf(page, "first")
    expect(first.stacked).toBe(true)
    expect({ translate: first.translate, scale: first.scale }).toEqual({ translate: "none", scale: "none" })
  })

  test.describe("a phone", () => {
    test.use(PHONE)
    test("On a phone, the sheet underneath stays in place, covered by the one on top", async ({ page }) => {
      await openStory(page, STACKED)
      await button(page, "Open Second Sheet").click()
      await expect(byId(page, "second")).toBeVisible()
      const first = await pushOf(page, "first")
      expect({ translate: first.translate, scale: first.scale }).toEqual({ translate: "none", scale: "none" })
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

    for (const side of ["side", "bottom"] as const) {
      test(`When a software keyboard opens over the page, the sheet's bottom edge rises to the keyboard's top, and the field being typed in scrolls into view (from the ${side})`, async ({ page }) => {
        await fakeVisualViewport(page)
        await openStory(page, `tests-software-keyboard--${side}-sheet-with-form`)
        await page.getByLabel("Email").focus()
        await openKeyboard(page, keyboard)
        await settle(page)
        const panel = await boxInView(page, "[data-slot=sheet-content]")
        expect(panel.top, "below the top of the screen").toBeGreaterThanOrEqual(0)
        expect(panel.bottom, "above the keyboard").toBeLessThanOrEqual(panel.visible + 0.5)
        expect(panel.bottom, "no further from the keyboard than its margin").toBeGreaterThanOrEqual(panel.visible - 16.5)
        await expect(page.getByRole("button", { name: "Save" }), "the footer shows").toBeInViewport()
        // Once the panel has eased to its new size.
        await expect
          .poll(async () => {
            const field = await boxInView(page, "#email")
            const body = await boxInView(page, "[data-slot=sheet-body]")
            return field.top >= body.top && field.bottom <= body.bottom
          }, { message: "the field shows in full in the panel's body" })
          .toBe(true)
      })
    }
  })
}

// Sheet, Behavior: a SheetAction sits on the title's line just before the ×, as tall as the ×; a long title ends in "…"
// before it, and the description stays under the title.
const ACTION = "tests-sheet--header-action"
for (const [input, use] of [["a desktop", { viewport: { width: 1280, height: 800 } }], ["a phone", PHONE]] as const)
  test.describe(`a header action, on ${input}`, () => {
    test.use(use)
    test("A view action sits on the title's line just before the ×, as tall as the ×, and a long title ends before it", async ({ page }) => {
      await openStory(page, ACTION)
      const dialog = page.getByRole("dialog")
      const action = await boxOf(page, "[role=dialog] [data-slot=sheet-action] button")
      const close = await boxOf(page, "[role=dialog] > [data-slot=sheet-close]")
      const title = await boxOf(page, "[role=dialog] [data-slot=sheet-title]")
      const header = await boxOf(page, "[role=dialog] [data-slot=sheet-header]")
      expect(Math.abs(action.height - close.height)).toBeLessThanOrEqual(1)
      expect(Math.abs(action.y + action.height / 2 - (close.y + close.height / 2))).toBeLessThanOrEqual(1)
      expect(close.x - (action.x + action.width)).toBeGreaterThanOrEqual(4)
      expect(close.x - (action.x + action.width)).toBeLessThanOrEqual(12)
      expect(title.x + title.width).toBeLessThanOrEqual(action.x)
      expect(await dialog.locator("[data-slot=sheet-title]").evaluate((t) => t.scrollWidth > t.clientWidth)).toBe(true)
      const description = await boxOf(page, "[role=dialog] [data-slot=sheet-description]")
      expect(Math.abs(description.x - title.x)).toBeLessThanOrEqual(1)
      expect(description.y).toBeGreaterThanOrEqual(title.y + title.height - 1)
      expect(header.y + header.height).toBeGreaterThan(description.y + description.height)
    })
  })

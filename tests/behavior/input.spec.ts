import { test, expect, openStory, TOUCH, MOUSE, isCoarse, sizeOf } from "../support"

// Input: docs/design-language/pages/components/input.md, Behavior. Each title is the page's sentence.
// Stories (components/ui/input): Default.
//
// Not tested yet (open for porting): every other Behavior sentence.
const DEFAULT = "components-text-inputs-input--default"
const SENTENCE = "On a touch screen, an input is 36 tall. With a mouse, it is 32."

test.describe("Layout and sizing, on a touch screen", () => {
  test.use(TOUCH)
  test(SENTENCE, async ({ page }) => {
    await openStory(page, DEFAULT)
    expect(await isCoarse(page)).toBe(true)
    expect((await sizeOf(page.locator("[data-slot=input]"))).height).toBe(36)
  })
})

test.describe("Layout and sizing, with a mouse", () => {
  test.use(MOUSE)
  test(SENTENCE, async ({ page }) => {
    await openStory(page, DEFAULT)
    expect((await sizeOf(page.locator("[data-slot=input]"))).height).toBe(32)
  })
})

// A text field's font size follows the input type, not the width: 16 on a touch screen, where a phone or an iPad zooms
// the page on focus into anything smaller, and 14 with a mouse at every width. Stories: every text-entry field the
// library ships.
const FONT_SENTENCE =
  "Its text is 16 on a touch screen, so a phone or a tablet does not zoom when it takes focus, and 14 with a mouse at every width."
const FIELDS: Array<[string, string, string]> = [
  ["an input", "components-text-inputs-input--default", "[data-slot=input]"],
  ["a textarea", "components-text-inputs-textarea--default", "[data-slot=textarea]"],
  ["an input group's input", "components-text-inputs-input-group--with-trailing-button", "[data-slot=input-group-control]"],
  ["a combobox's input", "components-selection-combobox--default", "[data-slot=input-group-control]"],
  ["a combobox's chips input", "components-selection-combobox--multiple", "[data-slot=combobox-chip-input]"],
  ["Command's search", "components-navigation-command--default", "[data-slot=command-input]"],
]
// Input OTP's own hidden input, which takes the code, is drawn by the input-otp package at a size above 16, so it never
// zooms; its slots show the code at 14.
const OTP: [string, string, string] = ["Input OTP's input", "components-text-inputs-input-otp--default", "[data-slot=input-otp]"]
const fontOf = (page: import("@playwright/test").Page, selector: string) =>
  page.locator(selector).first().evaluate((field) => {
    ;(field as HTMLElement).focus()
    return {
      text: parseFloat(getComputedStyle(field).fontSize),
      placeholder: parseFloat(getComputedStyle(field, "::placeholder").fontSize),
    }
  })

test.describe("Text size, on a touch screen", () => {
  test.use(TOUCH)
  test(FONT_SENTENCE, async ({ page }) => {
    for (const [name, story, selector] of [...FIELDS, OTP]) {
      await openStory(page, story)
      expect(await isCoarse(page)).toBe(true)
      const font = await fontOf(page, selector)
      expect(font.text, `${name}: its text`).toBeGreaterThanOrEqual(16)
      expect(font.placeholder, `${name}: its placeholder`).toBeGreaterThanOrEqual(16)
    }
  })
})

for (const width of [390, 1280]) {
  test.describe(`Text size, with a mouse ${width} wide`, () => {
    test.use({ ...MOUSE, viewport: { width, height: 900 } })
    test(FONT_SENTENCE, async ({ page }) => {
      for (const [name, story, selector] of FIELDS) {
        await openStory(page, story)
        const font = await fontOf(page, selector)
        expect(font.text, `${name}: its text`).toBe(14)
        expect(font.placeholder, `${name}: its placeholder`).toBe(14)
      }
    })
  })
}

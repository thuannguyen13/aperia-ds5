import type { Page } from "@playwright/test"
import { test, expect, openStory, settle, boxOf, PHONE } from "../support"

// Field: site/content/components/field.md#behavior. Each title is the page's sentence.
// Stories: Tests/Field Described (a field around each control the library ships, with help text and an error), Error
// Appears, Disabled (fields disabled through their control), Disabled Empty (each field disabled with no pick), Long Labels (a checkbox, a radio button and a switch
// beside a label that wraps).
//
// Not tested yet (open for porting): the field's width and wrapping, the responsive orientation, selecting a label,
// the States table's invalid look, and the error list. This spec starts with the fixes of component-bugs.md B: help
// text and errors tied to the control, the label dimmed by a disabled control, and a choice lined up with the first
// line of a long label.

const DESCRIBED = "tests-field--described"
const DISABLED = "tests-field--disabled"
const DISABLED_EMPTY = "tests-field--disabled-empty"
const LONG = "tests-field--long-labels"
const INVALID = "tests-field--invalid"

const label = (page: Page, forId: string) => page.locator(`label[for="${forId}"]`)
const opacity = (page: Page, forId: string) => label(page, forId).evaluate((l) => getComputedStyle(l).opacity)

/** The vertical middle of a control, and of its label's first line of text. */
async function middles(page: Page, controlId: string) {
  const control = await boxOf(page, `#${controlId}`)
  const line = await label(page, controlId).evaluate((element) => {
    const range = document.createRange()
    range.selectNodeContents(element)
    const first = [...range.getClientRects()].filter((r) => r.width > 0).sort((a, b) => a.top - b.top)[0]
    return { middle: first.top + first.height / 2, lines: new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size }
  })
  return { control: control.y + control.height / 2, line: line.middle, lines: line.lines }
}

test.describe("Interaction", () => {
  const controls: Array<[string, string]> = [
    ["an input", "input"],
    ["a textarea", "textarea"],
    ["a select", "select"],
    ["a combobox", "combobox"],
    ["a date picker", "date"],
  ]
  for (const [kind, id] of controls) {
    const name = id[0].toUpperCase() + id.slice(1)
    test(`A screen reader reads the help text and the error with ${kind}, help text first`, async ({ page }) => {
      // Fixed from component-bugs.md B: help text and errors were read only when the app wired aria-describedby.
      await openStory(page, DESCRIBED)
      await expect(page.locator(`#${id}`)).toHaveAccessibleDescription(`${name} help. ${name} error.`)
    })
  }

  test("A screen reader reads a checkbox's and a switch's help text and error with it", async ({ page }) => {
    await openStory(page, DESCRIBED)
    await expect(page.locator("#checkbox")).toHaveAccessibleDescription("Checkbox help. Checkbox error.")
    await expect(page.locator("#switch")).toHaveAccessibleDescription("Switch help. Switch error.")
  })

  test("A screen reader reads a radio group's help text with the group, and an option's own help text with the option", async ({ page }) => {
    await openStory(page, DESCRIBED)
    await expect(page.locator("#radios")).toHaveAccessibleDescription("Radios help. Radios error.")
    await expect(page.locator("#email")).toHaveAccessibleDescription("Email help.")
    await expect(page.locator("#phone"), "an option with no help text of its own").toHaveAccessibleDescription("")
  })

  test("A screen reader reads a field set's help text with the group, not again with each control in it", async ({ page }) => {
    await openStory(page, DESCRIBED)
    await expect(page.locator("#fieldset")).toHaveAccessibleDescription("Contact help.")
    await expect(page.locator("#set-radios")).toHaveAccessibleDescription("")
    await expect(page.locator("#set-email")).toHaveAccessibleDescription("")
  })

  test("A control's own aria-describedby is kept, before the field's help text and error", async ({ page }) => {
    await openStory(page, DESCRIBED)
    await expect(page.locator("#own")).toHaveAccessibleDescription("Own note. Own help. Own error.")
  })

  test("A field that wires its line itself reads it once", async ({ page }) => {
    // Money Field puts its line's id in the input's aria-describedby itself, as apps did before the fix.
    await openStory(page, DESCRIBED)
    await expect(page.locator("#money")).toHaveAccessibleDescription("Money help. Money error.")
  })

  test("An error that appears is read with the control, and one that goes is no longer", async ({ page }) => {
    await openStory(page, "tests-field--error-appears")
    const name = page.locator("#name")
    await expect(name).toHaveAccessibleDescription("Name help.")
    await page.getByRole("button", { name: "Check" }).click()
    await expect(name).toHaveAccessibleDescription("Name help. Enter a name.")
    await page.getByRole("button", { name: "Clear" }).click()
    await expect(name).toHaveAccessibleDescription("Name help.")
  })

  test("The search inside a combobox's list is not described by the field around the combobox", async ({ page }) => {
    await openStory(page, DESCRIBED)
    await page.locator("#combobox").click()
    await expect(page.getByRole("listbox")).toBeVisible()
    await expect(page.locator("#combobox")).toHaveAccessibleDescription("Combobox help. Combobox error.")
  })
})

test.describe("States and feedback", () => {
  for (const id of ["off", "select-off", "check-off", "date-off"]) {
    test(`Disabled: the label dims with its control (${id})`, async ({ page }) => {
      // Fixed from component-bugs.md B: the label dimmed only when the app marked the field data-disabled.
      await openStory(page, DISABLED)
      expect(await opacity(page, id)).toBe("0.5")
    })
  }

  test("A disabled button beside a control that can be used leaves the label as it is", async ({ page }) => {
    await openStory(page, DISABLED)
    expect(await opacity(page, "button-off")).toBe("1")
    expect(await opacity(page, "on")).toBe("1")
  })

  test("A field the app marks disabled still dims its label", async ({ page }) => {
    await openStory(page, DISABLED)
    expect(await opacity(page, "marked")).toBe("0.5")
  })
})

test.describe("Layout and sizing", () => {
  for (const id of ["check-long", "radio-long", "switch-long"]) {
    test(`A choice beside a long label lines up with the label's first line (${id})`, async ({ page }) => {
      // Fixed from component-bugs.md B: the choice sat halfway down the wrapped label unless it was in a FieldContent.
      await openStory(page, LONG)
      const m = await middles(page, id)
      expect(m.lines, "the label wraps").toBeGreaterThan(2)
      expect(Math.abs(m.control - m.line)).toBeLessThanOrEqual(1.5)
    })
  }

  for (const id of ["check-short", "switch-short", "check-content"]) {
    test(`A choice beside a one-line label, or a label with help text, stays lined up with it (${id})`, async ({ page }) => {
      await openStory(page, LONG)
      const m = await middles(page, id)
      expect(Math.abs(m.control - m.line)).toBeLessThanOrEqual(1.5)
    })
  }

  test("A label beside a text control stays centered on it", async ({ page }) => {
    await openStory(page, LONG)
    const input = await boxOf(page, "#text-beside")
    const text = await boxOf(page, 'label[for="text-beside"]')
    expect(Math.abs(input.y + input.height / 2 - (text.y + text.height / 2))).toBeLessThanOrEqual(1)
  })

  test.describe("on a touch screen", () => {
    test.use(PHONE)

    for (const id of ["check-long", "radio-long", "switch-long", "check-short", "switch-short"]) {
      test(`A choice lines up with its label's first line, and the row is at least 36 tall with the label filling it (${id})`, async ({ page }) => {
        await openStory(page, LONG)
        const m = await middles(page, id)
        expect(Math.abs(m.control - m.line)).toBeLessThanOrEqual(1.5)
        const row = await label(page, id).evaluate((l) => {
          const field = l.closest("[data-slot=field]")!.getBoundingClientRect()
          const own = l.getBoundingClientRect()
          return { row: Math.round(field.height), label: Math.round(own.height) }
        })
        expect(row.row).toBeGreaterThanOrEqual(36)
        expect(row.label, "the label fills the row, one tap target").toBe(row.row)
      })
    }

    test("A choice beside a one-line label is centered in its 36 row", async ({ page }) => {
      await openStory(page, LONG)
      const control = await boxOf(page, "#check-short")
      const row = await label(page, "check-short").evaluate((l) => {
        const r = l.closest("[data-slot=field]")!.getBoundingClientRect()
        return { y: r.y, height: r.height }
      })
      expect(Math.abs(control.y + control.height / 2 - (row.y + row.height / 2))).toBeLessThanOrEqual(1.5)
    })
  })
})

/**
 * How strongly each text, placeholder and icon of a field is drawn, by its name: its color's alpha times its opacity and
 * its ancestors'.
 */
const strengths = (page: Page, testId: string) =>
  page.getByTestId(testId).evaluateAll((fields) => {
    const shown = (element: Element) => element.getClientRects().length > 0
    const alpha = (color: string) => Number(color.match(/(?:\/|rgba\((?:[^,]+,){3})\s*([\d.]+)\)$/)?.[1] ?? 1)
    const faded = (element: Element) => {
      let total = 1
      for (let e: Element | null = element; e; e = e.parentElement) total *= Number(getComputedStyle(e).opacity)
      return total
    }
    return fields.flatMap((field) => {
      const box = field.closest("[data-slot=input-group]") ?? field
      return [box, ...box.querySelectorAll("*")].filter(shown).flatMap((element) => {
        const name = field.getAttribute("aria-label") ?? field.getAttribute("data-slot")
        const hint = element.getAttribute("placeholder")
        const text = [...element.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim())
        const part = hint ? "placeholder" : element.tagName === "svg" ? "icon" : text ? element.textContent : null
        if (!part) return []
        const color = getComputedStyle(element, hint ? "::placeholder" : null).color
        return [{ part: `${name}: ${part}`, strength: Number((alpha(color) * faded(element)).toFixed(2)) }]
      })
    })
  })

test.describe("States", () => {
  for (const theme of ["Light", "Dark"])
    test(`Disabled: every text, placeholder and icon in a field dims, in ${theme}`, async ({ page }) => {
      // Fixed in the review of 0.5.0-beta.4: a Select's and a Date Picker's placeholder and icon, and a Combobox's chips,
      // set a color of their own, so the field's dimmed text did not reach them.
      await openStory(page, DISABLED_EMPTY)
      await page.evaluate((dark) => document.documentElement.classList.toggle("dark", dark), theme === "Dark")
      await settle(page)
      const parts = await strengths(page, "off")
      expect(parts.length, "the story shows every part").toBeGreaterThanOrEqual(9)
      expect(parts.filter((p) => p.strength > 0.7), "parts at more than 70%").toEqual([])
      for (const { part, strength } of await strengths(page, "on"))
        expect(strength, `${part}, in an enabled field`).toBe(1)
    })

  test("Invalid: the control's border in red, with the error under the control. The label and the help text stay neutral", async ({ page }) => {
    // Owner, 2026-12-02: red marks only what is in error (Color, "Keep each color for what it marks"), so a field in error
    // no longer turns its label red.
    await openStory(page, INVALID)
    const color = (selector: string) => page.locator(selector).evaluate((e) => getComputedStyle(e).color)
    const plain = await color('label[for="ok"]')
    expect(await color('label[for="bad"]'), "the label of a field in error").toBe(plain)
    expect(await color('label[for="agree"]'), "the label of a checkbox in error").toBe(plain)
    const help = await color("[data-slot=field-description]:text('Plain help.')")
    expect(await color("[data-slot=field-description]:text('Bad help.')"), "its help text").toBe(help)
    const error = await color("[data-slot=field-error]")
    expect(error, "the error is red").not.toBe(plain)
    const ring = (selector: string) => page.locator(selector).evaluate((e) => getComputedStyle(e).boxShadow)
    expect(await ring("#bad"), "the control's border is red").not.toBe(await ring("#ok"))
  })
})

import { test, expect, openStory } from "../support"

// Reason Tooltip (docs/design-language/pages/foundations/disabled-with-a-reason.md): its trigger fills a row it wraps
// and hugs a single control it wraps. Tests/Reason Tooltip's Around A Control: a horizontal Field with no tooltip
// (plain), one with a ReasonTooltip around its Checkbox alone (box), and a ReasonTooltip around a whole row (row).

test.describe("A reason around a control", () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test("Around a single control in a horizontal Field, the reason hugs the control, so the label stays beside the box", async ({
    page,
  }) => {
    await openStory(page, "tests-reason-tooltip--around-a-control")
    const labelX = (key: string) =>
      page
        .locator(`[data-case=${key}] [data-slot=field-label]`)
        .evaluate((e) => Math.round(e.getBoundingClientRect().left))
    expect(await labelX("box")).toBe(await labelX("plain"))
  })

  test("Around a whole row, the reason fills the row", async ({ page }) => {
    await openStory(page, "tests-reason-tooltip--around-a-control")
    const widths = await page.locator("[data-case=row]").evaluate((row) => ({
      row: Math.round(row.getBoundingClientRect().width),
      trigger: Math.round(row.firstElementChild!.getBoundingClientRect().width),
    }))
    expect(widths.trigger).toBe(widths.row)
  })
})

// Reported by Titan (2026-12-04): in 0.4.2 the reason's wrapper filled the row, so a disabled button in a row of buttons
// sat at the row's start, away from the others.
test.describe("A reason in a row of buttons", () => {
  const boxes = (page: import("@playwright/test").Page, id: string) =>
    page.locator(`#${id}`).evaluate((root) =>
      ["Edit Case", "Open in VisionWeb"].map((name) => {
        const button = [...root.querySelectorAll("button")].find(
          (each) => each.textContent!.trim() === name
        )!
        const box = button.getBoundingClientRect()
        return {
          left: Math.round(box.left),
          right: Math.round(box.right),
          width: Math.round(box.width),
        }
      })
    )

  test("A disabled button with its reason keeps its place in a row of buttons, 8px before the next, in a sheet's footer and a page header's actions", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await openStory(page, "tests-reason-tooltip--in-a-row-of-buttons")
    for (const id of ["footer", "header"]) {
      const [edit, open] = await boxes(page, id)
      expect(open.left - edit.right, `${id}: 8px between them`).toBe(8)
    }
  })

  test("On a phone, where a sheet's footer stacks, the disabled button takes the full width as its neighbor does", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 800 })
    await openStory(page, "tests-reason-tooltip--in-a-row-of-buttons")
    const [edit, open] = await boxes(page, "footer")
    expect(edit.width, "the same width as the button beside it").toBe(
      open.width
    )
  })
})

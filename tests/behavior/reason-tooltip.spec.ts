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

import type { Locator, Page } from "@playwright/test"
import { test, expect, openStory, componentStory, settle, MOUSE, PHONE } from "../support"

// Group labels: site/content/foundations/typography.md, Choosing a size and weight. A label over a group of choices looks the same in
// every component that draws one: Dropdown Menu, Select, Command, and Sort's phone sheet.
const SENTENCE = "A label over a group of choices is 12px, regular, in the muted color, in every menu, list, and sheet"

const look = (label: Locator) =>
  label.first().evaluate((element) => {
    const style = getComputedStyle(element)
    return { size: style.fontSize, weight: style.fontWeight, color: style.color }
  })

const EXPECTED = { size: "12px", weight: "400" }

async function muted(page: Page) {
  return page.evaluate(() => {
    const probe = document.createElement("span")
    probe.className = "text-muted-foreground"
    document.body.append(probe)
    const color = getComputedStyle(probe).color
    probe.remove()
    return color
  })
}

test.describe("With a mouse", () => {
  test.use(MOUSE)
  test(SENTENCE, async ({ page }) => {
    const found: Record<string, { size: string; weight: string; color: string }> = {}

    await openStory(page, componentStory("Dropdown Menu", "default"))
    await page.getByRole("button").first().click()
    await settle(page)
    found["Dropdown Menu"] = await look(page.locator("[data-slot=dropdown-menu-label]"))

    await openStory(page, componentStory("Select", "with-groups"))
    await page.getByRole("combobox").first().click()
    await settle(page)
    found["Select"] = await look(page.locator("[data-slot=select-label]"))

    await openStory(page, componentStory("Command", "default"))
    found["Command"] = await look(page.locator("[cmdk-group-heading]"))

    const color = await muted(page)
    for (const [name, each] of Object.entries(found)) expect(each, name).toEqual({ ...EXPECTED, color })
  })
})

// A label starts where its choices start: its content edge (its left plus its left padding) is the options' content
// edge, the icon of an option that has one or its words. Select's label once sat 2px left of its options.
const contentLeft = (element: Element) =>
  element.getBoundingClientRect().left + parseFloat(getComputedStyle(element).paddingLeft)

test.describe("With a mouse, where it starts", () => {
  test.use(MOUSE)
  test("A label over a group of choices starts where its choices start", async ({ page }) => {
    const menus: [string, string, string | null, string, string][] = [
      ["Dropdown Menu", "default", "button", "[data-slot=dropdown-menu-label]", "[data-slot=dropdown-menu-item]"],
      ["Select", "with-groups", "combobox", "[data-slot=select-label]", "[data-slot=select-item]"],
      ["Combobox", "with-groups", "combobox", "[data-slot=combobox-label]", "[data-slot=combobox-item]"],
      ["Command", "default", null, "[cmdk-group-heading]", "[data-slot=command-item]"],
    ]
    for (const [name, story, trigger, label, item] of menus) {
      await openStory(page, componentStory(name, story))
      if (trigger) await page.getByRole(trigger as "button").first().click()
      await expect(page.locator(item).first()).toBeVisible()
      await settle(page)
      const labelEdge = await page.locator(label).first().evaluate(contentLeft)
      const itemEdge = await page.locator(item).first().evaluate(contentLeft)
      expect(Math.round(labelEdge), `${name}: the label's start against its options'`).toBe(Math.round(itemEdge))
    }
  })
})

test.describe("On a phone", () => {
  test.use(PHONE)
  test(SENTENCE + " (Sort's sheet)", async ({ page }) => {
    await openStory(page, "pattern-components-sortcontrol--sorted")
    await page.getByRole("button").first().tap()
    await settle(page)
    const sheet = page.locator("[data-slot=sheet-content]")
    const color = await muted(page)
    for (const name of ["Sort By", "Direction"])
      expect(await look(sheet.getByText(name, { exact: true })), name).toEqual({ ...EXPECTED, color })
  })
})

import type { Locator, Page } from "@playwright/test"
import { test, expect, openStory, componentStory, linesOf } from "../support"

// Alert: docs/design-language/pages/components/alert.md, Behavior. Each title is the page's sentence.
// Stories: Components/Communication/Alert's With Action (a short title beside Update). Tests/Alert
// (tests/behavior/stories/alert.stories.tsx) adds Destructive With Action (a destructive and a default alert, each with
// an icon, a title, a description and an outline Try Again), One Line (a description alone, a title alone, each with an icon; a
// description with no icon; a title and a description) and Long Title With Action (a long title beside Install Update,
// with an icon and without).
//
// Not tested yet (open for porting): a long value with no spaces wrapping, on a phone too; the alert and status roles;
// no focus and no close button of its own.

const ONE_LINE = "tests-alert--one-line"
const LONG_TITLE = "tests-alert--long-title-with-action"
const WITH_ACTION = componentStory("Alert", "with-action")
const DESTRUCTIVE = "tests-alert--destructive-with-action"

/** The alert's height inside its padding and edge, and its text parts' heights, as the browser lays them out. */
const heights = (alert: Locator) =>
  alert.evaluate((element) => {
    const style = getComputedStyle(element)
    const inner =
      element.getBoundingClientRect().height -
      parseFloat(style.paddingTop) -
      parseFloat(style.paddingBottom) -
      parseFloat(style.borderTopWidth) -
      parseFloat(style.borderBottomWidth)
    const part = (slot: string) =>
      element.querySelector(`[data-slot=${slot}]`)?.getBoundingClientRect()
        .height ?? 0
    return {
      inner,
      title: part("alert-title"),
      description: part("alert-description"),
    }
  })

test.describe("Layout", () => {
  for (const id of [
    "description-only",
    "title-only",
    "description-only-no-icon",
  ]) {
    test(`An alert grows with its text: one line of text is as tall as the line and the padding (${id})`, async ({
      page,
    }) => {
      await openStory(page, ONE_LINE)
      const { inner, title, description } = await heights(page.getByTestId(id))
      expect(
        Math.abs(inner - (title + description)),
        `inside ${inner}, text ${title + description}`
      ).toBeLessThan(0.5)
    })
  }

  test("An alert grows with its text: a title and a description sit 2 apart", async ({
    page,
  }) => {
    await openStory(page, ONE_LINE)
    const { inner, title, description } = await heights(
      page.getByTestId("title-and-description")
    )
    expect(
      Math.abs(inner - (title + 2 + description)),
      `inside ${inner}`
    ).toBeLessThan(0.5)
  })

  for (const id of ["with-icon", "no-icon"]) {
    test(`The title and the description wrap before the action, so the text stays clear of it (${id})`, async ({
      page,
    }) => {
      await openStory(page, LONG_TITLE)
      const alert = page.getByTestId(id)
      const title = alert.locator("[data-slot=alert-title]")
      const action = (await alert
        .locator("[data-slot=alert-action]")
        .boundingBox())!
      expect(await linesOf(title), "the title wraps").toBeGreaterThan(1)
      // Every line of the title ends before the action starts.
      const right = await title.evaluate((element) => {
        const range = document.createRange()
        range.selectNodeContents(element)
        return Math.max(...[...range.getClientRects()].map((r) => r.right))
      })
      expect(
        right,
        "the title's text ends before the action"
      ).toBeLessThanOrEqual(action.x)
    })
  }

  test("The action sits at the alert's top right, 8 from its edges", async ({
    page,
  }) => {
    await openStory(page, WITH_ACTION)
    const gaps = await page.locator("[data-slot=alert]").evaluate((alert) => {
      // Measured from inside the alert's edge, which Chromium draws 1 wide at this pixel ratio.
      const box = alert.getBoundingClientRect()
      const action = alert
        .querySelector("[data-slot=alert-action]")!
        .getBoundingClientRect()
      return {
        right: box.right - alert.clientLeft - action.right,
        top: action.top - box.top - alert.clientTop,
      }
    })
    expect(gaps.right, "from the right").toBeCloseTo(8, 0)
    expect(gaps.top, "from the top").toBeCloseTo(8, 0)
  })
})

test.describe("Color", () => {
  /** The computed text color of each part of the alert marked `id`, and the destructive color itself. */
  const colors = (page: Page, id: string) =>
    page.getByTestId(id).evaluate((alert) => {
      const color = (element: Element | null) =>
        element ? getComputedStyle(element).color : ""
      const probe = document.createElement("span")
      probe.className = "text-destructive"
      alert.append(probe)
      const destructive = color(probe)
      probe.remove()
      return {
        destructive,
        icon: color(alert.querySelector(":scope > svg")),
        title: color(alert.querySelector("[data-slot=alert-title]")),
        description: color(
          alert.querySelector("[data-slot=alert-description]")
        ),
        button: color(alert.querySelector("[data-slot=alert-action] button")),
      }
    })

  test("A destructive alert colors only its icon in the error color. Its title and description keep the text colors of a default alert", async ({
    page,
  }) => {
    await openStory(page, DESTRUCTIVE)
    const red = await colors(page, "destructive")
    const plain = await colors(page, "default")
    expect(red.icon, "the icon is the destructive color").toBe(red.destructive)
    expect(red.title, "the title is not the destructive color").not.toBe(
      red.destructive
    )
    expect(
      red.description,
      "the description is not the destructive color"
    ).not.toBe(red.destructive)
    expect(red.title, "the title matches a default alert's").toBe(plain.title)
    expect(red.description, "the description matches a default alert's").toBe(
      plain.description
    )
  })

  test("A button in an alert's action keeps its own colors in every variant", async ({
    page,
  }) => {
    await openStory(page, DESTRUCTIVE)
    const red = await colors(page, "destructive")
    const plain = await colors(page, "default")
    expect(
      red.button,
      "the outline button is not the destructive color"
    ).not.toBe(red.destructive)
    expect(
      red.button,
      "the outline button matches the one in a default alert"
    ).toBe(plain.button)
  })
})

import { test, expect, openStory } from "../support"

// Card: docs/design-language/pages/components/card.md, Composition. Each title is the page's sentence.
// Stories: Tests/Card (tests/behavior/stories/card.stories.tsx) has a card for each case, by `data-case`: a title
// alone, with an action (a Button or an icon button), with a description, above a table, above a list of items, over a
// divider, and the small size; Design Language/Recipes/TitledCard has the recipe's.

const SPACING = "tests-card--title-spacing"
const RULE =
  "A title sits 16 from the card's top, sides and whatever comes under it (12 in a small card), and an action centered on its line adds no height"

/** From the title's box to the card's top, left and right (the action's right when it has one), and to what comes next. */
const spacing = (card: Element) => {
  const box = card.getBoundingClientRect()
  const title = card
    .querySelector("[data-slot=card-title]")!
    .getBoundingClientRect()
  const header = card.querySelector("[data-slot=card-header]")!
  const action = header.querySelector("[data-slot=card-action]")
  const description = header.querySelector("[data-slot=card-description]")
  const above = (
    description ?? card.querySelector("[data-slot=card-title]")!
  ).getBoundingClientRect().bottom
  const divider = parseFloat(getComputedStyle(header).borderBottomWidth)
  const after = header.nextElementSibling!
  const next = divider
    ? header.getBoundingClientRect().bottom - divider
    : (after.querySelector("thead tr") ?? after).getBoundingClientRect().top
  const round = (n: number) => Math.round(n * 2) / 2
  return {
    top: round(title.top - box.top),
    left: round(title.left - box.left),
    right:
      round(
        box.right -
          (
            action ?? card.querySelector("[data-slot=card-header]")!
          ).getBoundingClientRect().right
      ) + (action ? 0 : parseFloat(getComputedStyle(header).paddingRight)),
    below: round(next - above),
  }
}

test.describe("A card's title", () => {
  test.use({ viewport: { width: 1280, height: 1800 } })

  const CASES = {
    "a title alone": ["title", 16],
    "a title with a button": ["action", 16],
    "a title with an icon button": ["icon-action", 16],
    "a title with a description and a button": ["description", 16],
    "a title above a table's headings": ["table", 16],
    "a title above a list of items": ["items", 16],
    "a title over the header's divider": ["divider", 16],
    "a small card's title with a button": ["sm", 12],
    "a small card's title alone": ["sm-title", 12],
  } as const

  for (const [name, [key, space]] of Object.entries(CASES))
    test(`${RULE} (${name})`, async ({ page }) => {
      await openStory(page, SPACING)
      const measured = await page
        .locator(`[data-case=${key}]`)
        .evaluate(spacing)
      expect(measured).toEqual({
        top: space,
        left: space,
        right: space,
        below: space,
      })
    })

  test(`${RULE} (the header's height: 56 with an action, 44 in a small card, and 8 between the title and the action)`, async ({
    page,
  }) => {
    await openStory(page, SPACING)
    const sizes = await page.evaluate(() =>
      ["action", "sm"].map((key) => {
        const card = document.querySelector(`[data-case=${key}]`)!
        const title = card
          .querySelector("[data-slot=card-title]")!
          .getBoundingClientRect()
        const button = card
          .querySelector("[data-slot=card-action] button")!
          .getBoundingClientRect()
        const middle = (box: DOMRect) => box.top + box.height / 2
        const top = card.getBoundingClientRect().top
        const next = card
          .querySelector("[data-slot=card-content]")!
          .getBoundingClientRect().top
        return {
          band: Math.round(next - top),
          gap: Math.round(button.left - title.right),
          offCenter: Math.abs(middle(button) - middle(title)),
        }
      })
    )
    expect(sizes[0]).toMatchObject({ band: 56, gap: 8, offCenter: 0 })
    expect(sizes[1]).toMatchObject({ band: 44, gap: 8, offCenter: 0 })
  })

  for (const [name, id] of [
    [
      "the titled card recipe with a button",
      "design-language-recipes-titledcard--with-action",
    ],
    [
      "the titled card recipe with padded content",
      "design-language-recipes-titledcard--with-padded-content",
    ],
  ])
    test(`${RULE} (${name})`, async ({ page }) => {
      await openStory(page, id)
      const measured = await page
        .locator("[data-slot=card]")
        .first()
        .evaluate(spacing)
      expect(measured).toEqual({ top: 16, left: 16, right: 16, below: 16 })
    })
})

test("With an action, the description runs the header's whole width, under the action too", async ({ page }) => {
  await openStory(page, SPACING)
  for (const name of ["description", "description-narrow"]) {
    const found = await page.locator(`[data-case=${name}] [data-slot=card-header]`).evaluate((header) => {
      const style = getComputedStyle(header)
      const inner = header.getBoundingClientRect()
      const description = header.querySelector("[data-slot=card-description]")!.getBoundingClientRect()
      return {
        left: Math.round(description.left - inner.left - parseFloat(style.paddingLeft)),
        right: Math.round(inner.right - parseFloat(style.paddingRight) - description.right),
      }
    })
    expect(found, name).toEqual({ left: 0, right: 0 })
  }
})

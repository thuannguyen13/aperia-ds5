import { test, expect, openStory } from "../support"

// The stat tile recipe (docs/design-language/recipes/stat-tile.tsx). Money and Numbers owns the rule: a negative amount
// is in parentheses; whether it is also red is the app's choice (The app decides), which `markNegative` makes.
test("A negative figure stays in the body color, and takes the destructive color only with markNegative", async ({ page }) => {
  await openStory(page, "design-language-recipes-stattile--negative")
  const colors = await page.locator(".tabular-nums").evaluateAll((all) =>
    all.map((figure) => ({ text: figure.textContent, color: getComputedStyle(figure).color }))
  )
  const destructive = await page.evaluate(() => {
    const probe = document.createElement("span")
    probe.style.color = "var(--destructive)"
    document.body.append(probe)
    const color = getComputedStyle(probe).color
    probe.remove()
    return color
  })
  expect(colors[0].text).toBe("($1,250.50)")
  expect(colors[0].color, "plain: the body color").not.toBe(destructive)
  expect(colors[1].text).toBe("($1,250.50)")
  expect(colors[1].color, "markNegative: the destructive color").toBe(destructive)
})

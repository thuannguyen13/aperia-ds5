import type { Locator, Page } from "@playwright/test"

// Touch targets: a touch screen (`pointer: coarse`, which a Chromium context with `isMobile` and `hasTouch` reports)
// against a mouse. The touch target rule on Accessibility: every control users press is at least 40 wide and tall on a
// touch screen, with 4 between targets.

/** A tablet with a touch screen, wide enough that no control folds for a phone. `test.use(TOUCH)`. */
export const TOUCH = {
  viewport: { width: 1024, height: 768 },
  hasTouch: true,
  isMobile: true,
}

/** A desktop window with a mouse. `test.use(MOUSE)`. */
export const MOUSE = { viewport: { width: 1280, height: 900 }, hasTouch: false, isMobile: false }

export const isCoarse = (page: Page) => page.evaluate(() => matchMedia("(pointer: coarse)").matches)

/** The laid-out width and height of the first match, rounded; a panel's opening scale does not shrink it. */
export const sizeOf = (locator: Locator) =>
  locator.first().evaluate((element) => {
    if (element instanceof HTMLElement) return { width: element.offsetWidth, height: element.offsetHeight }
    const box = element.getBoundingClientRect()
    return { width: Math.round(box.width), height: Math.round(box.height) }
  })

/** The area that takes a tap: the element's box joined with its `::after` hit area, when it has one. */
export const tapAreaOf = (locator: Locator) =>
  locator.first().evaluate((element) => {
    const box = element instanceof HTMLElement
      ? { width: element.offsetWidth, height: element.offsetHeight }
      : element.getBoundingClientRect()
    const after = getComputedStyle(element, "::after")
    const shown = after.content !== "none" && after.position === "absolute"
    const width = shown ? Math.max(box.width, parseFloat(after.width) || 0) : box.width
    const height = shown ? Math.max(box.height, parseFloat(after.height) || 0) : box.height
    return { width: Math.round(width), height: Math.round(height) }
  })

/** The space between consecutive elements of a list, top to bottom (or left to right with `axis: "x"`). */
export const gapsOf = (locator: Locator, axis: "x" | "y" = "y") =>
  locator.evaluateAll(
    (elements, axis) =>
      elements.slice(1).map((element, i) => {
        const a = elements[i].getBoundingClientRect()
        const b = element.getBoundingClientRect()
        return Math.round(axis === "y" ? b.top - a.bottom : b.left - a.right)
      }),
    axis
  )

import type { Page } from "@playwright/test"

// A software keyboard, simulated. Desktop Chromium has none, so `fakeVisualViewport` swaps `window.visualViewport` for
// one the test controls before the story loads, and `openKeyboard` shrinks it from the bottom and fires its `resize`,
// as iPad and iPhone Safari do: the layout viewport (what `position: fixed` and `dvh` follow) keeps its size, and only
// the visual viewport, which scripts read, reports the smaller visible area.
//
// What this proves: the panels read the visual viewport and keep their boxes inside what it reports, and Floating UI's
// popovers and menus flip and cap against it. What it cannot prove: that Safari reports these numbers at the moments
// assumed here, how Safari itself scrolls to a focused field, or how the real keyboard animates.

declare global {
  interface Window {
    __keyboard?: (height: number) => void
  }
}

/** Call before `openStory`: from then on the page's `visualViewport` is the test's, the full window until a keyboard opens. */
export async function fakeVisualViewport(page: Page) {
  await page.addInitScript(() => {
    let keyboard = 0
    const view = new EventTarget() as EventTarget & Record<string, number>
    const read = {
      offsetTop: () => 0,
      offsetLeft: () => 0,
      pageTop: () => window.scrollY,
      pageLeft: () => window.scrollX,
      scale: () => 1,
      width: () => document.documentElement.clientWidth,
      height: () => window.innerHeight - keyboard,
    }
    for (const [name, get] of Object.entries(read)) Object.defineProperty(view, name, { get })
    Object.defineProperty(window, "visualViewport", { value: view, configurable: true })
    window.__keyboard = (height) => {
      keyboard = height
      view.dispatchEvent(new Event("resize"))
    }
  })
}

/** Opens a keyboard this tall over the bottom of the window (0 closes it), and waits two frames for the layout. */
export async function openKeyboard(page: Page, height: number) {
  await page.evaluate(
    (px) =>
      new Promise<void>((done) => {
        window.__keyboard?.(px)
        requestAnimationFrame(() => requestAnimationFrame(() => done()))
      }),
    height
  )
}

/** The box of the first element matching the selector, and the visible area's height, for `expectInView`. */
export async function boxInView(page: Page, selector: string) {
  return page.evaluate((selector) => {
    const element = document.querySelector(selector)
    if (!element) throw new Error(`Nothing matches ${selector}`)
    const box = element.getBoundingClientRect()
    return { top: box.top, bottom: box.bottom, height: box.height, visible: window.visualViewport?.height ?? innerHeight }
  }, selector)
}

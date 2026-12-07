import type { Locator, Page } from "@playwright/test"
import { sections } from "../../scripts/lib/site-map.mjs"

// Opening a story and waiting for it, the steps every behavior test repeats.

/** A phone: the narrow viewport and a touch screen. `test.use(PHONE)` at the top of a `test.describe`. */
export const PHONE = {
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
}

/** A browser window of this size, for `test.use(...)` or `page.setViewportSize(...)`. */
export const windowOf = (width: number, height = 900) => ({ viewport: { width, height } })

/** Storybook's id for a title: lowercase, every run of other characters one dash (as site.ts's storyId). */
const storyIdOf = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

/**
 * A component's story address from its name and the story's part of the address, such as
 * `componentStory("Combobox", "multiple")` for components-selection-combobox--multiple. The group comes from the site
 * map (docs/design-language/site.ts), so a test never names it, and moving a component to another group breaks no test.
 */
export function componentStory(name: string, story: string) {
  const components = sections.find((s: { title: string }) => s.title === "Components")
  const group = components?.groups.find((g: { pages: { name?: string }[] }) =>
    g.pages.some((p) => p.name === name)
  )
  if (!group) throw new Error(`${name} is not a component in docs/design-language/site.ts: use its name as the sidebar shows it`)
  return `${storyIdOf(`Components/${group.title}/${name}`)}--${story}`
}

type Render = { id: string; phase?: string }
declare global {
  interface Window {
    __STORYBOOK_PREVIEW__?: { currentRender?: Render }
  }
}

/**
 * Opens one story alone (Storybook's iframe, no sidebar) and waits until it has rendered, its play function has run
 * and its animations have stopped. Throws with Storybook's own message when the story errors or does not exist.
 * `args` sets story args through the URL, such as `{ disabled: true }`.
 */
export async function openStory(
  page: Page,
  id: string,
  { args }: { args?: Record<string, string | number | boolean> } = {}
) {
  const query = new URLSearchParams({ id, viewMode: "story" })
  if (args) query.set("args", Object.entries(args).map(([k, v]) => `${k}:${v}`).join(";"))
  await page.goto(`/iframe.html?${query}`)
  const state = await page.waitForFunction(
    (storyId) => {
      if (document.body.classList.contains("sb-show-errordisplay")) return "error"
      const render = window.__STORYBOOK_PREVIEW__?.currentRender
      if (render?.id !== storyId) return false
      if (render.phase === "errored") return "error"
      return ["completed", "afterEach", "finished"].includes(render.phase ?? "") && "ready"
    },
    id,
    { timeout: 30_000 }
  )
  if ((await state.jsonValue()) === "error") {
    const message = await page.locator("#error-message, .sb-errordisplay_main").first().innerText().catch(() => "")
    throw new Error(`Story ${id} did not render: ${message.trim() || "Storybook showed its error screen"}`)
  }
  await settle(page)
}

/**
 * Waits until nothing on the page is animating (CSS animations and transitions, such as a dialog's zoom or a list's
 * fade), for three frames in a row so an animation that starts a frame late is caught. Call it after an action that
 * opens or closes something, before measuring a size or a position. Expect assertions already wait for their own
 * condition, so a check such as `toBeVisible()` or `toBeFocused()` does not need it.
 */
export async function settle(page: Page) {
  const calm = await page.evaluate(async () => {
    const idle = () =>
      document.getAnimations().every((a) => {
        const end = a.effect?.getComputedTiming().endTime
        return a.playState !== "running" || end === undefined || !Number.isFinite(Number(end))
      })
    // Gives up after 10 seconds, so something that animates again and again cannot hold a test until it times out.
    const until = performance.now() + 10_000
    let frames = 0
    while (frames < 3) {
      if (performance.now() > until) return false
      await new Promise((resolve) => requestAnimationFrame(resolve))
      frames = idle() ? frames + 1 : 0
    }
    return true
  })
  if (!calm) throw new Error("settle: the page was still animating after 10 seconds")
}

/** The element that has focus, for `expect(focused(page)).toHaveAccessibleName(...)` and the like. */
export const focused = (page: Page) => page.locator(":focus")

/** A short description of the element with focus (`button "Cancel"`), for a failure message. */
export const describeFocus = (page: Page) =>
  page.evaluate(() => {
    const a = document.activeElement
    if (!a || a === document.body) return "the page (nothing focused)"
    const name = a.getAttribute("aria-label") ?? a.textContent?.trim().slice(0, 40) ?? ""
    return `${a.getAttribute("role") ?? a.tagName.toLowerCase()} "${name}"`
  })

/**
 * Presses each key in turn, such as `press(page, "Tab", "Tab")`. Not for arrow keys in a Radix group (toggle group,
 * tabs, radio group, menus): Radix moves focus a moment after the key, so press one arrow, `expect` the focus move,
 * then press the next.
 */
export async function press(page: Page, ...keys: string[]) {
  for (const key of keys) await page.keyboard.press(key)
}

/** The box of the first element the selector matches, rounded to whole pixels, after animations have stopped. */
export async function boxOf(page: Page, selector: string) {
  await settle(page)
  const box = await page.locator(selector).first().boundingBox()
  if (!box) throw new Error(`${selector} has no box: it is not on the page or not shown`)
  return {
    x: Math.round(box.x),
    y: Math.round(box.y),
    width: Math.round(box.width),
    height: Math.round(box.height),
    right: Math.round(box.x + box.width),
    bottom: Math.round(box.y + box.height),
  }
}

/** How many lines the element's text takes on screen (its line boxes), for "stays on one line" and "wraps". */
export const linesOf = (locator: Locator) =>
  locator.evaluate((element) => {
    const range = document.createRange()
    range.selectNodeContents(element)
    return new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top))).size
  })

/** Whether the element's text is cut at its edge with "…" (text-overflow: ellipsis on text wider than the box). */
export const endsInEllipsis = (locator: Locator) =>
  locator.evaluate(
    (element) => element.scrollWidth > element.clientWidth && getComputedStyle(element).textOverflow === "ellipsis"
  )

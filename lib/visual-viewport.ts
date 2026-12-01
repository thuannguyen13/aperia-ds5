"use client"

import * as React from "react"

// Aperia: the part of the screen users can see, for panels that hold a field. On iPad and iPhone Safari (and Android
// Chrome without `interactive-widget=resizes-content`) the software keyboard opens over the page: the layout viewport,
// which `position: fixed` and `dvh` follow, keeps its size, and only the visual viewport shrinks. While a Dialog, Alert
// Dialog or Sheet is open, this module copies the visual viewport onto <html> as CSS variables, which those panels size
// and place themselves by:
//
//   --visible-top      how far the visible area starts below the layout viewport's top, such as 0px
//   --visible-height   the visible area's height, such as 380px while the keyboard is open
//   --keyboard-inset   how much of the layout viewport the keyboard (or anything else) hides at the bottom
//
// Every use gives a fallback (`var(--visible-height,100dvh)`), so a panel lays out as before where the variables are
// not set: on the server, before the panel mounts, and while the page is pinch-zoomed, where following the visual
// viewport would fight the zoom. Popovers, menus, Select and Combobox need none of this: Floating UI already keeps
// them inside the visual viewport and repositions them when it changes.
//
// When the keyboard opens, the focused field in an open panel is scrolled into view inside its panel.

const PANELS =
  '[data-slot="dialog-content"], [data-slot="alert-dialog-content"], [data-slot="sheet-content"]'

const NAMES = ["--visible-top", "--visible-height", "--keyboard-inset"]

let users = 0
let lastHeight = 0
let frame = 0
let timer = 0

/** Copies the visual viewport onto <html>, or clears the variables while the page is zoomed. */
function publish() {
  const view = window.visualViewport
  const root = document.documentElement
  if (!view || Math.abs(view.scale - 1) > 0.01) {
    for (const name of NAMES) root.style.removeProperty(name)
    lastHeight = 0
    return
  }
  const inset = Math.max(0, window.innerHeight - view.offsetTop - view.height)
  root.style.setProperty("--visible-top", `${view.offsetTop}px`)
  root.style.setProperty("--visible-height", `${view.height}px`)
  root.style.setProperty("--keyboard-inset", `${inset}px`)
  const shrank = lastHeight > 0 && view.height < lastHeight - 1
  lastHeight = view.height
  // The keyboard opened (or grew): once the panels have taken the new size, the field being typed in shows. A dialog
  // eases to its new size over 100ms, so the field is checked again once that is done.
  if (shrank) {
    cancelAnimationFrame(frame)
    clearTimeout(timer)
    frame = requestAnimationFrame(revealFocusedField)
    timer = window.setTimeout(revealFocusedField, 250)
  }
}

/**
 * Scrolls the focused field into view in each part of its panel that scrolls, as little as needed. Only those parts
 * scroll, not the page, which the panel's scroll lock holds still.
 */
export function revealFocusedField() {
  const field = document.activeElement
  if (!(field instanceof HTMLElement)) return
  const panel = field.closest<HTMLElement>(PANELS)
  if (!panel) return
  for (
    let part = field.parentElement;
    part && panel.contains(part);
    part = part.parentElement
  ) {
    const style = getComputedStyle(part)
    if (style.overflowY !== "auto" && style.overflowY !== "scroll") continue
    const edge = part.getBoundingClientRect()
    const box = field.getBoundingClientRect()
    const top = edge.top + parseFloat(style.scrollPaddingTop || "0")
    const bottom = edge.bottom - parseFloat(style.scrollPaddingBottom || "0")
    if (box.bottom > bottom) part.scrollTop += Math.min(box.bottom - bottom, box.top - top)
    else if (box.top < top) part.scrollTop -= top - box.top
  }
}

function start() {
  const view = window.visualViewport
  publish()
  view?.addEventListener("resize", publish)
  view?.addEventListener("scroll", publish)
}

function stop() {
  const view = window.visualViewport
  view?.removeEventListener("resize", publish)
  view?.removeEventListener("scroll", publish)
  cancelAnimationFrame(frame)
  clearTimeout(timer)
  lastHeight = 0
  for (const name of NAMES) document.documentElement.style.removeProperty(name)
}

/**
 * Keeps the visible-area variables on <html> up to date while the calling panel is mounted. Panels call it from their
 * content, which mounts when they open; the listeners run while at least one is open.
 */
export function useVisibleArea() {
  React.useLayoutEffect(() => {
    if (users++ === 0) start()
    return () => {
      if (--users === 0) stop()
    }
  }, [])
}

// Class names for a panel that stays in the visible area. Tailwind reads them here, so they are written out whole.

/** A dialog centered in the visible area, never taller than it less 24px above and below. */
export const CENTERED_IN_VIEW =
  "top-[calc(var(--visible-top,0px)_+_var(--visible-height,100dvh)_/_2)] max-h-[calc(var(--visible-height,100dvh)_-_3rem)]"

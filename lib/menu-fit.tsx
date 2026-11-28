import * as React from "react"

// Aperia: how a menu fits its items, shared by DropdownMenu, ContextMenu and Menubar, so every menu does it the same
// way (Screen Sizes 2). Internal: not exported from the barrel.

/**
 * A menu grows to fit its items, up to 20rem or the screen's width less 1rem, and its items end in "…" past it. Radix
 * moves a menu that opens beside something (a submenu, a context menu, a menu given a `side`) up and down but never
 * sideways, so with no room on either side (a phone) it would open past the screen's edge. It moves back by what it
 * overflows: its width (the 100% of Radix's wrapper, which hugs it) less the room Radix measures on its side. The move
 * is `relative` and `left`, not a transform, which would hold a submenu inside the menu's clipped box.
 */
export const menuFit =
  "relative max-w-[min(20rem,calc(100vw_-_1rem))] data-[side=left]:left-[max(0px,calc(100%_-_var(--radix-popper-available-width)))] data-[side=right]:left-[min(0px,calc(var(--radix-popper-available-width)_-_100%))]"

/** Whether a label is only text, so it ends in "…" as the items do. A label built from elements keeps its layout. */
export const isTextOnly = (children: React.ReactNode) =>
  React.Children.toArray(children).every(
    (child) => typeof child === "string" || typeof child === "number"
  )

/**
 * For a submenu's content. A submenu moved over its own item (`menuFit`) takes the pointer off that item as it opens.
 * Radix then hands focus back to the menu, which would close the submenu at once, so focus on the menu itself (not on
 * another item) keeps it open while it covers its item. Spread the result on the content, in place of its `ref` and
 * `onFocusOutside`.
 */
export function useSubMenuOnScreen<E extends Event>(
  ref: React.Ref<HTMLDivElement> | undefined,
  onFocusOutside: ((event: E) => void) | undefined
) {
  const own = React.useRef<HTMLDivElement | null>(null)
  // One callback for the content's life, so React does not detach and attach the ref on every render.
  const setRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      own.current = node
      if (typeof ref === "function") ref(node)
      else if (ref) ref.current = node
    },
    [ref]
  )
  return {
    ref: setRef,
    onFocusOutside: (event: E) => {
      onFocusOutside?.(event)
      const sub = own.current
      const trigger = document.getElementById(
        sub?.getAttribute("aria-labelledby") ?? ""
      )
      if (!sub || !trigger || event.target !== trigger.closest("[role=menu]"))
        return
      const box = sub.getBoundingClientRect()
      const item = trigger.getBoundingClientRect()
      const covers =
        box.left < item.right &&
        box.right > item.left &&
        box.top < item.bottom &&
        box.bottom > item.top
      if (covers) event.preventDefault()
    },
  }
}

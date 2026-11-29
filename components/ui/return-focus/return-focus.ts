"use client"

import { createContext, useContext, useEffect, useRef } from "react"

// What a sheet or confirm dialog gives focus back to when it closes. They open from buttons outside any Radix trigger
// (a row's icon, a menu item), so Radix had nothing to return to and focus fell to the start of the page: a keyboard
// user who edited row 20 tabbed through the sidebar and 80 row stops to get back.

// A menu's or list's items go when it closes; the button that opened it is the one to return to.
const POPUP = '[role="menu"], [role="listbox"]'
const DIALOG = '[role="dialog"], [role="alertdialog"]'
// A search field that goes with its popup as a key picks from it: the search in a Combobox's popup and a Command's.
const CLOSES_ON_PICK = '[data-slot="combobox-content"], [data-slot="command"]'
const FOCUSABLE =
  'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'

let opener: HTMLElement | null = null
let listening = false

// Listens from the moment the library loads, not from the first dialog: a sheet's form mounts only as the sheet opens,
// after the press that opened it, so a listener added then would miss it.
if (typeof document !== "undefined" && !listening) {
  listening = true
  // A press counts as well as focus: Safari does not focus a button it clicks.
  document.addEventListener(
    "pointerdown",
    (event) => {
      if (!(event.target instanceof Element) || event.target.closest(POPUP))
        return
      opener = event.target.closest<HTMLElement>(FOCUSABLE)
    },
    true
  )
  // Aperia: Enter and Space are presses too, such as Enter on a picker's Add row, which keeps focus in the picker's
  // field. Focus that came back to that field from a closed confirm was not counted, as focus moving into a dialog.
  // A key in a popup's own search is not: the search goes as the popup closes, and what opened the popup stays the one.
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "Enter" && event.key !== " ") return
      if (!(event.target instanceof HTMLElement)) return
      if (event.target.closest(`${POPUP}, ${CLOSES_ON_PICK}`)) return
      opener = event.target.closest<HTMLElement>(FOCUSABLE)
    },
    true
  )
  // Focus moving into a dialog is the dialog opening, not something that opens one. Focus moving within one dialog is
  // the user at work in it, and what a confirm opened from there returns to: Save Changes, not the row behind the sheet.
  document.addEventListener(
    "focusin",
    (event) => {
      if (!(event.target instanceof HTMLElement)) return
      if (event.target.closest(POPUP)) return
      const dialog = event.target.closest(DIALOG)
      const from =
        event.relatedTarget instanceof Element
          ? event.relatedTarget.closest(DIALOG)
          : null
      if (dialog && dialog !== from) return
      opener = event.target
    },
    true
  )
}

/** What the user last pressed or focused outside a menu, read as a dialog opens: the element it returns focus to. */
export const lastOpener = () => opener

/**
 * What a confirm returns focus to. Usually what was last pressed, such as a row's icon or a sheet's Delete. A confirm
 * a key opened inside a sheet, such as Escape asking before discarding changes, was pressed from nowhere: the last
 * press is the page's button behind the sheet, so it returns to the field the user was typing in.
 */
export function openedFrom() {
  const pressed = lastOpener()
  if (pressed?.closest(DIALOG)) return pressed
  const active = document.activeElement
  if (active instanceof HTMLElement && active.closest(DIALOG)) return active
  return pressed
}

/** Focuses `element` as a dialog closes, if it is still on the page; true when it did. */
export function returnFocus(element: HTMLElement | null) {
  if (!element?.isConnected) return false
  element.focus({ preventScroll: true })
  return true
}

/**
 * For a panel's content (Dialog, Sheet): reads what opened it as it opens, and gives focus back to that as it closes.
 * Radix gives focus back only to a trigger, so a panel the app opened from its own state, such as from a button's
 * click, a menu item or a shortcut, dropped focus to the start of the page. Call `opened` in `onOpenAutoFocus` and
 * `closed` in `onCloseAutoFocus`, after the app's own handler. Focus the app has already moved somewhere as the panel
 * closed stays there, and a panel with nothing to return to leaves it to Radix (its trigger, if it has one).
 */
export function useOpenerFocus() {
  const opener = useRef<HTMLElement | null>(null)
  return {
    opened: () => {
      opener.current = openedFrom()
    },
    closed: (event: Event) => {
      if (event.defaultPrevented) return
      const active = document.activeElement
      if (active && active !== document.body) return
      if (returnFocus(opener.current)) event.preventDefault()
    },
  }
}

/**
 * True around a form whose opener gives focus back itself, such as a sheet that returns focus to the field it opened
 * from rather than to the page behind it. Render `<OpenerReturnsFocus value>` around the form it opens.
 */
export const OpenerReturnsFocus = createContext(false)

/**
 * For a component mounted inside a dialog: when it unmounts, the dialog has closed, and focus goes back to its opener.
 * `skip` leaves it to a dialog that returns focus itself; inside `OpenerReturnsFocus` it is skipped too.
 */
export function useReturnFocus(skip = false) {
  const skipped = useContext(OpenerReturnsFocus) || skip
  useEffect(() => {
    if (skipped) return
    const element = lastOpener()
    return () => {
      returnFocus(element)
    }
  }, [skipped])
}

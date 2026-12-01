import type { Page } from "@playwright/test"

// The 10-row cap on lists (DropdownMenu, Select, Combobox, Command): a row is `--list-row` in styles/base.css, 32 with a
// mouse and 36 on a touch screen, and a list shows 10 of them plus its own 4 above and below.

/** Tests/Long Lists (tests/behavior/stories/long-lists.stories.tsx). */
export const LONG_LISTS = "tests-long-lists--long-and-short"
export const LITTLE_ROOM = "tests-long-lists--little-room"
export const COMMANDS = "tests-long-lists--commands"

/** 10 rows and the list's padding: 328 with a mouse, 368 on a touch screen. */
export const tenRows = (coarse: boolean) => (coarse ? 36 : 32) * 10 + 8

/** The laid-out height of the list (its opening scale does not change it), and whether `scroller` inside it scrolls. */
export const heightOf = (page: Page, list: string, scroller = list) =>
  page.evaluate(
    ([list, scroller]) => {
      const box = document.querySelector<HTMLElement>(list)
      const inner = document.querySelector<HTMLElement>(scroller)
      if (!box || !inner) throw new Error(`Nothing matches ${list} or ${scroller}`)
      return { height: box.offsetHeight, scrolls: inner.scrollHeight > inner.clientHeight + 1 }
    },
    [list, scroller]
  )

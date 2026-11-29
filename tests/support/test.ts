import { expect, test as base } from "@playwright/test"

/**
 * Playwright's `test`, with one addition: a test fails when its page throws an uncaught error, so a story that crashes
 * halfway through cannot pass by accident.
 */
export const test = base.extend({
  page: async ({ page }, use) => {
    const errors: string[] = []
    page.on("pageerror", (error) => {
      // Chromium reports a resize observer that settles over two frames as an error; it is harmless.
      if (!/ResizeObserver loop/.test(error.message)) errors.push(error.message)
    })
    await use(page)
    expect(errors, "uncaught errors on the page").toEqual([])
  },
})

export { expect }

/** The message on the check that shows a known bug. The known-bugs reporter looks for it. */
export const KNOWN_BUG_MESSAGE = "Known bug still present"

/**
 * The details of a test for a bug on the list in `.team/wave/component-bugs.md`. Declare the test with `test.fail`, so
 * it asserts the correct behavior and is expected to fail until the bug is fixed, and make the check that shows the
 * bug with `expectFixed`:
 *
 *     test.fail("keeps the pick when Escape is pressed with the list closed",
 *       knownBug("A", "Combobox: on a page, Escape with the list already closed empties the field"),
 *       async ({ page }) => { ...; await expectFixed(input).toHaveValue("Texas") })
 *
 * `section` is the list's section letter and `line` the start of the bug's line, so the fix batch can find both.
 */
export const knownBug = (section: "A" | "B" | "C" | "D", line: string) => ({
  tag: "@known-bug",
  annotation: { type: "known-bug", description: `component-bugs.md ${section}: ${line}` },
})

/**
 * `expect` for the one check in a known-bug test that shows the bug: it waits one second rather than five, since the
 * test is expected to fail there, and its failure carries KNOWN_BUG_MESSAGE, so the reporter can tell a test that
 * still fails on its bug from one that fails for another reason (a story that changed, a missing button).
 */
export const expectFixed = expect.configure({ message: KNOWN_BUG_MESSAGE, timeout: 1_000 })

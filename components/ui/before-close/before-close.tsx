"use client"

import * as React from "react"

// Aperia: the "before close" moment of a temporary surface (docs/guidelines/components.md#principles, principle 9; docs/guidelines/public-api.md#moments-and-props). The
// surface's root holds a list of checks and runs them, in the order they mounted, when users ask to close it; the
// first that says no keeps it open. The surface knows nothing about what a check looks at: a SheetForm checks for
// unsaved changes, an app may check for an upload that is still running. Sheet and Dialog have it today.

/** How users asked to close the surface. */
export type CloseReason = "cancel" | "close-button" | "escape" | "outside"

/** Says whether the surface may close: true closes it, false keeps it open. May wait, such as for a confirmation. */
export type BeforeCloseCheck = (
  reason: CloseReason
) => boolean | Promise<boolean>

type Registry = {
  checks: React.RefObject<BeforeCloseCheck>[]
  reason: { current: CloseReason }
}

const BeforeCloseContext = React.createContext<Registry | null>(null)

/**
 * For a surface's root: the registry its parts check in with, and `request`, which runs the checks and then `close`.
 * `onBeforeClose`, the owner's own check, runs first. With no check at all, `request` closes at once, as before.
 */
export function useBeforeCloseRoot(
  onBeforeClose: BeforeCloseCheck | undefined,
  close: () => void
) {
  const [registry] = React.useState<Registry>(() => ({
    checks: [],
    reason: { current: "cancel" },
  }))
  const own = React.useRef(onBeforeClose)
  React.useLayoutEffect(() => {
    own.current = onBeforeClose
  })
  const running = React.useRef(false)
  function request() {
    const reason = registry.reason.current
    registry.reason.current = "cancel"
    const checks = [
      ...(own.current ? [own.current] : []),
      ...registry.checks.map((check) => check.current),
    ]
    if (checks.length === 0) return close()
    // A second close while the checks run, such as Escape pressed twice, waits for the first.
    if (running.current) return
    running.current = true
    void (async () => {
      try {
        for (const check of checks) if (!(await check(reason))) return
        close()
      } finally {
        running.current = false
      }
    })()
  }
  return { registry, request, Provider: BeforeCloseContext.Provider }
}

/** For a surface's parts: records how users are asking to close it, just before the surface hears of it. */
export function useMarkClose() {
  const registry = React.useContext(BeforeCloseContext)
  return (reason: CloseReason) => {
    if (registry) registry.reason.current = reason
  }
}

/**
 * Checks before the sheet or dialog this sits in closes, when users ask to close it by Cancel, the ×, Escape or a
 * click outside. Return false to keep it open. Runs at any depth inside the surface, beside any other check, such as
 * a `SheetForm`'s check for unsaved changes. A close the app makes itself, by setting `open` to false, is not checked.
 * `enabled` false takes the check out.
 */
export function useBeforeClose(check: BeforeCloseCheck, enabled = true) {
  const registry = React.useContext(BeforeCloseContext)
  if (!registry)
    throw new Error("useBeforeClose must be inside a Sheet or a Dialog.")
  const ref = React.useRef(check)
  React.useLayoutEffect(() => {
    ref.current = check
  })
  React.useEffect(() => {
    if (!enabled) return
    registry.checks.push(ref)
    return () => {
      registry.checks = registry.checks.filter((each) => each !== ref)
    }
  }, [registry, enabled])
}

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

type Check = React.RefObject<BeforeCloseCheck | undefined>

type Registry = {
  checks: Check[]
  reason: { current: CloseReason }
  /** The checks running now, and the one that has yet to answer. A run no longer here is dropped: its answer does nothing. */
  run: { current: { waiting?: Check } | null }
}

const BeforeCloseContext = React.createContext<{
  registry: Registry
  open: boolean
} | null>(null)

/**
 * For a surface's root: the registry its parts check in with, and `request`, which runs the checks and then `close`.
 * `onBeforeClose`, the owner's own check, runs first. With no check at all, `request` closes at once, as before.
 * `open` is whether the surface is open: once it closes or unmounts any other way, such as by the app, checks still
 * waiting for an answer are dropped, as the app may have opened it again by then, for something else.
 */
export function useBeforeCloseRoot(
  onBeforeClose: BeforeCloseCheck | undefined,
  open: boolean,
  close: () => void
) {
  const [registry] = React.useState<Registry>(() => ({
    checks: [],
    reason: { current: "cancel" },
    run: { current: null },
  }))
  const surface = React.useMemo(() => ({ registry, open }), [registry, open])
  const own = React.useRef(onBeforeClose)
  // The latest `close`, for after a check that waited: a Dialog's reads `dirty` and `pending`, which users may have
  // changed meanwhile by typing or saving.
  const latestClose = React.useRef(close)
  React.useLayoutEffect(() => {
    own.current = onBeforeClose
    latestClose.current = close
  })
  React.useEffect(() => {
    if (!open) return
    return () => {
      registry.run.current = null
    }
  }, [registry, open])
  function request() {
    const reason = registry.reason.current
    registry.reason.current = "cancel"
    const done = new Set<Check>()
    // Read again after each answer: the app may have swapped a form while a check waited, and the new one has its own.
    const next = () =>
      [own, ...registry.checks].find(
        (check) => check.current && !done.has(check)
      )
    if (!next()) return close()
    // A second close while the checks run, such as Escape pressed twice, waits for the first.
    if (registry.run.current) return
    const run: { waiting?: Check } = {}
    registry.run.current = run
    void (async () => {
      try {
        for (let check = next(); check; check = next()) {
          done.add(check)
          run.waiting = check
          const allowed = await check.current?.(reason)
          if (!allowed || registry.run.current !== run) return
        }
        latestClose.current()
      } finally {
        if (registry.run.current === run) registry.run.current = null
      }
    })()
  }
  return { surface, request, Provider: BeforeCloseContext.Provider }
}

/** For a surface's parts: records how users are asking to close it, just before the surface hears of it. */
export function useMarkClose() {
  const surface = React.useContext(BeforeCloseContext)
  return (reason: CloseReason) => {
    if (surface) surface.registry.reason.current = reason
  }
}

/** For a surface's parts: whether the surface is open. False while it still shows, on its way out. */
export function useSurfaceOpen() {
  return React.useContext(BeforeCloseContext)?.open ?? false
}

/**
 * Checks before the sheet or dialog this sits in closes, when users ask to close it by Cancel, the ×, Escape or a
 * click outside. Return false to keep it open. Runs at any depth inside the surface, beside any other check, such as
 * a `SheetForm`'s check for unsaved changes. A close the app makes itself, by setting `open` to false, is not checked.
 * `enabled` false takes the check out. A check that is taken out, or whose part unmounts, while it waits is dropped: the
 * surface stays open, and the next close asks again.
 */
export function useBeforeClose(check: BeforeCloseCheck, enabled = true) {
  const surface = React.useContext(BeforeCloseContext)
  if (!surface)
    throw new Error("useBeforeClose must be inside a Sheet or a Dialog.")
  const { registry } = surface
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
  React.useEffect(
    () => () => {
      const run = registry.run.current
      if (run?.waiting !== ref) return
      // After a check that said yes and took its own part away in the same step: React unmounts the part before that
      // answer arrives.
      setTimeout(() => {
        if (registry.run.current === run && run.waiting === ref)
          registry.run.current = null
      })
    },
    [registry, enabled]
  )
}

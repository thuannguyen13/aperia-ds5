"use client"

import { createContext } from "react"

/**
 * A control that takes the keyboard focus itself and holds a `ReasonTooltip` in its content, such as a Select option.
 * The keyboard lands on the control, not on the tooltip's text, so the control says when it has the keyboard focus,
 * and the tooltip gives it the reason, which the control reads out as its description. Internal: not in the package's
 * exports.
 */
export const ReasonHost = createContext<{
  /** Whether the keyboard focus is on the control. */
  focused: boolean
  /** Whether a node sits in the control. A Select also copies its picked option's content into its trigger. */
  contains: (node: Node) => boolean
  /** Hands the control its reason, or null when there is none. */
  describe: (reason: string | null) => void
} | null>(null)

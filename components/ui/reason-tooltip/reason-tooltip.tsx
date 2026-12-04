"use client"

import { use, useLayoutEffect, useRef, useState, type ReactNode } from "react"

import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip/tooltip"
import { useTapOpen } from "../tooltip/use-tap-open"
import { ReasonHost } from "./reason-host"
import { endWithEllipsis } from "@/lib/end-with-ellipsis"

/**
 * Why something can't be picked, removed or changed, on hover over it, as the keyboard lands on it, or on a tap on a
 * touch screen (a tap elsewhere closes it). Without a reason it renders its content as it
 * is. A disabled row turns pointer events off, so the content's own span takes them back for the tooltip. Prefer it to
 * a disabled control with no explanation.
 */
export function ReasonTooltip({
  reason,
  children,
}: {
  /** Why it cannot be used. Empty or left out, the content shows with no tooltip. */
  reason: string | null | undefined
  /** The row, item, or control the reason is for. */
  children: ReactNode
}) {
  const tap = useTapOpen()
  // Inside a control that takes the keyboard focus itself, such as a Select option, the keyboard lands on the
  // control: the reason opens while the control has the focus, and the control reads it out as its description.
  const host = use(ReasonHost)
  const span = useRef<HTMLSpanElement>(null)
  const [hosted, setHosted] = useState(false)
  useLayoutEffect(() => {
    setHosted(Boolean(host && span.current && host.contains(span.current)))
  }, [host, reason])
  const describe = host?.describe
  useLayoutEffect(() => {
    if (!hosted || !reason || !describe) return
    describe(reason)
    return () => describe(null)
  }, [hosted, reason, describe])
  const focused = hosted && Boolean(host?.focused)
  // Escape hides the reason while the control keeps the focus, and the next time the control takes the focus it shows
  // again.
  const [dismissed, setDismissed] = useState(false)
  const [wasFocused, setWasFocused] = useState(focused)
  if (wasFocused !== focused) {
    setWasFocused(focused)
    setDismissed(false)
  }
  // Inside an option, whose text ends in "…" on one line, so does the text here.
  const content = host ? endWithEllipsis(children) : children
  if (!reason) return content
  return (
    <Tooltip
      open={tap.root.open || (focused && !dismissed)}
      onOpenChange={tap.root.onOpenChange}
    >
      <TooltipTrigger asChild {...tap.trigger}>
        <span
          ref={span}
          // Focusable, so a keyboard user hears the reason too: the disabled control inside can't take focus. A control
          // that takes the focus itself keeps it.
          tabIndex={hosted ? undefined : 0}
          // Aperia: around a row or an item it fills the row (`flex-1`), so the whole row shows the reason. Around a
          // single control, such as the box of a horizontal Field, it hugs the control (`flex-none`), so the label stays
          // beside the box rather than pushed to the middle of the row. A button fills it, so where the wrapper is
          // stretched, as in a sheet's footer stacked on a phone, the button is as wide as its neighbors.
          className="pointer-events-auto flex min-w-0 flex-1 items-center gap-[inherit] rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 has-[>:is([data-slot=checkbox],[data-slot=switch],[data-slot=radio-group-item],[data-slot=button]):only-child]:flex-none [&>[data-slot=button]:only-child]:flex-1"
        >
          {content}
        </span>
      </TooltipTrigger>
      <TooltipContent
        onEscapeKeyDown={() => {
          if (focused) setDismissed(true)
        }}
      >
        {reason}
      </TooltipContent>
    </Tooltip>
  )
}

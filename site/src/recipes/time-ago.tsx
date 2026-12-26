"use client"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip/tooltip"
import { useTapOpen } from "@/components/ui/tooltip/use-tap-open"
import { formatDate, formatMoment, formatRelativeTime } from "@/lib/format"

/**
 * Docs only, never shipped: how long ago, from `formatRelativeTime()`, with the exact date (and the time, for a moment)
 * on hover or a tap, so the example screens read as the apps do. Each app formats its own times.
 */
export function TimeAgo({ value }: { value: string | Date }) {
  // A string with a time in it is a moment, as a Date is; a bare YYYY-MM-DD is a day, which has no time to show.
  const moment =
    value instanceof Date ? value : value.includes("T") ? new Date(value) : null
  const tap = useTapOpen()
  return (
    <Tooltip {...tap.root}>
      <TooltipTrigger asChild {...tap.trigger}>
        <time dateTime={moment ? moment.toISOString() : (value as string)}>
          {formatRelativeTime(value)}
        </time>
      </TooltipTrigger>
      <TooltipContent>
        {moment ? formatMoment(moment) : formatDate(value as string)}
      </TooltipContent>
    </Tooltip>
  )
}

import { formatCurrency } from "@/lib/format"
import { cn } from "@/lib/utils"
import { EmptyValue } from "./empty-value"

/**
 * An amount as every Aperia app shows it (UI Style Guide V4.3): "$1,840,000", never shortened, in tabular figures, with
 * cents only when it has them ("$12.50"); a negative amount in parentheses, "($125.50)"; no amount at all, a muted em
 * dash. `cents` forces two decimals (`true`) or whole dollars (`false`). `markNegative` adds the destructive color to a
 * negative amount, for an app that marks negatives in red (The app decides, on Money and Numbers).
 */
export function MoneyValue({
  value,
  cents = "auto",
  markNegative = false,
  className,
}: {
  value: number | null | undefined
  cents?: boolean | "auto"
  markNegative?: boolean
  className?: string
}) {
  if (value === null || value === undefined) return <EmptyValue />
  return (
    <span
      className={cn("tabular-nums", markNegative && value < 0 && "text-destructive", className)}
    >
      {formatCurrency(value, { cents })}
    </span>
  )
}

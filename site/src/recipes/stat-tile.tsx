import { cn } from "@/lib/utils"

// The widest a digit, a dollar sign or a comma set in the tile's figure runs, in ems, rounded up; the figure's size is
// worked out from it before the browser lays the text out, so the figure never flashes at full size and then shrinks.
const FIGURE_CHAR_EM = 0.6

/**
 * One number on a surface: what it counts above, and what it means below where it needs saying. `children` go under the
 * number, such as a bar. `plain` drops the surface, for a tile inside a card.
 *
 * The figure is 24px, and a figure too wide for its tile, such as "$1,234,567,890" in a narrow one, shrinks to fit the
 * tile's width, down to 12px, rather than being cut or broken mid-number. Pass `value` as the formatted string or
 * number so the width can be worked out; a node is shown at 24px. `markNegative` adds the destructive color to a negative
 * value, "($1,250.00)" or "-12", for an app that marks negatives in red (The app decides, on Money and Numbers).
 */
export function StatTile({
  label,
  value,
  hint,
  plain = false,
  markNegative = false,
  children,
}: {
  label: string
  value: React.ReactNode
  hint?: string
  plain?: boolean
  markNegative?: boolean
  children?: React.ReactNode
}) {
  const text =
    typeof value === "string" || typeof value === "number" ? String(value) : ""
  // A negative amount is written in parentheses, another negative number with a minus (Money and Numbers).
  const negative = /^\s*(\(|-|−)/.test(text)
  const length =
    typeof value === "string" || typeof value === "number"
      ? String(value).length
      : 0
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-0.5",
        !plain && "surface px-4 py-3"
      )}
    >
      <span className="text-xs wrap-anywhere text-muted-foreground">
        {label}
      </span>
      {/* The figure's own box is the container its size is measured against: it is as wide as the tile's content, whatever
          the figure says. The body color, as the label says what it counts and status color stays on badges; a negative
          value takes the destructive color only with `markNegative`, as the app decides. */}
      <div className="@container">
        <span
          className={cn(
            "block text-2xl font-semibold wrap-anywhere tabular-nums",
            markNegative && negative && "text-destructive"
          )}
          style={
            length > 0
              ? {
                  // 24px, or the most that fits the width at the widest a character runs, and never under 12px. Below
                  // that the figure wraps rather than runs past the tile.
                  fontSize: `clamp(0.75rem, calc(100cqw / ${(length * FIGURE_CHAR_EM).toFixed(2)}), 1.5rem)`,
                }
              : undefined
          }
        >
          {value}
        </span>
      </div>
      {children}
      {/* Pinned to the foot, so hints line up across a row of tiles whether or not one has a bar. */}
      {hint && (
        <span className="mt-auto text-xs wrap-anywhere text-muted-foreground">
          {hint}
        </span>
      )}
    </div>
  )
}

import type { ComponentType, ReactNode } from "react"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty/empty"

/**
 * An empty state as every Aperia app writes it from `Empty`'s parts: the icon of what is missing, the title "No
 * [Items]", one static line only when it says something the title does not, and the action that fills it, if any.
 * `className` places it: a page's own (`flex-1 surface`), inside a card (none), a picker's (`p-4`). `actionClassName`
 * sets buttons side by side (`flex-row justify-center`).
 */
export function EmptyMessage({
  icon: Icon,
  title,
  description,
  action,
  actionClassName,
  className,
}: {
  icon?: ComponentType
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  actionClassName?: string
  className?: string
}) {
  return (
    <Empty className={className}>
      <EmptyHeader>
        {Icon && (
          <EmptyMedia variant="icon">
            <Icon />
          </EmptyMedia>
        )}
        <EmptyTitle>{title}</EmptyTitle>
        {description && <EmptyDescription>{description}</EmptyDescription>}
      </EmptyHeader>
      {action && (
        <EmptyContent className={actionClassName}>{action}</EmptyContent>
      )}
    </Empty>
  )
}

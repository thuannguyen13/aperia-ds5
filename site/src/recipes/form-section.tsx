import {
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field/field"
import { cn } from "@/lib/utils"

/**
 * One titled part of a sheet's form, such as a prospect's Details or Portfolio: a line the width of its fields, then a
 * title that reads above the field labels, then its fields. The line starts and ends with the fields in every layout,
 * one column or two. The first part of a form has no line, as the sheet's header already draws one.
 */
export function FormSection({
  title,
  description,
  className,
  children,
}: {
  title: string
  description?: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    // No margin or padding at the sides: the line is as wide as the fields under it.
    <div className="border-t pt-5 first:border-t-0 first:pt-0">
      <FieldSet>
        {/* A legend sits outside the fieldset's flex gap, so it keeps its own space to the fields. */}
        <FieldLegend variant="legend" className="mb-4 font-semibold">
          {title}
        </FieldLegend>
        {description && (
          <FieldDescription className="-mt-3">{description}</FieldDescription>
        )}
        <FieldGroup className={cn(className)}>{children}</FieldGroup>
      </FieldSet>
    </div>
  )
}

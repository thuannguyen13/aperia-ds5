import { Badge } from "aperia-ds5"
import { cn } from "@/lib/utils"
import PREVIEW from "virtual:docs-preview"

// The Preview label (decided 2026-11-30): a page the review list (review.json) does not publish is shown in full, with a
// Preview badge by its title and one line under its lead. It shows on the dev server and in a production build alike,
// so what the owner reviews locally matches the deployed site. Its data comes from scripts/lib/docs-gate.mjs
// (`virtual:docs-preview`), which carries no review state or note: those stay on the dev server (ReviewBanner).

const PUBLISHED = new Set(PREVIEW.published)

/** Whether a page is marked Preview: any page the review list does not publish, a page missing from it included. */
export const isPreview = (key: string) => !PUBLISHED.has(key)

/** The line under the lead of a Preview page. */
export const PREVIEW_LINE = PREVIEW.line
/** The line a no-guidance component file holds under its lead, which the page shows in place of PREVIEW_LINE. */
export const NO_GUIDANCE_LINE = PREVIEW.noGuidanceLine

/** The badge beside a Preview page's title, and on its card in an index. */
export function PreviewBadge({ className }: { className?: string }) {
  return (
    // Reset what a title passes down (its tight letter spacing, and its line height through --tw-leading), so the
    // badge keeps the Badge's own text style, the Small label on Typography (text-xs, 16px line).
    // The docs site is the app here, and a page in Preview is a state, so the badge takes the warning pair that the
    // examples use for an app's amber status (examples/app-status.tsx, Sales Portal's values), in Light and Dark.
    <Badge
      variant="secondary"
      className={cn(
        "bg-[#fbeed3] leading-4 tracking-normal text-[#7a4c07] dark:bg-[#3a2c0c] dark:text-[#e8c470]",
        className
      )}
    >
      Preview
    </Badge>
  )
}

/** A Preview page's line, under its lead. */
export function PreviewLine({ line = PREVIEW_LINE }: { line?: string }) {
  return (
    <p className="skip-toc mt-3 mb-0 text-sm text-muted-foreground">{line}</p>
  )
}

/**
 * The label of a Preview page that renders no page file (a guide written in its .mdx): the badge and the line, placed
 * under the page's title. Renders nothing on a page that is not Preview.
 */
export function PreviewNote({ page }: { page: string }) {
  if (!isPreview(page)) return null
  return (
    <div className="skip-toc mb-6 flex flex-col items-start gap-1">
      <PreviewBadge />
      <PreviewLine />
    </div>
  )
}

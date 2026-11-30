import { Alert, AlertDescription, AlertTitle, Badge } from "aperia-ds5"
import { formatDate } from "aperia-ds5/format"
import { EyeOffIcon, PencilIcon } from "lucide-react"
import { STATES, reviewOf } from "./review"

/**
 * On the dev server only: a banner at the top of a page the review list does not publish, with its state and its note
 * from the review list (review.json), and on a page that changed since its review. skill-doc.tsx loads this module on
 * the dev server only, so a production build holds no review state or note.
 */
export default function ReviewBanner({ page }: { page: string }) {
  const review = reviewOf(page)
  const state = STATES[review.state]
  if (!state || review.state === "no-guidance") return null
  if (state.published && review.state !== "changed") return null
  return (
    <Alert className="skip-toc mb-8">
      {state.published ? <PencilIcon /> : <EyeOffIcon />}
      <AlertTitle className="flex flex-wrap items-center gap-2">
        {state.published ? "Changed since review" : "Not reviewed yet"}
        <Badge variant="outline">{state.label}</Badge>
        {review.date && (
          <span className="text-sm font-normal text-muted-foreground">
            {formatDate(review.date)}
          </span>
        )}
      </AlertTitle>
      <AlertDescription>
        <p>
          {state.means}
          {review.note && ` ${review.note}`}
        </p>
        <p>
          Only the local Storybook shows this banner. The state is set in
          docs/design-language/review.json.
        </p>
      </AlertDescription>
    </Alert>
  )
}

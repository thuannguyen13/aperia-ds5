import type { ReactNode } from "react"
import { Spinner } from "aperia-ds5"
import { ListSkeleton } from "../recipes"
import { DoDont } from "../blocks"

// Live Do / Don't pairs for the Patterns pages on the app's frame, pages and lists, keyed by each page's rule heading.

/** A frame the size of a small list page. It cuts the page off at the bottom, and pads its sides by a card's shadow. */
function PageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-72 w-full max-w-2xl flex-col gap-5 overflow-hidden px-1">
      {children}
    </div>
  )
}

export const loadingExamples = {
  "Load in the page's own shape": (
    <DoDont
      stack
      good={
        <PageFrame>
          <ListSkeleton
            title={96}
            actions={1}
            filters={2}
            sort
            columns={[3, 2, 2]}
            rows={3}
            rowHeight={37}
          />
        </PageFrame>
      }
      bad={
        <PageFrame>
          <div className="flex flex-1 items-center justify-center">
            <Spinner className="size-6 text-muted-foreground" />
          </div>
        </PageFrame>
      }
      goodNote="the page's shape, so nothing moves when it lands"
      badNote="a spinner on an empty page"
    />
  ),
}

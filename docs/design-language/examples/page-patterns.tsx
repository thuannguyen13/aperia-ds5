import type { ReactNode } from "react"
import { CardContent, Spinner } from "aperia-ds5"
import {
  DetailRow,
  DetailSection,
  EmptyValue,
  ListSkeleton,
  NoneText,
} from "../recipes"
import { DoDont } from "../blocks"
import { TitledCard, Wide } from "./shared"

// Live Do / Don't pairs for the Patterns pages on the app's frame, pages and lists, keyed by each page's rule heading.

/** A frame the size of a small list page. */
function PageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-72 w-full max-w-2xl flex-col gap-5 overflow-hidden">
      {children}
    </div>
  )
}

/** A record's details with a missing website and phone and an empty priority, shown right or as an app drifts. */
function Details({ right }: { right: boolean }) {
  return (
    <Wide>
      <TitledCard title="Details">
        <CardContent className="pb-4">
          <DetailSection>
            <DetailRow label="Owner">Dana Whitfield</DetailRow>
            <DetailRow label="Website">
              {right ? <EmptyValue /> : "N/A"}
            </DetailRow>
            <DetailRow label="Phone">{right ? <EmptyValue /> : "-"}</DetailRow>
            <DetailRow label="Priority">
              {right ? <NoneText>No priority</NoneText> : null}
            </DetailRow>
          </DetailSection>
        </CardContent>
      </TitledCard>
    </Wide>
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

export const missingValueExamples = {
  "Show a missing value as a dash": (
    <DoDont
      good={<Details right />}
      bad={<Details right={false} />}
      goodNote="a gray dash, and “No priority” for an empty optional field"
      badNote="N/A, a hyphen and a blank"
    />
  ),
}

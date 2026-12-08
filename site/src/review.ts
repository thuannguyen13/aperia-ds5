// The review list in Storybook: every page's review state, from review.json, the one list the owner's decisions are
// written in. scripts/lib/review.mjs reads the same file for llms.txt and the production build's gate, and
// docs/guidelines/pages.md#9-the-review-list-the-gate-and-the-status-page says how to change an entry.
import REVIEW from "../../docs/review.json"

export type ReviewState = keyof typeof REVIEW.states
export type Review = { state: ReviewState; date: string; note: string }
export type StateInfo = { label: string; published: boolean; means: string }

export const STATES = REVIEW.states as Record<ReviewState, StateInfo>
export const STATE_ORDER = Object.keys(STATES) as ReviewState[]
/** Every entry, by its key: a page's file under pages/, or a Storybook page's sidebar title. */
export const REVIEWS = REVIEW.pages as Record<string, Review>

/** A page's entry. A page missing from the list counts as unreviewed, so it is never published by accident. */
export const reviewOf = (key: string): Review =>
  REVIEWS[key] ?? { state: "unreviewed", date: "", note: "" }

/** Whether the deployed site shows the page in full. */
export const isPublished = (key: string) =>
  STATES[reviewOf(key).state]?.published ?? false

// The review gate in Storybook (the list: docs/design-language/review.json, read through scripts/lib/review.mjs).
//
// Every page is shown in full, on the dev server and in a production build (decided 2026-11-30). A page the list does
// not publish is marked Preview (docs/design-language/preview.tsx), on both, so what the owner reviews locally matches
// what the deployed site shows. The review states and the owner's notes are for the dev server only:
// - `virtual:docs-preview` serves the keys of the published pages and the two Preview lines, and no state or note;
// - in a production build (`storybook build`, which Vercel deploys), review.json itself is served empty, so no state
//   name or note reaches a bundle even if a module imports it;
// - the Status page is left out of a production build by .storybook/main.ts (DEV_ONLY_MDX).
//
// It also serves two virtual modules to the Status page (docs/design-language/status.tsx):
// - `virtual:docs-status`: the data read from the code (scripts/lib/status-data.mjs);
// - `virtual:status-notes`: the lead's notes for the owner (docs/plans/status-notes.md), on the dev server only. A
//   production build gets null, so the notes never reach the deployed site, and a missing file is not an error.
import { existsSync, readFileSync } from "node:fs"
import { resolve } from "node:path"
import { NO_GUIDANCE_LINE, PREVIEW_LINE, REVIEW_FILE, ROOT, isPublished, readReview } from "./review.mjs"

export const NOTES_FILE = resolve(ROOT, "docs/plans/status-notes.md")
const STATUS_ID = "virtual:docs-status"
const NOTES_ID = "virtual:status-notes"
const PREVIEW_ID = "virtual:docs-preview"

/** The keys of the pages the review list publishes: every other page is marked Preview. */
export function publishedKeys(review = readReview()) {
  return Object.keys(review.pages)
    .filter((key) => isPublished(key, review))
    .sort()
}

/** review.json as a production build serves it: no states, no notes. */
export const EMPTY_REVIEW = JSON.stringify({ states: {}, pages: {} })

/** The Vite plugin. `gate` is true for a production build and false for the dev server. */
export function docsGatePlugin({ gate }) {
  return {
    name: "aperia:docs-gate",
    enforce: "pre",
    resolveId(id) {
      if (id === STATUS_ID || id === NOTES_ID || id === PREVIEW_ID) return `\0${id}`
      return undefined
    },
    async load(id) {
      if (id === `\0${PREVIEW_ID}`) {
        this.addWatchFile(REVIEW_FILE)
        const preview = { published: publishedKeys(), line: PREVIEW_LINE, noGuidanceLine: NO_GUIDANCE_LINE }
        return `export default ${JSON.stringify(preview)}`
      }
      if (id === `\0${NOTES_ID}`) {
        if (gate || !existsSync(NOTES_FILE)) return "export default null"
        this.addWatchFile(NOTES_FILE)
        return `export default ${JSON.stringify(readFileSync(NOTES_FILE, "utf8"))}`
      }
      if (id === `\0${STATUS_ID}`) {
        const { statusData, statusSources } = await import("./status-data.mjs")
        for (const source of statusSources()) this.addWatchFile(source)
        return `export default ${JSON.stringify(statusData())}`
      }
      if (gate && resolve(id.split("?")[0]) === REVIEW_FILE) return EMPTY_REVIEW
      return undefined
    },
  }
}

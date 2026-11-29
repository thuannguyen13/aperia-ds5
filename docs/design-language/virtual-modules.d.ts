// The modules scripts/lib/docs-gate.mjs serves to Storybook, read by the Status page (status.tsx).

declare module "virtual:docs-status" {
  /** One folder of components/ui, read from the code (scripts/lib/status-data.mjs). */
  type ComponentStatus = {
    dir: string
    label: string
    stories: boolean
    figma: boolean
    templates: number
    link?: string
    exported: boolean
    file?: string
    spec: boolean
    tests: number
    knownBugs: number
  }
  const data: {
    components: ComponentStatus[]
    behavior: { specs: number; tests: number; knownBugs: number }
    removed: { rows: string[][]; pages: string }
  }
  export default data
}

declare module "virtual:status-notes" {
  /** docs/plans/status-notes.md on the dev server; null in a production build or when the file is missing. */
  const notes: string | null
  export default notes
}

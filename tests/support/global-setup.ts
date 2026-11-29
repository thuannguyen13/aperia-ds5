import type { FullConfig } from "@playwright/test"

// Runs once before the tests, after Playwright has started Storybook or found one already answering on the port. A
// Storybook dev server started before .storybook/main.ts listed tests/**/*.stories.tsx has none of the test-only
// stories, and every test that opens one would fail with "did not render"; stop here instead, and say why.
export default async function globalSetup(config: FullConfig) {
  const base = config.projects[0]?.use.baseURL ?? "http://localhost:6008"
  const response = await fetch(`${base}/index.json`)
  if (!response.ok) throw new Error(`Storybook at ${base} answered ${response.status} for index.json`)
  const index = (await response.json()) as { entries: Record<string, { id: string; tags?: string[] }> }
  const testStories = Object.values(index.entries).filter((e) => e.tags?.includes("behavior-test"))
  if (!testStories.length)
    throw new Error(
      `The Storybook at ${base} has no test-only stories (tests/behavior/stories). It was started before ` +
        ".storybook/main.ts listed them, or from another checkout. Restart it, or stop it so the tests build their own, " +
        "or point the tests at a free port: STORYBOOK_PORT=6018 npm run test:behavior"
    )
}

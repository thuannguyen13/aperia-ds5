import { defineConfig } from "@playwright/test"

// Behavior tests and the accessibility scan, run in Chromium against Storybook's stories (docs/guidelines/workflow.md, Tests).
//   npm run test:behavior                       every behavior test
//   npm run test:behavior -- <file>             one file, such as tests/behavior/dialog.spec.ts
//   npm run test:behavior -- -g "<words>"       the tests whose title matches
//   npm run test:a11y                           axe on every story, against tests/a11y/baseline.json
//
// A Storybook already answering on the port (the dev server, `npx storybook dev -p 6008`) is used as it is. Otherwise
// scripts/storybook-for-tests.mjs builds a static test build and serves it there for the run, which takes about
// 11 seconds and loads each story in under a tenth of a second, with no hot reload to disturb a test.
// tests/support/global-setup.ts then checks the Storybook has the test-only stories (tests/behavior/stories).
const PORT = Number(process.env.STORYBOOK_PORT ?? 6008)

export default defineConfig({
  testDir: "tests",
  // Every test opens its own page on its own story, so files and the tests inside them run in parallel.
  fullyParallel: true,
  forbidOnly: true,
  // Per port, since a run empties its output folder first: runs on different ports keep each other's traces.
  outputDir: `test-results/${PORT}`,
  retries: 0,
  reporter: [["list"], ["./tests/support/known-bugs-reporter.ts"]],
  globalSetup: "./tests/support/global-setup.ts",
  expect: { timeout: 5_000 },
  use: {
    baseURL: `http://localhost:${PORT}`,
    browserName: "chromium",
    viewport: { width: 1440, height: 900 },
    trace: "retain-on-failure",
  },
  projects: [
    { name: "behavior", testDir: "tests/behavior" },
    { name: "a11y", testDir: "tests/a11y", timeout: 10 * 60_000 },
  ],
  webServer: {
    command: "node scripts/storybook-for-tests.mjs",
    url: `http://localhost:${PORT}/index.json`,
    reuseExistingServer: true,
    timeout: 180_000,
    stdout: "ignore",
    stderr: "pipe",
    env: { STORYBOOK_PORT: String(PORT) },
  },
})

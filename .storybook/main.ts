// This file has been automatically migrated to valid ESM format by Storybook.
import { fileURLToPath } from "node:url";
import type { StorybookConfig } from "@storybook/react-vite"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import path, { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// A production build (`storybook build`, which Vercel deploys) leaves out the dev-only pages: the Status page, with the
// owner's review states and notes (DEV_ONLY_MDX in scripts/lib/review.mjs, decided 2026-11-30).
const PRODUCTION = process.argv.includes("build")

const config: StorybookConfig = {
  stories: [
    ...(PRODUCTION
      ? [
          "../docs/design-language/!(get-started)/**/*.mdx",
          "../docs/design-language/get-started/!(status).mdx",
        ]
      : ["../docs/**/*.mdx"]),
    "../docs/**/*.stories.@(ts|tsx)",
    "../components/**/*.mdx",
    "../components/**/*.stories.@(ts|tsx)",
    // Test-only stories (tests/behavior/stories): states no component story shows, for the behavior tests. Their
    // `!dev` and `!autodocs` tags keep them out of the sidebar and the docs.
    "../tests/**/*.stories.@(ts|tsx)",
  ],
  addons: ["@storybook/addon-docs"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  async viteFinal(config, { configType }) {
    // A component home's usage, examples' code and props, read from its stories file by the script that also writes
    // the Markdown for agents (`?component-docs`, loaded by docs/design-language/component-page.tsx).
    const { componentDocsPlugin } = await import("../scripts/component-docs.mjs")
    // The review gate (docs/design-language/review.json): it serves the Preview label's data, keeps the review states
    // and notes out of a production build, and serves the Status page's data and, on the dev server only, the owner's
    // notes.
    const { docsGatePlugin } = await import("../scripts/lib/docs-gate.mjs")
    config.plugins = [
      docsGatePlugin({ gate: configType === "PRODUCTION" }),
      componentDocsPlugin(),
      ...(config.plugins ?? []),
      react({ exclude: /\.mdx?$/ }),
      tailwindcss(),
    ]
    // The skill's compositions (docs/design-language) import "aperia-ds5" as an app would; point it at the source,
    // not dist/, so they share the stories' React contexts (tooltip, sidebar). Every subpath has its alias: one left
    // out resolves through package.json's exports to dist/, which is stale or missing in this repo.
    config.resolve = {
      ...config.resolve,
      alias: [
        { find: /^aperia-ds5$/, replacement: path.resolve(__dirname, "../components/ui/index.ts") },
        { find: /^aperia-ds5\/utils$/, replacement: path.resolve(__dirname, "../lib/utils.ts") },
        { find: /^aperia-ds5\/format$/, replacement: path.resolve(__dirname, "../lib/format.ts") },
        { find: /^aperia-ds5\/list$/, replacement: path.resolve(__dirname, "../lib/list.ts") },
        { find: /^aperia-ds5\/chart$/, replacement: path.resolve(__dirname, "../components/ui/chart/index.ts") },
        { find: /^aperia-ds5\/data-table$/, replacement: path.resolve(__dirname, "../components/ui/data-table/index.ts") },
        { find: /^aperia-ds5\/theme-provider$/, replacement: path.resolve(__dirname, "../components/theme-provider.tsx") },
        { find: "@", replacement: path.resolve(__dirname, "..") },
      ],
    }
    config.optimizeDeps = {
      ...config.optimizeDeps,
      include: [
        ...(config.optimizeDeps?.include ?? []),
        "recharts",
      ],
    }
    return config
  },
}

export default config

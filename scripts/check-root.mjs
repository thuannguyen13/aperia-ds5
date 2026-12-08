// Fails when the repo root holds a file that is not on the list below, such as a scratch script (m.mjs slipped into
// 0.4.1's commit). Reads every file git tracks or would track (untracked and not ignored). Scratch belongs in the
// session's scratchpad or a folder .gitignore keeps out. A new root file the repo needs goes on the list.
//   node scripts/check-root.mjs
import { execFileSync } from "node:child_process"
import { fileURLToPath } from "node:url"

export const ROOT_FILES = new Set([
  ".gitignore", ".mcp.json", ".prettierignore", ".prettierrc", "CHANGELOG.md", "CLAUDE.md", "CONTRIBUTING.md", "README.md",
  "components.json", "eslint.config.mjs", "figma.config.json", "package-lock.json", "package.json",
  "playwright.config.ts", "tsconfig.docs.json", "tsconfig.json", "tsconfig.lib.json", "tsconfig.tests.json",
  "tsup.config.ts", "vercel.json",
])

/** The files at the root, of those given (paths from the repo root), that are not on the list. */
export const strayRootFiles = (files) => files.filter((f) => !f.includes("/") && !ROOT_FILES.has(f))

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const files = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard"]).toString().split("\n").filter(Boolean)
  const stray = strayRootFiles(files)
  for (const f of stray)
    console.error(`${f}: a file at the repo root that is not on the list in scripts/check-root.mjs. Move scratch to the scratchpad or delete it; add a file the repo needs to ROOT_FILES.`)
  process.exit(stray.length ? 1 : 0)
}

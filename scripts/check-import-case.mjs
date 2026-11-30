#!/usr/bin/env node
// Every relative import must name a git-tracked file with its exact case. macOS matches "Tooltip.stories" to
// "tooltip.stories", so a wrong case builds locally and fails on Linux (Vercel), as it did on 2026-11-29 with
// components/ui/tooltip/Tooltip.stories.tsx imported as "tooltip.stories".
import { execFileSync } from "node:child_process"
import { existsSync, readFileSync } from "node:fs"
import { dirname, join, normalize } from "node:path"
import { fileURLToPath } from "node:url"

const EXTENSIONS = ["", ".ts", ".tsx", ".js", ".jsx", ".mjs", ".mdx", ".md", ".css", ".json", "/index.ts", "/index.tsx", "/index.js"]
const SOURCE = /\.(?:ts|tsx|js|jsx|mjs|mdx)$/
const IMPORT = /(?:from\s+|import\s*\(\s*|import\s+|require\s*\(\s*)["'](\.{1,2}\/[^"'?]+)(?:\?[^"']*)?["']/g

/** The imports in `files` (path → source) whose target exists only in another case among `tracked`. */
export function caseMismatches(files, tracked) {
  const exact = new Set(tracked)
  const lower = new Map(tracked.map((f) => [f.toLowerCase(), f]))
  const found = []
  for (const [file, text] of Object.entries(files)) {
    for (const m of text.matchAll(IMPORT)) {
      const base = normalize(join(dirname(file), m[1]))
      if (EXTENSIONS.some((ext) => exact.has(base + ext))) continue
      const near = EXTENSIONS.map((ext) => lower.get((base + ext).toLowerCase())).find(Boolean)
      if (near) found.push({ file, spec: m[1], actual: near })
    }
  }
  return found
}

/**
 * The tracked files still on disk. A file deleted but not yet committed is still in `git ls-files`; reading it crashed
 * the check (2026-11-30), and an import of it is broken whatever its case, which the typecheck reports.
 */
export const presentFiles = (tracked, exists = existsSync) => tracked.filter((file) => exists(file))

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const tracked = presentFiles(execFileSync("git", ["ls-files"], { encoding: "utf8" }).split("\n").filter(Boolean))
  const files = Object.fromEntries(
    tracked
      .filter((f) => SOURCE.test(f) && !f.startsWith("node_modules/"))
      .map((f) => [f, readFileSync(f, "utf8")])
  )
  const found = caseMismatches(files, tracked)
  for (const { file, spec, actual } of found)
    console.error(`${file}: imports "${spec}", but git tracks "${actual}". Rename the file or the import so the case matches; Linux builds (Vercel) fail on it.`)
  if (found.length) process.exit(1)
  console.log(`import case: ${Object.keys(files).length} files, every relative import matches a tracked file's case`)
}

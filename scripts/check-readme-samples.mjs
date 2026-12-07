// The code samples that tell apps how to use aperia-ds5 lint clean against the ESLint config the package ships to
// apps (eslint-config/index.mjs, `aperia-ds5/eslint`), so a sample never shows what an app's lint then rejects (2026-12-06:
// README's DataTable sample passed `noun`, which the app config errors on).
//
//   node scripts/check-readme-samples.mjs    lints every ```tsx, ```ts and ```jsx fence of the files in SAMPLE_FILES
//
// A sample is linted as written, as a .tsx file: imports, statements and a bare JSX element at the top level all parse
// (a JSX element that starts a line starts a statement).
// A sample that does not parse is wrapped in a fragment (`<>…</>`) after its imports and tried again, and fails when it
// still does not. Only the app config's rules run, which need no type information, so a name the sample never declares
// is not an error. Errors fail the check; warnings are printed.
import { readFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { ESLint } from "eslint"
import tseslint from "typescript-eslint"

import appConfig from "../eslint-config/index.mjs"

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..")

/** The files whose samples apps copy. */
export const SAMPLE_FILES = ["README.md", "docs/design-language/pages/get-started/for-developers.md"]

const eslint = new ESLint({
  cwd: ROOT,
  overrideConfigFile: true,
  overrideConfig: [
    {
      files: ["**/*.tsx"],
      languageOptions: { parser: tseslint.parser, parserOptions: { ecmaFeatures: { jsx: true } } },
    },
    ...appConfig,
  ],
})

/** The code fences of a Markdown text in TypeScript or JSX, each with the line its code starts on (1-based). */
export function samplesOf(text) {
  const samples = []
  let fence // the open fence: { code, line } for a sample, or { code: undefined } for a fence in another language
  text.split("\n").forEach((line, i) => {
    const marker = line.match(/^\s*```\s*(\S*)/)
    if (!marker) return fence?.code?.push(line)
    if (fence) {
      if (fence.code) samples.push({ line: fence.line, code: fence.code.join("\n") })
      fence = undefined
    } else fence = /^(tsx|ts|jsx|typescript|javascript|js)$/.test(marker[1]) ? { line: i + 2, code: [] } : {}
  })
  return samples
}

/** A sample's body wrapped in a fragment after its imports, for a run of JSX that is not one element. */
function wrapped(code) {
  const lines = code.split("\n")
  const body = lines.findIndex((l) => l.trim() && !/^\s*(import\b|\/\/)/.test(l) && !/^\s*(from\b|[}{,])/.test(l))
  if (body < 0) return { code, offset: 0 }
  return { code: [...lines.slice(0, body), "const __sample = (<>", ...lines.slice(body), "</>)"].join("\n"), offset: 1, at: body }
}

/** The problems of one sample, as { line, severity, message } with the line counted from the sample's first line. */
export async function lintSample(code) {
  const lint = async (text) => (await eslint.lintText(text, { filePath: join(ROOT, "sample.tsx") }))[0].messages
  // A JSX element at the start of a line opens a statement of its own, as a reader sees it; the ";" keeps the parser from
  // reading it as a comparison with the line above ("]" then "<DataTable"). It adds no line, so line numbers hold.
  code = code.replace(/^(?=<[A-Za-z>])/gm, ";")
  let messages = await lint(code)
  if (messages.some((m) => m.fatal)) {
    const w = wrapped(code)
    const again = await lint(w.code)
    if (!again.some((m) => m.fatal))
      messages = again.map((m) => ({ ...m, line: m.line > w.at ? m.line - w.offset : m.line }))
  }
  return messages.map((m) => ({
    line: m.line,
    severity: m.fatal || m.severity === 2 ? "error" : "warning",
    message: m.fatal ? `does not parse (${m.message}): write the sample as code an app could paste` : `${m.message} (${m.ruleId})`,
  }))
}

/** The problems of every sample in a Markdown file, each as "file:line  level  message". */
export async function checkFile(file, text) {
  const out = []
  for (const sample of samplesOf(text))
    for (const p of await lintSample(sample.code))
      out.push({ where: `${file}:${sample.line + p.line - 1}`, severity: p.severity, message: p.message })
  return out
}

async function main() {
  const found = []
  for (const file of SAMPLE_FILES) found.push(...(await checkFile(file, readFileSync(join(ROOT, file), "utf8"))))
  for (const f of found) console.error(`${f.where}  ${f.severity}  ${f.message}`)
  const errors = found.filter((f) => f.severity === "error").length
  if (errors) {
    console.error(
      `\nreadme-samples: ${errors} error(s). A sample shows what apps copy, so it passes the app config (aperia-ds5/eslint): fix the sample as the message says.`
    )
    process.exit(1)
  }
  console.log(`readme-samples: the code samples of ${SAMPLE_FILES.join(", ")} pass the app config`)
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main()

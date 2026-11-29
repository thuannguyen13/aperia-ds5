import { readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import AxeBuilder from "@axe-core/playwright"
import type { BrowserContext } from "@playwright/test"
import { test, expect, openStory } from "../support"

// The accessibility scan: axe on every story in Storybook's index.json, in the default (light) theme at 1440 wide.
// tests/a11y/baseline.json holds, per story, the axe rules it breaks today, so the scan is green now and fails on a
// violation that is new: a rule a story did not break before, or a new story that breaks one. A violation that goes
// away is listed at the end of the run; shrink the baseline then.
//
//   npm run test:a11y                               scan, against the baseline
//   UPDATE_A11Y_BASELINE=1 npm run test:a11y        scan, and write today's violations as the baseline
//   A11Y_PAGES=4 npm run test:a11y                  how many stories load at once (default 6)
//   A11Y_DETAILS=test-results/a11y.json npm run test:a11y   also write every violation, with its elements, there
//
// The test-only stories (tagged behavior-test, tests/behavior/stories) are left out: they are scaffolding for the
// behavior tests. Rules that judge the whole document rather than what a story renders are off, since every story
// sits alone in Storybook's frame with no page around it.
const DOCUMENT_RULES = [
  "region",
  "landmark-one-main",
  "page-has-heading-one",
  "bypass",
  "document-title",
  "html-has-lang",
]
/** The baseline's name for a story that did not render, so it was not scanned. */
const DID_NOT_RENDER = "story-did-not-render"

const BASELINE = fileURLToPath(new URL("./baseline.json", import.meta.url))
const UPDATE = process.env.UPDATE_A11Y_BASELINE === "1"
const PAGES = Number(process.env.A11Y_PAGES ?? 6)
const DETAILS = process.env.A11Y_DETAILS

type Entry = { id: string; type: string; title: string; tags?: string[] }
type Found = { rule: string; impact: string; help: string; nodes?: number; target: string }

async function scan(context: BrowserContext, ids: string[]) {
  const results = new Map<string, Found[]>()
  const queue = [...ids]
  const worker = async () => {
    const page = await context.newPage()
    for (let id = queue.shift(); id; id = queue.shift()) {
      try {
        await openStory(page, id)
        const { violations } = await new AxeBuilder({ page }).disableRules(DOCUMENT_RULES).analyze()
        results.set(
          id,
          violations.map((v) => ({
            rule: v.id,
            impact: v.impact ?? "",
            help: v.help,
            nodes: v.nodes.length,
            target: v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(", "),
          }))
        )
      } catch (error) {
        const message = String((error as Error).message ?? error).split("\n")[0]
        results.set(id, [{ rule: DID_NOT_RENDER, impact: "", help: message, target: "" }])
      }
    }
    await page.close()
  }
  await Promise.all(Array.from({ length: PAGES }, worker))
  return results
}

test("No story breaks an accessibility rule that its baseline does not list", async ({ context, baseURL }) => {
  const index = (await (await fetch(`${baseURL}/index.json`)).json()) as { entries: Record<string, Entry> }
  const ids = Object.values(index.entries)
    .filter((e) => e.type === "story" && !e.tags?.includes("behavior-test"))
    .map((e) => e.id)
    .sort()
  const results = await scan(context, ids)
  if (DETAILS) writeFileSync(DETAILS, JSON.stringify(Object.fromEntries([...results].filter(([, f]) => f.length)), null, 2))

  const today: Record<string, string[]> = {}
  for (const id of ids) {
    const rules = [...new Set((results.get(id) ?? []).map((f) => f.rule))].sort()
    if (rules.length) today[id] = rules
  }
  if (UPDATE) {
    writeFileSync(BASELINE, JSON.stringify(today, null, 2) + "\n")
    console.log(`Wrote ${Object.keys(today).length} stories with violations to tests/a11y/baseline.json`)
    return
  }

  const baseline = JSON.parse(readFileSync(BASELINE, "utf8")) as Record<string, string[]>
  const fresh: string[] = []
  for (const [id, found] of results)
    for (const f of found)
      if (!baseline[id]?.includes(f.rule))
        fresh.push(`  ${id}: ${f.rule}${f.impact ? ` (${f.impact})` : ""}, ${f.help}${f.target ? `\n      at ${f.target}` : ""}`)
  const gone: string[] = []
  for (const [id, rules] of Object.entries(baseline))
    for (const rule of rules) if (!today[id]?.includes(rule)) gone.push(`  ${id}: ${rule}`)

  if (gone.length)
    console.log(
      `\n${gone.length} baseline violation(s) no longer found; shrink the baseline with UPDATE_A11Y_BASELINE=1:\n${gone.join("\n")}\n`
    )
  expect(
    fresh,
    `${fresh.length} new accessibility violation(s), not in tests/a11y/baseline.json. Fix them; or, for a violation ` +
      `that must stay, add the rule to its story in the baseline:\n${fresh.join("\n")}\n`
  ).toEqual([])
})

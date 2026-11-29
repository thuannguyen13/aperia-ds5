import type { FullResult, Reporter, TestCase, TestResult } from "@playwright/test/reporter"
import { KNOWN_BUG_MESSAGE } from "./test"

// Lists the known-bug tests at the end of a run (knownBug() in tests/support/test.ts), and fails the run when one of
// them is not doing its job: it passes (the bug is fixed, so its test.fail marker must go), it fails for some other
// reason than its bug, or it carries knownBug() without being declared with test.fail.

type Row = { test: TestCase; result: TestResult; bug: string }

export default class KnownBugsReporter implements Reporter {
  private rows: Row[] = []

  onTestEnd(test: TestCase, result: TestResult) {
    const bug = test.annotations.find((a) => a.type === "known-bug")?.description
    if (!bug) return
    // A retried test reports each try; keep the last.
    this.rows = this.rows.filter((r) => r.test.id !== test.id)
    this.rows.push({ test, result, bug })
  }

  async onEnd(result: FullResult): Promise<{ status?: FullResult["status"] } | undefined> {
    if (!this.rows.length) return undefined
    const where = (t: TestCase) => `${t.location.file.replace(process.cwd() + "/", "")}:${t.location.line}`
    const lines: string[] = []
    let wrong = 0
    for (const { test, result: r, bug } of this.rows) {
      const message = r.errors.map((e) => e.message ?? "").join("\n")
      let state: string
      if (r.status === "skipped") state = "skipped"
      else if (test.expectedStatus !== "failed") {
        state = "NOT DECLARED WITH test.fail: knownBug() goes with test.fail(title, knownBug(...), body)"
        wrong++
      } else if (r.status === "passed") {
        state = "PASSES: the bug looks fixed. Remove test.fail, and change the page sentence that describes the bug"
        wrong++
      } else if (!message.includes(KNOWN_BUG_MESSAGE)) {
        const first = message.split("\n").find((l) => l.trim()) ?? r.status
        state = `FAILS FOR ANOTHER REASON (not on its expectFixed check): ${first.trim()}`
        wrong++
      } else state = "still present"
      lines.push(`  ${state === "still present" ? "-" : "!"} ${test.title}\n      ${bug}\n      ${where(test)}: ${state}`)
    }
    console.log(`\nKnown bugs: ${this.rows.length} test(s) that assert the correct behavior and fail until it is fixed\n${lines.join("\n")}\n`)
    if (wrong) {
      console.log(`${wrong} known-bug test(s) need attention (marked !).\n`)
      return { status: "failed" }
    }
    return result.status === "passed" ? undefined : { status: result.status }
  }

  printsToStdio() {
    return false
  }
}

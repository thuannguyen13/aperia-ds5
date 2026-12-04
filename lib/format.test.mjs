import { test } from "node:test"
import assert from "node:assert/strict"
import { recordEvent } from "./format.ts"

// A record's Created and Updated values (Copy, Dates, times, and values).
const moment = new Date("2026-11-03T20:05:00Z")

test("recordEvent writes the moment with its zone, then who", () =>
  assert.equal(recordEvent(moment, "Dana Whitfield"), "11/03/2026 02:05 PM CST · Dana Whitfield"))

test("recordEvent writes the moment alone when no one did it", () => {
  assert.equal(recordEvent(moment), "11/03/2026 02:05 PM CST")
  assert.equal(recordEvent(moment, "  "), "11/03/2026 02:05 PM CST")
})

test("recordEvent takes another zone", () =>
  assert.equal(recordEvent(moment, "Sam Lee", "America/New_York"), "11/03/2026 03:05 PM EST · Sam Lee"))

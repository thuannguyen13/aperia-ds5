import { test } from "node:test"
import assert from "node:assert/strict"
import { ago, formatRelativeTime, recordEvent } from "./format.ts"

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

// How long ago (Copy, Dates, times, and values). Now is 11/03/2026 02:05 PM in Chicago.
const now = moment.getTime()
const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

for (const [passed, words] of [
  [-5 * MINUTE, "Just now"],
  [MINUTE - 1, "Just now"],
  [MINUTE, "1m ago"],
  [HOUR - 1, "59m ago"],
  [HOUR, "1h ago"],
  [DAY - 1, "23h ago"],
  [DAY, "1d ago"],
  [6 * DAY, "6d ago"],
  [7 * DAY, "1w ago"],
  [29 * DAY, "4w ago"],
  [30 * DAY, "1mo ago"],
  [364 * DAY, "12mo ago"],
  [365 * DAY, "1y ago"],
])
  test(`formatRelativeTime writes "${words}" for a moment ${passed / MINUTE} minutes old`, () =>
    assert.equal(formatRelativeTime(new Date(now - passed), undefined, now), words))

test("formatRelativeTime counts a YYYY-MM-DD day in days, never hours", () => {
  assert.equal(formatRelativeTime("2026-11-03", undefined, now), "Today")
  assert.equal(formatRelativeTime("2026-11-02", undefined, now), "1d ago")
})

test("ago, the deprecated name, is still the same function", () => assert.equal(ago, formatRelativeTime))

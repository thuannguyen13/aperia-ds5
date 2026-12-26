import { test } from "node:test"
import assert from "node:assert/strict"
import * as format from "./format.ts"
import * as search from "./search.ts"
import { formatCount, formatCurrency, formatList, formatPercent, formatRelativeTime, getInitials, recordEvent } from "./format.ts"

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

// Amounts (Money and Numbers).
for (const [value, options, words] of [
  [1250, undefined, "$1,250"],
  [12.5, undefined, "$12.50"],
  [1250, { cents: true }, "$1,250.00"],
  [12.5, { cents: false }, "$13"],
  [-125.5, undefined, "($125.50)"],
  [1250, { currency: "USD" }, "$1,250"],
])
  test(`formatCurrency writes ${value} with ${JSON.stringify(options ?? {})} as "${words}"`, () =>
    assert.equal(formatCurrency(value, options), words))

test("formatPercent rounds, and is null with nothing to divide by", () => {
  assert.equal(formatPercent(42, 100), "42%")
  assert.equal(formatPercent(1, 3), "33%")
  assert.equal(formatPercent(1, 0), null)
})

test("formatCount writes the count with its noun", () => {
  assert.equal(formatCount(1, "prospect", "prospects"), "1 prospect")
  assert.equal(formatCount(0, "prospect", "prospects"), "0 prospects")
  assert.equal(formatCount(1200, "prospect", "prospects"), "1,200 prospects")
})

test("formatList joins names with the serial comma", () => {
  assert.equal(formatList(["Acme"]), "Acme")
  assert.equal(formatList(["Acme", "Globex"]), "Acme and Globex")
  assert.equal(formatList(["Acme", "Globex", "Initech"]), "Acme, Globex, and Initech")
})

test("getInitials takes two at most", () => {
  assert.equal(getInitials("Maria Chen"), "MC")
  assert.equal(getInitials("maria del carmen"), "MD")
})

for (const [old, renamed] of [
  ["ago", "formatRelativeTime"],
  ["money", "formatCurrency"],
  ["today", "getToday"],
  ["percent", "formatPercent"],
  ["initials", "getInitials"],
  ["plural", "formatCount"],
  ["listed", "formatList"],
])
  test(`${old}, the deprecated name of ${renamed}, is still the same function`, () => {
    assert.equal(typeof format[renamed], "function")
    assert.equal(format[old], format[renamed])
  })

test("matches, the deprecated name of matchesSearch, is still the same function", () => {
  assert.equal(typeof search.matchesSearch, "function")
  assert.equal(search.matches, search.matchesSearch)
})

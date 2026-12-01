// An Anatomy drawing numbers its parts in reading order: top to bottom, and left to right within a line. A part that
// holds another comes before it (the toolbar before its search). Anatomy runs this on every drawing it measures and
// marks the drawing with `data-anatomy-misordered`, so a page check or a reviewer sees a number out of order.

export type PartBox = {
  n: number
  left: number
  top: number
  right: number
  bottom: number
}

const holds = (outer: PartBox, inner: PartBox) =>
  outer.left <= inner.left + 1 &&
  outer.top <= inner.top + 1 &&
  outer.right >= inner.right - 1 &&
  outer.bottom >= inner.bottom - 1 &&
  (outer.right - outer.left) * (outer.bottom - outer.top) >
    (inner.right - inner.left) * (inner.bottom - inner.top)

/** Two parts on one line: they overlap by at least half the shorter one's height. */
const oneLine = (a: PartBox, b: PartBox) => {
  const overlap = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)
  return overlap >= Math.min(a.bottom - a.top, b.bottom - b.top) / 2
}

/** Whether `a` reads before `b`. */
export function readsBefore(a: PartBox, b: PartBox) {
  if (holds(a, b)) return true
  if (holds(b, a)) return false
  if (oneLine(a, b)) return a.left < b.left
  return a.top < b.top
}

/**
 * The numbers that come too early: each `n` whose part reads after part `n + 1`. Only the first box of each number
 * counts (a part drawn twice, for a phone and a desktop, is checked where it first shows).
 */
export function misordered(parts: PartBox[]) {
  const first = new Map<number, PartBox>()
  for (const part of parts) if (!first.has(part.n)) first.set(part.n, part)
  const numbers = [...first.keys()].sort((a, b) => a - b)
  const wrong: number[] = []
  for (let i = 0; i + 1 < numbers.length; i++) {
    const [a, b] = [first.get(numbers[i])!, first.get(numbers[i + 1])!]
    if (readsBefore(b, a)) wrong.push(a.n)
  }
  return wrong
}

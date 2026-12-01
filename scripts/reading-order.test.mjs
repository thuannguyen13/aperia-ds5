// An Anatomy drawing numbers its parts in reading order (docs/design-language/reading-order.ts): a pass case and a fail
// case for each way two parts can sit. Run: npm run test:docs
import assert from "node:assert/strict"
import { test } from "node:test"

import { misordered } from "../docs/design-language/reading-order.ts"

const box = (n, left, top, right, bottom) => ({ n, left, top, right, bottom })

test("a part that holds another comes first", () => {
  const toolbar = [0, 0, 600, 40]
  const search = [10, 4, 200, 36]
  assert.deepEqual(misordered([box(1, ...toolbar), box(2, ...search)]), [])
  assert.deepEqual(misordered([box(1, ...search), box(2, ...toolbar)]), [1])
})

test("on one line, left comes before right", () => {
  const name = [16, 50, 120, 70]
  const actions = [560, 46, 588, 74]
  assert.deepEqual(misordered([box(1, ...name), box(2, ...actions)]), [])
  assert.deepEqual(misordered([box(1, ...actions), box(2, ...name)]), [1])
})

test("on different lines, top comes before bottom, whatever their x", () => {
  const actions = [560, 46, 588, 74]
  const row = [0, 140, 600, 180]
  assert.deepEqual(misordered([box(1, ...actions), box(2, ...row)]), [])
  assert.deepEqual(misordered([box(1, ...row), box(2, ...actions)]), [1])
})

test("only each number's first box counts, and gaps in the numbers are skipped", () => {
  const parts = [
    box(1, 0, 0, 100, 20),
    box(1, 0, 500, 100, 520),
    box(3, 0, 40, 100, 60),
  ]
  assert.deepEqual(misordered(parts), [])
})

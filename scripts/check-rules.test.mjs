import { test } from "node:test"
import assert from "node:assert/strict"
import { RULE_WORDS, ruleProblem } from "./check-rules.mjs"

test("a rule with a paths list passes", () =>
  assert.equal(ruleProblem("r.md", '---\npaths:\n  - "components/**/*.tsx"\n  - "lib/**"\n---\n\n# Rule\n'), null))

test("a rule with no frontmatter fails, since it would load in every session", () =>
  assert.match(ruleProblem("r.md", "# Rule\n"), /^r\.md: no frontmatter\. Start it with ---/))

test("a field other than paths fails", () =>
  assert.match(ruleProblem("r.md", '---\ndescription: x\n---\n'), /must hold only "paths:"/))

test("an empty paths list fails", () => assert.match(ruleProblem("r.md", "---\npaths:\n---\n"), /lists no glob/))

test("an unquoted glob fails", () =>
  assert.match(ruleProblem("r.md", "---\npaths:\n  - components/**\n---\n"), /is not a quoted glob/))

test("a rule over the word limit fails and says to point to its guideline", () => {
  const head = '---\npaths:\n  - "components/**"\n---\n'
  assert.equal(ruleProblem("r.md", `${head}${"word ".repeat(RULE_WORDS)}`), null)
  assert.match(ruleProblem("r.md", `${head}${"word ".repeat(RULE_WORDS + 1)}`), /over 120\. A rule points to its guideline by path#heading/)
})

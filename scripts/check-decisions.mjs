// The decision record speaks of the library, not of the apps: an entry says "an app", never an app's or a product's
// name, so a decision reads as a general rule and no app is singled out. The names are the Aperia apps that use the
// library and the products we compare against; add one here when a new name turns up.
import { readFileSync } from "node:fs"

export const APP_NAMES = ["Risk", "Titan", "Sales Portal", "Ask Nanci", "Linear"]

/** Each line of the decision record that names an app, as "file:line: what to do". */
export function appNamesIn(file, text) {
  const names = new RegExp(`\\b(${APP_NAMES.join("|")})\\b`, "g")
  return text.split("\n").flatMap((line, at) => {
    const found = [...new Set([...line.matchAll(names)].map(([name]) => name))]
    return found.length
      ? [`${file}:${at + 1}: names ${found.join(", ")}. Write "an app" or "another product", so the decision reads as a general rule.`]
      : []
  })
}

const isMain = import.meta.url === `file://${process.argv[1]}`
if (isMain) {
  const file = "docs/decisions.md"
  const found = appNamesIn(file, readFileSync(file, "utf8"))
  if (found.length) {
    console.error(found.join("\n"))
    process.exit(1)
  }
  console.log("check-decisions: no app named in the decision record.")
}

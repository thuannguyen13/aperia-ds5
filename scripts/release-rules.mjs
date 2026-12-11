// The rules a branch name and a release must meet, as plain functions with no git or file access, so their cases in
// scripts/release-rules.test.mjs run as they are. scripts/check-branch.mjs and scripts/check-release.mjs feed them.
// Each returns a list of problems, each saying what to do instead; an empty list passes.

/** Long-lived branches; every other branch is a short one under a prefix from `dev` (docs/guidelines/workflow.md#branches). */
export const FIXED_BRANCHES = ["main", "dev"]
export const BRANCH_PREFIXES = ["feat", "fix", "docs", "chore", "exp"]
const SLUG = /^[a-z0-9][a-z0-9.-]*$/

/** Problems with a branch's name, such as `feat/split-view`. */
export function branchProblems(name) {
  if (FIXED_BRANCHES.includes(name)) return []
  const [prefix, ...rest] = name.split("/")
  const slug = rest.join("/")
  const hint = `Name it ${BRANCH_PREFIXES.map((p) => `${p}/<name>`).join(", ")} (lowercase, digits, dots and dashes), or push to ${FIXED_BRANCHES.join(" or ")}: git branch -m <new-name>.`
  if (!BRANCH_PREFIXES.includes(prefix) || rest.length !== 1 || !SLUG.test(slug)) {
    return [`Branch "${name}" doesn't follow the branch names. ${hint}`]
  }
  return []
}

const SEMVER = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$/

/** `{ major, minor, patch, pre }` for a version such as `0.5.0-exp.1`, or null. */
export function parseVersion(text) {
  const m = SEMVER.exec(text)
  if (!m) return null
  return { major: +m[1], minor: +m[2], patch: +m[3], pre: m[4] ?? null }
}

const base = (v) => `${v.major}.${v.minor}.${v.patch}`
const compare = (a, b) => a.major - b.major || a.minor - b.minor || a.patch - b.patch

/** The newest released version among git tags such as `v0.4.2`, leaving out prereleases and `except`. */
export function latestRelease(tags, except) {
  let best = null
  for (const tag of tags) {
    const v = parseVersion(tag.replace(/^v/, ""))
    if (!v || v.pre || tag.replace(/^v/, "") === except) continue
    if (!best || compare(v, best) > 0) best = v
  }
  return best && base(best)
}

/** The text under a `## <heading>` of the changelog, up to the next `## `; null when there is no such heading. */
export function changelogSection(changelog, heading) {
  const lines = changelog.split("\n")
  const start = lines.findIndex((line) => line.trim() === `## ${heading}`)
  if (start === -1) return null
  const end = lines.findIndex((line, i) => i > start && line.startsWith("## "))
  return lines.slice(start + 1, end === -1 ? undefined : end).join("\n")
}

const hasEntries = (section) => /^\s*[-*] /m.test(section ?? "")
const hasBreaking = (section) => /^\s*[-*] .*\bBreaking\b/m.test(section ?? "")

/**
 * Problems with releasing `version` after `previous` (the newest released version, or null for the first), given the
 * changelog. A release is one step up: the patch for fixes only, the middle number (on 0.x) or the first (from 1.0) for
 * a breaking change, since npm's `^0.4.0` takes every 0.4.x and `^1.2.0` every 1.x. A prerelease (`0.5.0-beta.1` to try the next release, `0.5.0-exp.1` for an experiment) is
 * checked against the Unreleased section; a release needs its own `## <version>` section and an empty Unreleased.
 */
export function releaseProblems({ version, previous, changelog }) {
  const next = parseVersion(version)
  if (!next) return [`package.json's version "${version}" isn't a version such as 0.5.0 or 0.5.0-exp.1.`]
  const problems = []

  const unreleased = changelogSection(changelog, "[Unreleased]")
  const own = changelogSection(changelog, version)
  let section
  if (next.pre) {
    section = unreleased
  } else {
    section = own
    if (own === null) {
      problems.push(`CHANGELOG.md has no "## ${version}" section. Rename "## [Unreleased]" to "## ${version}" and start an empty "## [Unreleased]" above it.`)
    } else if (!hasEntries(own)) {
      problems.push(`CHANGELOG.md's "## ${version}" section lists nothing. Move the release's entries under it.`)
    }
    if (hasEntries(unreleased)) {
      problems.push(`CHANGELOG.md's "## [Unreleased]" still lists entries. Move them under "## ${version}" before releasing.`)
    }
  }

  const prev = previous && parseVersion(previous)
  if (!prev) return problems
  const order = compare(next, prev)
  if (order < 0 || (order === 0 && !next.pre)) {
    problems.push(`${version} isn't newer than the last release, ${previous}. Bump package.json's version.`)
    return problems
  }
  if (order === 0) {
    problems.push(`The prerelease ${version} leads up to ${previous}, which is already released. Number it for the next release, such as ${prev.major}.${prev.minor + 1}.0-${next.pre}.`)
    return problems
  }

  const step =
    next.major === prev.major + 1 && next.minor === 0 && next.patch === 0
      ? "major"
      : next.major === prev.major && next.minor === prev.minor + 1 && next.patch === 0
        ? "minor"
        : next.major === prev.major && next.minor === prev.minor && next.patch === prev.patch + 1
          ? "patch"
          : null
  if (!step) {
    problems.push(`${base(next)} skips a version after ${previous}. Use ${prev.major}.${prev.minor}.${prev.patch + 1} (fixes), ${prev.major}.${prev.minor + 1}.0 or ${prev.major + 1}.0.0.`)
    return problems
  }

  if (hasBreaking(section)) {
    const needed = prev.major === 0 ? "minor" : "major"
    const ok = needed === "minor" ? step !== "patch" : step === "major"
    if (!ok) {
      const want = needed === "minor" ? `${prev.major}.${prev.minor + 1}.0` : `${prev.major + 1}.0.0`
      problems.push(`The changelog lists a Breaking change, but ${base(next)} is a ${step} step after ${previous}: apps on ^${previous} would take it without asking. Release it as ${want}${next.pre ? `-${next.pre}` : ""}, or move the breaking change to that release.`)
    }
  }
  return problems
}

/**
 * The npm tag a prerelease goes under, by its name: `0.5.0-beta.1`, the next release to try, under `beta`;
 * `0.5.0-exp.1`, an experiment, under `experimental`.
 */
export function prereleaseTag(pre) {
  const name = pre.split(".")[0]
  return { beta: "beta", exp: "experimental" }[name] ?? name
}

// Files an app's agent reads from node_modules: the skill, the changelog, and the index of the design pages.
const PACKED = ["CHANGELOG.md", "plugins/aperia-ds5/skills/design/SKILL.md"]
/** The design pages' index in the package, which `npm run build:lib` writes (scripts/llms-txt.mjs --package). */
export const DOCS_INDEX = "dist/docs/llms.txt"
const DOCS_FIX = "Run npm run build:lib, which writes dist/docs with node scripts/llms-txt.mjs --package, and keep that step in build:lib."

/**
 * Problems with what npm would pack, given its file paths and the text of the packed dist/docs/llms.txt (null when
 * absent). A test file is a problem (eslint-app/config.test.mjs shipped in 0.4.2), and so is a missing file an app's
 * agent reads from node_modules: the skill, the changelog, the docs index, or a page the index links.
 */
export function packProblems(files, docsIndex = null) {
  const problems = [
    ...files
      .filter((f) => /\.(test|spec)\.[cm]?[jt]sx?$/.test(f))
      .map((f) => `${f} is in the package but is a test. Leave it out with a "!" pattern in package.json "files".`),
    ...PACKED.filter((f) => !files.includes(f)).map(
      (f) => `${f} is missing from the package. The skill tells an app's agent to read it from node_modules; add it to package.json "files".`,
    ),
  ]
  if (!files.includes(DOCS_INDEX) || docsIndex === null) {
    problems.push(`${DOCS_INDEX} is missing from the package, so an app's agent has no design pages for its version. ${DOCS_FIX}`)
    return problems
  }
  const linked = [...docsIndex.matchAll(/\]\((\.\/llms\/[^)\s]+\.md)\)/g)].map((m) => `dist/docs/${m[1].slice(2)}`)
  if (!linked.length) problems.push(`${DOCS_INDEX} links no page by ./llms/<path>.md, so the packed index points nowhere. ${DOCS_FIX}`)
  const missing = linked.filter((f) => !files.includes(f))
  if (missing.length) {
    problems.push(`${missing.length} page(s) that ${DOCS_INDEX} lists are missing from the package, such as ${missing.slice(0, 3).join(", ")}. ${DOCS_FIX}`)
  }
  return problems
}

/**
 * Problems with the lint config an app imports: every relative import in a packed eslint-app or eslint-rules file must
 * be packed too, or `import aperia from "aperia-ds5/eslint"` fails in the app. package.json "files" lists each rule by
 * name, so a new rule is easy to leave out. `read(path)` gives a packed file's text.
 */
export function importProblems(files, read) {
  const problems = []
  for (const file of files.filter((f) => /^eslint-(app|rules)\/[^/]+\.mjs$/.test(f))) {
    for (const [, spec] of read(file).matchAll(/^\s*(?:import|export)\b[^;]*?from\s+["'](\.{1,2}\/[^"']+)["']/gm)) {
      const target = new URL(spec, `file:///${file}`).pathname.slice(1)
      if (!files.includes(target))
        problems.push(`${file} imports ${target}, which is missing from the package, so an app's lint config would fail to load. Add "${target}" to package.json "files".`)
    }
  }
  return problems
}

/**
 * Problems with package.json's scripts: `npm publish` runs prepare, which runs build:lib, and build:lib writes the docs
 * into dist/docs, so a published package always holds the pages of its own version.
 */
export function buildScriptProblems(scripts = {}) {
  const problems = []
  if (!/\bnode scripts\/llms-txt\.mjs --package\b/.test(scripts["build:lib"] ?? "")) {
    problems.push(`package.json's build:lib does not run node scripts/llms-txt.mjs --package, so the package would ship without dist/docs. Add it after tsup: "... && node scripts/llms-txt.mjs --package".`)
  }
  if (!/\bnpm run build:lib\b/.test(scripts.prepare ?? "")) {
    problems.push(`package.json's prepare does not run npm run build:lib, so npm publish would pack an old dist/. Start prepare with "npm run build:lib".`)
  }
  return problems
}

/** Problems with where a release is published from: a release from `main`, a prerelease under its own npm tag. */

export function publishProblems({ version, branch, clean, npmTag }) {
  const v = parseVersion(version)
  const problems = []
  if (!clean) problems.push("The working tree has changes. Commit or stash them, so what is published is what is tagged.")
  if (v && !v.pre && branch !== "main") {
    problems.push(`A release is published from main, not "${branch}". Merge dev into main, then publish from main.`)
  }
  if (v && v.pre && (!npmTag || npmTag === "latest")) {
    problems.push(`The prerelease ${version} would go under the "latest" tag, which every app installs. Publish it with --tag ${prereleaseTag(v.pre)}.`)
  }
  return problems
}

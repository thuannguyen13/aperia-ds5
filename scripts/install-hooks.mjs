// Points this checkout's git at .githooks (the pre-push hook), as `npm run hooks` does, from `prepare`. It runs only
// when someone ran npm in this checkout itself, so an app that installs aperia-ds5 never has its git touched:
//   - npm runs `prepare` for an install from git, in a temporary clone; INIT_CWD is then the app's folder, not this one.
//   - npm does not run `prepare` for an install from the registry or a tarball.
// It never fails the install: with no git, no repository, or a hooks path someone set by hand, it does nothing.
import { execFileSync } from "node:child_process"
import { existsSync, realpathSync } from "node:fs"

const real = (path) => {
  try {
    return realpathSync(path)
  } catch {
    return undefined
  }
}
const git = (...args) => {
  try {
    return execFileSync("git", args, { stdio: ["ignore", "pipe", "ignore"] }).toString().trim()
  } catch {
    return undefined
  }
}

const here = real(process.cwd())
const ranHere = process.env.INIT_CWD !== undefined && real(process.env.INIT_CWD) === here
const top = ranHere && existsSync(".githooks/pre-push") ? git("rev-parse", "--show-toplevel") : undefined

if (top !== undefined && real(top) === here) {
  const current = git("config", "--get", "core.hooksPath")
  if (current === undefined || current === "") {
    if (git("config", "core.hooksPath", ".githooks") !== undefined)
      console.log("install-hooks: git now runs .githooks/pre-push before each push from this checkout")
  } else if (current !== ".githooks") {
    console.log(`install-hooks: core.hooksPath is ${current}, left as it is (npm run hooks sets .githooks)`)
  }
}

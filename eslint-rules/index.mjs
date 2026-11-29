// Local ESLint rules for this repo. Used by `eslint.config.mjs` as the `aperia` plugin.
import motionReduce from "./motion-reduce.mjs"
import propNotForwarded from "./prop-not-forwarded.mjs"

export default {
  meta: { name: "aperia-local" },
  rules: {
    "motion-reduce": motionReduce,
    "prop-not-forwarded": propNotForwarded,
  },
}

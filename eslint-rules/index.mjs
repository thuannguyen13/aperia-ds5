// Local ESLint rules for this repo. Used by `eslint.config.mjs` as the `aperia` plugin. `split-container-step` and
// `toggle-group-required` also reach apps through `eslint-config/`, so they ship in the package (package.json `files`).
import anatomyReal from "./anatomy-real.mjs"
import listPagerInCardFooter from "./list-pager-in-card-footer.mjs"
import motionReduce from "./motion-reduce.mjs"
import propNotForwarded from "./prop-not-forwarded.mjs"
import splitContainerStep from "./split-container-step.mjs"
import toggleGroupRequired from "./toggle-group-required.mjs"

export default {
  meta: { name: "aperia-local" },
  rules: {
    "anatomy-real": anatomyReal,
    "list-pager-in-card-footer": listPagerInCardFooter,
    "motion-reduce": motionReduce,
    "prop-not-forwarded": propNotForwarded,
    "split-container-step": splitContainerStep,
    "toggle-group-required": toggleGroupRequired,
  },
}

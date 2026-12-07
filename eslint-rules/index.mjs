// Local ESLint rules for this repo. Used by `eslint.config.mjs` as the `aperia` plugin. `split-container-step`,
// `toggle-group-required`, `control-in-field`, `no-size-override`, `button-size-in-context`, `part-order`, `lone-toolbar-actions` and `record-event-labels` also reach apps through `eslint-config/`, so they ship in the
// package (package.json `files`), with `no-hand-built-control`, whose class reader `no-size-override` imports.
import anatomyReal from "./anatomy-real.mjs"
import buttonSizeInContext from "./button-size-in-context.mjs"
import componentStoryByName from "./component-story-by-name.mjs"
import controlInField from "./control-in-field.mjs"
import listPagerInCardFooter from "./list-pager-in-card-footer.mjs"
import loneToolbarActions from "./lone-toolbar-actions.mjs"
import motionReduce from "./motion-reduce.mjs"
import nameTitleCase from "./name-title-case.mjs"
import noChildrenApi from "./no-children-api.mjs"
import noHandBuiltControl from "./no-hand-built-control.mjs"
import noSizeOverride from "./no-size-override.mjs"
import partOrder from "./part-order.mjs"
import recordEventLabels from "./record-event-labels.mjs"
import propNotForwarded from "./prop-not-forwarded.mjs"
import splitContainerStep from "./split-container-step.mjs"
import toggleGroupRequired from "./toggle-group-required.mjs"

export default {
  meta: { name: "aperia-local" },
  rules: {
    "anatomy-real": anatomyReal,
    "button-size-in-context": buttonSizeInContext,
    "component-story-by-name": componentStoryByName,
    "control-in-field": controlInField,
    "list-pager-in-card-footer": listPagerInCardFooter,
    "lone-toolbar-actions": loneToolbarActions,
    "motion-reduce": motionReduce,
    "name-title-case": nameTitleCase,
    "no-children-api": noChildrenApi,
    "no-hand-built-control": noHandBuiltControl,
    "no-size-override": noSizeOverride,
    "part-order": partOrder,
    "prop-not-forwarded": propNotForwarded,
    "record-event-labels": recordEventLabels,
    "split-container-step": splitContainerStep,
    "toggle-group-required": toggleGroupRequired,
  },
}

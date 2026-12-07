import { Source } from "@storybook/addon-docs/blocks"
import { Captioned } from "../blocks"
import { baseCssTemplate } from "../base-css-template"
import baseCss from "../../../styles/base.css?raw"

/** Color's Code tab: the color tokens of base.css, built from base.css at build time, with Storybook's copy button. */
export const BaseCssTemplate = () => (
  <Captioned caption="Every color token of base.css with today's values, as a file to copy into an app.">
    <Source code={baseCssTemplate(baseCss)} language="css" dark />
  </Captioned>
)

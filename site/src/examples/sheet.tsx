import { LiveOptions } from "../blocks"
import { EdgeThumb } from "./panel-thumbs"

// The Sheet page's live parts: each side drawn where its panel opens.

export const sheetExamples = {
  Sides: (
    <LiveOptions
      items={{
        right: <EdgeThumb side="right" />,
        left: <EdgeThumb side="left" />,
        bottom: <EdgeThumb side="bottom" />,
        top: <EdgeThumb side="top" />,
      }}
    />
  ),
}

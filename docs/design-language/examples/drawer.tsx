import { LiveOptions } from "../blocks"
import { EdgeThumb } from "./panel-thumbs"

// The Drawer page's live parts: each direction drawn where its panel opens.

export const drawerExamples = {
  Directions: (
    <LiveOptions
      items={{
        bottom: <EdgeThumb side="bottom" handle flush />,
        top: <EdgeThumb side="top" flush />,
        left: <EdgeThumb side="left" flush />,
        right: <EdgeThumb side="right" flush />,
      }}
    />
  ),
}

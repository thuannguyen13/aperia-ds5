import { BoldIcon } from "lucide-react"
import { Toggle } from "aperia-ds5"
import { LiveOptions } from "../blocks"

export const toggleExamples = {
  Variants: (
    <LiveOptions
      items={{
        default: (
          <Toggle>
            <BoldIcon />
            Bold
          </Toggle>
        ),
        outline: (
          <Toggle variant="outline">
            <BoldIcon />
            Bold
          </Toggle>
        ),
      }}
    />
  ),
  // Drawn in Outline, so the heights compare.
  Sizes: (
    <LiveOptions
      items={{
        sm: (
          <Toggle variant="outline" size="sm">
            <BoldIcon />
            Bold
          </Toggle>
        ),
        default: (
          <Toggle variant="outline">
            <BoldIcon />
            Bold
          </Toggle>
        ),
        lg: (
          <Toggle variant="outline" size="lg">
            <BoldIcon />
            Bold
          </Toggle>
        ),
      }}
    />
  ),
}

import type { ReactNode } from "react"
import { AlertCircleIcon, PencilIcon, SearchIcon, StarIcon } from "lucide-react"
import { Badge, Button } from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { px, Reading } from "./measured"
import { IconButton } from "./shared"

// The live pairs of the Icons page's rules. Its Options table is `iconsOptions`.
export const iconsRuleExamples = {
  "Add an icon only when it carries meaning": (
    <DoDont
      good={
        <IconButton label="Edit Note">
          <PencilIcon />
        </IconButton>
      }
      bad={
        <div className="flex flex-col gap-2 font-medium">
          {["Overview", "Members", "Billing"].map((title) => (
            <span key={title} className="flex items-center gap-1.5">
              <StarIcon className="size-4" />
              {title}
            </span>
          ))}
        </div>
      }
      goodNote="A pencil on an edit button."
      badNote="The same star beside every heading."
    />
  ),
  "Pair a state's icon with a word": (
    <DoDont
      good={
        <Badge variant="destructive">
          <AlertCircleIcon data-icon="inline-start" />
          Payment Failed
        </Badge>
      }
      bad={<AlertCircleIcon className="size-4 text-destructive" />}
      goodNote="A warning icon with the word Payment Failed."
      badNote="A warning icon alone."
    />
  ),
}

// ─── Options ───────────────────────────────────────────────────────────────

/** The Value column reads the width of the icon marked `data-measure`; a sample draws the same icon in its component. */
const iconWidth = (s: CSSStyleDeclaration) => px(s.width)

const SIZE_SAMPLES: [string, ReactNode][] = [
  [
    "size-4",
    <Button variant="outline" tabIndex={-1}>
      <SearchIcon data-measure />
      Search
    </Button>,
  ],
  [
    "size-3.5",
    <Button variant="outline" size="sm" tabIndex={-1}>
      <SearchIcon data-measure />
      Search
    </Button>,
  ],
  [
    "size-3",
    <Button variant="outline" size="xs" tabIndex={-1}>
      <SearchIcon data-measure />
      Search
    </Button>,
  ],
]

const iconSizes = (
  <LiveOptions
    values={Object.fromEntries(
      SIZE_SAMPLES.map(([name, sample]) => [
        name,
        <Reading read={iconWidth}>{sample}</Reading>,
      ])
    )}
    items={Object.fromEntries(SIZE_SAMPLES)}
  />
)

export const iconsOptions = { Sizes: iconSizes }

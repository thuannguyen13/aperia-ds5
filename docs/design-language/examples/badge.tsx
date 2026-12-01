import { CheckIcon } from "lucide-react"
import { Badge } from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"

/** The badge's parts, numbered like the drawing's markers. */
const PARTS = [
  <AnatomyPart name="Container">The pill that holds the label.</AnatomyPart>,
  <AnatomyPart name="Icon" optional>
    A symbol before the label, such as a check.
  </AnatomyPart>,
  <AnatomyPart name="Label">
    The word or two that names the state or the fact.
  </AnatomyPart>,
]

// An app's pair for a colored state, as Status describes: a fill and its text through className.
const ACTIVE =
  "bg-green-100 text-green-900 dark:bg-green-950 dark:text-green-200"

export const badgeExamples = {
  Variants: (
    <LiveOptions
      items={{
        default: <Badge className={ACTIVE}>Active</Badge>,
        secondary: <Badge variant="secondary">Sales Rep</Badge>,
        destructive: <Badge variant="destructive">Failed</Badge>,
        outline: <Badge variant="outline">Inactive</Badge>,
        ghost: (
          <Badge variant="ghost" asChild>
            <a href="#person">Dana Whitfield</a>
          </Badge>
        ),
        link: (
          <Badge variant="link" asChild>
            <a href="#ticket">TKT-2041</a>
          </Badge>
        ),
      }}
    />
  ),
  Anatomy: (
    <Anatomy
      zoom={3}
      legend={PARTS}
      targets={{ 3: { selector: "[data-slot=badge] > span", side: "top" } }}
    >
      <Badge data-anatomy="1" variant="secondary">
        <CheckIcon data-anatomy="2" data-icon="inline-start" />
        Approved
      </Badge>
    </Anatomy>
  ),
  "Keep a badge to a word or two": (
    <DoDont
      good={<Badge variant="outline">Needs Review</Badge>}
      bad={
        <div className="w-44">
          <Badge variant="outline">
            Waiting for finance to approve this proposal
          </Badge>
        </div>
      }
      badNote="a sentence cut to “…”"
    />
  ),
}

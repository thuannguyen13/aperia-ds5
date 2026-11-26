import { DoDont } from "../blocks"

/** A label and its value: the label in a step and weight an Aperia app uses (good) or in LG and bold (bad). */
function LabelAndValue({ good }: { good: boolean }) {
  return (
    <div className="grid gap-1">
      <span className={good ? "text-sm font-medium" : "text-lg font-bold"}>
        Assignee
      </span>
      <span className="text-sm">Dana Whitfield</span>
    </div>
  )
}

export const typographyRuleExamples = {
  "Use only the steps and weights an Aperia app uses": (
    <DoDont
      good={<LabelAndValue good />}
      bad={<LabelAndValue good={false} />}
    />
  ),
}

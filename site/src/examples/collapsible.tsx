import * as React from "react"
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react"
import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Field,
  FieldError,
  FieldLabel,
  Input,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont } from "../blocks"

// The Collapsible page's live examples.

const PARTS = [
  <AnatomyPart name="Trigger">
    The button that shows or hides the section. Its icon shows the state.
  </AnatomyPart>,
  <AnatomyPart name="Content">
    The section. It shows only while the collapsible is open.
  </AnatomyPart>,
]

const BOX = "w-56 rounded-lg bg-card p-3 text-sm ring-[0.5px] ring-border"

/** A playbook section with a ghost icon button as its trigger, named for what it does next. */
function Playbook() {
  const [open, setOpen] = React.useState(true)
  const label = open ? "Hide Playbook" : "Show Playbook"
  return (
    <Collapsible open={open} onOpenChange={setOpen} className={BOX}>
      <div className="flex items-center justify-between">
        <span className="font-medium">Playbook</span>
        <Tooltip>
          <TooltipTrigger asChild>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={label}>
                {open ? <ChevronUpIcon /> : <ChevronDownIcon />}
              </Button>
            </CollapsibleTrigger>
          </TooltipTrigger>
          <TooltipContent>{label}</TooltipContent>
        </Tooltip>
      </div>
      <CollapsibleContent className="pt-2 text-muted-foreground">
        Ask about volume before price.
      </CollapsibleContent>
    </Collapsible>
  )
}

/** A form section of rarely used settings that failed its check, shown open or hidden. */
function AdvancedOptions({ open }: { open: boolean }) {
  return (
    <div className="flex flex-col gap-3">
      <Collapsible defaultOpen={open} className={BOX}>
        <div className="flex items-center justify-between">
          <span className="font-medium">Advanced Options</span>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label={
                open ? "Hide Advanced Options" : "Show Advanced Options"
              }
            >
              {open ? <ChevronUpIcon /> : <ChevronDownIcon />}
            </Button>
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent className="pt-2">
          <Field data-invalid>
            <FieldLabel htmlFor={open ? "retry-open" : "retry-hidden"}>
              Retry Limit
            </FieldLabel>
            <Input
              id={open ? "retry-open" : "retry-hidden"}
              defaultValue="40"
              aria-invalid
            />
            <FieldError>Enter a number from 1 to 30.</FieldError>
          </Field>
        </CollapsibleContent>
      </Collapsible>
      <Button className="self-start">Save</Button>
    </div>
  )
}

export const collapsibleExamples = {
  Anatomy: (
    <Anatomy zoom={1.25} legend={PARTS}>
      <Collapsible defaultOpen className={BOX}>
        <div className="flex items-center justify-between">
          <span className="font-medium">Playbook</span>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Hide Playbook"
              data-anatomy="1"
              data-anatomy-side="right"
            >
              <ChevronUpIcon />
            </Button>
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent
          className="pt-2 text-muted-foreground"
          data-anatomy="2"
          data-anatomy-side="bottom"
        >
          Ask about volume before price.
        </CollapsibleContent>
      </Collapsible>
    </Anatomy>
  ),
  "Make the trigger a button": (
    <DoDont
      good={<Playbook />}
      goodNote="a ghost icon button, with a hover and a focus ring"
      bad={
        <Collapsible defaultOpen className={BOX}>
          <div className="flex items-center justify-between">
            <span className="font-medium">Playbook</span>
            <CollapsibleTrigger>
              <ChevronUpIcon className="size-4" />
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent className="pt-2 text-muted-foreground">
            Ask about volume before price.
          </CollapsibleContent>
        </Collapsible>
      }
      badNote="a bare trigger, with no hover and no focus ring"
    />
  ),
  "Show the section's state on its trigger": (
    <DoDont
      good={<Playbook />}
      goodNote="the chevron and the name change with the state"
      bad={
        <Collapsible defaultOpen className={BOX}>
          <div className="flex items-center justify-between">
            <span className="font-medium">Playbook</span>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Toggle Playbook">
                <ChevronDownIcon />
              </Button>
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent className="pt-2 text-muted-foreground">
            Ask about volume before price.
          </CollapsibleContent>
        </Collapsible>
      }
      badNote="one icon and one name for both states"
    />
  ),
  "Open the section that holds an error": (
    <DoDont
      good={<AdvancedOptions open />}
      goodNote="Save was refused, and the section that holds the error is open"
      bad={<AdvancedOptions open={false} />}
      badNote="Save was refused, and the error is in a section that stays hidden"
    />
  ),
}

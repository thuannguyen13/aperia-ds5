import { ChevronDownIcon } from "lucide-react"
import { Button, ButtonGroup, ButtonGroupSeparator } from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"

export const buttonGroupExamples = {
  Orientations: (
    <LiveOptions
      items={{
        horizontal: (
          <ButtonGroup aria-label="Export">
            <Button variant="outline">Export</Button>
            <Button variant="outline" size="icon" aria-label="Choose a format">
              <ChevronDownIcon />
            </Button>
          </ButtonGroup>
        ),
        vertical: (
          <ButtonGroup orientation="vertical" aria-label="Tools">
            <Button variant="outline">Edit</Button>
            <Button variant="outline">Duplicate</Button>
          </ButtonGroup>
        ),
      }}
    />
  ),
  "Give joined buttons one variant": (
    <DoDont
      good={
        <ButtonGroup aria-label="Export">
          <Button variant="outline">Export</Button>
          <ButtonGroupSeparator />
          <Button variant="outline" size="icon" aria-label="Choose a format">
            <ChevronDownIcon />
          </Button>
        </ButtonGroup>
      }
      bad={
        <ButtonGroup aria-label="Export">
          <Button>Export</Button>
          <Button variant="outline" size="icon" aria-label="Choose a format">
            <ChevronDownIcon />
          </Button>
        </ButtonGroup>
      }
    />
  ),
}

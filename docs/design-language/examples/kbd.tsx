import { Button, Kbd, KbdGroup } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont } from "../blocks"

const PARTS = [
  <AnatomyPart name="Group" optional>
    The keys pressed together, side by side.
  </AnatomyPart>,
  <AnatomyPart name="Key">The name of one key, such as ⌘ or K.</AnatomyPart>,
]

export const kbdExamples = {
  Anatomy: (
    <Anatomy zoom={2.5} legend={PARTS}>
      <KbdGroup data-anatomy="1" data-anatomy-side="bottom">
        <Kbd data-anatomy="2" data-anatomy-side="top">
          ⌘
        </Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </Anatomy>
  ),
  "Hide a shortcut on a phone": (
    <DoDont
      good={<Button>Save</Button>}
      goodNote="on a phone: Save alone, with no keys to press"
      bad={
        <Button>
          Save
          <Kbd className="bg-primary-foreground/15 text-primary-foreground">
            ⌘↵
          </Kbd>
        </Button>
      }
      badNote="on a phone: a hint for keys the phone does not have"
    />
  ),
}

import type { ReactNode } from "react"
import { Field, FieldLabel, Slider } from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable } from "../states"

const PARTS = [
  <AnatomyPart name="Track">
    The line that holds the thumb and shows the scale.
  </AnatomyPart>,
  <AnatomyPart name="Range">
    The part of the track in the primary color, up to the thumb.
  </AnatomyPart>,
  <AnatomyPart name="Thumb">
    The handle that people drag. A range has two.
  </AnatomyPart>,
]

const labelled = (value: string, slider: ReactNode, id: string) => (
  <Field className="w-52">
    <div className="flex items-center justify-between">
      <FieldLabel htmlFor={id}>Confidence Threshold</FieldLabel>
      {value && <span className="text-sm tabular-nums">{value}</span>}
    </div>
    {slider}
  </Field>
)

export const sliderExamples = {
  Thumbs: (
    <LiveOptions
      items={{
        "[64]": (
          <Slider aria-label="Threshold" defaultValue={[64]} className="w-40" />
        ),
        "[20, 80]": (
          <Slider
            aria-label="Score range"
            defaultValue={[20, 80]}
            className="w-40"
          />
        ),
      }}
    />
  ),
  Orientations: (
    <LiveOptions
      items={{
        horizontal: (
          <Slider aria-label="Threshold" defaultValue={[64]} className="w-40" />
        ),
        vertical: (
          <div className="h-28">
            <Slider
              aria-label="Threshold"
              defaultValue={[64]}
              orientation="vertical"
            />
          </div>
        ),
      }}
    />
  ),
  Anatomy: (
    <Anatomy
      zoom={2}
      legend={PARTS}
      targets={{
        1: { selector: "[data-slot=slider-track]", side: "bottom" },
        2: { selector: "[data-slot=slider-range]", side: "top" },
        3: { selector: "[data-slot=slider-thumb]", side: "top" },
      }}
    >
      <Slider aria-label="Threshold" defaultValue={[64]} className="w-56" />
    </Anatomy>
  ),
  States: (
    <StateTable
      states={["Default", "Range", "Disabled"]}
      rows={[
        {
          cells: [
            <Slider
              aria-label="Threshold"
              defaultValue={[64]}
              className="w-32"
            />,
            <Slider
              aria-label="Range"
              defaultValue={[20, 80]}
              className="w-32"
            />,
            <Slider
              aria-label="Threshold"
              defaultValue={[64]}
              disabled
              className="w-32"
            />,
          ],
        },
      ]}
    />
  ),
  "Show the value beside the slider": (
    <DoDont
      good={labelled("64%", <Slider id="s-do" defaultValue={[64]} />, "s-do")}
      goodNote="the value at the end of the label"
      bad={labelled("", <Slider id="s-dont" defaultValue={[64]} />, "s-dont")}
      badNote="the track alone"
    />
  ),
}

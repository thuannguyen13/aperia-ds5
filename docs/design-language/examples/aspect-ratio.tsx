import { AspectRatio } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont, LiveOptions } from "../blocks"

const PARTS = [
  <AnatomyPart name="Box">
    The area that keeps its width to height, and holds its space before the
    picture loads.
  </AnatomyPart>,
  <AnatomyPart name="Picture">
    The image or video that fills the box.
  </AnatomyPart>,
]

// A cover picture drawn in place: sky, a sun, and two hills.
const cover =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice"><rect width="160" height="90" fill="#cfe0f7"/><circle cx="120" cy="24" r="10" fill="#f5c451"/><path d="M0 90V60l40-24 45 34 30-18 45 30v14z" fill="#3e6fb5"/><path d="M0 90V74l30-14 50 22 40-14 40 18v4z" fill="#2c4f86"/></svg>`
  )

const box = (ratio: number, width: string) => (
  <div className={width}>
    <AspectRatio ratio={ratio} className="overflow-hidden rounded-lg bg-muted">
      <img src={cover} alt="" className="size-full object-cover" />
    </AspectRatio>
  </div>
)

export const aspectRatioExamples = {
  Ratios: (
    <LiveOptions
      items={{
        "16 / 9": box(16 / 9, "w-28"),
        "1": box(1, "w-16"),
        "3 / 4": box(3 / 4, "w-14"),
      }}
    />
  ),
  Anatomy: (
    <Anatomy
      zoom={1}
      legend={PARTS}
      targets={{
        2: { selector: "[data-slot=aspect-ratio] img", side: "bottom" },
      }}
    >
      <div data-anatomy="1" className="w-64">
        <AspectRatio
          ratio={16 / 9}
          className="overflow-hidden rounded-lg bg-muted"
        >
          <img src={cover} alt="" className="size-full object-cover" />
        </AspectRatio>
      </div>
    </Anatomy>
  ),
  "Hold a picture's space with a ratio": (
    <DoDont
      good={
        <div className="flex items-start gap-3">
          {box(16 / 9, "w-40")}
          {box(16 / 9, "w-24")}
        </div>
      }
      goodNote="The box keeps its shape at both widths."
      bad={
        <div className="flex items-start gap-3">
          <div className="h-16 w-40 overflow-hidden rounded-lg bg-muted">
            <img src={cover} alt="" className="size-full object-cover" />
          </div>
          <div className="h-16 w-24 overflow-hidden rounded-lg bg-muted">
            <img src={cover} alt="" className="size-full object-cover" />
          </div>
        </div>
      }
      badNote="A fixed height crops the picture as the width changes."
    />
  ),
}

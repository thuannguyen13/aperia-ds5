import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable } from "../states"

// A portrait that needs no network, so the picture state draws offline.
const PORTRAIT =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#bfdbfe"/><circle cx="32" cy="25" r="11" fill="#92400e"/><path d="M10 64c2-16 12-22 22-22s20 6 22 22z" fill="#1e3a8a"/></svg>'
  )

// An app's own colors, picked by the record's id; plain values here.
const TEAL = { fill: "oklch(0.93 0.05 190)", text: "oklch(0.42 0.08 190)" }
const ROSE = { fill: "oklch(0.93 0.05 15)", text: "oklch(0.48 0.14 20)" }

/** A person beside their name, in their own colors or, for a Don't, in someone else's. */
const Dana = ({
  colors = TEAL,
}: {
  colors?: { fill: string; text: string }
}) => (
  <span className="flex items-center gap-2">
    <Avatar size="sm" colors={colors}>
      <AvatarFallback className="font-semibold">DW</AvatarFallback>
    </Avatar>
    Dana Whitfield
  </span>
)

const PARTS = [
  <AnatomyPart name="Container">
    The circle or square that holds the picture or the initials.
  </AnatomyPart>,
  <AnatomyPart name="Picture or initials">
    The record's photo or logo, or its letters when it has no picture.
  </AnatomyPart>,
  <AnatomyPart name="Badge" optional>
    A dot on the corner, such as an online mark.
  </AnatomyPart>,
]

const person = (size: "2xs" | "xs" | "sm" | "default" | "lg" | "xl") => (
  <Avatar size={size} label="Dana Whitfield">
    <AvatarFallback>DW</AvatarFallback>
  </Avatar>
)

export const avatarExamples = {
  Sizes: (
    <LiveOptions
      items={{
        "2xs": person("2xs"),
        xs: person("xs"),
        sm: person("sm"),
        default: person("default"),
        lg: person("lg"),
        xl: person("xl"),
      }}
    />
  ),
  Shapes: (
    <LiveOptions
      items={{
        circle: (
          <Avatar label="Dana Whitfield">
            <AvatarFallback>DW</AvatarFallback>
          </Avatar>
        ),
        square: (
          <Avatar shape="square" label="Acme Foods">
            <AvatarFallback>AF</AvatarFallback>
          </Avatar>
        ),
      }}
    />
  ),
  Anatomy: (
    <Anatomy
      zoom={2}
      legend={PARTS}
      targets={{
        2: { selector: "[data-slot=avatar-fallback]", side: "bottom" },
        3: { selector: "[data-slot=avatar-badge]", side: "right" },
      }}
    >
      <Avatar data-anatomy="1" size="xl" label="Dana Whitfield">
        <AvatarFallback>DW</AvatarFallback>
        <AvatarBadge />
      </Avatar>
    </Anatomy>
  ),
  // The live states sit last on Guidelines, as this page has no States and feedback heading.
  States: (
    <StateTable
      states={["Picture", "Initials", "Colored", "No one", "With badge"]}
      rows={[
        {
          cells: [
            <Avatar size="lg">
              <AvatarImage src={PORTRAIT} />
              <AvatarFallback>DW</AvatarFallback>
            </Avatar>,
            <Avatar size="lg">
              <AvatarFallback>DW</AvatarFallback>
            </Avatar>,
            <Avatar size="lg" colors={TEAL}>
              <AvatarFallback>DW</AvatarFallback>
            </Avatar>,
            <Avatar size="lg" empty>
              <AvatarFallback />
            </Avatar>,
            <Avatar size="lg">
              <AvatarFallback>DW</AvatarFallback>
              <AvatarBadge />
            </Avatar>,
          ],
        },
      ]}
    />
  ),
  "Label an avatar that has no name beside it": (
    <DoDont
      good={
        <Avatar label="Dana Whitfield">
          <AvatarFallback>DW</AvatarFallback>
        </Avatar>
      }
      goodNote="a label: the name shows on hover, and a screen reader reads it"
      bad={
        <Avatar>
          <AvatarFallback>DW</AvatarFallback>
        </Avatar>
      }
      badNote="no label: initials alone, with no name on hover and nothing for a screen reader"
    />
  ),
  "Take a size from the scale": (
    <DoDont
      good={person("sm")}
      goodNote="the 24 size from the scale"
      bad={
        <Avatar className="size-7">
          <AvatarFallback className="text-[10px]">DW</AvatarFallback>
        </Avatar>
      }
      badNote="a hand-set 28 wide, with its initials shrunk by hand"
    />
  ),
  "Say what a badge means in words": (
    <DoDont
      good={
        <div className="flex items-center gap-2">
          <Avatar size="sm">
            <AvatarFallback>DW</AvatarFallback>
            <AvatarBadge />
          </Avatar>
          <span>Dana Whitfield</span>
          <span className="text-muted-foreground">Online</span>
        </div>
      }
      goodNote="the state in words, beside the dot"
      bad={
        <div className="flex items-center gap-2">
          <Avatar size="sm">
            <AvatarFallback>DW</AvatarFallback>
            <AvatarBadge />
          </Avatar>
          <span>Dana Whitfield</span>
        </div>
      }
      badNote="a dot that only its color explains"
    />
  ),
  "Show a person as a circle and a company, product, or team as a square": (
    <DoDont
      good={
        <>
          <span className="flex items-center gap-2">
            <Avatar>
              <AvatarFallback>DW</AvatarFallback>
            </Avatar>
            Dana Whitfield
          </span>
          <span className="flex items-center gap-2">
            <Avatar shape="square">
              <AvatarFallback>AF</AvatarFallback>
            </Avatar>
            Acme Foods
          </span>
        </>
      }
      bad={
        <>
          <span className="flex items-center gap-2">
            <Avatar>
              <AvatarFallback>DW</AvatarFallback>
            </Avatar>
            Dana Whitfield
          </span>
          <span className="flex items-center gap-2">
            <Avatar>
              <AvatarFallback>AF</AvatarFallback>
            </Avatar>
            Acme Foods
          </span>
        </>
      }
      badNote="a company in a circle"
    />
  ),
  "Show a picture without a frame": (
    <DoDont
      good={
        <Avatar>
          <AvatarFallback>DW</AvatarFallback>
        </Avatar>
      }
      bad={
        <Avatar className="shadow-md ring-2 ring-primary">
          <AvatarFallback>DW</AvatarFallback>
        </Avatar>
      }
      badNote="a ring and a shadow"
    />
  ),
  "Use one picture for a record everywhere": (
    <DoDont
      good={
        <div className="flex flex-col gap-3">
          <Dana />
          <Dana />
        </div>
      }
      bad={
        <div className="flex flex-col gap-3">
          <Dana />
          <Dana colors={ROSE} />
        </div>
      }
    />
  ),
}

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"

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
  "Give an avatar with no name beside it a label": (
    <DoDont
      good={
        <div className="flex items-center gap-2">
          <Avatar size="sm" label="Dana Whitfield">
            <AvatarFallback>DW</AvatarFallback>
          </Avatar>
          <span className="text-muted-foreground">hover for the name</span>
        </div>
      }
      goodNote="The label names the avatar for a screen reader and on hover."
      bad={
        <AvatarGroup>
          <Avatar size="sm">
            <AvatarFallback>DW</AvatarFallback>
          </Avatar>
          <Avatar size="sm">
            <AvatarFallback>MC</AvatarFallback>
          </Avatar>
          <AvatarGroupCount className="text-xs">+2</AvatarGroupCount>
        </AvatarGroup>
      }
      badNote="Initials alone, with no name beside them or label on them."
    />
  ),
  "Take a size from the scale": (
    <DoDont
      good={person("sm")}
      goodNote="size=“sm”"
      bad={
        <Avatar className="size-7">
          <AvatarFallback className="text-[10px]">DW</AvatarFallback>
        </Avatar>
      }
      badNote="A hand-set 28 wide, with its initials shrunk by hand."
    />
  ),
}

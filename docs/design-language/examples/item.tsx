import { FileTextIcon, MoreHorizontalIcon } from "lucide-react"
import {
  Avatar,
  AvatarFallback,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont, LiveOptions } from "../blocks"
import { IconButton } from "./shared"

const PARTS = [
  <AnatomyPart name="Container">The row that holds one thing.</AnatomyPart>,
  <AnatomyPart name="Media" optional>
    An icon, a picture, or an avatar at the start.
  </AnatomyPart>,
  <AnatomyPart name="Title">The thing's name, on one line.</AnatomyPart>,
  <AnatomyPart name="Description" optional>
    One line that says more, such as who or when.
  </AnatomyPart>,
  <AnatomyPart name="Actions" optional>
    Buttons at the end, such as More Actions.
  </AnatomyPart>,
]

const simple = (variant: "default" | "outline" | "muted") => (
  <Item variant={variant} className="w-64">
    <ItemContent>
      <ItemTitle>Statement Ready</ItemTitle>
      <ItemDescription>Account 4021</ItemDescription>
    </ItemContent>
  </Item>
)

const svg = (body: string) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${body}</svg>`
  )

// A statement's first page, as a thumbnail of a document.
const statement = svg(
  `<rect width="64" height="64" fill="#e8eef8"/><rect x="14" y="8" width="36" height="48" rx="3" fill="#fff"/><rect x="19" y="15" width="18" height="4" rx="2" fill="#0058cc"/><rect x="19" y="25" width="26" height="3" rx="1.5" fill="#c9d3e3"/><rect x="19" y="32" width="26" height="3" rx="1.5" fill="#c9d3e3"/><rect x="19" y="39" width="20" height="3" rx="1.5" fill="#c9d3e3"/>`
)

// A person's photo: a head and shoulders on a plain ground.
const portrait = svg(
  `<rect width="64" height="64" fill="#cfd8e6"/><circle cx="32" cy="26" r="11" fill="#8a6a55"/><path d="M10 64c2-16 12-22 22-22s20 6 22 22z" fill="#2f4a7a"/>`
)

const sized = (size: "default" | "sm" | "xs") => (
  <Item variant="outline" size={size} className="w-64">
    <ItemMedia variant="image">
      <img src={statement} alt="" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Statement Ready</ItemTitle>
      <ItemDescription>Account 4021</ItemDescription>
    </ItemContent>
  </Item>
)

const person = (
  <Item variant="outline" className="w-72">
    <ItemMedia>
      <Avatar label="Dana Whitfield">
        <AvatarFallback>DW</AvatarFallback>
      </Avatar>
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Dana Whitfield</ItemTitle>
      <ItemDescription>Sales Rep</ItemDescription>
    </ItemContent>
  </Item>
)

export const itemExamples = {
  Variants: (
    <LiveOptions
      items={{
        default: simple("default"),
        outline: simple("outline"),
        muted: simple("muted"),
      }}
    />
  ),
  Sizes: (
    <LiveOptions
      items={{ default: sized("default"), sm: sized("sm"), xs: sized("xs") }}
    />
  ),
  Media: (
    <LiveOptions
      items={{
        icon: (
          <ItemMedia variant="icon">
            <FileTextIcon />
          </ItemMedia>
        ),
        image: (
          <ItemMedia variant="image">
            <img src={statement} alt="" />
          </ItemMedia>
        ),
        default: (
          <ItemMedia>
            <Avatar label="Dana Whitfield">
              <AvatarFallback>DW</AvatarFallback>
            </Avatar>
          </ItemMedia>
        ),
      }}
    />
  ),
  Anatomy: (
    <Anatomy
      legend={PARTS}
      targets={{
        2: { selector: "[data-slot=item-media]", side: "left" },
        3: { selector: "[data-slot=item-title]", side: "top" },
        4: { selector: "[data-slot=item-description]", side: "bottom" },
        5: { selector: "[data-slot=item-actions]", side: "right" },
      }}
    >
      <Item data-anatomy="1" variant="outline" className="w-[26rem] max-w-full">
        <ItemMedia variant="icon">
          <FileTextIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Statement Ready</ItemTitle>
          <ItemDescription>Account 4021, May 2026</ItemDescription>
        </ItemContent>
        <ItemActions>
          <IconButton label="More Actions" variant="ghost" size="icon-sm">
            <MoreHorizontalIcon />
          </IconButton>
        </ItemActions>
      </Item>
    </Anatomy>
  ),
  "Show a person as an avatar, not an image": (
    <DoDont
      good={person}
      goodNote="An avatar in the media keeps the person’s circle and initials."
      bad={
        <Item variant="outline" className="w-72">
          <ItemMedia variant="image">
            <img src={portrait} alt="" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Dana Whitfield</ItemTitle>
            <ItemDescription>Sales Rep</ItemDescription>
          </ItemContent>
        </Item>
      }
      badNote="A person’s photo cut to a square thumbnail."
    />
  ),
  "Keep a title and a description to one line": (
    <DoDont
      good={
        <Item variant="outline" className="w-72">
          <ItemContent>
            <ItemTitle>Statement Ready</ItemTitle>
            <ItemDescription>
              The May statement for account 4021 is available to review.
            </ItemDescription>
          </ItemContent>
        </Item>
      }
      goodNote="The description ends in “…”."
      bad={
        <Item variant="outline" className="w-72">
          <ItemContent>
            <ItemTitle>Statement Ready</ItemTitle>
            <ItemDescription className="line-clamp-none whitespace-normal">
              The May statement for account 4021 is available to review.
            </ItemDescription>
          </ItemContent>
        </Item>
      }
      badNote="The description grows, so rows differ in height."
    />
  ),
}

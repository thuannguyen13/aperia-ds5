import { LockIcon } from "lucide-react"
import {
  Avatar,
  AvatarFallback,
  Bubble,
  BubbleContent,
  BubbleReactions,
  Marker,
  MarkerContent,
  MarkerIcon,
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"

const BOT = (
  <MessageAvatar>
    <Avatar>
      <AvatarFallback>NA</AvatarFallback>
    </Avatar>
  </MessageAvatar>
)

/** One bubble in a given variant, for the Options table. */
const sample = (variant: React.ComponentProps<typeof Bubble>["variant"]) => (
  <div className="w-52">
    <Bubble variant={variant}>
      <BubbleContent>What is my balance?</BubbleContent>
    </Bubble>
  </div>
)

// ---------------------------------------------------------------------------------------------------------------------
// Bubble

const BUBBLE_PARTS = [
  <AnatomyPart name="Bubble">The box that holds one message.</AnatomyPart>,
  <AnatomyPart name="Content">The text of the message.</AnatomyPart>,
  <AnatomyPart name="Reaction" optional>
    A small mark on the corner of the bubble.
  </AnatomyPart>,
]

function Turn({
  mine,
  variant,
  children,
}: {
  mine?: boolean
  variant?: React.ComponentProps<typeof Bubble>["variant"]
  children: string
}) {
  return (
    <Message align={mine ? "end" : "start"} className="w-80">
      {!mine && BOT}
      <MessageContent>
        <Bubble variant={variant ?? (mine ? "default" : "muted")}>
          <BubbleContent>{children}</BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  )
}

export const bubbleExamples = {
  Anatomy: (
    <Anatomy zoom={1.5} legend={BUBBLE_PARTS}>
      <div className="py-4">
        <Bubble data-anatomy="1" data-anatomy-side="left">
          <BubbleContent data-anatomy="2">
            Your dispute was filed.
          </BubbleContent>
          <BubbleReactions data-anatomy="3" data-anatomy-side="bottom">
            👍
          </BubbleReactions>
        </Bubble>
      </div>
    </Anatomy>
  ),
  Variants: (
    <LiveOptions
      items={{
        default: sample("default"),
        secondary: sample("secondary"),
        muted: sample("muted"),
        tinted: sample("tinted"),
        outline: sample("outline"),
        ghost: sample("ghost"),
        destructive: sample("destructive"),
      }}
    />
  ),
  "Keep one variant for each side": (
    <DoDont
      stack
      good={
        <div className="flex w-80 flex-col gap-2">
          <Turn mine>When is my next payment due?</Turn>
          <Turn>Your next payment is due on June 15.</Turn>
        </div>
      }
      bad={
        <div className="flex w-80 flex-col gap-2">
          <Turn mine>When is my next payment due?</Turn>
          <Turn variant="tinted">Your next payment is due on June 15.</Turn>
          <Turn variant="destructive">Your balance is $0.</Turn>
        </div>
      }
      badNote="the reply changes color with what it says"
    />
  ),
}

// ---------------------------------------------------------------------------------------------------------------------
// Message

const MESSAGE_PARTS = [
  <AnatomyPart name="Message">
    One turn: a picture and a column of content.
  </AnatomyPart>,
  <AnatomyPart name="Picture" optional>
    The sender's picture, on the other side's messages.
  </AnatomyPart>,
  <AnatomyPart name="Name" optional>
    The sender's name above the bubble.
  </AnatomyPart>,
  <AnatomyPart name="Bubble">The sender's words.</AnatomyPart>,
  <AnatomyPart name="Time" optional>
    The time under the bubble.
  </AnatomyPart>,
]

export const messageExamples = {
  Anatomy: (
    <Anatomy zoom={1.5} legend={MESSAGE_PARTS}>
      <Message className="w-96" data-anatomy="1" data-anatomy-side="right">
        <MessageAvatar data-anatomy="2">
          <Avatar>
            <AvatarFallback>NA</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader data-anatomy="3">Nanci</MessageHeader>
          <Bubble variant="muted" data-anatomy="4">
            <BubbleContent>
              I locked your card ending in 4821. You can unlock it at any time.
            </BubbleContent>
          </Bubble>
          <MessageFooter data-anatomy="5">10:42 AM CST</MessageFooter>
        </MessageContent>
      </Message>
    </Anatomy>
  ),
  Sides: (
    <LiveOptions
      items={{
        start: <Turn>One of the charges is pending.</Turn>,
        end: <Turn mine>Thanks, that makes sense.</Turn>,
      }}
    />
  ),
  "Put the time in the footer": (
    <DoDont
      good={
        <Message className="w-80">
          {BOT}
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent>I locked your card.</BubbleContent>
            </Bubble>
            <MessageFooter>10:42 AM CST</MessageFooter>
          </MessageContent>
        </Message>
      }
      bad={
        <Message className="w-80">
          {BOT}
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent>I locked your card. 10:42 AM CST</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      }
    />
  ),
  "Give the other side a picture": (
    <DoDont
      good={<Turn>Your balance is $1,284.60.</Turn>}
      bad={
        <Message align="end" className="w-80">
          {BOT}
          <MessageContent>
            <Bubble>
              <BubbleContent>When is my next payment due?</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      }
      badNote="a picture beside the person's own message"
    />
  ),
}

// ---------------------------------------------------------------------------------------------------------------------
// Marker

const MARKER_PARTS = [
  <AnatomyPart name="Marker">
    The line across the chat, between two messages.
  </AnatomyPart>,
  <AnatomyPart name="Icon" optional>
    A symbol before the text.
  </AnatomyPart>,
  <AnatomyPart name="Label">
    One line of muted text, such as a day.
  </AnatomyPart>,
]

const mark = (variant: "default" | "separator" | "border", text: string) => (
  <div className="w-64">
    <Marker variant={variant}>
      <MarkerContent>{text}</MarkerContent>
    </Marker>
  </div>
)

export const markerExamples = {
  Anatomy: (
    <Anatomy zoom={1.5} legend={MARKER_PARTS}>
      <div className="w-72 py-2">
        <Marker data-anatomy="1" data-anatomy-side="bottom">
          <MarkerIcon data-anatomy="2">
            <LockIcon />
          </MarkerIcon>
          <MarkerContent data-anatomy="3">Card locked</MarkerContent>
        </Marker>
      </div>
    </Anatomy>
  ),
  Variants: (
    <LiveOptions
      items={{
        default: mark("default", "Conversation started"),
        separator: mark("separator", "Today"),
        border: mark("border", "Earlier messages"),
      }}
    />
  ),
  "Name a day as Today, Yesterday, or its date": (
    <DoDont
      stack
      good={
        <div className="flex w-80 flex-col gap-3">
          {mark("separator", "Yesterday")}
          {mark("separator", "11/24/2026")}
        </div>
      }
      bad={
        <div className="flex w-80 flex-col gap-3">
          {mark("separator", "Mon")}
          {mark("separator", "Nov 24")}
        </div>
      }
    />
  ),
}

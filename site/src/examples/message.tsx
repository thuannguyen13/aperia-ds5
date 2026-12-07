import {
  Avatar,
  AvatarFallback,
  Bubble,
  BubbleContent,
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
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

function Turn({
  mine,
  fit,
  children,
}: {
  mine?: boolean
  /** Only as wide as the message, so a preview in a table cell sits at the start rather than at the side it shows. */
  fit?: boolean
  children: string
}) {
  return (
    <Message align={mine ? "end" : "start"} className={fit ? "w-fit **:data-[slot=bubble]:max-w-full" : "w-80"}>
      {!mine && BOT}
      <MessageContent>
        <Bubble variant={mine ? "default" : "muted"}>
          <BubbleContent>{children}</BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  )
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
    <Anatomy
      readingOrder={false}
      readingOrderReason="The picture sits beside the name and the text, and is numbered with the parts it stands for."
      zoom={1.5}
      legend={MESSAGE_PARTS}
    >
      <Message className="w-96" data-anatomy="1" data-anatomy-side="left">
        <MessageAvatar data-anatomy="2">
          <Avatar>
            <AvatarFallback>NA</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader
            data-anatomy="3"
            data-anatomy-side="top"
            data-anatomy-align="start"
          >
            Nanci
          </MessageHeader>
          <Bubble
            variant="muted"
            data-anatomy="4"
            data-anatomy-side="right"
            data-anatomy-align="center"
          >
            <BubbleContent>
              I locked your card ending in 4821. You can unlock it at any time.
            </BubbleContent>
          </Bubble>
          <MessageFooter
            data-anatomy="5"
            data-anatomy-side="bottom"
            data-anatomy-align="start"
          >
            10:42 AM CST
          </MessageFooter>
        </MessageContent>
      </Message>
    </Anatomy>
  ),
  Sides: (
    <LiveOptions
      items={{
        start: <Turn fit>One of the charges is pending.</Turn>,
        end: (
          <Turn fit mine>
            Thanks, that makes sense.
          </Turn>
        ),
      }}
    />
  ),
  "Put the time under the bubble": (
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
  "Show a picture only on the other side's messages": (
    <DoDont
      good={
        <MessageGroup className="w-80">
          <Turn mine>When is my next payment due?</Turn>
          <Turn>Your balance is $1,284.60, due June 15.</Turn>
        </MessageGroup>
      }
      goodNote="a picture beside the reply only"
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

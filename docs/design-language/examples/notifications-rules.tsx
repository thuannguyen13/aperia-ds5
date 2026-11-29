import {
  Avatar,
  AvatarFallback,
  Item,
  ItemContent,
  ItemMedia,
} from "aperia-ds5"
import { DoDont } from "../blocks"

// The Notifications page's rule pair: one notification drawn twice with the pointer's target marked, so the rule shows
// without a click. In the first the whole notification is the link and takes the hover fill. In the second only the
// sentence is a link, and the picture and the time stay dead.

function Note({ whole }: { whole: boolean }) {
  return (
    <Item
      size="sm"
      className={
        whole
          ? "w-full max-w-sm items-start gap-3 bg-accent px-3 py-2.5"
          : "w-full max-w-sm items-start gap-3 px-3 py-2.5"
      }
    >
      <ItemMedia>
        <Avatar size="sm">
          <AvatarFallback>SO</AvatarFallback>
        </Avatar>
      </ItemMedia>
      <ItemContent className="gap-0.5">
        <span className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Sam Ortega</span>{" "}
          assigned you{" "}
          <span
            className={
              whole
                ? "font-medium text-foreground"
                : "font-medium text-primary underline underline-offset-2"
            }
          >
            Blue Harbor Bank
          </span>
          .
        </span>
        <span className="text-xs text-muted-foreground">3d ago</span>
      </ItemContent>
    </Item>
  )
}

export const notificationsRules = {
  "Open the record from the whole notification": (
    <DoDont
      good={<Note whole />}
      bad={<Note whole={false} />}
      goodNote="The picture, the sentence, and the time are one link, so the whole notification takes the hover."
      badNote="Only the record's name is a link, so a click on the picture or the time does nothing."
    />
  ),
}

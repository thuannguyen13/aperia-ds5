import type { ComponentProps, ReactNode } from "react"
import {
  Anchor,
  Canvas as StoryCanvas,
  Unstyled,
  useOf,
} from "@storybook/addon-docs/blocks"
import { TooltipProvider } from "aperia-ds5"
import { cn } from "@/lib/utils"

// Live examples on the Design Language pages, framed like the DS4 documentation: a light frame around the real
// components, and Do / Don't pairs side by side. Unstyled keeps the docs page's own typography off the components.
// Inline examples skip the story decorators, so each frame mounts the TooltipProvider an app mounts at its root.

/**
 * A story's frame on a docs page: Storybook's `Canvas` with the anchor its toolbar needs. The Preview background
 * reaches a story on a docs page only through the `#anchor--<story id>` element that `Primary` and `Stories` add; a
 * bare `Canvas` has none, so its frame ignored the background while a sibling drawn by `Primary` or `Stories` took it.
 * Every page imports `Canvas` from here, never from `@storybook/addon-docs/blocks`.
 */
export function Canvas(props: ComponentProps<typeof StoryCanvas>) {
  const resolved = useOf(props.of as never, ["story"]) as {
    story: { id: string }
  }
  return (
    <Anchor storyId={resolved.story.id}>
      <StoryCanvas {...props} />
    </Anchor>
  )
}

export function Example({
  children,
  className,
  caption,
}: {
  children: ReactNode
  className?: string
  caption?: ReactNode
}) {
  return (
    <Unstyled>
      <TooltipProvider>
        <figure className="my-4">
          <div
            className={cn(
              "flex min-h-32 flex-wrap items-center justify-center gap-3 rounded-xl bg-background p-8 text-sm text-foreground ring-[0.5px] ring-border",
              className
            )}
          >
            {children}
          </div>
          {caption && (
            <figcaption className="mt-2 text-sm text-muted-foreground">
              {caption}
            </figcaption>
          )}
        </figure>
      </TooltipProvider>
    </Unstyled>
  )
}

/**
 * A live example with a line under it that says what it shows, so no example sits unexplained. Wrap a story's
 * `Canvas` in it; the caption sits close under the frame.
 */
export function Captioned({
  caption,
  children,
}: {
  caption: ReactNode
  children: ReactNode
}) {
  return (
    // Storybook sets the frame's margin outside any layer, so only an important utility can take it off.
    <figure className="my-6 [&_.sbdocs-preview]:mb-0!">
      {children}
      <figcaption className="mt-2 text-sm leading-5 text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  )
}

function Verdict({ good, children }: { good: boolean; children?: ReactNode }) {
  return (
    <figcaption className="mt-2 text-sm">
      <span
        className={cn(
          "text-xs font-semibold tracking-wide uppercase",
          good ? "text-green-700 dark:text-green-400" : "text-destructive"
        )}
      >
        {good ? "Do" : "Don't"}
      </span>
      {children && <span className="text-muted-foreground"> · {children}</span>}
    </figcaption>
  )
}

/**
 * A Do and a Don't, side by side (stacked on a narrow window). `stack` puts the Do above the Don't at every width, for
 * a pair too wide for half the page (a table, a page header with a toolbar).
 */
export function DoDont({
  good,
  bad,
  goodNote,
  badNote,
  className,
  stack,
}: {
  good: ReactNode
  bad: ReactNode
  goodNote?: ReactNode
  badNote?: ReactNode
  className?: string
  stack?: boolean
}) {
  const frame = cn(
    "flex min-h-40 flex-wrap items-center justify-center gap-3 rounded-xl bg-background p-6 text-sm text-foreground ring-[0.5px] ring-border",
    className
  )
  return (
    <Unstyled>
      <TooltipProvider>
        <div className={cn("my-4 grid gap-4", !stack && "sm:grid-cols-2")}>
          <figure>
            <div className={frame}>{good}</div>
            <Verdict good>{goodNote}</Verdict>
          </figure>
          <figure>
            <div className={frame}>{bad}</div>
            <Verdict good={false}>{badNote}</Verdict>
          </figure>
        </div>
      </TooltipProvider>
    </Unstyled>
  )
}

/**
 * The live look of each value in an Options table (docs/guidelines/pages.md, Options), keyed by the value as the table's first
 * column writes it ("default", "icon-sm"). Keyed to the table's `###` heading in `after`, it is drawn by SkillDoc in a
 * last column of each row, after the value and what it is for, so the table's words stay in the Markdown alone. On its own it shows the values in a
 * row.
 */
export function LiveOptions({
  items,
}: {
  items: Record<string, ReactNode>
  /** A Value column before Example, one cell per row, drawn by Storybook so the page never writes a value. A table with it also splits its first column's bold name from what the style is for. */
  values?: Record<string, ReactNode>
}) {
  return (
    <Example>
      {Object.entries(items).map(([value, element]) => (
        <span key={value}>{element}</span>
      ))}
    </Example>
  )
}

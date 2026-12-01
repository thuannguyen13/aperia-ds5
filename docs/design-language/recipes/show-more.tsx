"use client"

import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react"
import { flushSync } from "react-dom"

import { Button } from "@/components/ui/button/button"
import { cn } from "@/lib/utils"

/**
 * Long-form text, such as a note or a comment, cut at three lines with "…", and Show More under it to read the whole
 * text in place. Show More appears only when the text is really cut, so a short note has none.
 */
export function ShowMore({
  lines = 3,
  className,
  children,
}: {
  /** How many lines show while the text is cut. */
  lines?: number
  /** Classes for the text, such as its size and color. */
  className?: string
  children: ReactNode
}) {
  const id = useId()
  const text = useRef<HTMLParagraphElement>(null)
  const [cut, setCut] = useState(false)
  const [open, setOpen] = useState(false)

  // Measured before the browser paints, so Show More never flashes in or out. It is measured again once the fonts
  // load and whenever the width changes the wrap. While the text is open it is not cut, so nothing is measured.
  useLayoutEffect(() => {
    const element = text.current
    if (!element || open) return
    let live = true
    const measure = () => {
      if (live) setCut(element.scrollHeight > element.clientHeight + 1)
    }
    measure()
    document.fonts.ready.then(measure)
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => {
      live = false
      observer.disconnect()
    }
  }, [open, lines, children])

  return (
    <div className="flex min-w-0 flex-col items-start">
      <p
        id={id}
        ref={text}
        className={cn(
          "wrap-anywhere whitespace-pre-line",
          !open && "line-clamp-(--lines)",
          className
        )}
        style={{ "--lines": lines } as CSSProperties}
      >
        {children}
      </p>
      {cut && (
        // One button whose label changes, so focus stays on it. Its 24px height is the target for a finger, and its own
        // padding, pulled back by the same margin, gives the focus ring room while the label lines up with the text.
        <Button
          variant="link"
          size="xs"
          className="-mx-2"
          aria-expanded={open}
          aria-controls={id}
          onClick={(event) => {
            const note = event.currentTarget.parentElement
            flushSync(() => setOpen(!open))
            // Folding a long text can leave it above the screen, so it comes back into view.
            if (open) note?.scrollIntoView({ block: "nearest" })
          }}
        >
          {open ? "Show Less" : "Show More"}
        </Button>
      )}
    </div>
  )
}

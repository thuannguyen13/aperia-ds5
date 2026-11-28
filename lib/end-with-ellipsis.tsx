import * as React from "react"

// Aperia: a flex container cannot show "…" for text directly inside it, so the text, with the words around a value kept
// together, sits in a span that does. An icon or any other element stays where it was, so the container keeps shadcn's
// flex and its gap. Internal: used by `Badge` and `ItemTitle`, and not exported from the barrel.
export function endWithEllipsis(children: React.ReactNode) {
  const out: React.ReactNode[] = []
  let text: Array<string | number> = []
  const flush = () => {
    if (text.length) {
      out.push(
        <span key={out.length} className="truncate">
          {text}
        </span>
      )
      text = []
    }
  }
  React.Children.toArray(children).forEach((child) => {
    if (typeof child === "string" || typeof child === "number") {
      text.push(child)
    } else {
      flush()
      out.push(child)
    }
  })
  flush()
  return out
}

"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

// Aperia: how a panel (Dialog, Alert Dialog, Sheet, Drawer) lays out its content's children. The header and what comes
// before it stay at the top, the footer and what comes after it stay at the bottom, and everything between them goes in
// a body that scrolls when the panel reaches its height limit. Not exported from the package.

type Part = [type: React.ElementType, slot: string]

export type PanelParts = {
  /** The header component, such as DialogHeader, and its `data-slot`. */
  header: Part
  /** The footer component, such as DialogFooter, and its `data-slot`. */
  footer: Part
  /** The body's `data-slot`, such as "dialog-body". */
  body: string
  /** The body's layout, replacing the dialog's. A panel with no padding of its own gives its body padding here. */
  bodyClassName?: string
  /** The layout of a lone `form` that holds the header and footer, replacing the dialog's. */
  formClassName?: string
}

type Props = {
  "data-slot"?: string
  className?: string
  children?: React.ReactNode
}

const isPart = (node: React.ReactNode, [type, slot]: Part) =>
  React.isValidElement<Props>(node) &&
  (node.type === type || node.props["data-slot"] === slot)

/** The children as one flat list: fragments opened, empty children (null, false) dropped, and every key unique. */
function flatten(children: React.ReactNode, prefix = ""): React.ReactNode[] {
  return React.Children.toArray(children).flatMap((child) => {
    if (React.isValidElement<Props>(child) && child.type === React.Fragment)
      return flatten(child.props.children, `${prefix}${child.key}/`)
    return prefix && React.isValidElement(child)
      ? [React.cloneElement(child, { key: `${prefix}${child.key}` })]
      : [child]
  })
}

/** Where the top ends and the bottom starts. */
function split(nodes: React.ReactNode[], parts: PanelParts) {
  let start = nodes.findIndex((node) => isPart(node, parts.header)) + 1
  if (start > 0)
    while (start < nodes.length && isPart(nodes[start], parts.header)) start++
  let end = nodes.length
  const last = nodes.findLastIndex((node) => isPart(node, parts.footer))
  if (last >= start) {
    end = last
    while (end > start && isPart(nodes[end - 1], parts.footer)) end--
  }
  return { start, end }
}

// The dialog's body runs to the content's edges, so a card's edge and a focused field's halo show in full, and it adds
// no space: its negative margins take back its padding and the content's gap. It starts 8px under the header. Its
// scroll padding keeps the same room around a field that Tab scrolls into view.
const DIALOG_BODY =
  "-mx-4 -mt-2 -mb-4 flex min-h-0 flex-1 scroll-pt-2 scroll-pb-4 flex-col gap-4 overflow-y-auto px-4 pt-2 pb-4"
const DIALOG_FORM = "flex min-h-0 flex-1 flex-col gap-4"

// What can take focus inside the body. A body that holds one of these is reached through it.
const FOCUSABLE = [
  "a[href]",
  "area[href]",
  "button:not([disabled])",
  'input:not([disabled]):not([type="hidden"])',
  "select:not([disabled])",
  "textarea:not([disabled])",
  "iframe",
  "summary",
  '[contenteditable]:not([contenteditable="false"])',
  '[tabindex]:not([tabindex="-1"])',
].join(",")

/**
 * The part of a panel that scrolls. While it scrolls and holds nothing that takes focus, such as a long text or a
 * read-only table, Tab reaches it so the arrow keys scroll it, and it is named by the panel's title.
 */
export function PanelBody({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const ref = React.useRef<HTMLDivElement>(null)
  // The panel's title id while Tab reaches the body ("" with no title), or null while it does not.
  const [label, setLabel] = React.useState<string | null>(null)
  // Before the panel moves focus in: a body that Tab reaches is then the first stop, so the start of a long text or
  // table shows and the arrow keys scroll it at once.
  React.useLayoutEffect(() => {
    const body = ref.current
    if (!body) return
    const check = () => {
      const reach =
        body.scrollHeight > body.clientHeight + 1 &&
        !body.querySelector(FOCUSABLE)
      const panel = body.closest('[role="dialog"], [role="alertdialog"]')
      setLabel(reach ? (panel?.getAttribute("aria-labelledby") ?? "") : null)
    }
    // The body's size, and its children's, decide whether it scrolls; what is in it decides whether it holds a control.
    const sizes = new ResizeObserver(check)
    const watch = () => {
      sizes.disconnect()
      sizes.observe(body)
      for (const child of body.children) sizes.observe(child)
    }
    const changes = new MutationObserver(() => {
      watch()
      check()
    })
    watch()
    check()
    changes.observe(body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "disabled",
        "href",
        "tabindex",
        "contenteditable",
        "type",
      ],
    })
    return () => {
      sizes.disconnect()
      changes.disconnect()
    }
  }, [])
  const reach = label !== null
  return (
    <div
      ref={ref}
      tabIndex={reach ? 0 : undefined}
      role={reach ? "region" : undefined}
      aria-labelledby={label || undefined}
      className={cn(
        "outline-none focus-visible:inset-ring-3 focus-visible:inset-ring-ring/50",
        className
      )}
      {...props}
    />
  )
}

function arrange(nodes: React.ReactNode[], parts: PanelParts) {
  const { start, end } = split(nodes, parts)
  return (
    <>
      {nodes.slice(0, start)}
      {start < end && (
        <PanelBody
          data-slot={parts.body}
          className={parts.bodyClassName ?? DIALOG_BODY}
        >
          {nodes.slice(start, end)}
        </PanelBody>
      )}
      {nodes.slice(end)}
    </>
  )
}

/** The content's children, with the part between the header and the footer in a body that scrolls. */
export function contentParts(children: React.ReactNode, parts: PanelParts) {
  const nodes = flatten(children)
  const { start, end } = split(nodes, parts)
  // A form around the header, fields and footer: the same layout one level down, so its buttons stay in view.
  const only = nodes.length === 1 ? nodes[0] : null
  if (
    start === 0 &&
    end === nodes.length &&
    React.isValidElement<Props>(only) &&
    only.type === "form"
  ) {
    const inner = flatten(only.props.children)
    const found = split(inner, parts)
    if (found.start > 0 || found.end < inner.length)
      return React.cloneElement(
        only,
        {
          className: cn(
            parts.formClassName ?? DIALOG_FORM,
            only.props.className
          ),
        },
        arrange(inner, parts)
      )
  }
  return arrange(nodes, parts)
}

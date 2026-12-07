"use client"
/* eslint-disable aperia/no-children-api -- the panel body reads one level of children on purpose, so apps write shadcn's markup as it is (docs/guidelines/components.md, Kept on purpose) */

import * as React from "react"

import { cn } from "@/lib/utils"

// Aperia: how a panel (Dialog, Alert Dialog, Sheet) lays out its content's children. The header and what comes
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

/** Whether the children hold the part at any depth they are written out (not inside a component's own render). */
function holds(node: React.ReactNode, part: Part): boolean {
  if (Array.isArray(node)) return node.some((child) => holds(child, part))
  if (!React.isValidElement<Props>(node)) return false
  return isPart(node, part) || holds(node.props.children, part)
}

/**
 * Aperia: what describes a panel (Dialog, Sheet). Radix points a panel at its description, and warns in the console
 * when it has none, so apps passed `aria-describedby={undefined}` by hand. A panel whose children hold no description
 * part is described by nothing instead. A description inside a component of the app's own, which the children do not
 * show, is found as the panel mounts and describes it before focus moves in. An app's own `aria-describedby` wins.
 * Returns the props for Radix's Content, with the content's ref.
 */
export function useDescribedBy<T extends HTMLElement>(
  children: React.ReactNode,
  description: Part,
  props: { "aria-describedby"?: string },
  ref: React.Ref<T> | undefined
) {
  const written = "aria-describedby" in props || holds(children, description)
  const [found, setFound] = React.useState<string>()
  const [, slot] = description
  const setRef = React.useCallback(
    (node: T | null) => {
      if (typeof ref === "function") ref(node)
      else if (ref) ref.current = node
      if (!node || written) return
      const id = node.querySelector(`[data-slot="${slot}"]`)?.id
      if (!id) return
      // Set at once, before Radix checks for a description and moves focus in; the state keeps React's prop the same.
      node.setAttribute("aria-describedby", id)
      setFound(id)
    },
    [ref, written, slot]
  )
  return written ? { ref: setRef } : { ref: setRef, "aria-describedby": found }
}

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
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- tabIndex and role="region" are set together, only when `reach` is true; the rule cannot read the conditional role.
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

/**
 * Focuses a panel's body without scrolling it. A body that Tab does not reach, because it holds controls, takes focus
 * this once: it is a region named by the panel's title until focus leaves it, so the arrow keys scroll it and Tab moves
 * on to its first control.
 */
function focusPanelBody(body: HTMLElement) {
  if (!body.hasAttribute("tabindex")) {
    const label = body
      .closest('[role="dialog"], [role="alertdialog"]')
      ?.getAttribute("aria-labelledby")
    body.setAttribute("tabindex", "-1")
    body.setAttribute("role", "region")
    if (label) body.setAttribute("aria-labelledby", label)
    body.addEventListener(
      "blur",
      () => {
        // Left alone when the body has since become a Tab stop, whose attributes React keeps (PanelBody).
        if (body.getAttribute("tabindex") !== "-1") return
        body.removeAttribute("tabindex")
        body.removeAttribute("role")
        body.removeAttribute("aria-labelledby")
      },
      { once: true }
    )
  }
  body.focus({ preventScroll: true })
}

// What first focus may land on. Links are left out, as Radix leaves them out of a dialog's first focus.
const FIRST_FOCUS =
  'input:not([type="hidden"]):not([disabled]), textarea:not([disabled]), select:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])'

// Whether a control shows inside every part around it that scrolls or clips, up to the panel: its start is in view, and
// so is its end unless it is bigger than that part.
function inView(element: HTMLElement, panel: HTMLElement) {
  const box = element.getBoundingClientRect()
  for (
    let part = element.parentElement;
    part && part !== panel;
    part = part.parentElement
  ) {
    const style = getComputedStyle(part)
    if (style.overflowX === "visible" && style.overflowY === "visible") continue
    const edge = part.getBoundingClientRect()
    const left = edge.left + part.clientLeft
    const top = edge.top + part.clientTop
    const right = left + part.clientWidth
    const bottom = top + part.clientHeight
    const across =
      box.left >= left - 1 &&
      box.left < right &&
      (box.right <= right + 1 || box.width > part.clientWidth)
    const down =
      box.top >= top - 1 &&
      box.top < bottom &&
      (box.bottom <= bottom + 1 || box.height > part.clientHeight)
    if (!across || !down) return false
  }
  return true
}

/**
 * Moves focus into a panel as it opens, in place of Radix, and returns whether it did. The first control in view takes
 * focus without scrolling, so a table wider than the panel does not open scrolled sideways, and a field gets the caret
 * at its end with nothing selected, so the next key does not replace its value. The panel's body takes focus instead
 * when it comes first: when it scrolls and holds no control, such as a long read-only text (as in a Dialog), or when its
 * controls are all out of view, such as switches past the edge of a wide table or a field below a long text.
 */
export function focusFirstControl(panel: HTMLElement, bodySlot: string) {
  const body = panel.querySelector<HTMLElement>(`[data-slot="${bodySlot}"]`)
  const controls = [...panel.querySelectorAll<HTMLElement>(FIRST_FOCUS)].filter(
    (element) =>
      element !== body &&
      element.tabIndex >= 0 &&
      element.getClientRects().length > 0 &&
      getComputedStyle(element).visibility !== "hidden"
  )
  const first = controls.find((element) => inView(element, panel))
  if (
    body &&
    (!first ||
      (!body.contains(first) &&
        body.compareDocumentPosition(first) &
          Node.DOCUMENT_POSITION_FOLLOWING)) &&
    (body.scrollHeight > body.clientHeight + 1 ||
      controls.some((element) => body.contains(element)))
  ) {
    focusPanelBody(body)
    return true
  }
  if (!first) return false
  first.focus({ preventScroll: true })
  if (first instanceof HTMLInputElement || first instanceof HTMLTextAreaElement)
    try {
      first.setSelectionRange(first.value.length, first.value.length)
    } catch {
      // A field with no caret, such as an email or number input.
    }
  return true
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

import type { ComponentProps, ReactNode } from "react"
import { useEffect, useRef } from "react"
import { PlusIcon } from "lucide-react"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSeparator,
} from "aperia-ds5"

// A combobox's list held open under its field, for a rule's picture. The list renders in a portal that flips above the
// field when the window has no room below, so each picture is drawn in a frame of its own (`OpenFrame`) whose window is
// as tall as the picture: the list always opens under the field.

export function OpenList({
  items,
  empty,
  add,
  className = "w-56",
  ...props
}: {
  items: string[]
  empty?: ReactNode
  add?: boolean
  className?: string
} & Omit<ComponentProps<typeof ComboboxInput>, "className">) {
  const rows = add ? [...items, "Add Prospect"] : items
  return (
    <Combobox open items={rows}>
      <ComboboxInput className={className} {...props} />
      <ComboboxContent>
        <ComboboxEmpty>{empty}</ComboboxEmpty>
        <ComboboxList>
          {(item: string) =>
            add && item === "Add Prospect" ? (
              <div key={item}>
                <ComboboxSeparator />
                <ComboboxItem value={item}>
                  <PlusIcon aria-hidden />
                  {item}
                </ComboboxItem>
              </div>
            ) : (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )
          }
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

/** A story drawn in its own window, `height` tall, following the page's Light or Dark. */
export function OpenFrame({
  id,
  title,
  height,
}: {
  id: string
  title: string
  height: number
}) {
  const frame = useRef<HTMLIFrameElement>(null)
  useEffect(() => {
    const sync = () => {
      const root = frame.current?.contentDocument?.documentElement
      root?.classList.toggle(
        "dark",
        document.documentElement.classList.contains("dark")
      )
    }
    const theme = new MutationObserver(sync)
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })
    const node = frame.current
    node?.addEventListener("load", sync)
    sync()
    return () => {
      theme.disconnect()
      node?.removeEventListener("load", sync)
    }
  }, [])
  return (
    <iframe
      ref={frame}
      title={title}
      src={`iframe.html?id=${id}&viewMode=story`}
      style={{ height }}
      className="w-full rounded-lg border-0"
    />
  )
}

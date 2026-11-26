import * as React from "react"

/**
 * Opens the app's search on ⌘K (Ctrl K off a Mac), from anywhere on the page, and returns the hint a search trigger
 * shows for that shortcut. `SidebarSearch` and `TopBarSearch` use it, so both behave the same.
 */
export function useSearchShortcut(onOpen: () => void) {
  const [mac, setMac] = React.useState(true)
  const open = React.useRef(onOpen)
  open.current = onOpen
  React.useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform))
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        open.current()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])
  return mac ? "⌘K" : "Ctrl K"
}

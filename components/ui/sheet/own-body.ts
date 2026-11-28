"use client"

import { createContext } from "react"

// Aperia: a sheet puts what sits between its header and footer in a body that scrolls. A sheet whose content lays out
// its own body, such as a form sheet or the phone sidebar, sets this to true so no second scroller wraps it. Not
// exported from the package.
//
// A sheet floats with a margin around it from `sm`, and fills a phone's screen. One that also keeps its own width flush
// against the edge it slides from, such as the phone sidebar, sets "flush".
export const OwnBodyContext = createContext<boolean | "flush">(false)

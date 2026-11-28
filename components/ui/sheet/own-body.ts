"use client"

import { createContext } from "react"

// Aperia: a sheet puts what sits between its header and footer in a body that scrolls. A sheet whose content lays out
// its own body, such as a form sheet or the phone sidebar, sets this to true so no second scroller wraps it. Not
// exported from the package.
export const OwnBodyContext = createContext(false)

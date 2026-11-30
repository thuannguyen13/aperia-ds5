"use client"

import { createContext } from "react"

// Aperia: whether a part renders inside `AppMain`, which shows the phone bar (with the sidebar trigger) below md. The
// top bar then puts the trigger at its start on a phone, and the pane header leaves its own out. A shell on 0.3.0's
// `SidebarInset` has no `AppMain`, so its pane header keeps the trigger. Not exported from the package.
export const InAppMain = createContext(false)

// Text set outside the type scale, or in capitals (owner, 2026-12-10). Typography allows only the scale's steps, and
// sets no `uppercase` or wide letter spacing on a label or a heading. Found in an app's hand-built parts: section labels
// in `text-[10px] uppercase tracking-wide`.
//
// Catches, in any element's `className`, with any variant prefix: an arbitrary type size (`text-[11px]`,
// `text-[0.8rem]`), `uppercase`, and `tracking-wide`, `tracking-wider` or `tracking-widest`.
//
// Allowed: the scale's steps (`text-xs` to `text-9xl`), an arbitrary color (`text-[#002f67]`, `text-[var(--x)]`), and
// tight or normal tracking. Not covered: classes computed at run time, CSS files, and `style`. A warning: the text still
// shows, only off the scale every app shares.

import { classTokens, utility } from "./no-hand-built-control.mjs"

const SIZE = /^text-\[(?:length:)?[\d.]/
const CAPS = /^(uppercase|tracking-(wide|wider|widest))$/

export default {
  meta: {
    type: "suggestion",
    docs: { description: "Set text in the type scale's steps, in the case it is written in." },
    schema: [],
    messages: {
      size: "`{{cls}}` is outside the type scale. Use a step, such as `text-xs` or `text-sm` (Typography, Use only the steps and weights an Aperia app uses).",
      caps: "`{{cls}}` sets text in capitals or spaces it out. Remove it and write the text in Title Case (Typography, Show text in the case it is written in).",
    },
  },
  create(context) {
    return {
      JSXAttribute(attr) {
        if (attr.name.name !== "className") return
        for (const cls of classTokens(attr)) {
          const u = utility(cls)
          if (SIZE.test(u)) context.report({ node: attr, messageId: "size", data: { cls } })
          else if (CAPS.test(u)) context.report({ node: attr, messageId: "caps", data: { cls } })
        }
      },
    }
  },
}

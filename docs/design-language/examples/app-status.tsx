// Status colors are the app's own: the library ships none, so Storybook has no `bg-status-*` classes. These examples
// stand in for an app's own CSS by writing the values here and the classes an app's Tailwind would generate from them,
// so the examples use the same class names the pages tell an app to use. These are Sales Portal's values.

// A pale fill with deep text, one pair per state, each with a Dark pair.
const light = [
  ["status-gray", "#eceef2"],
  ["status-gray-foreground", "#454a54"],
  ["status-blue", "#dceefb"],
  ["status-blue-foreground", "#0b5a91"],
  ["status-green", "#dcf3e4"],
  ["status-green-foreground", "#14663a"],
  ["status-amber", "#fbeed3"],
  ["status-amber-foreground", "#7a4c07"],
  ["status-red", "#fbe3e3"],
  ["status-red-foreground", "#8f1f1f"],
] as const

const dark = [
  ["status-gray", "#3b3c41"],
  ["status-gray-foreground", "#c9cdd6"],
  ["status-blue", "#123349"],
  ["status-blue-foreground", "#96cdf1"],
  ["status-green", "#12331f"],
  ["status-green-foreground", "#86dca8"],
  ["status-amber", "#3a2c0c"],
  ["status-amber-foreground", "#e8c470"],
  ["status-red", "#3b1717"],
  ["status-red-foreground", "#f3a6a6"],
] as const

const CSS = [
  `:root { ${light.map(([n, v]) => `--color-${n}: ${v};`).join(" ")} }`,
  `.dark { ${dark.map(([n, v]) => `--color-${n}: ${v};`).join(" ")} }`,
  ...light.flatMap(([name]) => [
    `.bg-${name} { background-color: var(--color-${name}); }`,
    `.text-${name} { color: var(--color-${name}); }`,
  ]),
].join("\n")

/** The app's status classes, for an example that shows them. Render it once inside the example. */
export function AppStatusColors() {
  return <style>{CSS}</style>
}

/** A state's word and its classes, mapped once as the Status page tells an app to. */
export const STATES = {
  draft: {
    label: "Draft",
    variant: "default",
    className: "bg-status-gray text-status-gray-foreground",
  },
  inProgress: {
    label: "In Progress",
    variant: "default",
    className: "bg-status-blue text-status-blue-foreground",
  },
  active: {
    label: "Active",
    variant: "default",
    className: "bg-status-green text-status-green-foreground",
  },
  review: {
    label: "Needs Review",
    variant: "default",
    className: "bg-status-amber text-status-amber-foreground",
  },
  // A red state is the destructive variant, so the app has no red pair for badges.
  overdue: {
    label: "Overdue",
    variant: "destructive",
    className: undefined,
  },
} as const

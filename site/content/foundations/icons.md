# Icons

Icons come from one shared set in one style, so users recognize an action or an object by its picture across the interface.

## Principles

- **A picture alone only for actions everyone knows.** Familiar actions, such as edit, delete, and close, can be shown as a picture alone; any other action keeps its word, so users never have to guess.
- **An icon follows its text.** It takes the text's color and dims with it, unless it marks a state or a kind, as the color rule on [Color](color.md) sets.

## Options

### Sizes

| Size |
|---|
| `size-4` |
| `size-3.5` |
| `size-3` |

## Choosing a size

| Rule | Why |
|---|---|
| Use `size-4` for an icon in a button at its default size, a menu item, a field, and above an empty state's title. | It matches the text beside it at the default size. |
| Use `size-3.5` for an icon in a button at `sm`, and `size-3` in a button at `xs` and beside a badge's word. | The icon shrinks with its text, so the two read as one. |

## Rules

### Add an icon only when it carries meaning

An icon carries meaning when it names an action, marks a state, or tells two kinds of item apart. Any other icon adds a shape to scan and nothing to learn.

- **Do:** Use a picture users know for an action, such as a pencil on an edit button.
- **Don't:** Put the same icon beside every heading to fill the space.

### Pair a state's icon with a word

An icon alone shows a state only to users who know the picture, and a screen reader skips it.

- **Do:** Show a state's icon with its word, such as a warning icon with "Payment Failed" in a badge.
- **Don't:** Show a state with an icon alone.

## Composition

- Icons come from one set, Lucide, in code and in Figma. Import them from `lucide-react`, such as `import { PlusIcon } from "lucide-react"`, and set no `strokeWidth`.
- Leave an icon in a component at the size the component sets.
- In Figma, every icon's stroke is bound to one stroke-width variable, so it stays the same at every size. Code keeps Lucide's own stroke.
- An icon-only button is the Icon Button example on [Button](../components/button.md). Mark the side of an icon in a button with `data-icon="inline-start"` or `"inline-end"`.
- An icon alone sits in an icon button with a tooltip that names its action. A button can hold an icon before its label.

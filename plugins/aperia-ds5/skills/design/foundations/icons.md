# Icons

Icons are line symbols from one shared set, Lucide, in code and in Figma. They let people recognize an action or an object by its picture.

## Principles

- An icon alone stands for an action people know by its picture, such as edit, delete, close, or more, in an icon button with a tooltip.
- An icon with a word shows an action whose picture is not widely known, or a state. A button can hold an icon before its label.
- An empty state shows an icon of the kind of thing that is missing.

## Rules

### 1. Use an icon only where it helps

An icon that people cannot read or act on adds a shape to scan and nothing to learn.

- **Do:** Put a pencil on an edit button, a picture people know.
- **Don't:** Put the same icon beside every heading to fill the space.

### 2. Pair a state's icon with a word

An icon alone shows a state only to people who know the picture, and a screen reader skips it.

- **Do:** Show a warning icon with "Payment Failed" in a badge.
- **Don't:** Show a state with an icon alone.

## Composition

- Import icons from `lucide-react`, such as `import { PlusIcon } from "lucide-react"`, and set no `strokeWidth`.
- Leave an icon in a component at the size the component sets.
- An icon-only button is the Icon Button example on [Button](../components/button.md). Mark the side of an icon in a button with `data-icon="inline-start"` or `"inline-end"`.

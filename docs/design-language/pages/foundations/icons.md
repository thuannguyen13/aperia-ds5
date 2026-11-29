# Icons

Icons let people recognize an action or an object by its picture, without reading a word.

## Principles

- An icon alone stands for an action people know by its picture, such as edit, delete, close, or more, in an icon button with a tooltip.
- An icon with a word shows an action whose picture is not widely known. A button can hold an icon before its label.

## Rules

### Use an icon only where it helps

An icon that people cannot read or act on adds a shape to scan and nothing to learn.

- **Do:** Use a picture people know for an action, such as a pencil on an edit button.
- **Don't:** Put the same icon beside every heading to fill the space.

### Pair a state's icon with a word

An icon alone shows a state only to people who know the picture, and a screen reader skips it.

- **Do:** Show a state's icon with its word, such as a warning icon with "Payment Failed" in a badge.
- **Don't:** Show a state with an icon alone.

## Composition

- Icons come from one set, Lucide, in code and in Figma. Import them from `lucide-react`, such as `import { PlusIcon } from "lucide-react"`, and set no `strokeWidth`.
- Leave an icon in a component at the size the component sets.
- An icon-only button is the Icon Button example on [Button](../components/button.md). Mark the side of an icon in a button with `data-icon="inline-start"` or `"inline-end"`.

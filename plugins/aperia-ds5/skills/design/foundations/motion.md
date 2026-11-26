# Motion

Motion sets how dialogs, sheets, and the sidebar move, and how a list that changes while people type settles. See [Loading](loading.md) for why a page keeps its layout when data arrives.

## Principles

- A panel opens fast and settles, and it closes a little faster, so people see where it came from and see that it is gone.
- A sheet slides in from its edge, a dialog grows as it fades in, and the sidebar folds to a rail on the same easing.
- The overlay behind a dialog or a sheet fades with its panel.

## Rules

### 1. Use the library's panel motion

Build an app's own panel from [`Dialog`](../components/dialog.md), [`AlertDialog`](../components/alert-dialog.md), or [`Sheet`](../components/sheet.md). A panel that cannot use them reads `--panel-in`, `--panel-out`, and `--rail-ease`.

- **Do:** Build a filter panel from `Sheet`.
- **Don't:** Pop a panel in, snap it shut, or slide it at an even speed with its own timing.

### 2. Let a changing list settle

When a list changes while people type, such as a search or a picker, grow it at once and shrink it only after its height has held for 300ms. Show its empty text only after typing pauses for 400ms. A list that shrinks or empties at every key jumps in the middle of a word.

- **Do:** In a company picker, show more rows the moment they arrive, and keep the list at its height until the shorter result has held.
- **Don't:** Shrink the list or show its empty text at every key.

## Composition

- `Dialog`, `AlertDialog`, `Sheet`, and their overlays read the motion tokens already.
- A list that changes while people type has no token yet. Render its new results in a React transition and memoize its rows, so typing never stalls. See [Combobox](../components/combobox.md) for a list the server fills.

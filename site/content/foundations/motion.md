# Motion

Motion follows shared timings and easing, so movement shows users where things come from and where they go, the same way across the interface.

## Principles

- **Motion explains, never decorates.** Movement shows where something came from and that it is gone, so users keep their bearings.
- **Leaving is quicker than arriving.** Something that opens settles into place, and it closes a little faster, so the screen gets out of the way.
- **What belongs together moves together.** A dim fades with what it sits behind, and everything moves on the same easing, so motion reads as one system.

## Behavior

- A sheet slides in from its edge, a dialog grows as it fades in, and the sidebar folds to a rail, all on the same easing.
- The overlay behind a dialog or a sheet fades with its panel.

## Options

### Timings

| Timing | For |
|---|---|
| `--panel-in` | A dialog, an alert dialog, a sheet, and the overlay behind each, as they open |
| `--panel-out` | The same panels as they close, a little faster and speeding up as they go |
| `--rail-duration` | The sidebar as it folds to its rail and back |
| `--rail-ease` | A panel opening and the sidebar folding, fast at first and then settling |

## Rules

### Use the library's panel motion

Build an app's own panel from [`Dialog`](../components/dialog.md), [`AlertDialog`](../components/alert-dialog.md), or [`Sheet`](../components/sheet.md). A panel that cannot use them moves on the same motion tokens.

- **Do:** Build a panel of the app's own from `Sheet`, such as a filter panel.
- **Don't:** Pop a panel in, snap it shut, or slide it at an even speed with its own timing.

### Let a changing list settle

When a list changes while users type, such as a search or a picker, grow it at once and shrink it only after its height has held for 300ms. Show its empty text only after typing pauses for 400ms. A list that shrinks or empties at every key jumps in the middle of a word.

- **Do:** Show more rows the moment they arrive, and keep the list at its height until the shorter result has held, such as in a record picker.
- **Don't:** Shrink the list or show its empty text at every key.

## Composition

- `Dialog`, `AlertDialog`, `Sheet`, and their overlays read the motion tokens already.
- A panel the app builds opens over `--panel-in` on the `--rail-ease` curve, and closes over `--panel-out` on `ease-in`. The sidebar folds over `--rail-duration` on `--rail-ease`.
- The shadow of a panel and the overlay behind it are on [Surfaces and Elevation](surfaces-and-elevation.md). What a panel does with reduced motion turned on is on [Accessibility](accessibility.md).
- A page keeps its layout when its data arrives. See [Loading](loading.md).
- A list that changes while users type has no token yet. Render its new results in a React transition and memoize its rows, so typing never stalls. See [Combobox](../components/combobox.md) for a list the server fills.

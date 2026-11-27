// Shared by the Anatomy stories that draw one panel (a dialog, a sheet, an alert dialog, a command dialog), framed on
// its own with `panel` on the drawing (anatomy.tsx). A modal's content renders in a portal beside its own dim, so the
// drawing takes the panel with the dim hidden: the panel keeps its fill, edge, shadow, radius and width, and nothing
// is drawn around it.

/**
 * Hides the dim behind an open dialog, alert dialog, command dialog or sheet, and clears the page's gray, so the drawing's
 * frame (white, `raised` on the drawing) shows behind the panel and its edge and shadow read. Render it once in the story.
 */
export function WithoutDim() {
  return (
    <style>{`[data-slot="dialog-overlay"], [data-slot="alert-dialog-overlay"], [data-slot="sheet-overlay"] { display: none !important; }
html, body, #storybook-root { background: transparent !important; }`}</style>
  )
}

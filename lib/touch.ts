// Aperia: on a touch screen (`pointer: coarse`) a control looks 36 and takes taps on 40 (the touch target rule on
// Accessibility). The 40 is an invisible area drawn by `::after`: 2px past each edge of a 36 control, and as far as it
// takes to reach 40 on a smaller one (8px past a 24 button), never less than 2px. The area draws nothing. The control
// must be positioned for the area to sit on it (Button is `relative`, or keeps its own `absolute`, `fixed` or
// `sticky`), and must not clip it (`overflow-hidden`). `inset-y` percentages are of the control's height, `inset-x`
// of its width, so one class fits every size.
export const TAP_AREA =
  "pointer-coarse:after:absolute pointer-coarse:after:inset-y-[min(-2px,calc((100%_-_40px)/2))] pointer-coarse:after:inset-x-[min(-2px,calc((100%_-_40px)/2))]"

// Aperia: a small button inside another control, such as the clear button in a field or the remove button on a chip,
// keeps its look on a touch screen (it does not grow to 36, which would grow the control around it) and takes taps on
// the 40 area. Button already draws the area; this cancels the touch growth.
export const TOUCH_AREA = "relative pointer-coarse:min-h-0 pointer-coarse:min-w-0"

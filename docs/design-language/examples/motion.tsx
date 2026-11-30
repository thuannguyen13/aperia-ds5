import { useState } from "react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "aperia-ds5"
import { Example, LiveOptions } from "../blocks"
import { Reading } from "./measured"

// Live examples for the Motion page. The Timings table draws each token's value as the browser reads it from the
// variable, and a block beside it moves on that token, so the page never writes a time or a curve.

const token = (name: string) => (s: CSSStyleDeclaration) =>
  s.getPropertyValue(name).trim()

/** A block that slides out and back over the given duration and easing, on a press of Play. */
function Slide({ duration, ease }: { duration: string; ease: string }) {
  const [out, setOut] = useState(false)
  return (
    <span className="flex items-center gap-3">
      <span className="relative block h-6 w-16 overflow-hidden rounded-md bg-card ring-[0.5px] ring-border">
        <span
          className="absolute inset-y-1 w-6 rounded-sm bg-primary/30 ring-[0.5px] ring-primary/40"
          style={{
            left: out ? "calc(100% - 1.75rem)" : "0.25rem",
            transitionProperty: "left",
            transitionDuration: duration,
            transitionTimingFunction: ease,
          }}
        />
      </span>
      <Button
        variant="outline"
        size="xs"
        aria-label="Play"
        onClick={() => setOut((o) => !o)}
      >
        Play
      </Button>
    </span>
  )
}

const TIMINGS: [string, string, string, string][] = [
  ["--panel-in", "--panel-in", "var(--panel-in)", "var(--rail-ease)"],
  [
    "--panel-out",
    "--panel-out",
    "var(--panel-out)",
    "cubic-bezier(0.4, 0, 1, 1)",
  ],
  [
    "--rail-duration",
    "--rail-duration",
    "var(--rail-duration)",
    "var(--rail-ease)",
  ],
  ["--rail-ease", "--rail-ease", "var(--panel-in)", "var(--rail-ease)"],
]

const timings = (
  <LiveOptions
    values={Object.fromEntries(
      TIMINGS.map(([name, variable]) => [
        name,
        <Reading read={token(variable)}>
          <span data-measure />
        </Reading>,
      ])
    )}
    items={Object.fromEntries(
      TIMINGS.map(([name, , duration, ease]) => [
        name,
        <Slide duration={duration} ease={ease} />,
      ])
    )}
  />
)

/** A block moving out on the opening time and back on the closing time, as a panel does. */
function Play() {
  const [open, setOpen] = useState(false)
  return (
    <div className="grid gap-3">
      <div className="relative h-16 overflow-hidden rounded-xl bg-card ring-[0.5px] ring-border">
        <div
          className="absolute inset-y-2 w-24 rounded-lg bg-primary/20 ring-[0.5px] ring-primary/40"
          style={{
            left: open ? "calc(100% - 6.5rem)" : "0.5rem",
            transitionProperty: "left",
            transitionDuration: open ? "var(--panel-in)" : "var(--panel-out)",
            transitionTimingFunction: open
              ? "var(--rail-ease)"
              : "cubic-bezier(0.4, 0, 1, 1)",
          }}
        />
      </div>
      <Button
        variant="outline"
        className="justify-self-start"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Close" : "Open"}
      </Button>
    </div>
  )
}

export const motionExamples = {
  Timings: timings,
  Principles: (
    <>
      <Example caption="A block moving out on the opening time and back on the shorter closing time.">
        <div className="w-full max-w-xl">
          <Play />
        </div>
      </Example>
      <Example caption="A real dialog and sheet, on the same timing. Press a button to open each.">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Open Dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Contact</DialogTitle>
              <DialogDescription>
                It grows from just under full size as it fades in.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button>Add Contact</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">Open Sheet</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Add Contact</SheetTitle>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      </Example>
    </>
  ),
}

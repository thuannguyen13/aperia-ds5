// Run with `npm run test:lint`. Tests the local ESLint rules with ESLint's RuleTester.
// The tests run without type information, so `prop-not-forwarded` reports every candidate here.
import { describe, it } from "node:test"
import { RuleTester } from "eslint"
import tseslint from "typescript-eslint"

import anatomyReal from "./anatomy-real.mjs"
import motionReduce from "./motion-reduce.mjs"
import propNotForwarded from "./prop-not-forwarded.mjs"
import splitContainerStep from "./split-container-step.mjs"
import toggleGroupRequired from "./toggle-group-required.mjs"
import listPagerInCardFooter from "./list-pager-in-card-footer.mjs"

RuleTester.describe = describe
RuleTester.it = it
RuleTester.itOnly = it.only

const tester = new RuleTester({
  languageOptions: {
    parser: tseslint.parser,
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
})

tester.run("prop-not-forwarded", propNotForwarded, {
  valid: [
    {
      name: "Progress, fixed: value is passed to the root",
      code: `function Progress({ className, value, ...props }) {
        return <ProgressPrimitive.Root value={value} className={cn("x", className)} {...props}><Ind style={{ transform: \`translateX(-\${100 - (value || 0)}%)\` }} /></ProgressPrimitive.Root>
      }`,
    },
    {
      name: "Tabs, fixed: orientation is passed on and also read for a data attribute",
      code: `function Tabs({ className, orientation = "horizontal", ...props }) {
        return <TabsPrimitive.Root data-slot="tabs" data-orientation={orientation} orientation={orientation} className={cn("x", className)} {...props} />
      }`,
    },
    {
      name: "no spread of the rest: nothing is dropped",
      code: `function Card({ size, ...props }) { return <div data-size={size} /> }`,
    },
    {
      name: "no rest element",
      code: `function Card({ size }) { return <div data-size={size} /> }`,
    },
    {
      name: "the allow-list: className, style, children, asChild, ref, *ClassName",
      code: `function A({ className, style, children, asChild, ref, containerClassName, ...props }) {
        return <div className={cn(className)} style={style} {...props}>{children}</div>
      }`,
    },
    {
      name: "own variant prop read by a cva result",
      code: `function Button({ variant, size, ...props }) {
        return <button data-variant={variant} className={cn(buttonVariants({ variant, size }))} {...props} />
      }`,
    },
    {
      name: "prop used for something else (a hook, a child, a variable)",
      code: `function A({ title, open, kind, ...props }) {
        const isOpen = useOpen(open)
        const label = kind === "a" ? "A" : "B"
        return <div className={cn(isOpen && "open")} {...props}><h2>{title}</h2><b>{label}</b></div>
      }`,
    },
    {
      name: "an option allows a name",
      code: `function A({ variant, ...props }) { return <div data-variant={variant} {...props} /> }`,
      options: [{ allow: ["variant"] }],
    },
    {
      name: "aria attribute passes it on",
      code: `function A({ busy, ...props }) { return <div aria-busy={busy} {...props} /> }`,
    },
  ],
  invalid: [
    {
      name: "Progress, old form: value only in a style",
      code: `function Progress({ className, value, ...props }) {
        return <ProgressPrimitive.Root className={cn("x", className)} {...props}><Ind style={{ transform: \`translateX(-\${100 - (value || 0)}%)\` }} /></ProgressPrimitive.Root>
      }`,
      errors: [{ messageId: "notForwarded", data: { name: "value", rest: "props" } }],
    },
    {
      name: "Tabs, old form: orientation only in a data attribute",
      code: `function Tabs({ className, orientation = "horizontal", ...props }) {
        return <TabsPrimitive.Root data-slot="tabs" data-orientation={orientation} className={cn("x", className)} {...props} />
      }`,
      errors: [{ messageId: "notForwarded", data: { name: "orientation", rest: "props" } }],
    },
    {
      name: "only in a class string, through cn() and a template",
      code: `const Tag = ({ tone, ...props }) => <span className={cn(\`tone-\${tone}\`, tone && "x")} {...props} />`,
      errors: [{ messageId: "notForwarded" }],
    },
    {
      name: "renamed binding",
      code: `function A({ disabled: isDisabled, ...props }) { return <button data-disabled={isDisabled} {...props} /> }`,
      errors: [{ messageId: "notForwarded", data: { name: "disabled", rest: "props" } }],
    },
    {
      name: "one prop passed, another not",
      code: `function A({ value, side, ...props }) { return <Root value={value} data-side={side} {...props} /> }`,
      errors: [{ messageId: "notForwarded", data: { name: "side", rest: "props" } }],
    },
  ],
})

tester.run("motion-reduce", motionReduce, {
  valid: [
    { code: `const a = "animate-pulse motion-reduce:animate-none rounded-md bg-muted"` },
    { code: `const a = cn("animate-spin motion-reduce:animate-[spin_3s_linear_infinite]", className)` },
    { code: `const a = "data-open:animate-in data-closed:animate-out"`, name: "enter and exit animations are not loops" },
    { code: `const a = "animate-none"` },
    { code: `const a = "my-animate-spin-label"`, name: "not a class token" },
  ],
  invalid: [
    { code: `const a = "animate-pulse rounded-md bg-muted"`, errors: [{ messageId: "missing" }] },
    { code: `const a = cn("size-4 animate-spin", className)`, errors: [{ messageId: "missing" }] },
    { code: `const a = "group-data-[state=loading]:animate-ping"`, errors: [{ messageId: "missing" }] },
    { code: "const a = `animate-bounce ${x}`", errors: [{ messageId: "missing" }] },
    { code: `const a = "animate-caret-blink h-4"`, errors: [{ messageId: "missing" }] },
  ],
})

const WIREFRAMES = {
  wireframes: {
    "app-shell-anatomy.tsx": { reason: "a layout" },
    "screen-sizes.example.tsx": { reason: "a layout", allow: ["ToggleGroup", "ToggleGroupItem"] },
  },
}
const EXAMPLES = "/repo/docs/design-language/examples"

tester.run("anatomy-real", anatomyReal, {
  valid: [
    {
      name: "a wireframe draws its layout from tokens and the Anatomy markers",
      filename: `${EXAMPLES}/app-shell-anatomy.tsx`,
      options: [WIREFRAMES],
      code: `import { cn } from "@/lib/utils"
        import { Anatomy, AnatomyPart } from "../anatomy"
        export const a = <Anatomy legend={[]}><div className={cn("ring-1")}>Label</div></Anatomy>`,
    },
    {
      name: "a wireframe may import a name its entry allows, such as the docs' switch above the frame",
      filename: `${EXAMPLES}/screen-sizes.example.tsx`,
      options: [WIREFRAMES],
      code: `import { ToggleGroup, ToggleGroupItem } from "aperia-ds5"`,
    },
    {
      name: "a component anatomy that imports the component",
      filename: `${EXAMPLES}/card-anatomy.tsx`,
      options: [WIREFRAMES],
      code: `import { Button, CardFooter } from "aperia-ds5"
        import { Anatomy } from "../anatomy"
        export const a = <Anatomy legend={[]}><CardFooter><Button>Add Task</Button></CardFooter></Anatomy>`,
    },
    {
      name: "a component anatomy that draws a recipe",
      filename: `${EXAMPLES}/empty-states-anatomy.tsx`,
      options: [WIREFRAMES],
      code: `import { EmptyMessage } from "../recipes"
        export const a = <Anatomy legend={[]}><EmptyMessage /></Anatomy>`,
    },
    {
      name: "a panel's anatomy that frames the story which renders it",
      filename: `${EXAMPLES}/dialog-anatomy.tsx`,
      options: [WIREFRAMES],
      code: `import { Anatomy } from "../anatomy"
        export const a = <Anatomy story="design-language-examples-anatomy-dialog--open" legend={[]} />`,
    },
    {
      name: "an examples file that draws no anatomy needs no real component",
      filename: `${EXAMPLES}/shared.tsx`,
      options: [WIREFRAMES],
      code: `export const ROWS = [{ name: "Label" }]`,
    },
  ],
  invalid: [
    {
      name: "a layout's wireframe that draws a real Sidebar",
      filename: `${EXAMPLES}/app-shell-anatomy.tsx`,
      options: [WIREFRAMES],
      code: `import { Sidebar, SidebarContent } from "aperia-ds5"`,
      errors: [{ messageId: "realInWireframe" }, { messageId: "realInWireframe" }],
    },
    {
      name: "a layout's wireframe that draws a recipe or a part from components/ui",
      filename: `${EXAMPLES}/screen-sizes.example.tsx`,
      options: [WIREFRAMES],
      code: `import { TitledCard } from "../recipes"
        import { Button } from "@/components/ui/button"`,
      errors: [{ messageId: "realInWireframe" }, { messageId: "realInWireframe" }],
    },
    {
      name: "the 2026-11-29 mistake: a component's anatomy redrawn as a wireframe with Label placeholders",
      filename: `${EXAMPLES}/sheet-anatomy.tsx`,
      options: [WIREFRAMES],
      code: `import { cn } from "@/lib/utils"
        import { Anatomy } from "../anatomy"
        export const a = <Anatomy legend={[]}><div className={cn("ring-1")}><span>Label</span>{"Label"}</div></Anatomy>`,
      errors: [{ messageId: "noReal" }, { messageId: "placeholder" }, { messageId: "placeholder" }],
    },
    {
      name: "an anatomy story file with no real component",
      filename: `${EXAMPLES}/tooltip-anatomy.stories.tsx`,
      options: [WIREFRAMES],
      code: `import type { Meta } from "@storybook/react-vite"
        import type { ButtonProps } from "aperia-ds5"
        export default { title: "x" } satisfies Meta`,
      errors: [{ messageId: "noReal" }],
    },
  ],
})

tester.run("split-container-step", splitContainerStep, {
  valid: [
    {
      name: "Page Layout's 9/3, at the page column's step",
      code: `const a = <AppContent>
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 @min-page-lg:grid-cols-12">
          <div className="grid gap-4 @min-page-lg:col-span-9" />
          <div className="grid gap-4 @min-page-lg:col-span-3" />
        </div>
        <div className="grid grid-cols-2 gap-4 @min-page-md:grid-cols-4" />
      </AppContent>`,
    },
    {
      name: "a form's grid in a sheet follows the window, which sets the sheet's width",
      code: `const a = <SheetContent><div className="grid gap-5 sm:grid-cols-2"><div className="sm:col-span-2" /></div></SheetContent>`,
    },
    {
      name: "a grid inside a section, such as tiles in a card",
      code: `const a = <AppContent><Card><CardContent className="grid grid-cols-2 sm:grid-cols-3" /></Card></AppContent>`,
    },
    {
      name: "the docs' own frames, such as state cards side by side",
      code: `const a = <StateCards className="md:grid-cols-2" items={[]} />`,
    },
  ],
  invalid: [
    {
      name: "a 9/3 split at the window's lg:, straight in AppContent",
      code: `const a = <AppContent>
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-9" />
          <div className="lg:col-span-3" />
        </div>
      </AppContent>`,
      errors: [{ messageId: "window" }, { messageId: "window" }, { messageId: "window" }],
    },
    {
      name: "a row of tiles at the window's md:, in FullWidth and through cn() and a map",
      code: `const a = <FullWidth>{rows.map((r) => <div key={r} className={cn("grid grid-cols-2", "md:grid-cols-4")} />)}</FullWidth>`,
      errors: [{ messageId: "window", data: { token: "md:grid-cols-4", what: "a section of the page" } }],
    },
    {
      name: "a split on the 12-column grid in a page component, away from AppContent",
      code: `function Page() { return <div className="grid grid-cols-12 gap-4"><div className="col-span-12 md:col-span-6" /><div className="max-lg:col-span-12" /></div> }`,
      errors: [{ messageId: "window" }, { messageId: "window" }],
    },
    {
      name: "a split with arbitrary columns straight in AppContent",
      code: `const a = <AppContent><div className="grid sm:grid-cols-[minmax(0,1fr)_20rem]" /></AppContent>`,
      errors: [{ messageId: "window" }],
    },
  ],
})

tester.run("toggle-group-required", toggleGroupRequired, {
  valid: [
    {
      name: "required, with the value passed straight on",
      code: `const a = <ToggleGroup type="single" required value={mode} onValueChange={(v) => setMode(v)} />`,
    },
    {
      name: "required with a guard left in is not this rule's mistake",
      code: `const a = <ToggleGroup type="single" required onValueChange={(v) => v && setMode(v)} />`,
    },
    {
      name: "a group of several choices, whose value is a list",
      code: `const a = <ToggleGroup type="multiple" onValueChange={(v) => v && setFormats(v)} />`,
    },
    {
      name: "a Select with the same guard (Select has no required)",
      code: `const a = <Select value={role} onValueChange={(next) => next && set("role", next)} />`,
    },
    {
      name: "a guard on another value",
      code: `const a = <ToggleGroup type="single" onValueChange={(v) => ready && setMode(v)} />`,
    },
    {
      name: "a named handler",
      code: `const a = <ToggleGroup type="single" onValueChange={pick} />`,
    },
  ],
  invalid: [
    {
      name: "Titan's mc-score-card: (v) => v && setMode(v)",
      code: `const a = <ToggleGroup type="single" value={mode} onValueChange={(v) => v && setMode(v as "chart" | "grid")} />`,
      errors: [{ messageId: "guard" }],
    },
    {
      name: "Sales Portal's layout switch: if (!next) return, then more",
      code: `const a = <ToggleGroup type="single" aria-label="Layout" value={layout} onValueChange={(next) => {
        if (!next) return
        setLayout(next)
        window.history.replaceState(null, "", "/pipeline")
      }} />`,
      errors: [{ messageId: "guard" }],
    },
    {
      name: "a ternary, an if around the whole body, a check for the empty string, and required={false}",
      code: `const a = <>
        <ToggleGroup type="single" onValueChange={(v) => (v ? set(v) : null)} />
        <ToggleGroup type="single" onValueChange={(v) => { if (v) set(v) }} />
        <ToggleGroup type="single" onValueChange={function (v) { if (v === "") return; set(v) }} />
        <ToggleGroup type="single" required={false} onValueChange={(v) => v && set(v)} />
      </>`,
      errors: [{ messageId: "guard" }, { messageId: "guard" }, { messageId: "guard" }, { messageId: "guard" }],
    },
  ],
})

tester.run("list-pager-in-card-footer", listPagerInCardFooter, {
  valid: [
    {
      name: "the pager in the card's footer, under the table",
      code: `const a = <Card className="gap-0 py-0"><Table /><CardFooter className="bg-card py-2"><ListPager page={1} total={57} onPageChange={go} /></CardFooter></Card>`,
    },
    {
      name: "the footer passed whole to a component that puts it in its card",
      code: `const a = <Rows footer={<CardFooter className="bg-card py-2"><ListPager page={1} total={57} onPageChange={go} /></CardFooter>} />`,
    },
  ],
  invalid: [
    {
      name: "the pager after the card, on the page",
      code: `const a = <><Card><Table /></Card><ListPager page={1} total={57} onPageChange={go} /></>`,
      errors: [{ messageId: "outside" }],
    },
    {
      name: "a bare pager passed to a component",
      code: `const a = <Rows footer={<ListPager page={1} total={57} onPageChange={go} />} />`,
      errors: [{ messageId: "outside" }],
    },
  ],
})

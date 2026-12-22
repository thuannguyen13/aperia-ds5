// Run with `npm run test:lint`. Tests the local ESLint rules with ESLint's RuleTester.
// The tests run without type information, so `prop-not-forwarded` reports every candidate here.
import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { RuleTester } from "eslint"
import ts from "typescript"
import tseslint from "typescript-eslint"

import anatomyReal from "./anatomy-real.mjs"
import controlInField from "./control-in-field.mjs"
import motionReduce from "./motion-reduce.mjs"
import propNotForwarded from "./prop-not-forwarded.mjs"
import splitContainerStep from "./split-container-step.mjs"
import toggleGroupRequired from "./toggle-group-required.mjs"
import partOrder, { ORDER } from "./part-order.mjs"
import listPagerInCardFooter from "./list-pager-in-card-footer.mjs"
import noHandBuiltControl from "./no-hand-built-control.mjs"
import buttonSizeInContext from "./button-size-in-context.mjs"
import noSizeOverride from "./no-size-override.mjs"
import nameTitleCase from "./name-title-case.mjs"
import noChildrenApi from "./no-children-api.mjs"
import loneToolbarActions from "./lone-toolbar-actions.mjs"
import recordEventLabels from "./record-event-labels.mjs"
import typeScale from "./type-scale.mjs"
import componentStoryByName from "./component-story-by-name.mjs"
import noRawColor from "./no-raw-color.mjs"
import noDarkDisabledLook from "./no-dark-disabled-look.mjs"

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

tester.run("no-dark-disabled-look", noDarkDisabledLook, {
  valid: [
    { code: `const a = "disabled:bg-foreground/4 disabled:text-muted-foreground/70"`, name: "the disabled look without dark: holds in both themes" },
    { code: `const a = "dark:bg-input/30 dark:hover:bg-input/50"`, name: "dark fills of an enabled control" },
    { code: `const a = "dark:aria-disabled:hover:bg-transparent"`, name: "cancels a dark hover fill on a disabled button" },
    { code: `const a = "dark:disabled:cursor-not-allowed"`, name: "not a fill, text color or opacity" },
    { code: `const a = "dark:not-disabled:bg-control dark:not-aria-disabled:text-foreground"`, name: "an enabled state" },
    { code: `const a = "dark:disabled:group-hover:bg-transparent"`, name: "cancels a dark group hover fill" },
  ],
  invalid: [
    { code: `const a = "disabled:bg-foreground/4 dark:disabled:bg-control dark:disabled:opacity-50"`, errors: [{ messageId: "darkOnly" }, { messageId: "darkOnly" }] },
    { code: `const a = cn("dark:data-disabled:text-foreground", className)`, errors: [{ messageId: "darkOnly" }] },
    { code: `const a = "disabled:dark:bg-control"`, name: "variants in the other order", errors: [{ messageId: "darkOnly" }] },
    { code: "const a = `dark:has-[[data-slot=input-group-control]:is(:disabled,[aria-disabled=true])]:opacity-50`", errors: [{ messageId: "darkOnly" }] },
    { code: `const a = "dark:group-has-[[aria-disabled=true]]/input-group:text-muted-foreground"`, errors: [{ messageId: "darkOnly" }] },
  ],
})

const WIREFRAMES = {
  wireframes: {
    "app-shell-anatomy.tsx": { reason: "a layout" },
    "screen-sizes.example.tsx": { reason: "a layout", allow: ["ToggleGroup", "ToggleGroupItem"] },
  },
}
const EXAMPLES = "/repo/site/src/examples"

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
      code: `const a = <AppPaneContent>
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 @min-page-lg:grid-cols-12">
          <div className="grid gap-4 @min-page-lg:col-span-9" />
          <div className="grid gap-4 @min-page-lg:col-span-3" />
        </div>
        <div className="grid grid-cols-2 gap-4 @min-page-md:grid-cols-4" />
      </AppPaneContent>`,
    },
    {
      name: "a form's grid in a sheet follows the window, which sets the sheet's width",
      code: `const a = <SheetContent><div className="grid gap-5 sm:grid-cols-2"><div className="sm:col-span-2" /></div></SheetContent>`,
    },
    {
      name: "a grid inside a section, such as tiles in a card",
      code: `const a = <AppPaneContent><Card><CardContent className="grid grid-cols-2 sm:grid-cols-3" /></Card></AppPaneContent>`,
    },
    {
      name: "the docs' own frames, such as state cards side by side",
      code: `const a = <StateCards className="md:grid-cols-2" items={[]} />`,
    },
  ],
  invalid: [
    {
      name: "a 9/3 split at the window's lg:, straight in AppPaneContent",
      code: `const a = <AppPaneContent>
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-9" />
          <div className="lg:col-span-3" />
        </div>
      </AppPaneContent>`,
      errors: [{ messageId: "window" }, { messageId: "window" }, { messageId: "window" }],
    },
    {
      name: "a row of tiles at the window's md:, in FullWidth and through cn() and a map",
      code: `const a = <FullWidth>{rows.map((r) => <div key={r} className={cn("grid grid-cols-2", "md:grid-cols-4")} />)}</FullWidth>`,
      errors: [{ messageId: "window", data: { token: "md:grid-cols-4", what: "a section of the page" } }],
    },
    {
      name: "a split on the 12-column grid in a page component, away from AppPaneContent",
      code: `function Page() { return <div className="grid grid-cols-12 gap-4"><div className="col-span-12 md:col-span-6" /><div className="max-lg:col-span-12" /></div> }`,
      errors: [{ messageId: "window" }, { messageId: "window" }],
    },
    {
      name: "a split with arbitrary columns straight in AppPaneContent",
      code: `const a = <AppPaneContent><div className="grid sm:grid-cols-[minmax(0,1fr)_20rem]" /></AppPaneContent>`,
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

tester.run("control-in-field", controlInField, {
  valid: [
    {
      name: "a radio in its Field row",
      code: `const a = <Field orientation="horizontal"><RadioGroupItem value="a" id="a" /><FieldLabel htmlFor="a">A</FieldLabel></Field>`,
    },
    {
      name: "a checkbox in its Field row",
      code: `const a = <Field orientation="horizontal"><Checkbox id="b" /><FieldLabel htmlFor="b">B</FieldLabel></Field>`,
    },
    {
      name: "a list of rows from a map",
      code: `const a = <RadioGroup>{items.map((i) => <Field key={i}><RadioGroupItem value={i} /></Field>)}</RadioGroup>`,
    },
    {
      name: "a box inside one Label with its words",
      code: `const a = <Label><Checkbox /> Email me about this task</Label>`,
    },
    {
      name: "a choice card: a FieldLabel around the Field",
      code: `const a = <FieldLabel htmlFor="c"><Field orientation="horizontal"><Checkbox id="c" /><FieldContent /></Field></FieldLabel>`,
    },
    {
      name: "the box that selects a table row, the Select All box in the heading, and a pick made on a row",
      code: `const a = <><TableCell><Checkbox aria-label="Select row" /></TableCell><TableHead><Checkbox aria-label="Select all" /></TableHead><TableCell><RadioGroupItem value="a" aria-label="Primary: Dana Lee" /></TableCell></>`,
    },
    {
      name: "a box in its Field row, with a ReasonTooltip around the box alone",
      code: `const a = <Field orientation="horizontal"><ReasonTooltip reason="Locked by the owner."><Checkbox id="d" disabled /></ReasonTooltip><FieldLabel htmlFor="d">D</FieldLabel></Field>`,
    },
    {
      name: "a radio in its Field row, inside a tooltip's trigger",
      code: `const a = <Field orientation="horizontal"><Tooltip><TooltipTrigger asChild><RadioGroupItem value="e" id="e" /></TooltipTrigger></Tooltip><FieldLabel htmlFor="e">E</FieldLabel></Field>`,
    },
    {
      name: "the select column of a DataTable: its header and cell return the box",
      code: `const c = [{ id: "select", header: ({ table }) => <Checkbox aria-label="Select all" />, cell: ({ row }) => (<Checkbox aria-label="Select row" />) }]`,
    },
  ],
  invalid: [
    {
      name: "a radio beside its Label in a div",
      code: `const a = <div className="flex"><RadioGroupItem value="a" /><Label>A</Label></div>`,
      errors: [{ messageId: "inField" }],
    },
    {
      name: "a ReasonTooltip around a box with no Field around them",
      code: `const a = <div><ReasonTooltip reason="Locked."><Checkbox id="f" /></ReasonTooltip><Label htmlFor="f">F</Label></div>`,
      errors: [{ messageId: "inField" }],
    },
    {
      name: "a checkbox beside its Label in a list item",
      code: `const a = <li><Checkbox id="c" /><Label htmlFor="c">C</Label></li>`,
      errors: [{ messageId: "inField" }],
    },
    {
      name: "a bare box passed as a prop",
      code: `const a = <Options items={{ on: <Checkbox aria-label="On" /> }} />`,
      errors: [{ messageId: "inField" }],
    },
    {
      name: "a column's header that wraps the box in a div",
      code: `const c = [{ id: "select", header: () => <div><Checkbox aria-label="Select all" /></div> }]`,
      errors: [{ messageId: "inField" }],
    },
    {
      name: "an app wrapper that renders the Field is not seen (the known blind spot)",
      code: `const a = <OptionRow label="A"><Checkbox /></OptionRow>`,
      errors: [{ messageId: "inField" }],
    },
  ],
})

tester.run("no-hand-built-control", noHandBuiltControl, {
  valid: [
    { name: "the library's Button", code: `const a = <Button variant="outline" size="sm">Is</Button>` },
    { name: "a button rendered by asChild with no classes of its own", code: `const a = <BubbleContent asChild><button>Reply</button></BubbleContent>` },
    { name: "a link with a link's look", code: `const a = <a href="#" className="text-link underline underline-offset-4">Open</a>` },
    { name: "a link with only a focus ring", code: `const a = <a href="#" className="rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50">Open</a>` },
    { name: "Button asChild around a link", code: `const a = <Button asChild variant="outline"><a href="/x">Open</a></Button>` },
    { name: "a hidden input", code: `const a = <input type="hidden" name="id" value="1" />` },
    { name: "the library's Input", code: `const a = <Input aria-label="Note" />` },
    {
      name: "a card title that opens and closes its card",
      code: `const a = <CardTitle><button type="button" aria-expanded={open} className="flex after:absolute after:inset-0">Notes</button></CardTitle>`,
    },
    { name: "the library's Badge", code: `const a = <Badge variant="destructive">High</Badge>` },
    { name: "a round dot with no text", code: `const a = <span className="size-2 rounded-full bg-primary" />` },
    { name: "a pill's classes only at a size", code: `const a = <div className="rounded-full bg-muted text-sm group-has-data-[size=xs]/g:text-[10px]" />` },
  ],
  invalid: [
    {
      name: "the filter editor's hand-built is / is not buttons",
      code: `const a = <div><button type="button" className="h-7 rounded-md px-2 text-xs">is</button><button type="button" className="h-7 rounded-md px-2 text-xs">is not</button></div>`,
      errors: [{ messageId: "button" }, { messageId: "button" }],
    },
    { name: "a bare raw button", code: `const a = <button onClick={go}>Save</button>`, errors: [{ messageId: "button" }] },
    {
      name: "an asChild child that styles itself",
      code: `const a = <HoverCardTrigger asChild><button className="text-sm font-medium text-link underline">Issue</button></HoverCardTrigger>`,
      errors: [{ messageId: "button" }],
    },
    { name: "a raw input", code: `const a = <input aria-label="Note" className="h-8 rounded-md border px-2 text-sm" />`, errors: [{ messageId: "field" }] },
    { name: "a raw textarea", code: `const a = <textarea aria-label="Note" />`, errors: [{ messageId: "field" }] },
    { name: "a raw select", code: `const a = <select aria-label="Stage"><option>A</option></select>`, errors: [{ messageId: "field" }] },
    {
      name: "a link drawn as a button",
      code: `const a = <a href="/new" className="inline-flex h-8 rounded-lg bg-primary px-3 text-primary-foreground">New</a>`,
      errors: [{ messageId: "anchor" }],
    },
    { name: "a div with a button's role", code: `const a = <div role="button" tabIndex={0} onClick={go}>Go</div>`, errors: [{ messageId: "role" }] },
    { name: "a span with a checkbox's role", code: `const a = <span role="checkbox" aria-checked={on} />`, errors: [{ messageId: "role" }] },
    {
      name: "a count pill drawn by hand",
      code: `const a = <span className="flex size-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">3</span>`,
      errors: [{ messageId: "badge" }],
    },
    {
      name: "a status pill drawn by hand, classes in cn()",
      code: `const a = <span className={cn("rounded-full bg-destructive/20 px-2 py-0.5", c)}>High</span>`,
      errors: [{ messageId: "badge" }],
    },
  ],
})

tester.run("no-size-override", noSizeOverride, {
  valid: [
    { name: "a size prop", code: `const a = <Button size="sm">Is</Button>` },
    { name: "layout classes", code: `const a = <Button className="ml-auto w-full justify-start self-end">Next</Button>` },
    { name: "color classes", code: `const a = <Badge className="bg-status-green text-status-green-foreground">Paid</Badge>` },
    { name: "a stretch, which is layout", code: `const a = <TabsTrigger className="h-full flex-none" value="a">A</TabsTrigger>` },
    { name: "the icon's size, by a descendant selector", code: `const a = <Button className="[&_svg]:size-3">A</Button>` },
    { name: "a text color, not a size", code: `const a = <Button className="text-muted-foreground">A</Button>` },
    { name: "a component that does not own its size", code: `const a = <Card className="px-4 py-2 text-sm" />` },
  ],
  invalid: [
    { name: "a type size on Button", code: `const a = <Button className="text-xs">Is</Button>`, errors: [{ messageId: "type" }] },
    { name: "a pixel type size on Badge", code: `const a = <Badge className="text-[11px]">New</Badge>`, errors: [{ messageId: "type" }] },
    { name: "a height on Input", code: `const a = <Input className="h-7 w-12" />`, errors: [{ messageId: "box" }] },
    { name: "padding on Toggle", code: `const a = <Toggle className="px-1 py-0">B</Toggle>`, errors: [{ messageId: "box" }, { messageId: "box" }] },
    { name: "a box size with a prefix", code: `const a = <Button size="icon" className="pointer-coarse:size-10" />`, errors: [{ messageId: "box" }] },
    { name: "a height on SelectTrigger, in cn()", code: `const a = <SelectTrigger className={cn("h-9", c)} />`, errors: [{ messageId: "box" }] },
    {
      name: "type and height together on ToggleGroupItem",
      code: `const a = <ToggleGroupItem value="is" className="h-7 text-xs">is</ToggleGroupItem>`,
      errors: [{ messageId: "box" }, { messageId: "type" }],
    },
  ],
})

tester.run("button-size-in-context", buttonSizeInContext, {
  valid: [
    { name: "the default size in a popover", code: `const a = <PopoverContent><Field><Input /></Field><Button>Apply</Button></PopoverContent>` },
    { name: "an icon button in a sheet's footer", code: `const a = <SheetFooter><Button size="icon" aria-label="More" /></SheetFooter>` },
    { name: "a small button in a sheet header's action, as tall as the ×", code: `const a = <SheetHeader><SheetTitle>Case</SheetTitle><SheetAction><Button variant="ghost" size="sm">Open in Split View</Button></SheetAction></SheetHeader>` },
    { name: "a row's icon button in a table cell", code: `const a = <TableCell><Button size="icon-sm" aria-label="More" /></TableCell>` },
    {
      name: "a table in a sheet: the dense row is nearer than the sheet",
      code: `const a = <SheetContent><Table><TableBody><TableRow><TableCell><Button size="icon-sm" aria-label="More" /></TableCell></TableRow></TableBody></Table></SheetContent>`,
    },
    { name: "an item's actions in a popover", code: `const a = <PopoverContent><Item><ItemActions><Button size="sm">Open</Button></ItemActions></Item></PopoverContent>` },
    { name: "an input group's button inside a Field", code: `const a = <Field><InputGroup><InputGroupAddon><Button size="icon-xs" aria-label="Clear" /></InputGroupAddon></InputGroup></Field>` },
    { name: "a small button with no roomy part around it", code: `const a = <p>Note text <Button variant="link" size="xs">Show More</Button></p>` },
    { name: "a size computed at run time (not read)", code: `const a = <PopoverContent><Button size={s}>Apply</Button></PopoverContent>` },
    { name: "a default Toggle Group in a list toolbar", code: `const a = <ListToolbar><ToggleGroup type="single" required><ToggleGroupItem value="a">A</ToggleGroupItem></ToggleGroup></ListToolbar>` },
    { name: "a small Toggle in a table cell", code: `const a = <SheetContent><Table><TableBody><TableRow><TableCell><Toggle size="sm">On</Toggle></TableCell></TableRow></TableBody></Table></SheetContent>` },
    { name: "Toggle has no xs: only sm is small for it", code: `const a = <PopoverContent><Toggle size="lg">Bold</Toggle></PopoverContent>` },
  ],
  invalid: [
    {
      name: "the Filter popover's sm buttons beside its fields",
      code: `const a = <PopoverContent><Field><Select /></Field><div><Button size="sm" variant="ghost">Clear All</Button><Button size="sm">Apply</Button></div></PopoverContent>`,
      errors: [{ messageId: "small" }, { messageId: "small" }],
    },
    { name: "a dialog's footer", code: `const a = <DialogFooter><Button size="sm">Save</Button></DialogFooter>`, errors: [{ messageId: "small" }] },
    { name: "a card's footer, through a map", code: `const a = <CardFooter>{xs.map((x) => <Button key={x} size="xs">{x}</Button>)}</CardFooter>`, errors: [{ messageId: "small" }] },
    { name: "an icon-sm in a form's Field", code: `const a = <Field><Input /><Button size="icon-sm" aria-label="Add" /></Field>`, errors: [{ messageId: "small" }] },
    { name: "an alert's action", code: `const a = <AlertAction><Button variant="outline" size="sm">Try Again</Button></AlertAction>`, errors: [{ messageId: "small" }] },
    {
      name: "a small Toggle Group in a list toolbar",
      code: `const a = <ListToolbar><ToggleGroup type="single" size="sm" required><ToggleGroupItem value="a">A</ToggleGroupItem></ToggleGroup></ListToolbar>`,
      errors: [{ messageId: "small" }],
    },
    { name: "a small Toggle in a popover", code: `const a = <PopoverContent><Toggle size="sm">Bold</Toggle></PopoverContent>`, errors: [{ messageId: "small" }] },
    { name: "a small ToggleGroupItem in a dialog's footer", code: `const a = <DialogFooter><ToggleGroupItem value="a" size="sm">A</ToggleGroupItem></DialogFooter>`, errors: [{ messageId: "small" }] },
    { name: "a member name (Dialog.Footer style) is read too", code: `const a = <UI.SheetFooter><Button size="sm">Save</Button></UI.SheetFooter>`, errors: [{ messageId: "small" }] },
  ],
})

tester.run("name-title-case", nameTitleCase, {
  valid: [
    { name: "an aria-label in Title Case", code: `const a = <Button aria-label="More Actions" />` },
    { name: "articles, conjunctions and prepositions stay lower case", code: `const a = <Button aria-label="Go to Next Page" />` },
    { name: "a one-word name", code: `const a = <Button aria-label="Delete" />` },
    { name: "a reason is a sentence", code: `const a = <ReasonTooltip tooltip="This item is in use and cannot be deleted." />` },
    { name: "a tooltip that names an action", code: `const a = <TooltipContent>More Actions</TooltipContent>` },
    { name: "a phrase that opens in lower case on purpose", code: `const ops = [{ value: "not", label: "is not" }]` },
    { name: "a description with a comma", code: `const a = <Checkbox aria-label="Checked, disabled" />` },
    { name: "a name built at run time", code: "const a = <Button aria-label={`More actions for ${name}`} />" },
    { name: "a word with a capital inside", code: `const a = <Button aria-label="Open iPad View" />` },
    { name: "a label with no value beside it is not a menu choice", code: `const series = { label: "Won deals" }` },
  ],
  invalid: [
    { name: "an aria-label in sentence case", code: `const a = <Button aria-label="More actions" />`, errors: [{ messageId: "sentenceCase" }] },
    { name: "a tooltip prop", code: `const a = <SidebarMenuButton tooltip="Open settings" />`, errors: [{ messageId: "sentenceCase" }] },
    { name: "text in TooltipContent", code: `const a = <TooltipContent>More actions</TooltipContent>`, errors: [{ messageId: "sentenceCase" }] },
    {
      name: "both sides of a label held in a variable",
      code: `const label = open ? "Close sidebar" : "Open sidebar"`,
      errors: [{ messageId: "sentenceCase" }, { messageId: "sentenceCase" }],
    },
    { name: "a menu choice", code: `const choices = [{ value: "", label: "Default order" }]`, errors: [{ messageId: "sentenceCase" }] },
  ],
})

tester.run("no-children-api", noChildrenApi, {
  valid: [
    { name: "a prop's type compared with a string", code: `const single = props.type === "single"` },
    { name: "a field's type compared with a string", code: `if (field.type === "enum") go()` },
    { name: "context from the root", code: `const open = React.useContext(SheetOpenContext)` },
    { name: "a part found with CSS", code: `const c = "has-[>[data-slot=sidebar-trigger]]:flex"` },
  ],
  invalid: [
    {
      name: "SidebarMenuItem, before: looked for a SidebarTrigger among its children",
      code: `const beside = React.Children.toArray(children).some((c) => React.isValidElement(c) && c.type === SidebarTrigger)`,
      errors: [{ messageId: "children" }, { messageId: "type" }],
    },
    { name: "Children imported on its own", code: `Children.map(children, wrap)`, errors: [{ messageId: "children" }] },
    {
      name: "AppMain, before: cloned the app's top bar to hide it on a phone",
      code: `const bar = React.cloneElement(topBar, { className: "max-md:hidden" })`,
      errors: [{ messageId: "clone" }],
    },
    { name: "a Fragment check", code: `if (child.type === React.Fragment) open(child)`, errors: [{ messageId: "type" }] },
  ],
})

tester.run("part-order", partOrder, {
  valid: [
    {
      name: "a page header's parts in their order",
      code: `const a = <PageHeader><PageHeaderMedia /><PageHeaderTitle>Cases</PageHeaderTitle><PageHeaderSubtitle /><PageHeaderActions /><PageHeaderMenu /><PageHeaderProperties /></PageHeader>`,
    },
    {
      name: "parts left out, and parts behind a condition, in their order",
      code: `const a = <PageHeader><PageHeaderTitle>Cases</PageHeaderTitle>{busy ? null : <PageHeaderActions />}{record && <PageHeaderMenu />}</PageHeader>`,
    },
    {
      name: "a list toolbar's parts in their order, with the app's own control in its end",
      code: `const a = <ListToolbar><ListToolbarSearch /><ListToolbarFilters /><ListToolbarEnd><ViewSwitch /><ListToolbarSort /><ListToolbarActions /></ListToolbarEnd></ListToolbar>`,
    },
    {
      name: "the props, with no parts",
      code: `const a = <PageHeader title="Cases" actions={<Button />} />`,
    },
  ],
  invalid: [
    {
      name: "the actions before the title",
      code: `const a = <PageHeader><PageHeaderActions /><PageHeaderTitle>Cases</PageHeaderTitle></PageHeader>`,
      errors: [{ messageId: "order" }],
    },
    {
      name: "a list toolbar's actions before its Sort, in its end",
      code: `const a = <ListToolbar><ListToolbarSearch /><ListToolbarEnd><ListToolbarActions /><ListToolbarSort /></ListToolbarEnd></ListToolbar>`,
      errors: [{ messageId: "order" }],
    },
    {
      name: "a list toolbar's end before its search",
      code: `const a = <ListToolbar><ListToolbarEnd /><ListToolbarSearch /></ListToolbar>`,
      errors: [{ messageId: "order" }],
    },
    {
      name: "the properties before the menu, behind a condition",
      code: `const a = <PageHeader><PageHeaderTitle>Cases</PageHeaderTitle>{shown && <PageHeaderProperties />}<PageHeaderMenu /></PageHeader>`,
      errors: [{ messageId: "order" }],
    },
  ],
})

/** The values an app can import from "aperia-ds5". A type-only export is left out: an app cannot render it. */
function packageExports() {
  const { config } = ts.readConfigFile("tsconfig.json", ts.sys.readFile)
  const { options } = ts.convertCompilerOptionsFromJson(config.compilerOptions, process.cwd())
  const program = ts.createProgram(["components/ui/index.ts"], options)
  const checker = program.getTypeChecker()
  const barrel = checker.getSymbolAtLocation(program.getSourceFile("components/ui/index.ts"))
  const values = checker
    .getExportsOfModule(barrel)
    .filter((symbol) => !symbol.declarations?.some(ts.isTypeOnlyExportDeclaration))
  return new Set(values.map((symbol) => symbol.name))
}

// The behavior stories import a part from its own file, so they pass while no app can import it (#50).
describe("part-order, the package's exports", () => {
  it("An app can import every part the rule names", () => {
    const exported = packageExports()
    const named = new Set(Object.entries(ORDER).flat(2))
    const missing = [...named].filter((name) => !exported.has(name))
    assert.deepEqual(missing, [], `Export ${missing.join(", ")} from components/ui/index.ts, or no app can write the parts this rule orders.`)
  })
})

tester.run("lone-toolbar-actions", loneToolbarActions, {
  valid: [
    { name: "actions beside a search", code: `const a = <ListToolbar search={s} actions={<Button>Add</Button>} />` },
    { name: "actions beside the app's own control", code: `const a = <ListToolbar actions={<Button>Add</Button>}><ViewSwitch /></ListToolbar>` },
    { name: "parts with Sort", code: `const a = <ListToolbar><ListToolbarEnd><ListToolbarSort /><ListToolbarActions /></ListToolbarEnd></ListToolbar>` },
    { name: "parts with a search", code: `const a = <ListToolbar><ListToolbarSearch /><ListToolbarEnd><ListToolbarActions /></ListToolbarEnd></ListToolbar>` },
    { name: "spread props, unknown", code: `const a = <ListToolbar {...props} actions={<Button>Add</Button>} />` },
  ],
  invalid: [
    { name: "actions alone, with props", code: `const a = <ListToolbar actions={<Button>Add Item</Button>} />`, errors: [{ messageId: "lone" }] },
    { name: "actions alone, with parts", code: `const a = <ListToolbar><ListToolbarEnd><ListToolbarActions><Button>Add</Button></ListToolbarActions></ListToolbarEnd></ListToolbar>`, errors: [{ messageId: "lone" }] },
  ],
})

tester.run("record-event-labels", recordEventLabels, {
  valid: [
    { name: "the standard labels", code: `const a = <><PageProperty label="Created" /><dt>Updated</dt></>` },
    { name: "a toast's sentence", code: `toast.success("Case created.")` },
    { name: "a domain event of its own", code: `const a = <dt>Opened On</dt>` },
    { name: "a label inside longer text", code: `const a = <p>Created by the import on Monday.</p>` },
    { name: "Modified alone, a status", code: `const a = <Badge>Modified</Badge>` },
    { name: "another event with at", code: `const a = <dt>Last Login At</dt>` },
    { name: "a sentence that goes on in a value", code: `const a = <p>Created at {strong("Qualification")}</p>` },
    { name: "a sentence that goes on in an element", code: `const a = <p>Updated by <b>Dana</b></p>` },
  ],
  invalid: [
    { name: "Created By as text", code: `const a = <dt>Created By</dt>`, errors: [{ messageId: "label", data: { word: "Created" } }] },
    { name: "Last Updated as a prop", code: `const a = <PageProperty label="Last Updated" />`, errors: [{ messageId: "label", data: { word: "Updated" } }] },
    { name: "a column heading", code: "const c = { header: `Last Modified By` }", errors: [{ messageId: "label", data: { word: "Updated" } }] },
    { name: "a label beside a comment", code: `const a = <dt>Created By{/* the owner */}</dt>`, errors: [{ messageId: "label", data: { word: "Created" } }] },
    { name: "Date Created, any case", code: `const c = { header: "date created" }`, errors: [{ messageId: "label", data: { word: "Created" } }] },
    ...[
      ["Created Date", "Created"],
      ["Created At", "Created"],
      ["Created Time", "Created"],
      ["Updated Date", "Updated"],
      ["Updated At", "Updated"],
      ["Last Updated Date", "Updated"],
      ["Last Updated On", "Updated"],
      ["Date Updated", "Updated"],
      ["Modified Date", "Updated"],
      ["Last Modified Date", "Updated"],
      ["Date Modified", "Updated"],
    ].map(([label, word]) => ({ name: `${label}, the event first`, code: `const a = <dt>${label}</dt>`, errors: [{ messageId: "label", data: { word } }] })),
  ],
})

tester.run("type-scale", typeScale, {
  valid: [
    { name: "the scale's steps", code: `const a = <p className="text-xs sm:text-sm font-medium" />` },
    { name: "an arbitrary color", code: `const a = <p className="text-[#002f67] text-[var(--brand)]" />` },
    { name: "tight tracking", code: `const a = <h1 className="tracking-tight" />` },
    { name: "the word in other text", code: `const a = <p title="uppercase">Use no uppercase here</p>` },
  ],
  invalid: [
    { name: "a pixel size", code: `const a = <p className="text-[11px]" />`, errors: [{ messageId: "size" }] },
    { name: "a rem size behind a variant", code: `const a = <p className={cn("p-2", "md:text-[0.8rem]")} />`, errors: [{ messageId: "size" }] },
    { name: "uppercase and wide tracking", code: `const a = <h3 className="text-xs uppercase tracking-wide" />`, errors: [{ messageId: "caps" }, { messageId: "caps" }] },
  ],
})

tester.run("component-story-by-name", componentStoryByName, {
  valid: [
    { name: "by name", code: `openStory(page, componentStory("Combobox", "multiple"))` },
    { name: "a pattern component has no group", code: `const SORTED = "pattern-components-sortcontrol--sorted"` },
    { name: "a test story", code: `const BUTTONS = "tests-touch-targets--buttons"` },
    { name: "a word that only starts the same", code: `const note = "components-are listed in site.ts"` },
  ],
  invalid: [
    { name: "a hand-written address", code: `const MULTIPLE = "components-selection-combobox--multiple"`, errors: [{ messageId: "byName" }] },
    { name: "a template address", code: "const story = (name) => `components-lists-and-tables-table--${name}`", errors: [{ messageId: "byName" }] },
  ],
})

tester.run("no-raw-color", noRawColor, {
  valid: [
    { name: "a token class", code: `<div className="bg-primary text-foreground" />` },
    { name: "a token in an arbitrary value", code: `<div className="bg-[var(--brand)] shadow-[0_1px_2px_var(--shadow)]" />` },
    { name: "a color derived from a token", code: `<div className="hover:bg-[oklch(from_var(--primary)_0.93_calc(c*0.4)_h)]" />` },
    { name: "a hex outside a class", code: `<svg><path fill="#002f67" /></svg>` },
    { name: "an id selector that is not a color", code: `<div className="[&_#main]:p-2" />` },
    { name: "a cva of tokens", code: `const v = cva("bg-card", { variants: { tone: { muted: "bg-muted" } } })` },
  ],
  invalid: [
    { name: "a hex fill", code: `<div className="bg-[#002f67]" />`, errors: [{ messageId: "raw" }] },
    { name: "rgb text behind a variant", code: `<div className="hover:text-[rgb(0,0,0)]" />`, errors: [{ messageId: "raw" }] },
    { name: "in cn()", code: `<div className={cn("p-2", open && "border-[hsl(0_0%_50%)]")} />`, errors: [{ messageId: "raw" }] },
    { name: "a cva variant", code: `const v = cva("p-2", { variants: { tone: { brand: "bg-[oklch(0.5_0.1_250)]" } } })`, errors: [{ messageId: "raw" }] },
    { name: "a hex with alpha", code: `<div className="ring-[#00000080]/50" />`, errors: [{ messageId: "raw" }] },
  ],
})

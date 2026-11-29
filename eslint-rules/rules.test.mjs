// Run with `npm run test:lint`. Tests the local ESLint rules with ESLint's RuleTester.
// The tests run without type information, so `prop-not-forwarded` reports every candidate here.
import { describe, it } from "node:test"
import { RuleTester } from "eslint"
import tseslint from "typescript-eslint"

import motionReduce from "./motion-reduce.mjs"
import propNotForwarded from "./prop-not-forwarded.mjs"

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

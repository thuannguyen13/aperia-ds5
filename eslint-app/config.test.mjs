// Run with `npm run test:lint`. Lints sample app code with the shareable config, as an app would.
import { describe, it } from "node:test"
import assert from "node:assert/strict"
import { ESLint } from "eslint"
import tseslint from "typescript-eslint"

import aperia, { ds5Imports, ds5Syntax } from "./index.mjs"

const eslint = new ESLint({
  overrideConfigFile: true,
  overrideConfig: [
    { files: ["**/*.tsx"], languageOptions: { parser: tseslint.parser, parserOptions: { ecmaFeatures: { jsx: true } } } },
    ...aperia,
  ],
})

async function messages(code) {
  const [result] = await eslint.lintText(code, { filePath: "app.tsx" })
  return result.messages.map((m) => `${m.ruleId}: ${m.message.split(".")[0]}`)
}

describe("aperia-ds5/eslint", () => {
  for (const [name, code] of [
    ["sonner", `import { toast } from "sonner"`],
    ["recharts", `import { BarChart } from "recharts"`],
    ["tanstack", `import { useReactTable } from "@tanstack/react-table"`],
    ["radix-ui", `import { Dialog } from "radix-ui"`],
    ["@radix-ui", `import * as D from "@radix-ui/react-dialog"`],
    ["native date input", `const a = <input type="date" />`],
    ["Input date", `const a = <Input type="date" />`],
    ["a noun on ListPager", `const a = <ListPager page={1} total={9} noun={["merchant", "merchants"]} onPageChange={go} />`],
    ["a noun on DataTable", `const a = <DataTable columns={columns} data={rows} noun={NOUN} />`],
    ["a sort field's starts", `const SORT = [{ value: "volume", label: "Volume", starts: "desc" }]`],
    ["a checkbox outside a Field", `const a = <div><Checkbox id="a" /><Label htmlFor="a">A</Label></div>`],
    ["a ReasonTooltip around a checkbox with no Field", `const a = <div><ReasonTooltip reason="Locked."><Checkbox id="a" /></ReasonTooltip><Label htmlFor="a">A</Label></div>`],
    ["a type size on a Button", `const a = <Button className="text-xs">Is</Button>`],
    ["a height on an Input", `const a = <Input className="h-7 w-12" />`],
    ["a small button in a popover", `const a = <PopoverContent><Button size="sm">Apply</Button></PopoverContent>`],
    ["a small toggle in a popover", `const a = <PopoverContent><Toggle size="sm">Bold</Toggle></PopoverContent>`],
  ]) {
    it(`flags ${name}`, async () => assert.equal((await messages(code)).length, 1))
  }
  for (const [name, code] of [
    ["the library's toast", `import { toast, Toaster } from "aperia-ds5"`],
    ["the chart subpath", `import { BarChart } from "aperia-ds5/chart"`],
    ["a text input", `const a = <Input type="text" />`],
    ["a date picker", `const a = <DatePicker />`],
    ["a ListPager with no noun", `const a = <ListPager page={1} total={9} onPageChange={go} />`],
    ["a noun on another component", `const a = <Pluralize noun={NOUN} />`],
    ["a starts that is not a direction", `const range = { starts: "2026-11-01", ends: "2026-11-30" }`],
    ["a checkbox in its Field", `const a = <Field orientation="horizontal"><Checkbox id="a" /><FieldLabel htmlFor="a">A</FieldLabel></Field>`],
    ["a checkbox in its Field, with a ReasonTooltip around the box", `const a = <Field orientation="horizontal"><ReasonTooltip reason="Locked."><Checkbox id="a" disabled /></ReasonTooltip><FieldLabel htmlFor="a">A</FieldLabel></Field>`],
    ["a Button sized by its prop, placed by className", `const a = <Button size="sm" className="ml-auto">Is</Button>`],
    ["a raw button, which apps may need", `const a = <button type="button">Notes</button>`],
    ["a row's small icon button", `const a = <TableCell><Button size="icon-sm" aria-label="More" /></TableCell>`],
  ]) {
    it(`allows ${name}`, async () => assert.deepEqual(await messages(code), []))
  }
})

describe("aperia-ds5/eslint, the count's noun", () => {
  it("says what to do instead", async () => {
    const [result] = await eslint.lintText(`const a = <DataTable columns={c} data={d} noun={NOUN} />`, { filePath: "app.tsx" })
    assert.deepEqual(result.messages.map((m) => m.message), ["The count always says items; remove noun."])
  })
})

describe("aperia-ds5/eslint, removed components", () => {
  const full = async (code) =>
    (await eslint.lintText(code, { filePath: "app.tsx" }))[0].messages.map((m) => m.message)

  for (const [name, replacement] of [
    ["RelativeTime", "`formatRelativeTime()`"],
    ["AppAccount", "the Sidebar page shows the recipe"],
    ["AppUser", "the Sidebar page shows the recipe"],
    ["AspectRatio", "`aspect-*`"],
    ["Carousel", "`ScrollArea`"],
    ["CarouselApi", "`ScrollArea`"],
    ["ContextMenu", "`DropdownMenu`"],
    ["ContextMenuItem", "`DropdownMenu`"],
    ["DirectionProvider", "left to right"],
    ["Drawer", "`Sheet`"],
    ["DrawerContent", "`Sheet`"],
    ["Menubar", "`DropdownMenu`"],
    ["NavigationMenu", "`Sidebar`"],
    ["navigationMenuTriggerStyle", "`Sidebar`"],
    ["NativeSelect", "`Select`"],
    ["ResizablePanelGroup", "`AppPane`"],
  ]) {
    it(`flags ${name} from aperia-ds5 and names ${replacement}`, async () => {
      const found = await full(`import { ${name} } from "aperia-ds5"`)
      assert.equal(found.length, 1)
      assert.match(found[0], new RegExp(`^'${name}' import from 'aperia-ds5' is restricted\\. It was removed from aperia-ds5\\.`))
      assert.ok(found[0].includes(replacement), found[0])
    })
  }

  it("flags each removed name in one import, beside a kept one", async () => {
    const found = await full(`import { Sheet, Drawer, DrawerContent, Select, NativeSelect } from "aperia-ds5"`)
    assert.equal(found.length, 3)
  })

  for (const [name, code] of [
    ["what replaces them", `import { Sheet, SheetContent, DropdownMenu, Select, ScrollArea, ScrollBar, Sidebar, AppPane } from "aperia-ds5"`],
    ["formatRelativeTime() from the format subpath", `import { formatRelativeTime } from "aperia-ds5/format"`],
    ["a name of the app's own", `import { Drawer } from "@/components/drawer"`],
  ]) {
    it(`allows ${name}`, async () => assert.deepEqual(await full(code), []))
  }
})

describe("aperia-ds5/eslint, deprecated exports", () => {
  const full = async (code) =>
    (await eslint.lintText(code, { filePath: "app.tsx" }))[0].messages.map((m) => m.message)

  for (const name of ["opensOnClick", "openable"]) {
    it(`flags ${name} from aperia-ds5 and names RecordLink`, async () => {
      const found = await full(`import { ${name} } from "aperia-ds5"`)
      assert.equal(found.length, 1)
      assert.match(found[0], new RegExp(`^'${name}' import from 'aperia-ds5' is restricted\\. It is deprecated in aperia-ds5\\.`))
      assert.ok(found[0].includes("`RecordLink`"), found[0])
    })
  }

  for (const [old, renamed] of [
    ["AppHeader", "AppPaneHeader"],
    ["AppContent", "AppPaneContent"],
    ["PageCrumb", "BreadcrumbPage"],
    ["FormSheet", "SheetForm"],
  ]) {
    it(`flags ${old} from aperia-ds5 and names ${renamed}`, async () => {
      const found = await full(`import { ${old} } from "aperia-ds5"`)
      assert.equal(found.length, 1)
      assert.match(found[0], new RegExp(`^'${old}' import from 'aperia-ds5' is restricted\\. It is deprecated in aperia-ds5\\.`))
      assert.ok(found[0].includes(`\`${renamed}\``), found[0])
    })
  }
  it("flags import * as from aperia-ds5/format, which takes in the deprecated names", async () => {
    const found = await full(`import * as format from "aperia-ds5/format"`)
    const named = found.map((message) => message.match(/^\* import is invalid because '(\w+)' from 'aperia-ds5\/format' is restricted/)?.[1])
    assert.deepEqual(named.sort(), ["ago", "initials", "listed", "money", "percent", "plural", "today"])
  })

  for (const [old, renamed, from] of [
    ["ago", "formatRelativeTime", "aperia-ds5/format"],
    ["money", "formatCurrency", "aperia-ds5/format"],
    ["today", "getToday", "aperia-ds5/format"],
    ["percent", "formatPercent", "aperia-ds5/format"],
    ["initials", "getInitials", "aperia-ds5/format"],
    ["plural", "formatCount", "aperia-ds5/format"],
    ["listed", "formatList", "aperia-ds5/format"],
    ["matches", "matchesSearch", "aperia-ds5"],
  ])
    it(`flags ${old} from ${from} and names ${renamed}`, async () => {
      const found = await full(`import { ${old}, ${renamed} } from "${from}"`)
      assert.equal(found.length, 1)
      assert.match(found[0], new RegExp(`^'${old}' import from '${from}' is restricted\\. It is deprecated in aperia-ds5\\.`))
      assert.ok(found[0].includes(`\`${renamed}\``), found[0])
    })
  it("allows Sheet, SheetForm and useBeforeClose", async () =>
    assert.deepEqual(await full(`import { Sheet, SheetForm, useBeforeClose } from "aperia-ds5"`), []))
  it("allows AppPaneHeader and AppPaneContent", async () =>
    assert.deepEqual(await full(`import { AppPaneHeader, AppPaneContent } from "aperia-ds5"`), []))

  it("allows RecordLink and the Table parts", async () =>
    assert.deepEqual(await full(`import { Table, TableRow, TableCell, RecordLink } from "aperia-ds5"`), []))
  it("allows RecordLink from the data-table subpath", async () =>
    assert.deepEqual(await full(`import { DataTable, RecordLink } from "aperia-ds5/data-table"`), []))
})

describe("aperia-ds5/eslint, layout and toggle group", () => {
  const ids = async (code) =>
    (await eslint.lintText(code, { filePath: "app.tsx" }))[0].messages.map((m) => m.ruleId)

  it("flags a 9/3 split at the window's lg:", async () =>
    assert.deepEqual(
      await ids(`const a = <div className="grid grid-cols-12 gap-4"><div className="lg:col-span-9" /><div className="lg:col-span-3" /></div>`),
      ["aperia-ds5/split-container-step", "aperia-ds5/split-container-step"]
    ))
  it("flags a section straight in AppPaneContent laid out at md:", async () =>
    assert.deepEqual(await ids(`const a = <AppPaneContent><div className="grid md:grid-cols-4" /></AppPaneContent>`), [
      "aperia-ds5/split-container-step",
    ]))
  it("allows a split at the page column's step and a form's grid in a sheet", async () =>
    assert.deepEqual(
      await ids(`const a = <><AppPaneContent><div className="grid @min-page-lg:grid-cols-12"><div className="@min-page-lg:col-span-9" /></div></AppPaneContent><SheetContent><div className="grid sm:grid-cols-2" /></SheetContent></>`),
      []
    ))
  it("flags a guard against a Toggle Group's empty value", async () =>
    assert.deepEqual(await ids(`const a = <ToggleGroup type="single" onValueChange={(v) => v && setMode(v)} />`), [
      "aperia-ds5/toggle-group-required",
    ]))
  it("flags a page header's actions written before its title", async () =>
    assert.deepEqual(
      await ids(`const a = <PageHeader><PageHeaderActions /><PageHeaderTitle>Cases</PageHeaderTitle></PageHeader>`),
      ["aperia-ds5/part-order"]
    ))
  it("allows required with the value passed on, and the same guard on a Select", async () =>
    assert.deepEqual(
      await ids(`const a = <><ToggleGroup type="single" required onValueChange={(v) => setMode(v)} /><Select onValueChange={(v) => v && set(v)} /></>`),
      []
    ))
})

describe("aperia-ds5/eslint, a control resized by className", () => {
  it("says to use the size prop", async () => {
    const [result] = await eslint.lintText(`const a = <Button className="h-9">Save</Button>`, { filePath: "app.tsx" })
    assert.match(result.messages[0].message, /Use its `size` prop/)
  })
})

describe("aperia-ds5/eslint, a sort field's starts", () => {
  it("says what to do instead", async () => {
    const [result] = await eslint.lintText(`const f = { value: "a", label: "A", starts: "asc" }`, { filePath: "app.tsx" })
    assert.deepEqual(result.messages.map((m) => m.message), ["Sort always starts ascending; remove `starts`."])
  })
})

// Reported by Titan, 2026-12-02: an app's own no-restricted-syntax block replaced the preset's options for its files,
// so DatePicker and the removed props went unchecked. Spreading the exported options keeps them.
describe("an app that sets its own restricted rules", () => {
  const own = { selector: "CallExpression[callee.name='alert']", message: "Use a toast." }
  const lint = async (rules) => {
    const app = new ESLint({
      overrideConfigFile: true,
      overrideConfig: [
        { files: ["**/*.tsx"], languageOptions: { parser: tseslint.parser, parserOptions: { ecmaFeatures: { jsx: true } } } },
        ...aperia,
        { files: ["**/*.tsx"], rules },
      ],
    })
    const [result] = await app.lintText(`import { toast } from "sonner"\nconst a = <input type="date" />\nalert("x")`, { filePath: "app.tsx" })
    return result.messages.map((m) => m.ruleId)
  }

  it("loses the preset's checks when it sets the rules alone", async () => {
    const found = await lint({ "no-restricted-syntax": ["error", own], "no-restricted-imports": ["error", "lodash"] })
    assert.equal(found.filter((r) => r === "no-restricted-syntax").length, 1, "only the app's own")
    assert.ok(!found.includes("no-restricted-imports"), "sonner is no longer flagged")
  })

  it("keeps them when it spreads ds5Syntax and ds5Imports", async () => {
    const found = await lint({
      "no-restricted-syntax": ["error", ...ds5Syntax, own],
      "no-restricted-imports": ["error", { ...ds5Imports, paths: [...ds5Imports.paths, "lodash"] }],
    })
    assert.equal(found.filter((r) => r === "no-restricted-syntax").length, 2, "the date input and the app's alert")
    assert.ok(found.includes("no-restricted-imports"), "sonner is flagged")
  })
})

describe("aperia-ds5/eslint, a list toolbar of actions alone", () => {
  it("warns and says where the actions go", async () => {
    const [result] = await eslint.lintText(`const a = <ListToolbar actions={<Button>Add Item</Button>} />`, { filePath: "app.tsx" })
    const m = result.messages.find((x) => x.ruleId === "aperia-ds5/lone-toolbar-actions")
    assert.equal(m?.severity, 1)
    assert.match(m.message, /card's title row/)
  })
})

describe("aperia-ds5/eslint, a record's audit labels", () => {
  it("warns and names the standard label and helper", async () => {
    const [result] = await eslint.lintText(`const a = <dt>Last Updated</dt>`, { filePath: "app.tsx" })
    const m = result.messages.find((x) => x.ruleId === "aperia-ds5/record-event-labels")
    assert.equal(m?.severity, 1)
    assert.match(m.message, /Label this "Updated".*recordEvent/)
  })
})

describe("aperia-ds5/eslint, text off the type scale", () => {
  it("warns on an arbitrary size and on capitals, and names the step to use", async () => {
    const [result] = await eslint.lintText(`const a = <span className="text-[10px] uppercase" />`, { filePath: "app.tsx" })
    const found = result.messages.filter((x) => x.ruleId === "aperia-ds5/type-scale")
    assert.deepEqual(found.map((m) => m.severity), [1, 1])
    assert.match(found[0].message, /outside the type scale.*text-xs/)
  })
})

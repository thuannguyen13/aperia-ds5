// Run with `npm run test:lint`. Lints sample app code with the shareable config, as an app would.
import { describe, it } from "node:test"
import assert from "node:assert/strict"
import { ESLint } from "eslint"
import tseslint from "typescript-eslint"

import aperia from "./index.mjs"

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
    ["RelativeTime", "`ago()`"],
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
    ["ago() from the format subpath", `import { ago } from "aperia-ds5/format"`],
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
  it("flags a section straight in AppContent laid out at md:", async () =>
    assert.deepEqual(await ids(`const a = <AppContent><div className="grid md:grid-cols-4" /></AppContent>`), [
      "aperia-ds5/split-container-step",
    ]))
  it("allows a split at the page column's step and a form's grid in a sheet", async () =>
    assert.deepEqual(
      await ids(`const a = <><AppContent><div className="grid @min-page-lg:grid-cols-12"><div className="@min-page-lg:col-span-9" /></div></AppContent><SheetContent><div className="grid sm:grid-cols-2" /></SheetContent></>`),
      []
    ))
  it("flags a guard against a Toggle Group's empty value", async () =>
    assert.deepEqual(await ids(`const a = <ToggleGroup type="single" onValueChange={(v) => v && setMode(v)} />`), [
      "aperia-ds5/toggle-group-required",
    ]))
  it("allows required with the value passed on, and the same guard on a Select", async () =>
    assert.deepEqual(
      await ids(`const a = <><ToggleGroup type="single" required onValueChange={(v) => setMode(v)} /><Select onValueChange={(v) => v && set(v)} /></>`),
      []
    ))
})

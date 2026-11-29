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
  ]) {
    it(`flags ${name}`, async () => assert.equal((await messages(code)).length, 1))
  }
  for (const [name, code] of [
    ["the library's toast", `import { toast, Toaster } from "aperia-ds5"`],
    ["the chart subpath", `import { BarChart } from "aperia-ds5/chart"`],
    ["a text input", `const a = <Input type="text" />`],
    ["a date picker", `const a = <DatePicker />`],
  ]) {
    it(`allows ${name}`, async () => assert.deepEqual(await messages(code), []))
  }
})

describe("aperia-ds5/eslint, removed components", () => {
  const full = async (code) =>
    (await eslint.lintText(code, { filePath: "app.tsx" }))[0].messages.map((m) => m.message)

  for (const [name, replacement] of [
    ["RelativeTime", "`ago()`"],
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

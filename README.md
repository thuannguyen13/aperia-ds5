# aperia-ds5

Aperia design system — UI component library built on React 19, Tailwind CSS v4, and shadcn/ui.

> **Coding agents:** in an app that uses aperia-ds5, run `npx aperia-ds5 init` once in its root, then read
> `node_modules/aperia-ds5/plugins/aperia-ds5/skills/design/SKILL.md` before building, changing or reviewing any UI.
> It has you read the design pages live from <https://aperia-ds5.vercel.app/llms.txt>.

## Tech Stack

| | |
|---|---|
| [React 19](https://react.dev/) | UI runtime |
| [Tailwind CSS v4](https://tailwindcss.com/) | Styling |
| [shadcn/ui](https://ui.shadcn.com/) | Component primitives |
| [Storybook 10](https://storybook.js.org/) | Component development and documentation |
| [tsup](https://tsup.egoist.dev/) | Library build |
| [Figma Code Connect](https://github.com/figma/code-connect) | Figma ↔ code mappings |

---

## Contributing

Working in this repo, from setup to releasing, is in [`CONTRIBUTING.md`](CONTRIBUTING.md).

---

## Using aperia-ds5 in a project

Install, styles, the font, the viewport, the shell and imports are on the docs site's [For Developers](https://aperia-ds5.vercel.app/?path=/docs/get-started-for-developers--docs) page. In short:

```bash
npm install aperia-ds5
npx aperia-ds5 init
```

For local development against an unpublished build, depend on `"aperia-ds5": "file:../aperia-ds5"`; `npm install` runs `prepare` and builds `dist/`.

### Data table

Install the peer dependency once: `npm install @tanstack/react-table`. Then define columns and pass your rows:

```tsx
import { DataTable, type ColumnDef, type DataTableFeatures } from "aperia-ds5/data-table"

const columns: ColumnDef<DataTableFeatures, Merchant>[] = [
  { accessorKey: "merchant", header: "Merchant" },
  { accessorKey: "email", header: "Email" },
]

<DataTable
  columns={columns}
  data={merchants}
  noun={["merchant", "merchants"]}
  search={{ placeholder: "Search merchants" }}
  sort={[{ value: "merchant", label: "Merchant" }]}
/>
```

The table draws the list toolbar (search, filters, and Sort), the table, and the count, pages, and Rows per Page in the table card's footer. Sort and the column headings set one order over the same columns; headings sort by default (`headingSort={false}` keeps them plain). For a different layout or server-side paging, build from the same parts: see the DataTable "Build your own" page in Storybook.

### Package exports

| Import | Contents |
|---|---|
| `aperia-ds5` | All UI components |
| `aperia-ds5/chart` | Chart components and all of recharts (needs `recharts` installed) |
| `aperia-ds5/data-table` | `DataTable` and all of TanStack Table (needs `@tanstack/react-table` installed) |
| `aperia-ds5/utils` | `cn()` (clsx + tailwind-merge) |
| `aperia-ds5/format` | How dates, times, money and counts are written (`formatDate`, `money`, `ago`, `plural` and more), pure functions |
| `aperia-ds5/list` | The list helpers (`filterRows`, `sortRows`, `pageRows` and their types), safe on the server |
| `aperia-ds5/theme-provider` | `ThemeProvider` |
| `aperia-ds5/eslint` | ESLint flat config for apps (see Lint rules for apps) |
| `aperia-ds5/base.css` | Styles, tokens, and Tailwind config |

### Lint rules for apps

`aperia-ds5/eslint` is an ESLint flat config (ESLint 9 or later) that catches the drift from the library: importing `sonner`, `recharts`, `@tanstack/react-table` or `radix-ui` (and `@radix-ui/*`) directly instead of from `aperia-ds5`, and a native `<input type="date">` where `DatePicker` exists. Each message names the import to use. It uses only core ESLint rules, so nothing else needs installing.

```js
// eslint.config.mjs
import aperia from "aperia-ds5/eslint"

export default [
  // ...the app's own configs
  ...aperia,
]
```

Put it after the app's configs. A flat config replaces a rule's options in every block that sets the rule rather than merging them, so an app that sets its own `no-restricted-imports` or `no-restricted-syntax` turns off aperia-ds5's for those files. Spread aperia-ds5's options into the app's own:

```js
import aperia, { ds5Imports, ds5Syntax } from "aperia-ds5/eslint"

export default [
  ...aperia,
  {
    files: ["src/**/*.tsx"],
    rules: {
      "no-restricted-syntax": ["error", ...ds5Syntax, /* the app's own */],
      "no-restricted-imports": ["error", { ...ds5Imports, paths: [...ds5Imports.paths, /* the app's own */] }],
    },
  },
]
```
 A type-only import from one of these packages can be allowed with `// eslint-disable-next-line no-restricted-imports`.

---

## Agent skill

`aperia-ds5:design` is the design skill for coding agents. Its one file, `plugins/aperia-ds5/skills/design/SKILL.md`, holds what only agents need: what's shared and what an app owns, the order of work, the need → component table and the review checklist. The pages live in `docs/design-language/pages/` and are read live from the docs site: the Storybook build also writes [`llms.txt`](https://aperia-ds5.vercel.app/llms.txt) (the index, with the aperia-ds5 version the pages describe), `llms-full.txt` and every page as Markdown under `/llms/` (`scripts/llms-txt.mjs`). The skill compares that version with the app's installed aperia-ds5 and says when the app is behind.

The skill is the `design` skill of the `aperia-ds5` Claude Code plugin in this repo's marketplace (`.claude-plugin/marketplace.json`, plugin in `plugins/aperia-ds5`). The npm package ships `SKILL.md` and the plugin manifest, and no page, for Codex, Cursor and other agents.

**In an app**, run this once in its root and commit what it writes:

```bash
npx aperia-ds5 init          # --dry-run to see the changes first
```

It adds what is missing and replaces a block it wrote before when the block has changed (the 0.3.0 block too), so running it again changes nothing:

- `.claude/settings.json`: the `aperia` marketplace (this repo's `main`, auto-updated) and `aperia-ds5@aperia` enabled.
- `CLAUDE.md`: a block between `<!-- aperia-ds5:start … -->` and `<!-- aperia-ds5:end -->`: use the `aperia-ds5:design` skill on every UI change, or read the npm copy of `SKILL.md` if the plugin isn't loaded.
- `AGENTS.md`: the same block for Codex, Cursor and other agents, pointing at the npm copy of `SKILL.md`.
- It removes the rc.1 link `.claude/skills/aperia-app-design`, which would load the skill twice, and says if no stylesheet imports `aperia-ds5/base.css` yet.

Each teammate then installs the plugin once (needs GitHub access to this repo, through `gh auth login` and `gh auth setup-git` or an SSH key), or accepts Claude Code's prompt when they trust the folder:

```bash
claude plugin install aperia-ds5@aperia --scope project
```

Agents also find the setup on their own: the package description, the top of this README and the top of the type definitions tell them to run `init` and read the skill.

**Updating:** merge to `main`. Vercel deploys `main`, so a page change reaches every app's agents with the deploy. The plugin has no `version`, so each commit is a new `SKILL.md`; apps with `autoUpdate` pick it up within a session and load it at the next launch (or `/reload-plugins`). No npm release is needed for either. The npm copy of `SKILL.md` updates with the app's aperia-ds5, but it only says how to read the live pages. Keep `package.json`'s `version` on `main` at the release the pages describe, since `llms.txt` states it.

**No web access:** agents need to reach `aperia-ds5.vercel.app`. An agent that cannot says so instead of guessing the rules, and still has the installed types.

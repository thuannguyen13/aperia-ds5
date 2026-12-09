# aperia-ds5

Aperia design system — UI component library built on React 19, Tailwind CSS v4, and shadcn/ui.

> **Coding agents:** in an app that uses aperia-ds5, run `npx aperia-ds5 init` once in its root, then read `node_modules/aperia-ds5/plugins/aperia-ds5/skills/design/SKILL.md` before building, changing or reviewing any UI. It has you read the design pages of the installed version, which start at `node_modules/aperia-ds5/dist/docs/llms.txt`.

## Contributing

Working in this repo, from setup to releasing, is in [`docs/guidelines/workflow.md`](docs/guidelines/workflow.md).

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
  search={{ placeholder: "Search merchants" }}
  sort={[{ value: "merchant", label: "Merchant" }]}
/>
```

The table draws the list toolbar (search, filters, and Sort), the table, and the count, pages, and Rows per Page in the table card's footer. Sort and the column headings set one order over the same columns; headings sort by default (`headingSort={false}` keeps them plain). For a different layout or server-side paging, build from the same parts: see the DataTable "Build your own" page in Storybook.

### Imports and lint rules

The package's imports (`aperia-ds5`, `aperia-ds5/chart`, `aperia-ds5/data-table`, `aperia-ds5/eslint` and the rest) and the lint setup for apps are on [For Developers](https://aperia-ds5.vercel.app/?path=/docs/get-started-for-developers--docs), the one setup page. The changes in each release are in `node_modules/aperia-ds5/CHANGELOG.md`.

---

## Agent skill

`aperia-ds5:design` is the design skill for coding agents. It has them read the design pages that come with the installed aperia-ds5 before they build or change a screen, and the docs site only when the installed version has no copy.

**In an app**, run this once in its root and commit what it writes:

```bash
npx aperia-ds5 init          # --dry-run to see the changes first
```

It adds what is missing and replaces a block it wrote before when the block has changed, so running it again changes nothing:

- `.claude/settings.json`: the `aperia` marketplace and `aperia-ds5@aperia` enabled.
- `CLAUDE.md`: a block between `<!-- aperia-ds5:start … -->` and `<!-- aperia-ds5:end -->`: use the `aperia-ds5:design` skill on every UI change, or read the npm copy of `SKILL.md` if the plugin is not loaded.
- `AGENTS.md`: the same block for Codex, Cursor and other agents, pointing at the npm copy of `SKILL.md`.
- It says if no stylesheet imports `aperia-ds5/base.css` yet.

Each teammate then installs the plugin once (needs GitHub access to this repo, through `gh auth login` and `gh auth setup-git` or an SSH key), or accepts Claude Code's prompt when they trust the folder:

```bash
claude plugin install aperia-ds5@aperia --scope project
```

Agents also find the setup on their own: the package description, the top of this README and the top of the type definitions tell them to run `init` and read the skill.

**No web access:** agents need to reach `aperia-ds5.vercel.app`. An agent that cannot says so instead of guessing the rules, and still has the installed types.

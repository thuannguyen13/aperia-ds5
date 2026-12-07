---
paths:
  - "docs/design-language/**"
  - "plugins/aperia-ds5/skills/**"
---

# Writing the docs pages

The pages live in `docs/design-language/pages/`; the design skill's one file, `plugins/aperia-ds5/skills/design/SKILL.md`, links them on the docs site.

**Read `docs/design-language/page-template.md` before writing or changing a page, `SKILL.md` or `site.ts`.** It is the standard for the quality test, the sections and what each holds, the component file, and the judgment calls. The writing standards, house style and shared part names are in `docs/guidelines/writing.md`. Dated decisions are in `docs/decisions.md`.

The goal: one source of truth that helps people design and code an Aperia app with the same spirit, principles and consistency. Quality and fast lookup come before quantity. Pages are written for designers, POs and PMs first, agents second.

## Check every rule before writing it

- The heading is a short imperative, 6 words or fewer, starting with a verb ("Keep one scroll").
- One idea per rule. The condition goes in the body ("When a list has more than 10 items, …"), never the heading.
- The Do and Don't show exactly what the heading says, in general words.
- Principles name no token and hold for the subject in general, never one scenario.
- UI copy follows the Copy page (Aperia's UI Style Guide V4.3).
- Values live only in `styles/base.css`; rules live on exactly one page; other files link pages rather than restate them. Change the pages and `SKILL.md` in the same change as the code they describe.

## Where pages live

Five sections, the same in the folders of `pages/` and the Storybook sidebar:
- **Get Started**: `overview.md` and `get-started/` (For Designers, For Developers, Status). Their own layout. Storybook adds Changelog (`CHANGELOG.md`).
- **`foundations/`**: the rules across every screen, in Accessibility, Layout (App Shell, Page Layout, Screen Sizes), Visual (Color, Typography, Spacing and Sizes, Surfaces and Elevation, Motion, Icons), Content Design (Copy and Message Templates, the one source for UI copy, built on Aperia's UI Style Guide V4.3; Money and Numbers) and States (Loading, Saving and Feedback, Errors and Validation, Empty States, Disabled With a Reason).
- **`components/`**: one file per component, `<dir>.md`. Every component has one home in Storybook under Components/<Group>.
- **Pattern components** (`pattern-components.json` maps each folder to its name and pattern page) have a file but no card in the Components index. Their stories are "Pattern Components/<Name>", tagged `!dev`, shown on the pattern page's Code tab through `PatternCode`. `component-docs`, `check-docs`, `llms-txt` and `SkillDoc` read the map.
- **`patterns/`**: how components combine into the parts of a screen (Navigation, Content, Lists, Editing). A whole page, such as a list page, is an Example, not a pattern.
- **`examples/`**: one page, Titan and Sales Portal before and after aperia-ds5, built in `examples/` (`screens.stories.tsx`, `titan-screens.stories.tsx`). Its own form (How it looks and behaves, Before and after, Which patterns it uses, In code), which `check-docs` holds.
- **`SKILL.md`** holds only what agents alone need: how to read the pages live (`llms.txt` first, then the pages a task needs, and the version check), the spirit, what the app owns, how binding each section is, the order of work, the need → component table, the invariants, the screenshot review and the review checklist, each line linking the page that owns its rule. It never restates a page, a style or a value. It links each page by its hosted URL (`https://aperia-ds5.vercel.app/llms/<path>.md`, `SITE_URL` in `scripts/lib/site-map.mjs`); `check-docs` errors on a relative link and on a URL that reaches no page. The plugin has no `version`, so every commit to `main` reaches apps; the npm package ships `SKILL.md` and the plugin manifest, no page.

## Checks

- Every guidance page, and every component file with guidance, is listed in `converted-pages.json`; `check-docs` applies the writing checks to these as errors.
- `npm run check:docs` after changing a page: errors break the standard; warnings (a rule with no live example, a long page, a repeated sentence, a long rule heading) are for review. `npm run test:docs` after changing `check-docs`.
- `node scripts/component-docs.mjs <dir>` writes a component file's Usage, Examples and Props below the marker; never edit below it.

## How Storybook renders a page

Storybook renders each page through a `?raw` import (`SkillDoc` in `skill-doc.tsx`), so it never holds a copy of the text. A page of Foundations, Components, Patterns or Examples shows its lead above three tabs:
- **Overview**: Anatomy, When to use, When not to use, Principles, The app decides, Options, Choosing a ….
- **Guidelines**: Behavior (live states keyed to its "States and feedback" heading), each rule beside its live Do and Don't, Reference, then States on a page with no Behavior.
- **Code**: Composition, then a component's Usage, Examples and Props.

A page's tabs come from its folder, not its headings. A component file with no guidance shows its lead, Usage, Examples and Props with no tabs; a Get Started page shows as one page. Anatomy and States live only in the `.mdx` (`after.Anatomy` with its own `legend`, `after.States`), never in the `.md`. Live examples and Do/Don't pairs live in `examples/`, keyed by the rule's heading (a pair too wide for half the page takes `stack`). A story's `Canvas` goes inside `Captioned` (`blocks.tsx`) with one line that says what it shows, and the `.md` never points at an example, because agents read it outside Storybook.

A component with no guidance yet has the state `no-guidance` in the review list. Its file holds only the title, the lead and `Preview: this component has no written guidance yet.` above the generated part; `check-docs` errors when the state and the line disagree. Giving it guidance means writing it to the template, removing the line, adding the file to `converted-pages.json`, and setting its state to `unreviewed`.

`site.ts` is the site map: every section, group and page in sidebar order, and each component's group, name and guide page (`pattern`). It reads each component's lead from its file. A new page needs its entry in `site.ts`, an `.mdx` in its section's folder here (`get-started/`, `foundations/`, `components/`, `patterns/`, `example-pages/`) whose Meta title is `<Section>/<Group>/<the page's # title>`, and the sidebar order from `node scripts/sidebar-order.mjs` pasted into `.storybook/preview.tsx` (`--check` fails when they disagree). A new component's stories title is `Components/<Group>/<Name>`. A guided component's `.mdx` attaches with `<Meta of>` and its stories drop `autodocs`.

## The review list, the gate and the Status page

The owner reviews every page. `review.json` holds where each page stands: each entry has a `state`, a `date` (YYYY-MM-DD, the day the entry last changed) and a short plain-words `note`. A key is a page's file under `pages/` (`foundations/color.md`), or a Storybook page with no file by its sidebar title (`Get Started/Changelog`).

| State | Means | The deployed site shows |
|---|---|---|
| `reviewed` | The owner approved the page | The page in full, no label |
| `changed` | Approved, then edited | The page in full, no label; the local Storybook flags it for another look |
| `look-again` | The owner's feedback is applied, not yet approved | The page in full, marked Preview |
| `unreviewed` | Not reviewed yet (a page missing from the list counts as this) | The page in full, marked Preview |
| `no-guidance` | A component file with no guidance written yet | The page as it is, marked Preview |

- **Mark a page reviewed** by changing only its entry, such as `"components/button.md": { "state": "reviewed", "date": "2026-11-30", "note": "" }`. Everything else reads the list. When a reviewed page is edited, set `changed` with a note saying what changed. When the owner gives feedback, apply it and set `look-again`.
- **Preview** is a secondary `Badge` beside the title and the line "Preview: this guidance may change before it is final." under the lead (`preview.tsx`), on its index card too. `llms.txt` ends the entry with "Preview." ("Preview, usage only." for a no-guidance file), and `/llms/<path>.md` and `llms-full.txt` carry the line (`servedPage` in `scripts/lib/review.mjs`). The label shows on the dev server too.
- **The gate** (`scripts/lib/docs-gate.mjs`) keeps every state and note out of a production build; `npm run check:docs` and `npm run build:storybook` fail when the list, the pages and the build disagree (`scripts/lib/review.mjs`).
- **The Status page** (Get Started/Status) is dev-only and no page links it. Its words are in `pages/get-started/status.md`; everything else on it is generated (`status.tsx`), never typed by hand.
- **The owner's review is the gate,** not an agent's review or passing checks. Prepare pages in the owner's review order, a few ahead, and pilot one page of a new kind before a wave of them, so a mistake does not spread to pages the owner has not seen.
- **The owner's notes** (Waiting on you, In progress, Changed since you last looked) live in `docs/plans/status-notes.md`, never committed; a missing file is not an error. The lead updates it after each step: a numbered question for the owner answerable in a word or two, what is in progress, and anything that changed beyond the list's own notes.

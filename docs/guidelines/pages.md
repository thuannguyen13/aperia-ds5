# Docs page template

This is the standard for every shared page and every component file of the design language (`site/content/`). [Where pages live](#where-pages-live) says where each page lives, and [The review list, the gate and the Status page](#the-review-list-the-gate-and-the-status-page) how the owner's review gates it.

Two pages show the format at its best. Read both before writing a page:
- `site/content/components/sidebar.md`, a component file with guidance.
- `site/content/foundations/page-layout.md`, a Foundations page.

The template is strict about where information lives and whether it is true, and flexible about how an idea is phrased. A page can follow every rule here and still be unhelpful; the quality test below is what decides.

## Documentation philosophy

| Principle | What it means |
|---|---|
| One source of truth | Every piece of guidance has one home. Every other page links to it. |
| Decision-oriented | Every section helps the reader understand, choose, or do something. |
| Shared consistency | Common conventions make different Aperia apps feel familiar. |
| Contextual flexibility | An app's own needs fit within the shared conventions, without weakening them. |

When this template does not cover a situation, decide by these four. Quality and fast lookup come before quantity.

Values live only in `styles/base.css`, and a rule lives on exactly one page; other files link pages rather than restate them. Change the pages and `SKILL.md` in the same change as the code they describe.

**Exceptions.** Principles and the rows of a "Choosing a …" table set the default. An app may choose differently when its workflow needs it, and says why. Rules are not open to exceptions: a rule that blocks a real workflow is a proposal to change the rule. Apps change a component only through its props and `className`, never by copying or wrapping it.

**Who each piece is for.** Every piece of information has a clear audience and purpose. Include it only when that audience needs it to understand, design, build, or maintain an Aperia app.
- Shared pages are for everyone: designers, POs, PMs, developers, and agents. Write for designers, POs, and PMs first and agents second, in words a non-technical reader follows.
- Anatomy, live states, live examples, and token values are for people, and live in Storybook only.
- The order of work, checklists, and the need → component table are for agents, and live in `SKILL.md` only.

**The quality test.** Before a page is done, answer yes to all five:
1. Can the reader understand the purpose immediately?
2. Can the reader find the information where they expect it?
3. Can the reader make the correct design decision?
4. Can the reader tell shared requirements from the app's own choices?
5. Can the reader understand the guidance without guessing or opening several other pages?

## The shared page format

```
# Title
Lead.

## When to use         bullets; on a component that has similar ones, both these sections are required
## When not to use     bullets that each link the component that fits instead
## Principles          required on a shared page, optional on a component file
## Behavior            optional, under up to three ### headings
## The app decides     optional, bullets
## Options             optional, one table per option, each shown live
## Choosing a …        optional, one table per choice
## Rules               optional, one ### heading per rule
## Reference           optional, lookup tables under ### headings
## Composition         required on a component file with guidance, optional elsewhere
```

A page holds nothing else: no How it looks and behaves, What is available, or In code. In Storybook, an Anatomy, when the page has one, opens the Overview right under the lead, and the live states sit under Behavior's "States and feedback", or close Guidelines on a page with no "States and feedback" heading ([The Storybook side](#the-storybook-side)).

**Not every page has an Anatomy.** Draw one only when the subject has parts users need to name to design or build with it: a component with several parts, such as a card or a toast, or a composed region, such as the app shell or a page's layout. A page about a rule, a scale, or a convention, such as Color, Typography, Spacing, Copy, or Loading, has none; its live examples show it. A drawing that only labels one element, or repeats a part list the Reference already holds, is left out.

### What each section holds

| Section | Must hold | Must not hold | Check |
|---|---|---|---|
| Lead | On a Foundations page, the shared constraint and what it keeps consistent, such as "Spacing and sizes follow a shared 4px grid, so positions, gaps, and dimensions align consistently across the interface." On a component or pattern page, its purpose and value to users. | Appearance, props, behavior, links, "instead", "use a …", or a sentence that starts with "See" | `purpose`, `lead` |
| When to use | The conditions under which this component is the right choice, then real cases after "such as" | Cases that fit only sometimes, unless it says when |  |
| When not to use | One bullet per alternative: what separates it, then a link to the component that fits | An alternative without its link | `alternative` |
| Principles | Shared design decisions, each in bold, then its consequence for users | Tokens, values, implementation details; on a Foundations page, any component or UI element name; on a pattern page, any component but its own parts |  |
| Behavior | What the component does by itself, observable by a person, the same in every app | Looks, app choices, code | `code-place` |
| The app decides | Choices the app owns, each starting with "Which" or "Whether", or naming the thing | Library defaults presented as choices; what the component holds | `decides` |
| Options | Every value of one option, from the smallest or strongest, each with what it is for | Recommendations, or a second option in a column | `options-table` |
| Choosing a … | A rule and its reason for each choice among the subject's own options | Questions; a choice between this subject and another component | `choosing` |
| Rules | Instructions whose breaking is a real mistake, each with its scope, case, and consequence | General advice, or a principle said again | `rules`, `citation`, `condition`, `dodont-rule`, `rule-heading` |
| Reference | Lookup tables people consult rather than choose from, such as Copy's element wordings | Guidance that belongs in a rule |  |
| Composition | Which components to use and how they combine, and which token to choose where no component covers it | The full API, props the component file already lists, or styling recipes | `pager-footer` |

How binding each section is: Principles and Rules make an app recognizably Aperia, and every app follows them, within the exceptions above. Behavior is what the library does. A row of a "Choosing a …" table is the default. The app decides belongs to the app. `SKILL.md` says this once for agents; no page repeats it, and no section says "recommended" or "required" about itself.

### Principle, rule, or behavior

Ask in this order, and state the fact once:
1. If the component already does it, it is **Behavior**.
2. If breaking it creates a usability, accessibility, or build problem, it is a **Rule**.
3. If breaking it makes an app feel unlike Aperia, it is a **Principle**.

### Lead

- It is the text between the title and the first section, at most three sentences.
- It uses everyday words, never an abstract term, such as "a modal interaction".
- It rules out no valid use, so no case further down contradicts it.
- It never opens with "The" for something not yet introduced.
- A component's lead is also its Storybook description and its card in the Components index. It lives only in the component's file, and `site.ts` reads it from there.
- A Foundations lead may name the base of its scale, such as "a shared 4px grid". It names no other value.

### When to use and When not to use

Add both to a component that has similar ones, on the Overview tab after Anatomy. A bullet that rests on an Aperia convention, rather than on what the components can do, says it is Aperia's convention and gives its reason.

```
## When to use
- Users pick one value from a fixed list that they do not search, such as a stage or a reason.

## When not to use
- For more than 10 options, which users search rather than scan, use a [Combobox](combobox.md).
- For a yes or no, which is one state rather than a pick among options, use a [Checkbox](checkbox.md) or a [Switch](switch.md).
```

### Principles

- Three to six bullets on a shared page. A component file has them only when users see something the component does not render by itself, and never pads them.
- Each bullet is one decision every app shares: the decision in bold, then its consequence, such as "**Values outrank labels.** Users see the information first and the words that describe it second."
- A component's own file, and a pattern page, may name its own subject and parts, such as "collapses to a rail of icons" or "a row opens its record". A pattern page links any other component rather than naming it. A Foundations page names no token, value, font, component, or UI element, so the principle holds for any screen and survives any change to the code. The specifics go in Options, Rules, and Composition.
- No principle names a token or a look, such as a height, a color, a hover, or a timing.
- A principle holds for the subject in general, never for one scenario or one app's feature. A convention for one case, such as how an ID shows in its column or where a layout switch sits, goes in Composition or a "Choosing a …" row. Ask: would it still hold in an Aperia app that has no such screen? If not, it is not a principle. Test the substance, not the wording: an invariant, such as tools before pages in a sidebar, stays a principle even when its examples are optional parts; a placement that reasonably differs between apps, such as where the account sits, goes in Composition as a condition ("when the app has …").

### Behavior

- Up to three `###` headings, in this order, each only when there is something to say:
  - **Layout and sizing**: where it sits, its widths and maximum height, what scrolls, what changes on a phone, and how wide content behaves.
  - **Interaction**: what a reader acts on, such as when a change takes effect, and what an app has to match, such as how a filter decides which rows pass. The keyboard, focus, and what a screen reader hears point to Accessibility, unless an app makes a choice about them.
  - **States and feedback**: a table with the columns State, What users see, and What users can do.
- A simple component has a few lines with no headings, or no Behavior at all.
- Keep a statement only when a reader would build, choose, or check something differently after reading it. What the library does on its own and no app can change, such as the Tab order inside a popover, lives in the behavior tests instead of on the page, so the page keeps what readers act on.
- A set of actions and their results reads as a table, not a list of sentences.
- Check each statement against the component, such as with a short browser probe, before writing it.
- A size that changes with the screen names the screen it holds on: "On a phone", "From the tablet width up", or "at every width".

### Options

- One table per option, under a `###` heading named for it, such as `### Variants` and `### Sizes`.
- The first column is the value in backticks, as code writes it, with no name beside it. The last column, "For", says in one line what the value is for, with a case: "The one action an area exists for, such as Save".
- A column between them may say what tells the values apart, such as a size's height in pixels.
- A spec table only lists the values of a scale, such as Typography's Sizes or Spacing's steps. It has no For column: the token, its live Value, and its Example are the whole row. Which values to use goes in "Choosing a …" or a rule.
- Storybook adds each value's live look as the table's last column ([The Storybook side](#the-storybook-side)).

### Choosing a …

- One section per choice, named for it: "Choosing a layout", "Choosing a size". It sits right after Options.
- Each row is an instruction with its reason, such as "Use `ghost` for an action on every row". When rules could overlap, the table runs in order, and the first rule that fits decides.
- A count that decides a choice is a number, and only the owner sets one. Counts set so far: more than 10 options means `Combobox` instead of `Select` (Select's "When not to use"); a list on a page shows its latest 10 items, then View All (Page Layout, Keep one scroll). A page never invents a count; list the open question in the report.

### Rules

```
### The rule, as an instruction

The text adds what the heading lacks: its scope, one case, and the consequence when a reader would ask why.

- **Do:** One short instruction with a concrete case the text does not have.
- **Don't:** One short instruction with a concrete case the text does not have.
```

- The heading is a short imperative that starts with a verb, such as "Keep one scroll", with its condition in the text. The text never restates it.
- One idea per rule. Its condition goes in the text, never in the heading, and a condition every screen meets is left out (`condition`): "When a list has more than 10 items, …" opens the text under "Show the latest 10 items", not the heading. Two ideas are two rules.
- The text is instructions to the person who builds the app. When a rule holds in one case only, name the case first.
- Do and Don't are optional. Each shows exactly what the heading says, done and broken, never a neighboring idea. Each adds a case in general words that hold in any app, never one named screen. With a live pair in Storybook, they caption its two pictures.
- A rule has no number. Another page links the owner page and names the rule in words, such as "the long-text rule on [Screen Sizes](…)".
- A page with no real rule has no Rules section.

### Composition

- Name components in backticks. The first mention of a component from another file links to `components/<dir>.md`, `<dir>` being its folder under `components/ui/`. When several components share one file, only the first one mentioned is linked. A part of the page's own component is not linked.
- Name a prop only when setting it is how a principle or a rule is followed, such as the sidebar's `inset` variant.
- Write no classes, except to choose a token for something the library has no component for. Name the token, never its value.

## The component file

Each component has one file, `site/content/components/<dir>.md`.

```
# Title
Lead.

## Principles … ## Composition     only when the component has guidance (The shared page format)

<!-- Generated by scripts/component-docs.mjs … hash:… -->
Guidance: [Paging](../patterns/paging.md)     only when site.ts names a `pattern`
## Usage
## Examples
## Props
```

- **Above the marker**, by hand: the title, the lead, and the guidance in the shared format when the component has any.
- **Below the marker**, generated by `node scripts/component-docs.mjs <dir>` from the stories and prop types: Usage, Examples, and Props. Never edit it. `node scripts/component-docs.mjs --check` fails on a stale or hand-edited part.
- **The pattern link.** A component whose guidance is on a pattern page names that page in `site.ts` (`pattern`). The script writes "Guidance: [Page](…)" as the first line of the generated part, and Storybook shows it as a small link under the lead. Never write it by hand.
- **What the code says.** What a prop does, a limit, or an alternate prop form goes in the prop's JSDoc, which reaches the Props table. A component file never has a Limitations section.
- **In Storybook.** A file with no guidance shows the title, the lead, then Usage, Examples, and Props, with no tabs. A file with guidance shows three tabs ([The Storybook side](#the-storybook-side)), and its Code tab holds Composition, then Usage, Examples, and Props.

## Writing

How the pages are written (the general and the Aperia writing standards, with their checks) and the glossary of part names are in [`writing.md`](writing.md). Read it before writing a page.

## The Storybook side

1. Add the page's path to `site/src/converted-pages.json`. This is the only switch. `SkillDoc` and `check-docs` read it.
2. **Anatomy**, only on a page that needs one ([The shared page format](#the-shared-page-format)). Give the drawing its own `legend`, written with `AnatomyPart` from `site/src/anatomy.tsx`, in the examples file the `.mdx` imports. Key it `Anatomy` in `after`. `SkillDoc` shows it first on Overview, under an "Anatomy" heading, with numbered markers on the drawing. Each legend item is "**Name** (optional). What it is.", a short phrase. On a page with a component, the drawing and the examples show the real component. A wireframe is only for a page with no component, such as Page Layout, App Shell, and Screen Sizes. ESLint's `aperia/anatomy-real` holds both, and lists the wireframe files in `eslint.config.mjs`.
3. **States.** On a page with a Behavior heading "States and feedback", key the live `StateCards` or `StateTable` to that heading. On any other page, key it as `States`, and `SkillDoc` shows it last on Guidelines.
4. **Options.** Key a `LiveOptions` (`blocks.tsx`) to each Options table's `###` heading, with one live element per value, keyed by the value as the first column writes it. Pass `values` for a live Value column. `SkillDoc` draws them in each row, so the table is never copied. A picture is never a table's first column.
5. **Rules beside their pairs.** `SkillDoc` lays each rule out as one row: the heading and text on the left, its Do and Don't on the right, each with its half of the live pair. A pair keyed with `stack`, too wide for half the page, keeps the text above it and runs full width.
6. **Keys follow headings.** A pair or a table is keyed by its heading. When a heading changes, rekey it in the `.mdx` or the examples file. `check-docs` errors on a key the page has no heading for (`example-key`), and on a Markdown table in an `.mdx` (`mdx-table`). A live example whose heading is gone is rekeyed to a surviving heading it shows, or deleted with the code only it used.
7. **Values live.** A value on a page, such as a spacing step or a border radius, is read by the browser from the class in a spec table's Value column. The page text never writes it.

| Tab | Holds |
|---|---|
| Overview | Anatomy (when the page has one), When to use, When not to use, Principles, The app decides, Options, and Choosing a … |
| Guidelines | Behavior, with the live states under "States and feedback", then Rules beside their live pairs, then Reference, then States on a page with no "States and feedback" heading |
| Code | Composition, then a component's Usage, Examples, and Props |

A page's tabs come from its folder, not its headings. A component file with no guidance shows its lead, Usage, Examples and Props with no tabs; a Get Started page shows as one page. `SkillDoc` (`skill-doc.tsx`) renders each page through a `?raw` import, so Storybook never holds a copy of the text. Anatomy and States live only in the `.mdx` (`after.Anatomy` with its own `legend`, `after.States`), never in the `.md`. A pair too wide for half the page takes `stack`. A story's `Canvas` goes inside `Captioned` (`blocks.tsx`) with one line that says what it shows, and the `.md` never points at an example, because agents read it outside Storybook.

## How to write or change a page

1. **Understand the subject.** Read the page's `.md`, its `.mdx`, its examples file, and the component's source and JSDoc, so you know what the component already does.
2. **Find the audience.** For each piece of information, decide who needs it to understand, design, build, or maintain an app ([Documentation philosophy](#documentation-philosophy)).
3. **Find the owner.** Decide which page and which section own it ([The shared page format](#the-shared-page-format)). If another page owns it, link there.
4. **Classify it.** Behavior, principle, or rule (the three questions in The shared page format), an app decision, an option, a choice, a reference, or composition.
5. **Write and verify.** Apply the writing standards (`docs/guidelines/writing.md`). Check each claim against the code, and each behavior in a browser, before writing it. For a rewrite, list every old sentence as kept (where), moved (to which page or to Storybook), or removed (why).
6. **Check.** Run `node scripts/check-docs.mjs <page>` until it reports 0 errors, then `npm run check:docs`, `npm run typecheck`, `npm run lint`, `node scripts/sidebar-order.mjs --check`, and, for a component, `node scripts/component-docs.mjs --check`.
7. **Look at it.** Load the page at 1200 and 390 wide, in Light and in Dark, click every tab, and confirm no console errors, no empty Value or Example cell, and the right legend count.
8. **Review it.** Answer the five questions of the quality test ([Documentation philosophy](#documentation-philosophy)). Report the removed-sentence list, the word count, and every statement whose only home was the page you cut.
9. **Gate it.** Set the page's state in `review.json` ([The review list, the gate and the Status page](#the-review-list-the-gate-and-the-status-page)). The owner's review publishes it.

## Judgment calls

**Where it goes**

| Situation | Answer |
|---|---|
| Another page repeats your page's fact. | Keep the fact on the owner page, and list the repeat in the report. |
| A sentence could be a principle or behavior. | Behavior when the component does it the same way in every app; a principle when it is a convention every app follows. |
| Phone behavior. | What the component does on a phone is Behavior, under Layout and sizing. Where every app places it on a phone is a principle. Breakpoint widths belong to Screen Sizes. |
| Guidance tied to one feature, such as a record's history. | No pattern page: one exists only for something every app has. Write it as a guideline on the page of the component it concerns, such as Item or Avatar. |
| An old Anatomy list was the only place that said what a part holds. | Put it in the Storybook legend, and in Principles or Composition if an agent needs it to build. |
| A component the page names has no file yet. | Link it anyway, to `components/<dir>.md`. `check-docs` warns until the file exists. |

**What to keep**

| Situation | Answer |
|---|---|
| An old rule states a value the component applies, such as `gap-5`. | Remove it. If the real mistake is "adding a margin", link the page that already says so. |
| An old rule's text, or its Do or Don't, repeats the heading. | Cut the repeat. Keep the scope, the case, and the consequence. |
| A prop, a slot name, or an alternate prop form. | If the prop's JSDoc says it, delete the statement. If not, list it in the report as needing JSDoc. |
| A class recipe with no component behind it, such as `-mx-3` on `Item` in a card. | Not on a shared page. List it for the page that builds the recipe. |
| A token choice for something the library has no component for. | Keep it in Composition, with the token's name and without its value. |
| The page has no real rule. | Leave out Rules. |

**How to say it**

| Situation | Answer |
|---|---|
| A size word where the owner has set a count. | Write the count as a number ("10"). Where no count is set, keep the size word and ask. |
| An Aperia convention, such as a record's form opening in a sheet. | Say it is Aperia's convention and give its reason, so it does not read as a law of the components. |
| A Foundations page of token values, such as Color. | Principles say what the color or elevation protects, with no token. Each token's role goes in the Options table, whose "Token" column drives the live swatches. |

## Where pages live

Five sections, the same in the folders of `pages/` and the Storybook sidebar:
- **Get Started**: `overview.md` and `get-started/` (For Designers, For Developers, Status). Their own layout. Storybook adds Changelog (`CHANGELOG.md`).
- **`foundations/`**: the rules across every screen, in Accessibility, Layout (App Shell, Page Layout, Screen Sizes), Visual (Color, Typography, Spacing and Sizes, Surfaces and Elevation, Motion, Icons), Content Design (Copy and Message Templates, the one source for UI copy, built on Aperia's UI Style Guide V4.3; Money and Numbers) and States (Loading, Saving and Feedback, Errors and Validation, Empty States, Disabled With a Reason).
- **`components/`**: one file per component, `<dir>.md`, with one home in Storybook under Components/<Group>. A pattern component (`pattern-components.json` maps each folder to its name and pattern page) has a file but no card in the Components index; its stories are "Pattern Components/<Name>", tagged `!dev`, shown on the pattern page's Code tab through `PatternCode`. `component-docs`, `check-docs`, `llms-txt` and `SkillDoc` read the map.
- **`patterns/`**: how components combine into the parts of a screen (Navigation, Content, Lists, Editing). A whole page, such as a list page, is an Example, not a pattern.
- **`examples/`**: one page, Titan and Sales Portal before and after aperia-ds5, built in `examples/` (`screens.stories.tsx`, `titan-screens.stories.tsx`). Its own form (How it looks and behaves, Before and after, Which patterns it uses, In code), which `check-docs` holds.

`site.ts` is the site map: every section, group and page in sidebar order, and each component's group, name and guide page (`pattern`). It reads each component's lead from its file. A new page needs its entry in `site.ts`, an `.mdx` in its section's folder (`get-started/`, `foundations/`, `components/`, `patterns/`, `example-pages/`) whose Meta title is `<Section>/<Group>/<the page's # title>`, and the sidebar order in `.storybook/preview.tsx`, which `node scripts/sidebar-order.mjs --write` writes (`npm run storybook` runs it first, and `check:docs` runs `--check`). A new component takes the steps in `docs/guidelines/workflow.md#adding-a-component`.

`SKILL.md` holds only what agents alone need: how to read the pages (the installed `llms.txt` first, then the pages a task needs, and the docs site with its version check only when the installed copy is missing), the spirit, what the app owns, how binding each section is, the order of work, the need → component table, the invariants, the screenshot review and the review checklist, each line linking the page that owns its rule. It never restates a page, a style or a value. It links each page by its hosted URL (`https://aperia-ds5.vercel.app/llms/<path>.md`, `SITE_URL` in `scripts/lib/site-map.mjs`); `check-docs` errors on a relative link and on a URL that reaches no page.

Every guidance page, and every component file with guidance, is listed in `converted-pages.json`; `check-docs` applies the writing checks to these as errors. `npm run check:docs` runs after changing a page, and `npm run test:docs` after changing `check-docs`. `node scripts/component-docs.mjs <dir>` writes a component file's Usage, Examples and Props below the marker; never edit below it.

## The review list, the gate and the Status page

The owner reviews every page. `docs/review.json` holds where each page stands: each entry has a `state`, a `date` (YYYY-MM-DD, the day the entry last changed) and a short plain-words `note`. A key is a page's file under `pages/` (`foundations/color.md`), or a Storybook page with no file by its sidebar title (`Get Started/Changelog`).

| State | Means | The deployed site shows |
|---|---|---|
| `reviewed` | The owner approved the page | The page in full, no label |
| `changed` | Approved, then edited | The page in full, no label; the local Storybook flags it for another look |
| `look-again` | The owner's feedback is applied, not yet approved | The page in full, marked Preview |
| `unreviewed` | Not reviewed yet (a page missing from the list counts as this) | The page in full, marked Preview |
| `no-guidance` | A component file with no guidance written yet | The page as it is, marked Preview |

- **Mark a page reviewed** by changing only its entry, such as `"components/button.md": { "state": "reviewed", "date": "2026-11-30", "note": "" }`. When a reviewed page is edited, set `changed` with a note saying what changed. When the owner gives feedback, apply it and set `look-again`.
- **A component with no guidance yet** has the state `no-guidance`. Its file holds only the title, the lead and `Preview: this component has no written guidance yet.` above the generated part; `check-docs` errors when the state and the line disagree. Giving it guidance means writing it to this template, removing the line, adding the file to `converted-pages.json`, and setting its state to `unreviewed`.
- **Preview** is a secondary `Badge` beside the title and the line "Preview: this guidance may change before it is final." under the lead (`preview.tsx`), on its index card too. `llms.txt` ends the entry with "Preview." ("Preview, usage only." for a no-guidance file), and `/llms/<path>.md` and `llms-full.txt` carry the line (`servedPage` in `scripts/lib/review.mjs`). The label shows on the dev server too.
- **The gate** (`scripts/lib/docs-gate.mjs`) keeps every state and note out of a production build; `npm run check:docs` and `npm run build:storybook` fail when the list, the pages and the build disagree (`scripts/lib/review.mjs`).
- **The Status page** (Get Started/Status) is dev-only and no page links it. Its words are in `pages/get-started/status.md`; everything else on it is generated (`status.tsx`), never typed by hand.
- **The owner's review is the gate,** not an agent's review or passing checks. Prepare pages in the owner's review order, a few ahead, and pilot one page of a new kind before a wave of them, so a mistake does not spread to pages the owner has not seen.
- **The owner's notes** (Waiting on you, In progress, Changed since you last looked) live in `docs/plans/status-notes.md`, never committed; a missing file is not an error. The lead updates it after each step: a numbered question for the owner answerable in a word or two, what is in progress, and anything that changed beyond the list's own notes.

# Docs page template

This is the format for every shared page and every component file of the design language
(`docs/design-language/pages/`). `docs/design-language/CLAUDE.md` says where each page lives and how Storybook
renders it.

Two pages show the format at its best. Read both before writing a page:
- `docs/design-language/pages/components/sidebar.md`, a component file with guidance.
- `docs/design-language/pages/foundations/page-layout.md`, a Foundations page.

## The test for every sentence

Keep a sentence only if all three hold:
- A designer, a developer, and an agent each need it to make an Aperia app recognizable or to avoid a real mistake.
- It is not a look the component renders. A height, padding, radius, color, hover, or focus look is not written
  down: an agent using `SidebarHeader` gets the band without knowing its height. Behavior is different. What a person
  can observe the component do, and needs to know to design with it, such as how it opens and closes, what scrolls,
  where focus goes, and what each state shows, is written in plain words under Behavior (section 1).
- It is not stated on another page. Link to the owner page in the sentence that needs it.

A choice between tokens for something the library has no component for stays, such as which shadow a menu takes. The
token's value never does. Values live in `styles/base.css`, and Storybook shows them live.

A statement both people and agents need lives once, in the shared page. The order of work, the checklists, and the
need → component table are for agents only and live in `SKILL.md`. Anatomy, live states, and token values are for
people only and live in Storybook.

## 1. The shared page format

```
# Title
Lead.

## When to use         optional, bullets, on a component that has similar ones
## When not to use     optional, bullets that each link the component that fits instead
## Principles          required, 3 to 6 bullets; on a component file optional, at most 6
## Behavior            optional, what the component itself does, under up to three ### headings
## The app decides     optional, bullets
## Options             optional, every variant and size, each shown live with its use
## Choosing a …        optional, one table per choice
## Rules               optional, one ### heading per rule
## Reference           optional, lookup tables under ### headings, after Rules
## Composition         required on a component file with guidance, optional elsewhere
```

A shared page holds nothing else. There is no How it looks and behaves, What is available, or In code. Anatomy
opens the Overview, right under the lead, and the live States sit under Behavior's "States and feedback", or close
Guidelines on a page with no Behavior. Both live in Storybook only (section 5), as do live examples and token values. The order is: lead, Anatomy, When to use, When not to use, Principles, Behavior, The
app decides, Options, Choosing a …, Rules, Reference, Composition.

`## Reference` (decided 2026-11-26) holds tables that people look up rather than choose from, such as Copy's element
wordings and message templates. It sits after Rules, shows on the Guidelines tab, and is as binding as Rules.

### How binding each section is

`SKILL.md` says it once, for agents, under "How binding each section is". Overview does not carry it:
- Principles and Rules make an app recognizably Aperia. Every app follows them.
- Behavior says what the library does, the same in every app.
- When to use and When not to use say where a component fits. A bullet of When not to use sends the reader to the
  component that fits.
- Options says what each option is for. A row of a "Choosing a …" table is a recommendation.
- The app decides belongs to the app.

No page repeats it. No section says "recommended" or "required" about itself, and no statement uses "should",
"might", "try to", or "consider".

### Lead

The lead is the text between the title and the first section.
- It says, in concise plain words, the subject's primary purpose and its value to people: what it helps them
  accomplish, before how it looks or how it is built, such as "A dialog brings a focused task into view without taking
  people away from the current page."
- It rules out no valid use. A definition that narrows the subject, such as "one short task", is left out, so no case
  further down the page contradicts it.
- It uses everyday words, never an abstract or technical term, such as "a modal interaction".
- Where the subject sits and what it looks like belong to Anatomy and Behavior, not to the lead.
- It is the one sentence on a page that states purpose. Every other sentence starts with the part of the interface
  (section 3, rule 19).
- It only describes its subject (decided 2026-11-26). It has no link, no "instead", no "use a …", no sentence that
  starts with "See" or "For …, use". Where another component fits goes in "When not to use".
- It is never a dump of props, values, ARIA, or behavior. `check-docs` warns past three sentences.
- It never opens with "The" for something not yet introduced.

A component's lead is also its Storybook description and its card in the Components index. It lives only in the
component's file, and `site.ts` reads it from there.

### When to use and When not to use

Add both to a component that has similar ones, on the Overview tab after Anatomy.
- **When to use** opens with the criteria: the conditions under which this component is the right choice, in two to
  four bullets or a short paragraph. Real cases follow as examples, after "such as". A case that fits the criteria
  only sometimes says when it does.
- **When not to use** gives one bullet per alternative. Each bullet states the difference that separates the
  alternative from this component, then links the component that fits, the first time it appears on the page, such as
  "For a consequence people must confirm before it happens, rather than a task they work through, use an Alert
  Dialog."
- A bullet that rests on an Aperia convention, not on what the components can do, says it is Aperia's convention and
  gives its reason.
- A bullet is a plain sentence or a short phrase. It states no count unless the owner set one (see the counts below).

```
## When to use
- People pick one value from a fixed list that they do not search, such as a stage or a reason.

## When not to use
- For more than 10 options, which people search rather than scan, use a [Combobox](combobox.md).
- For a yes or no, which is one state rather than a pick among options, use a [Checkbox](checkbox.md) or a
  [Switch](switch.md).
```

### Principles

Principles are what every Aperia app shares, so people recognize it. On a component file they are optional, and they
hold only what people see that the component does not render by itself; a component file with nothing of that kind has
none, and a page never pads them to reach three.
- Each bullet is something a person can see on the screen: where a thing sits, what it holds, what happens when it is
  selected, or what happens on a phone.
- A principle can name structure the component renders, such as "collapses to a rail of icons". It never names a
  look, such as a height, a color, a hover, or a timing.
- Bullets, not numbers. Nobody cites a principle.
- When the same fact could be a principle and a rule, it is a rule if breaking it is a real mistake, and it is stated
  once.
- Principles hold what every Aperia app does with the component to be recognizable: placement, order, and wording
  conventions. What the component does by itself is Behavior. No sentence fits both.

### Behavior

Behavior says what the component itself does, in plain words, so people can design with it. It is the same in every
app, because the library does it. It holds behavior a person can observe, never a look.
- Up to three `###` headings, in this order, each only when the component has something there:
  - **Layout and sizing**: where it sits, its widths and its maximum height, what scrolls, what changes on a phone, and
    how wide content behaves.
  - **Interaction**: how it opens and closes in each state, the keyboard, where focus goes as it opens and as it
    closes, and what a screen reader is told.
  - **States and feedback**: a table with the columns State, What people see, and What people can do, such as working,
    refused, and done.
- A simple component has a few lines of Behavior with no `###` headings, or no Behavior at all.
- Each statement is checked against the component before it is written, such as with a short browser probe.
- A named size or variant goes in Options, with its "Choosing a …". Behavior says what a size does, never which one to
  pick.

### The app decides

This is what each app chooses for itself: which items, which order among allowed orders, which optional parts, and
what to build from parts. Start each bullet with "Which" or "Whether", or name the thing, such as "The app's own items
in the account menu". A bullet may be a phrase. A bullet names a choice a reader could think the library makes. It never
says what the component holds or which items it lists. The section lists every real choice the app has, such as which
size fits its content, whether a description is needed, its labels, and its own validation.

### Options

Add it to a component that comes in variants or sizes. It shows every option before any section recommends one.
- One table per prop, under a `###` heading named for it, such as `### Variants` and `### Sizes`. Every value the prop
  takes has a row, from the strongest or the smallest.
- The first column is the value in backticks, as code writes it. The last column, "For", says in one line what the
  option is for, with a case: "The one action an area exists for, such as Save".
- A column between them may say what tells the options apart, such as a variant's emphasis or a size's height in
  pixels. A height is written here because people match a size to the controls beside it.
- Options recommends nothing. "Choosing a …" does, with the reason.
- Storybook adds each value's live look as the table's last column (section 5).

### Choosing a …

One section per choice, named for it: "Choosing a layout", "Choosing a variant", "Choosing a size". Two choices sit
one after the other, right after Options. Each is a table of rules with their reasons. A row states the rule as an
instruction, such as "Use `ghost` for an action on every row", never as a question. When rules could overlap, the
table runs in order and the first rule that fits decides. Add it only when a reader chooses among the subject's own options: its sizes, variants, kinds, layouts, layers,
places or templates. A choice between this subject and a different component or page is When to use and When not to
use.

When a count decides the choice, the row states the count as a number, such as "Up to 10 options". Only the owner sets a count. A page never invents one: list the open question in the report.

Counts the owner has set (2026-11-26):

| Count | Its page |
|---|---|
| More than 10 options: `Combobox` instead of `Select` | The Select file's "When not to use" |
| A list on a page shows its latest 10 items, then View All | Page Layout, Keep one scroll |

A count that is not a choice between options, such as how many items a list shows, goes in the text of the rule it
belongs to.

### Rules

```
### The rule, as an instruction

The text under the heading adds what the heading lacks: its scope, one case, and the consequence when a reader would
ask why.

- **Do:** One short instruction with a concrete case the text does not have.
- **Don't:** One short instruction with a concrete case the text does not have.
```

- The heading is the rule, written as an instruction that starts with a verb ("Keep one scroll"). The text never
  restates it.
- The text is instructions to the person who builds the app. A reason is what goes wrong, in its own sentence, and
  only when a reader would ask why ("A part that scrolls on its own catches the mouse wheel.").
- When a rule holds only in one case, the text names the case first ("When a list has more than 10 items, …").
- A rule's text is required. A rule with nothing to add under its heading has its one case there.
- Do and Don't are optional, always in text, and each adds a case. With a live pair in Storybook, they caption its two
  pictures.
- Keep only rules whose breaking is a real mistake. A page with no real rule has no Rules section.
- A rule has no number (decided 2026-11-28). Another page that needs it links the owner page and names the rule in
  words, such as "the long-text rule on [Screen Sizes](…)". `check-docs` errors on a numbered rule and on a citation by
  page and number.

### Composition

Composition says which components to use and how they combine: what goes inside what, what replaces what, and what to
build from parts when no packaged component covers the need.
- Name components in backticks. The first mention of a component from another file links to that file,
  `components/<dir>.md`, where `<dir>` is the component's folder under `components/ui/`. When several components share
  one file (`AppHeader`, `AppContent`, and `PageHeader` are all in `app-shell.md`), only the first one mentioned is
  linked. A part of the page's own component is not linked.
- Name a prop only when setting it is how a principle or a rule is followed, such as the sidebar's `inset` variant.
  List no other props, because the component's file has them all.
- Write no classes, except to choose a token for something the library has no component for, such as which shadow a
  menu takes. Name the token, never its value.

## 2. The component file

Each component has one file, `docs/design-language/pages/components/<dir>.md`.

```
# Title
Lead.

## Principles … ## Composition     only when the component has guidance (section 1)

<!-- Generated by scripts/component-docs.mjs … hash:… -->
Guidance: [Tables](../patterns/tables.md)     only when site.ts names a `pattern`
## Usage
## Examples
## Props
```

- **Above the marker**, by hand: the title, the lead, and the guidance in the shared format when the component has
  any.
- **Below the marker**, generated by `node scripts/component-docs.mjs <dir>` from the stories and prop types: Usage,
  Examples, and Props. Never edit it. `node scripts/component-docs.mjs --check` fails on a stale or hand-edited part.
- **The pattern link.** A component whose guidance is on a pattern page names that page in `site.ts` (`pattern`). The
  script writes "Guidance: [Page](…)" as the first line of the generated part. Storybook shows it as a small labeled
  link under the lead, apart from it. Never write it by hand. A pattern component with no `site.ts` entry, such as `MoneyInput`, has no such link,
  because the lead has no "See …" sentence.
- **What the code says.** What a prop does, a limit, or an alternate prop form goes in the prop's JSDoc, which reaches
  the Props table. A component file never has a Limitations section.
- **In Storybook.** A file with no guidance shows the title, the lead, then Usage, Examples, and Props, with no tabs.
  A file with guidance shows three tabs (section 5), and its Code tab holds Composition, then Usage, Examples, and
  Props.

## 3. Writing

These rules hold for every shared page and every component file. `scripts/check-docs.mjs` checks the ones a script can
see.

`check-docs` also holds the owner's corrections on every page, each as an error:
- A lead that says what its subject is, such as "A file drop is a zone", rather than what it does for people.
- A reader role, an app domain, a person's title, or coding agents on a page people read. Overview and Get Started name
  their two guides, and For Developers names agents.
- A condition every screen meets, such as "after sign-in".
- "The page" where the window is meant, such as "a dimmed page".
- A Do or a Don't for one named screen, such as "the Add Prospect form".
- Code in Behavior, a rule heading that is code, and code such as a prop set to a value under Rules.
- A bullet under The app decides that names what the component holds or lists, such as "Which items".
- A removed component or pattern page, named as a page or in code.
- A row of a "Choosing a …" table that is a question.
- A When not to use bullet that sends people to a component after "use a" without linking it.
- An Options table that mixes two options, such as a Sides table with a Size column, or a Sizes table with a Side
  column. An Options table covers one option: sizes go in their own Sizes table, or under Behavior, Layout and sizing.

1. Write plain full sentences. An anatomy part, a table cell, and a bullet under The app decides may be a short phrase
   that starts with the noun or with "Which" or "Whether".
2. Write a principle as a fact people can see on the screen, such as "The sidebar runs down the left edge of every
   screen."
3. A rule's heading is the rule, written as an instruction, such as "Keep one scroll". The text under the heading does
   not repeat it.
4. Write the text of a rule as instructions to the person who builds the app, such as "Put related records and people
   in the side column."
5. When a rule holds only in one case, name the case first, such as "When a list on a page has more than 10 items,
   show its latest 10."
6. Give a reason only when a reader would ask why. Write it as what goes wrong, in its own sentence, such as "A part
   that scrolls on its own catches the mouse wheel."
7. A Do and a Don't state the rule in general words that hold in any app, never one named screen. A short example
   comes last, after "such as". The live picture may show a concrete screen.
8. Write a number instead of a size word when the number decides what to build. Only the owner sets such a number.
9. Write one rule per sentence, in under 30 words.
10. Leave out "should", "might", "try to", "consider", "recommended", and "required". The section a statement sits in
    says how binding it is.
11. Give each thing one name on every page, from the shared part names (section 4). Use the widely known word, never a
    coined one. The people who use an app are "people".
12. Name what a word points at. Never "the rest", "the system", or an "it" that could mean two things. Introduce a
    thing before calling it "the".
13. A lead only describes its subject. It has no link, no "instead", no "use a …", and no sentence that starts with
    "See" or "For …, use". Where another component fits goes in "When not to use". It never lists props, values,
    ARIA, or behavior.
14. A component's Storybook description is its lead, so rule 13 holds for it too.
15. Use a colon only to introduce a list. Quoted text from the app keeps its own punctuation, such as "Sales Rep:
    Prospects".
16. Use no contractions, US spelling, and the serial comma.
17. Credit no other design system anywhere in repo text.
18. Give a rule no number. Cite it by linking its page and naming the rule in words.
19. Start with the actual part of the interface, not an abstract concept. Say what the part does or where it sits,
    then its relationship to its container, layer, group, or state. The lead is the one exception: it states the
    subject's purpose and its value to people (section 1, Lead).
20. Describe the interface in physical terms when they explain it accurately, such as "sits over", "lines up with",
    and "moves with".
21. Use an example to demonstrate the rule it sits under, never to introduce another principle.
22. Keep absolute words, such as "always", "never", and "every", for rules that truly have no exception. A rule with
    an exception names the exception and its condition in the same place.
23. Add no term when an ordinary word is already precise.
24. Do not simplify a sentence when that removes a technical distinction a reader needs.

## 4. Shared part names

One name for each part, on every page. The left column is the name to use. The right column lists words that pages use
today for the same part, which a converted page replaces.

| Name | What it is | Not |
|---|---|---|
| sidebar | The panel down the left edge of every screen, with the app's navigation | nav, side nav, left panel |
| rail | The collapsed sidebar, icons only | mini sidebar, icon bar |
| entry | One line of the sidebar's or the top bar's menu: a page, Search, or Notifications | item, nav item, link |
| top bar | The bar across the top of the shell, in the sidebar color | header, app bar |
| pane | A panel in main content that holds one view, such as a page | view, panel |
| pane header | The bar at the top of a pane that holds a page, with the breadcrumb | top bar, app header |
| breadcrumb | The links at the start of the pane header that show where a page sits. One link is a crumb. | trail, path |
| page column | The area under the pane header that scrolls and holds a page's sections | content area, main area |
| section | One part of a page in the page column, such as the page header, a row of tiles, or a card | block, region |
| page header | The first section of a page, with its title, facts, and actions | title bar, header |
| main column, side column | The two columns of a record's page | left and right column, sidebar |
| list toolbar | The bar above a list with its search, filters, Sort, and actions | filter bar, action bar |
| card | A titled box on the page, with a header, content, and a footer | panel, box, container |
| tile | A box in a row of tiles that shows one number | stat, KPI card |
| row | One line of a table, with its cells | entry, record |
| item | One thing in a list or a menu, such as a contact in a card, a history item, or a menu item | entry, row |
| account | The user's picture, name, and menu, at the foot of the sidebar or the end of the top bar | profile, user menu |
| sheet | The panel that slides in from the right, with a form | drawer, side panel |
| dialog | A window in the middle of the screen that asks for a decision or a short input | modal, popup |
| field | A label with its control and its messages | input, form row |
| control | The part of a field that people type in or pick from, such as an input, a select, or a switch | widget, input |
| divider | A line between rows or sections | separator, hairline, rule |
| border | The line around a card, a control, or a panel | outline, hairline, stroke |

## 5. The Storybook side

1. Add the page's path to `docs/design-language/converted-pages.json`. This is the only switch. `SkillDoc` and
   `check-docs` read it.
2. **Anatomy.** Give the drawing its own `legend`, written with `AnatomyPart` from `docs/design-language/anatomy.tsx`,
   in the examples file the `.mdx` imports. Key it `Anatomy` in `after`. `SkillDoc` shows it first on Overview, under an
   "Anatomy" heading. Each legend item is "**Name** (optional). What it is.", a short phrase. On a page with a component,
   the drawing and the examples show the real component. A wireframe is only for a page with no component, such as
   Page Layout, App Shell, and Screen Sizes (decided 2026-11-29). ESLint's `aperia/anatomy-real` holds both, and lists
   the wireframe files in `eslint.config.mjs`.
3. **States.** On a page with a Behavior heading "States and feedback", key the live `StateCards` or `StateTable` to
   that heading, so it shows under the table it pictures. On any other page, key it as `States`, and `SkillDoc` shows it
   last on Guidelines.
   **Options.** Key a `LiveOptions` (`blocks.tsx`) to each Options table's `###` heading, with one live element per
   value. `SkillDoc` draws each in the last column of its row, so the table is never copied. An example, a preview, or
   a thumbnail is never the first column of any table: people read the value and what it is for first.
4. **Rules beside their pairs.** On a converted page, `SkillDoc` lays each rule out as one row: the heading and text on
   the left, and its Do and Don't on the right, stacked, each with its half of the live pair. On a narrow screen, the
   row stacks. A pair keyed with `stack`, which is too wide for half the page, keeps the text above it and runs full
   width. Nothing in the `.md` changes for this.
5. **Live pairs follow the heading.** A pair is keyed by the rule's heading. When a heading is
   reworded, rekey its pair in the `.mdx` or the examples file. `check-docs` errors on a key the page has no heading
   for.
6. A live example keyed to a heading that is gone: rekey it to a surviving heading whose text it shows, or delete it
   and the code only it used. A pair on a removed rule is deleted with its code.

Tabs for a page with guidance:

| Tab | Holds |
|---|---|
| Overview | Anatomy (Storybook), When to use, When not to use, Principles, The app decides, Options, and Choosing a … |
| Guidelines | Behavior, with the live states under "States and feedback", then Rules, each beside its live pair, then Reference, then States (Storybook) on a page with no Behavior |
| Code | Composition, then a component's Usage, Examples, and Props |

## 6. How to write or change a page

1. Read the page's `.md`, its `.mdx`, and its examples file. Read the component's source and JSDoc, so you know what the
   component already does. Check each behavior you will describe in a browser before you write it.
2. For a rewrite, list every sentence of the old page. For each one, decide whether it is kept (where), moved to Storybook (where), or
   removed, with the reason: moved to another page (name it), a look the component renders (name it), or filler. Behavior
   the component does is moved to Behavior, not removed.
3. Write the `.md`, then the Storybook side. A new page adds its path to `converted-pages.json`.
4. Run `node scripts/check-docs.mjs <page>` until it reports 0 errors. Then run `npm run check:docs`,
   `npm run typecheck`, `npm run lint`, `node scripts/sidebar-order.mjs --check`, and, for a component,
   `node scripts/component-docs.mjs --check`.
5. Load the page at 1200 and 390 wide, in Light and Dark, click every tab, and confirm that it has no console errors
   and the legend count is right.
6. Report the removed-sentence list, the word count before and after, and every statement whose only home was the page
   you cut.

Targets: about 400 words for a component's guidance and about 600 for any other page. They are warnings, not limits.
Never cut a real rule to meet one.

## 7. Judgment calls

| Situation | Answer |
|---|---|
| A principle names something the component renders, such as "collapses to a rail". | Keep it when a person recognizes the app by it. The test on looks removes looks and values, not structure. Behavior the component does by itself goes in Behavior. |
| The same fact would be both a principle and a rule. | State it once, as a rule when breaking it is a real mistake. |
| An old rule's text restates its heading. | Cut the restatement. Keep the scope, the case, and the consequence. |
| An old rule states a value the component applies, such as `gap-5`. | Remove the rule. If the real mistake is "adding a margin", link the page that already says so. |
| An old Do or Don't repeats the rule's text. | Cut it, or replace it with a case the text does not have. |
| A rule's text says "see X for the exception". | Keep only the link: "See [Page Header](…) 1 for the one case where a page may skip it." |
| A size word where the owner has set a count. | Write the count as a number ("10"). Where no count is set, keep the size word and ask. |
| A prop, a slot name, or an alternate prop form. | Check that the prop's JSDoc says it. If it does, delete the statement. If it does not, list it in the report as needing JSDoc. Do not edit components. |
| A class recipe with no component behind it, such as `-mx-3` on `Item` in a card. | It is not a token choice, so it is not on the shared page. List it for the page that builds the recipe. |
| A token choice for something the library has no component for. | Keep it in Composition, with the token's name and without its value. |
| Another page repeats your page's fact. | Keep the fact on the owner page. Do not edit the other page. List the repeat in the report. |
| Phone behavior. | What the component does on a phone is Behavior, under Layout and sizing. Where every app places it on a phone is a principle. Breakpoint widths belong to Screen Sizes. |
| The page has no real rule. | Leave out Rules. |
| Guidance tied to one feature, such as a record's history or its people. | No pattern page: a pattern page exists only for something every app has. Write the guidance as a general guideline on the page of the component it concerns, such as Item or Avatar. |
| A Foundations page of token values, such as Color or Elevation. | Principles say which role each token plays. Ask the lead before converting a page whose tables drive live swatches, because `SkillDoc` reads the "Tokens", "In Light", and "In Dark" columns. |
| An old Anatomy list was the only place that said what a part holds. | Put the part in the Storybook legend. If an agent needs it to build, say it in Principles or Composition too. |
| A component the page names has no file yet. | Link it anyway, to `components/<dir>.md`. `check-docs` warns until `node scripts/component-docs.mjs <dir>` writes the file, and Storybook already opens the component's home. |
| Word target exceeded. | First cut repeats and looks. Keep every real rule and every behavior a person needs. Report the count. |
| A sentence could be a principle or behavior. | Behavior when the component does it the same way in every app; a principle when it is a convention every Aperia app follows. |
| An Aperia convention, such as a record's form opening in a sheet. | Say it is Aperia's convention and give its reason, so it does not read as a law of the components. |

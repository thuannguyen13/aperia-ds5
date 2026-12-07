# Writing

How the docs are written: the docs pages, `SKILL.md`, the changelog, story captions, legends and JSDoc. UI text inside an app follows the public [Copy](../design-language/pages/foundations/copy.md) page instead. How a page is laid out, its sections and what each holds, is in [`../design-language/page-template.md`](../design-language/page-template.md).

The other guidelines beside this file are [`principles.md`](principles.md), [`components.md`](components.md), [`public-api.md`](public-api.md) and [`figma.md`](figma.md).

## Six standards

1. **Write naturally.** Use everyday English, the way a designer who knows the system would explain it to a colleague. Give every verb a subject that can do it: spacing follows a grid; it does not place elements on one. Avoid stacks of nouns ("the sizes of elements", not "part sizes"). Read each sentence aloud, and rewrite what sounds unnatural.
2. **Lead with the point.** State the decision, instruction, or fact first, and the reason after it. A reason is what goes wrong, given only when a reader would ask why, such as "A part that scrolls on its own catches the mouse wheel." Start a sentence with the actual part of the interface, not an abstract concept.
3. **Be specific.** Name the actual element or behavior, and describe it in physical terms when they are accurate: "sits over", "lines up with", "moves with". Use a concrete example after "such as" to show the rule it sits under. Never write "the rest", "the system", or an "it" that could mean two things, and introduce a thing before calling it "the".
4. **Say each idea once.** One idea per sentence, and no restating it in other words, in the next sentence, or in the lead. Keep sentences short, but never drop a technical distinction the reader needs.
5. **Write for the reader's next decision.** Say what to choose, when, and why. Let the section show how binding a statement is, so leave out "should", "might", "try to", "consider", "recommended", and "required". Keep "always", "never", and "every" for rules with no exception, and when a statement has exceptions, scope it to what it covers and name them.
6. **Use one name for each thing.** Take the name from the shared part names (below), use the term designers and developers already share, and add no new term when an ordinary word is precise.

## House style

Aperia's own decisions. Each one marked with a check is enforced by `check-docs` (`npm run check:docs`). The checks for credits to another design system (`reference-credit`), contractions (`contraction`), "people" (`people-user`), old part names (`part`) and "edge" for a border (`edge-border`) also run on `README.md` and `SKILL.md`.

| Decision | Check |
|---|---|
| The people who use an app are "users", never "people". | `people-user` |
| Say "padding", not "inset"; "border", not "edge" for a box's outline; "border radius", not "corner" for its rounding. "Corner" and "edge" still name a position, such as an avatar's corner. | |
| No contractions; US spelling; the serial comma. | `contraction` |
| A colon only introduces a list. Quoted text from the app keeps its own punctuation, such as "Sales Rep: Prospects". | `colon` |
| No credit to another design system in the docs pages, `SKILL.md`, the README or the changelog. Research sources in decisions and guidelines are allowed. | `reference-credit` (the changelog by review) |
| No reader role, app domain, person's title, or coding agents on a page people read. Overview and Get Started name their two guides, and For Developers names agents. | `audience` |
| "The window", not "the page", for what a dialog or a sheet dims. | `window` |
| A rule has no number, and is cited by its page and its name in words. | `rules`, `citation` |
| A Do or a Don't names no single screen, such as "the Add Prospect form". | `named-screen` |
| No code in Behavior, no rule heading that is code, and no prop set to a value under Rules. | `code-place` |
| A table's first column shows a token alone, with no name beside it. | `label-token` |
| An Options table covers one option. | `options-table` |
| A size names the screen it holds on, on a page whose Behavior says the component changes with the screen. | `size-screen` |
| Typography shows sizes and weights only, never a color. | `typography-color` |
| No removed component or pattern page, named as a page or in code. | `removed` |
| A number, not a size word, when the number decides what to build. Only the owner sets one. | |
| Every size has its unit, such as "16px". | `bare-size` |
| UI copy in a page or an example follows [Copy](../design-language/pages/foundations/copy.md), built on Aperia's UI Style Guide V4.3. | |

## Markdown

Markdown is one line per paragraph, list item and table row, in a blockquote too; never break a sentence at a column. `npm run check:docs` fails on a broken line, and `node scripts/check-md-wrap.mjs --fix` joins them.

## What is an error and what is a warning

| Level | What it covers | In `check-docs` |
|---|---|---|
| Structure | One home per fact, the right section, links that resolve, claims true of the code, shared choices apart from the app's | Errors |
| House style | The table above | Errors, once every page is fixed; a new check starts as a warning |
| Editorial | Sentence length (over 30 words, `long`), page length (about 400 words for a component's guidance, 600 for any other page), repeated phrasing (`repeated`), a rule with no live example | Warnings, for judgment |

A 32-word sentence that explains a complex interaction accurately is better than two short ones that lose the distinction. Never cut a real rule to meet a length.

## Shared part names

One name for each part, on every page. The left column is the name to use; the right column lists words a converted page replaces.

| Name | What it is | Not |
|---|---|---|
| users | The people who use an app | people, customers |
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
| control | The part of a field that users type in or pick from, such as an input, a select, or a switch | widget, input |
| divider | A line between rows or sections | separator, hairline, rule |
| border | The line around a card, a control, or a panel | outline, hairline, stroke, edge |
| padding | The space between a container's border and its content | inset |
| border radius | The rounding of a box | corner |

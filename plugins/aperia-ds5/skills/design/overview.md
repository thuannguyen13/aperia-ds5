# Overview

Aperia's design language is the shared set of foundations, patterns, components, and examples that every Aperia screen
is built from.

## Who it is for

These pages are written for anyone who shapes an Aperia screen, including designers, product owners, product managers,
QA, and developers. Coding agents read the same pages, from the copy in the app's installed aperia-ds5, before they
build a screen.

## What is here

The pages are grouped in five sections.

| Section | What it covers | Pages |
|---|---|---|
| Get Started | How designers and developers start | [For Designers](get-started/for-designers.md) and [For Developers](get-started/for-developers.md) |
| Foundations | The rules across every screen, grouped as Layout, Visual, Content Design, and States | Such as [App Shell](foundations/app-shell.md), [Color](foundations/color.md), [Copy](foundations/copy.md), and [Loading](foundations/loading.md) |
| Components | One page for each component, grouped by what people do with it, with its guidance when it has any, its live examples with code, and its props | Such as [Button](components/button.md), [Card](components/card.md), and [Combobox](components/combobox.md) |
| Patterns | How components combine into the parts of a screen, grouped as Navigation, Content, Lists, and Editing | Such as [Global Search](patterns/global-search.md), [Filters](patterns/filters.md), and [Forms in Sheets](patterns/forms-in-sheets.md) |
| Examples | Screens of the Aperia apps before and after aperia-ds5 | [Titan and Sales Portal](examples/titan-and-sales-portal.md) |

Each section opens on an index of its pages, each with its lead. A pattern's own component, such as the list toolbar,
has no card in the Components index. Its examples and props are on its pattern's Code tab.

## How a page is laid out

A lead under the title says what the subject is and, where people often pick the wrong thing, what to use instead. The
sections below it come in one order, and a page has a section only when it has something to say there.

| Section | What it holds |
|---|---|
| Principles | What every Aperia app shares, written as what people see on the screen |
| The app decides | What each app chooses for itself, such as which pages its sidebar lists |
| Options | Every variant and size of a component, shown live, with what each is for |
| Choosing a … | Which option fits which case, such as Select or Combobox |
| Rules | The mistakes to avoid, each with a number, a reason when people would ask why, and often a Do and a Don't |
| Reference | Tables to look things up in, such as the words of each message |
| Composition | Which components to use and how they combine, for developers and coding agents |

Each section binds an app in its own way:

- Principles and Rules make an app recognizably Aperia. Every app follows them.
- A row of a "Choosing a …" table is a recommendation.
- The app decides belongs to the app.
- Reference is as binding as Rules.

A rule is cited by its page and its number, such as Sort 3. A rule's number never changes, and a removed rule's number
is not used again.

In Storybook, a page shows its sections in three tabs. Overview holds the Anatomy, a live drawing with a numbered marker
on each part, then Principles, The app decides, and Choosing a …. Guidelines holds each rule beside its live
Do and Don't, then Reference and the live States. Code holds Composition, and on a component's page its usage, examples with
code, and props. A component's page with no guidance shows its lead, usage, examples, and props without tabs.

The Examples page shows the screens themselves, then the common mistakes beside the fixed screens, then the patterns
the screens are built from.

## One source of truth

Each value and each rule is defined in one place.

- Values such as colors, corners, shadows, and timings are set once in the library. Storybook shows these values live
  from the library.
- Each rule is written on one page. Storybook shows that page, and coding agents read the same page.
- A component's usage, examples, and props are generated from its code.
- The Figma library, Aperia Shadcn Library (Enhanced), has the same components, linked to the code.

## Proposing a change

Raise a change as an issue in the [aperia-ds5 repository](https://github.com/thuannguyen13/aperia-ds5/issues), the
shared library, not in one app, so every app gets the fix. A good request names the page and the rule, gives a Do and
a Don't, and states any exception with its condition.

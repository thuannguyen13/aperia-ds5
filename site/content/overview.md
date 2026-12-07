# Overview

Aperia's design language is the shared set of foundations, components, patterns, and examples that every Aperia app is built from.

## Who it is for

These pages are for anyone who works on an Aperia app. Every Aperia app builds its screens with aperia-ds5, the component library these pages describe.

## How to read the pages

Read Foundations first, then Components, then Patterns, because each section builds on the one before it.

A page marked Preview has guidance that may still change. It leaves Preview when the design system's owner has reviewed it.

| Section | What it covers | Pages |
|---|---|---|
| Get Started | How designers and developers start | [For Designers](get-started/for-designers.md) and [For Developers](get-started/for-developers.md) |
| Foundations | The rules across every screen, grouped as Layout, Visual, Content Design, and States | Such as [App Shell](foundations/app-shell.md), [Color](foundations/color.md), [Copy](foundations/copy.md), and [Loading](foundations/loading.md) |
| Components | One page for each component, grouped by what users do with it | Such as [Button](components/button.md), [Card](components/card.md), and [Combobox](components/combobox.md) |
| Patterns | How components combine into the parts of a screen, grouped as Navigation, Content, Lists, and Editing | Such as [Global Search](patterns/global-search.md), [Filters](patterns/filters.md), and [Forms in Sheets](patterns/forms-in-sheets.md) |
| Examples | Screens of two Aperia apps before and after aperia-ds5 | [Titan and Sales Portal](examples/titan-and-sales-portal.md) |

A pattern's own component, such as the list toolbar, is not in the Components index. Its examples and props are on its pattern's Code tab.

## When no rule covers a case

When no page has a rule for what is being built, work it out in this order:

1. Name what it does, not what it is, such as "a control that changes how one card shows its content". Then look for the rule for that kind of thing. [Choosing a place](foundations/app-shell.md#choosing-a-place) on App Shell says where most things go.
2. Follow the closest case the pages show. A switch in a card's title row follows the same rule as an action in that row.
3. Keep the Principles of the nearest page. They hold where its rules do not match.
4. When two answers fit, take the plainer one. Use the component as it ships, in the place users already look, with no new look.
5. Name the page the choice came from in the app's change, and propose the missing rule as below, so the next team does not have to guess.

## Proposing a change

Raise a change as an issue in the [aperia-ds5 repository](https://github.com/thuannguyen13/aperia-ds5/issues), the shared library, not in one app, so every app gets the fix. A good request names the page and the rule, gives a Do and a Don't, and states any exception with its condition.

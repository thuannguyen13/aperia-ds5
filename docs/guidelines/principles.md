# Principles

The principles every piece of work on aperia-ds5 is weighed against: its purpose, its guards, and how a principle may change. It is the owner's and the agents' guideline for adding, changing and reviewing anything in the library, and is not published. The public pages distill it into guidance written for their readers, never by copying it. Dated decisions are in [`../decisions.md`](../decisions.md).

The other guidelines beside this file are [`components.md`](components.md), [`public-api.md`](public-api.md), [`writing.md`](writing.md) and [`figma.md`](figma.md).

## Purpose

The library is a toolkit, not a fence. It gives app builders speed, convenience and consistency, and never stops them from building what a case needs: a hammer is made for nails, and still opens a wall or cracks a shell. App users get patterns that feel the same everywhere and still fit each scenario.

- **Prebuilt, not required.** Every pattern ships ready to use, and its parts stay available, so an app that needs its own piece, such as its own filter, builds it from the parts and the guidance.
- **Guidance over prevention.** The docs say how a piece should behave, so a piece an app builds still feels like the rest.
- **A guard stops only what breaks.** A runtime error or a lint error is for a result that is broken: a bug, a lost accessibility, two settings that contradict. A different choice an app makes on purpose gets guidance, not a block.
- **The look is the exception.** A control's size, a Radix part used in place of the library's component, a native date input, and a deprecated import are app lint errors on purpose, though the result still works. They keep every app looking the same and moving off what is going away, which is what the library is for. The parts and the layout stay open; only the look of a control is held. (Owner, 2026-12-04, after weighing them as warnings.)

Every principle in this folder serves this purpose; one that only restricts is replaced (see Changing a guideline).

## Rules hold

- **A Foundations rule wins over a component.** When a component or a page contradicts a Foundations rule, the component or the page changes, even when the exception looks harmless or is shadcn's default. Field's label once turned red in error, against Color's one job per color, and the label became neutral rather than Color gaining "except labels in error". A carve-out that seems truly needed is written into the rule as general reasoning, never as a one-line exception, because each exception invites the next. (Owner, 2026-12-02.)
- **A decision covers what it names.** A decision about one component, such as the sidebar's 32px header button, is not a library-wide rule, and a correction applies to the case corrected. Similar cases are listed as a question for the owner, never rewritten in the same change.
- **A rule lives once.** A foundational rule, such as which fill a part takes, lives in full on its Foundations page; other pages link it and never carry a partial version.
- **The library gives tools, not business rules.** When a choice depends on an app's domain, such as whether a negative amount is red, the library sets the standard and offers the tool, and the choice goes under The app decides.

## Changing a guideline

These guidelines and their principles can change, and a principle can be replaced, but only by one that gives better guidance. A replacement shows what the old rule got wrong, with a real case or research. It covers every case the old rule did, and it is as easy to apply. Being conservative keeps the library steady, and a better rule gives it a better foundation, so neither "it has always been this way" nor "it is new" is a reason on its own. A replacement lands with its dated entry in [`../decisions.md`](../decisions.md).

## Sources

The research behind this, 2026-12-03:
- React on `Children` and `cloneElement`: https://react.dev/reference/react/Children, https://react.dev/reference/react/cloneElement
- Primer's ADRs on children as API, deprecating props, and parts beside props: https://github.com/primer/react/tree/main/contributor-docs/adrs (004, 019, 024, 026)
- Chakra UI v3's move to compound components: https://chakra-ui.com/blog/announcing-v3
- MUI's slots and their limits: https://mui.com/material-ui/customization/overriding-component-structure/
- React Aria's context-based slots: https://react-aria.adobe.com/customization
- Atlassian's navigation system, replacing page layout: https://atlassian.design/components/navigation-system/migration-guide
- Shopify's Page and IndexFilters after Polaris React: https://shopify.dev/docs/apps/build/app-home/migrate-from-polaris-react/page
- Shopify's save bar, a guard on the form: https://shopify.dev/docs/api/app-home/latest/app-bridge-web-components/save-bar

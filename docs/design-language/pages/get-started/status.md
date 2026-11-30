# Status

Status shows in one place where the docs and the library stand, so anyone can see which pages are ready to follow and
which still wait for review.

## At a glance

The counts come from the review list and from the code, so every build of the docs shows them current.

## Documentation

Every page has a review state, which the owner sets in one list. The deployed site shows every page in full. A page that
is not reviewed carries a Preview badge by its title and a line under its lead. The states and this page show only in
the local Storybook.

## Components

Each component of the library appears with its stories, its guidance and that guidance's review state, its behavior
tests, and its link to Figma. A component that apps do not import, such as a part that other components use inside, is
marked as internal.

## Code Connect

Code Connect links each Figma component to the code that builds it, so Dev Mode shows that code beside the design. Each
Figma component maps to one template, `<kebab-name>.figma.ts`, beside its code component in `components/ui/<name>/`.

### Publish Code Connect

A real publish waits for the owner's approval, after a dry run. Run these commands from `aperia-ds5`.

```bash
npm run cc:publish -- --dry-run   # list what would publish, upload nothing
npm run cc:publish                # publish all component templates to Figma Dev Mode
npm run publish:icons             # publish the icon templates
npm run cc:audit                  # print a check of every template's Figma property names, to run in the Figma file
```

## Removed

Each component and page that left the library and the docs in 0.4.0 appears with what to use instead. The list comes
from the release notes of 0.4.0.

## Glossary

| Term | What it means |
|---|---|
| Review state | Where a page stands with the owner. Reviewed and Changed since review show with no label. Look again, Not reviewed, and No guidance yet are marked Preview. |
| Preview | The label on a page the owner has not reviewed yet. The deployed site shows the page in full, with a Preview badge by its title and a line under its lead. |
| Lint | A program that reads the code before it runs and stops a known mistake, such as importing a component that was removed. `npm run lint` runs it. |
| The docs check | A program that reads every page and stops one that breaks the page template, such as a numbered rule. `npm run check:docs` runs it. |
| Behavior test | A browser test that opens a component's stories and checks one sentence of its Behavior, such as "The list opens just under the select". `npm run test:behavior` runs them. |
| Accessibility scan | A browser test that checks every story against the common accessibility rules, such as contrast and labels. `npm run test:a11y` runs it. |
| Pre-push hook | The checks that run on a computer before a change goes to GitHub: lint, the type check, the docs check, and the behavior tests. A change that fails one is not sent. |
| Code Connect | Figma's link between a Figma component and its code, so Dev Mode shows the code of a selected component. |
| `llms.txt` | The index of every page, as plain text on the docs site, which AI coding tools read before they build a screen. It marks each page that is not reviewed with "Preview." |
| The skill | The instructions that AI coding tools, such as Claude Code, follow when they build or review a screen with aperia-ds5. They send the tools to the pages on the docs site. |

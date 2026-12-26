// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook"
import betterTailwind from "eslint-plugin-better-tailwindcss"
import jsxA11y from "eslint-plugin-jsx-a11y"
import reactHooks from "eslint-plugin-react-hooks"

import { defineConfig } from "eslint/config"
import tseslint from "typescript-eslint"

import aperia from "./eslint-rules/index.mjs"

// The test-only stories (tests/behavior/stories) are stories like any other, so they get the same rules.
const UI = ["components/**/*.{ts,tsx}", "site/**/*.{ts,tsx}", "tests/**/*.stories.tsx"]

export default defineConfig([
  ...tseslint.configs.recommended,
  {
    // Scratch and build output, never linted: a teammate's copy of the repo in .claude/worktrees once broke lint here.
    ignores: ["dist/**", "node_modules/**", "storybook-static/**", ".team/**", ".claude/**", "test-results/**"],
  },
  ...storybook.configs["flat/recommended"],

  // React hooks: the two classic rules only. v7's "recommended" adds React Compiler checks (immutability, refs,
  // set-state-in-effect, purity...); this library does not use the Compiler, and what they flag on today's code are
  // deliberate patterns (callback refs that write `ref.current`, a `mounted` flag set in a layout effect).
  {
    files: UI,
    plugins: { "react-hooks": reactHooks },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "error",
    },
  },
  // A story's `render: () => { useState() }` is a component under another name, so the rule cannot tell it is one.
  {
    files: ["**/*.stories.tsx"],
    rules: { "react-hooks/rules-of-hooks": "off", "react-hooks/exhaustive-deps": "off" },
  },

  // Accessibility, tuned for Radix and shadcn shapes.
  { files: UI, ...jsxA11y.flatConfigs.recommended },
  {
    files: UI,
    rules: {
      // Parts spread their content in (`<a {...props} />`, `<h1 {...props} />`), which the rule cannot see.
      "jsx-a11y/anchor-has-content": "off",
      "jsx-a11y/heading-has-content": "off",
      // Our own parts (`<Input autoFocus />`, `<Foo role="..." />`) are checked where they render a DOM element.
      "jsx-a11y/no-autofocus": ["error", { ignoreNonDOM: true }],
      "jsx-a11y/aria-role": ["error", { ignoreNonDOM: true }],
      // A scrollable region takes focus so a keyboard can scroll it.
      "jsx-a11y/no-noninteractive-tabindex": ["error", { roles: ["tabpanel", "region"], tags: [] }],
      // `list-style: none` drops the list role in Safari, so `<ol role="list">` is deliberate.
      "jsx-a11y/no-redundant-roles": ["error", { ul: ["list"], ol: ["list"] }],
    },
  },
  // Demo code (stories and the docs' examples): `href="#"` stands in for an app's link, and its findings are listed
  // for the fix pass, not blocking.
  {
    files: ["**/*.stories.tsx", "site/**/*.{ts,tsx}"],
    rules: {
      "jsx-a11y/anchor-is-valid": "off",
      "jsx-a11y/img-redundant-alt": "warn",
      "jsx-a11y/label-has-associated-control": "warn",
    },
  },

  // Tailwind classes that nothing defines (the `shimmer` bug). The entry point is the one Storybook builds with:
  // Tailwind, tw-animate-css and styles/base.css, so `surface`, `control` and the custom variants are known.
  {
    files: UI,
    ignores: ["**/*.figma.ts"],
    plugins: { "better-tailwindcss": betterTailwind },
    settings: { "better-tailwindcss": { entryPoint: ".storybook/preview.css" } },
    rules: {
      "better-tailwindcss/no-unknown-classes": [
        "warn",
        {
          ignore: [
            // Marker classes: they style nothing, so no utility exists for them.
            "^dark$", // the `.dark` theme class, named in docs examples that force a theme
            "^toaster$", // sonner's own marker on its root
            "^cn-input-otp$", // shadcn style-layer markers, kept so a refresh from shadcn diffs cleanly
            "^cn-toast$",
            "^skip-toc$", // docs: left out of the page's table of contents (.storybook/preview.css)
            "^dl-page$", // docs: the design-language page wrapper (.storybook/preview.css)
            "^sb-unstyled$", // Storybook's opt-out from its own docs styling
            // An app's status color, written out in the docs' examples as the app's own class.
            "^bg-status-(red|amber|green|blue|gray)(-foreground)?$",
          ],
        },
      ],
    },
  },

  // Local rules that need no type information, on every UI file: a split at the page column's step, `required` rather
  // than a guard on a Toggle Group, and a radio or checkbox in its Field row. Apps get the same three through
  // eslint-app/.
  {
    files: UI,
    plugins: { aperia },
    rules: {
      "aperia/split-container-step": "error",
      "aperia/toggle-group-required": "error",
      "aperia/part-order": "error",
      "aperia/record-event-labels": "error",
      "aperia/control-in-field": "error",
      // A control's name in Title Case, as the Copy page sets it.
      "aperia/name-title-case": "error",
    },
  },
  // The Components index's thumbnails are sketches of each component, not controls users answer.
  {
    files: ["site/src/component-thumbs.tsx"],
    rules: { "aperia/control-in-field": "off" },
  },

  // A list's pager is the footer of the card that holds the list (owner, 2026-11-30). ListPager's own file, stories
  // and test stories show it alone; DataTablePagination wraps it in its CardFooter itself.
  {
    files: UI,
    ignores: ["components/ui/list-pager/**", "tests/behavior/stories/list-pager.stories.tsx"],
    plugins: { aperia },
    rules: { "aperia/list-pager-in-card-footer": "error" },
  },

  // A table row no longer opens on click (0.4.0): stories, examples and recipes link the record's name with
  // `RecordLink`. The deprecated helpers stay only for apps on 0.3.x, so nothing in the repo uses them.
  {
    files: UI,
    ignores: ["components/ui/app-shell/index.ts", "components/ui/app-shell/open-record.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "aperia-ds5",
              importNames: ["opensOnClick", "openable"],
              message: "Deprecated: a row no longer opens on click. Put the record's name in a `RecordLink` (`href` for its page, `onClick` for a sheet).",
            },
          ],
          patterns: [
            {
              group: ["**/open-record"],
              message: "Deprecated: a row no longer opens on click. Put the record's name in a `RecordLink` (`href` for its page, `onClick` for a sheet).",
            },
          ],
        },
      ],
    },
  },

  // A control drawn by hand, or a library control resized by className (owner, 2026-11-30: the filter editor's
  // hand-built "is / is not" buttons had the wrong label size). The scope is what draws product UI: the components,
  // the docs' examples and recipes, and every story; the docs site's own chrome (site/src/*.tsx) is not.
  // Each file below renders the raw element as the component itself, so it is allowed by path:
  // - input.tsx, textarea.tsx: `Input` and `Textarea` are the `<input>` and `<textarea>`;
  // - select.tsx: shadcn's `SelectTrigger` is the `<button>` inside Radix's trigger;
  // - record-link.tsx: `RecordLink` is the link-styled `<a>` or `<button>`.
  // Any other raw element with a real reason disables the rule on its line and says why.
  {
    files: [
      "components/**/*.tsx",
      "site/src/examples/**/*.tsx",
      "site/src/recipes/**/*.tsx",
      "site/**/*.stories.tsx",
      "tests/**/*.stories.tsx",
    ],
    ignores: [
      "components/ui/input/input.tsx",
      "components/ui/textarea/textarea.tsx",
      "components/ui/select/select.tsx",
      "components/ui/table/record-link.tsx",
    ],
    plugins: { aperia },
    rules: {
      "aperia/no-hand-built-control": "error",
      "aperia/no-size-override": "error",
      // Buttons use the default size; the small ones are for a dense row (owner, 2026-11-30).
      "aperia/button-size-in-context": "error",
    },
  },
  // The App Shell story draws the top bar's Notifications button by hand: 40 on a touch screen, with a 16px count on
  // its corner, sizes Button and Badge do not have yet. Its code shows on the App Shell page, so a line comment that
  // apps would copy is no place for the reason. Remove this once the library ships that button.
  {
    files: ["components/ui/app-shell/app-shell.stories.tsx"],
    rules: { "aperia/no-hand-built-control": "off", "aperia/no-size-override": "off" },
  },

  // The docs' pictures draw the real component, except on a page with no component at all, which draws a wireframe.
  // The wireframes are listed here, once, each with its reason.
  {
    files: ["site/src/examples/**/*.tsx"],
    plugins: { aperia },
    rules: {
      "aperia/anatomy-real": [
        "error",
        {
          wireframes: {
            "app-shell-anatomy.tsx": { reason: "App Shell's zones are a layout, not a component" },
            "app-shell-split.tsx": { reason: "App Shell's split view is a layout of panes, not a component" },
            "page-layout-anatomy.tsx": { reason: "Page Layout's regions and grid are a layout, not a component" },
            "screen-sizes-anatomy.tsx": { reason: "Screen Sizes shows where the regions go at each width, not a component" },
            "screen-sizes.example.tsx": { reason: "Screen Sizes' size drawings show a window's width, not a component" },
          },
        },
      ],
    },
  },

  // Local rules, library code only.
  {
    files: ["components/**/*.{ts,tsx}"],
    ignores: ["**/*.stories.tsx", "**/*.figma.ts"],
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname } },
    plugins: { aperia },
    rules: {
      "aperia/prop-not-forwarded": "warn",
      "aperia/motion-reduce": "warn",
      "aperia/no-children-api": "error",
      "aperia/no-raw-color": "error",
      "aperia/no-dark-disabled-look": "error",
    },
  },
  // A helper's name says what it does (owner, 2026-12-26: `ago` became `formatRelativeTime`). One word cannot, so a new
  // one-word export fails. The names listed are the ones public-api.md keeps, since renaming them breaks apps.
  {
    files: ["lib/**/*.{ts,tsx}", "hooks/**/*.{ts,tsx}", "components/**/*.{ts,tsx}"],
    ignores: ["**/*.figma.ts", "**/*.stories.tsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        ...["FunctionDeclaration[id", "VariableDeclaration > VariableDeclarator[id", "ExportSpecifier[exported"].map((name) => ({
          selector: `ExportNamedDeclaration > ${name}.name=/^(?!(?:ago|cn|initials|listed|matches|money|openable|percent|plural|toast|today)$)[a-z]+$/]`,
          message:
            "Name an exported helper for what it does, a verb and its object, such as `formatRelativeTime`, not one word such as `ago` (docs/guidelines/public-api.md, Names).",
        })),
      ],
    },
  },
  // Behavior tests open a component's story by name, never by an address that holds its group.
  {
    files: ["tests/**/*.ts"],
    plugins: { aperia },
    rules: { "aperia/component-story-by-name": "error" },
  },
])

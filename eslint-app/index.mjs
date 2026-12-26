// Lint rules for an app that uses aperia-ds5, as an ESLint flat config.
//
//   // eslint.config.mjs
//   import aperia from "aperia-ds5/eslint"
//   export default [...yourConfigs, ...aperia]
//
// The app installs nothing more: the rules are core ESLint and aperia-ds5's own rules that apps need (the ones imported
// below and registered in the `aperia-ds5` plugin), which ship with the package from eslint-rules/. Each one catches an
// import or a form that bypasses what aperia-ds5 already ships, so the apps stay one design. Only rules with no valid use
// in an app are here.

import buttonSizeInContext from "../eslint-rules/button-size-in-context.mjs"
import controlInField from "../eslint-rules/control-in-field.mjs"
import noSizeOverride from "../eslint-rules/no-size-override.mjs"
import splitContainerStep from "../eslint-rules/split-container-step.mjs"
import toggleGroupRequired from "../eslint-rules/toggle-group-required.mjs"
import partOrder from "../eslint-rules/part-order.mjs"
import loneToolbarActions from "../eslint-rules/lone-toolbar-actions.mjs"
import recordEventLabels from "../eslint-rules/record-event-labels.mjs"
import typeScale from "../eslint-rules/type-scale.mjs"

const aperia = {
  meta: { name: "aperia-ds5" },
  rules: {
    "button-size-in-context": buttonSizeInContext,
    "control-in-field": controlInField,
    "no-size-override": noSizeOverride,
    "split-container-step": splitContainerStep,
    "toggle-group-required": toggleGroupRequired,
    "part-order": partOrder,
    "lone-toolbar-actions": loneToolbarActions,
    "record-event-labels": recordEventLabels,
    "type-scale": typeScale,
  },
}

const USE = (name, instead) => ({ name, message: instead })

const restrictedImports = [
  USE("sonner", 'Import `toast` and `Toaster` from "aperia-ds5". The library styles and stacks them (`toastNotification` for a titled toast).'),
  USE("recharts", 'Import charts from "aperia-ds5/chart". It re-exports all of recharts beside the DS5 chart parts, and one copy of recharts must be shared.'),
  USE("@tanstack/react-table", 'Import from "aperia-ds5/data-table". It re-exports all of TanStack Table beside `DataTable`, and one copy must be shared.'),
  USE("radix-ui", 'Use the aperia-ds5 component (`Dialog`, `Popover`, `Tabs`...). A direct Radix part has none of the library\'s look or fixes.'),
]

// Exports that aperia-ds5 removed, each with what replaces it (CHANGELOG, 0.4.0), so an app that still imports one is
// told the replacement rather than only that the import is missing.
const REMOVED = [
  [["RelativeTime"], 'Use `formatRelativeTime()` from "aperia-ds5/format" in the app\'s own markup.'],
  [["AppAccount", "AppAccountProps", "AppUser"], "Build the account row from the `Sidebar` parts (`SidebarMenuButton size=\"lg\"`, `Avatar`, `DropdownMenu`): the Sidebar page shows the recipe."],
  [["AspectRatio"], "Use Tailwind's `aspect-*` class on the picture or its box, such as `aspect-video`."],
  [
    ["Carousel", "CarouselContent", "CarouselItem", "CarouselPrevious", "CarouselNext", "useCarousel", "CarouselApi"],
    'Use a row in a `ScrollArea` that scrolls sideways (`<ScrollBar orientation="horizontal" />`).',
  ],
  [
    ["ContextMenu", "ContextMenuTrigger", "ContextMenuContent", "ContextMenuItem", "ContextMenuCheckboxItem", "ContextMenuRadioItem", "ContextMenuLabel", "ContextMenuSeparator", "ContextMenuShortcut", "ContextMenuGroup", "ContextMenuPortal", "ContextMenuSub", "ContextMenuSubContent", "ContextMenuSubTrigger", "ContextMenuRadioGroup"],
    "Use a `DropdownMenu` on the row's or the record's More Actions button.",
  ],
  [["DirectionProvider", "useDirection"], "Leave it out: every Aperia app runs left to right."],
  [
    ["Drawer", "DrawerNestedRoot", "DrawerPortal", "DrawerOverlay", "DrawerTrigger", "DrawerClose", "DrawerContent", "DrawerHeader", "DrawerFooter", "DrawerTitle", "DrawerDescription"],
    'Use a `Sheet` (`side="bottom"` for a panel from the bottom edge).',
  ],
  [
    ["Menubar", "MenubarPortal", "MenubarMenu", "MenubarTrigger", "MenubarContent", "MenubarGroup", "MenubarSeparator", "MenubarLabel", "MenubarItem", "MenubarShortcut", "MenubarCheckboxItem", "MenubarRadioGroup", "MenubarRadioItem", "MenubarSub", "MenubarSubTrigger", "MenubarSubContent"],
    "Use a `DropdownMenu` for each menu, on a `Button`.",
  ],
  [
    ["NavigationMenu", "NavigationMenuList", "NavigationMenuItem", "NavigationMenuContent", "NavigationMenuTrigger", "NavigationMenuLink", "NavigationMenuIndicator", "NavigationMenuViewport", "navigationMenuTriggerStyle"],
    "Use the app's `Sidebar`, or its own links in `TopBarContent` for a top bar alone.",
  ],
  [["NativeSelect", "NativeSelectOption", "NativeSelectOptGroup"], "Use a `Select` in a `Field`."],
  [
    ["ResizablePanelGroup", "ResizablePanel", "ResizableHandle"],
    "Use several `AppPane`s side by side in `AppMain` (a split view).",
  ],
].map(([importNames, instead]) => ({ name: "aperia-ds5", importNames, message: `It was removed from aperia-ds5. ${instead}` }))

// Exports that aperia-ds5 deprecated: they still work, and each message says what replaces it.
const DEPRECATED = [
  [
    ["AppHeader"],
    "Use `AppPaneHeader`, the bar of one pane, with the app's breadcrumb from the `Breadcrumb` parts in its `AppPaneHeaderContent`, beside `AppPaneContent` in `AppPane`.",
  ],
  [["PageCrumb"], "Put the page's name in the app's breadcrumb, a `BreadcrumbPage` in `AppPaneHeader`."],
  [
    ["FormSheet"],
    "Use `Sheet` with `SheetContent`, a `SheetHeader` holding the `SheetTitle`, and the `SheetForm`: the `SheetForm` waits for the save and asks about unsaved changes in any sheet.",
  ],
  [["AppContent"], "Use `AppPaneContent`, the same part renamed: it is one pane's page column, and a split view has several."],
  [
    ["opensOnClick", "openable"],
    "A table row no longer opens on click: a record opens from its name. Put the name in a `RecordLink` (`href` for its page, `onClick` for a sheet) and leave the row's props off.",
  ],
  [["ago"], "Use `formatRelativeTime`, the same function renamed.", "aperia-ds5/format"],
  [["money"], "Use `formatCurrency`, the same function renamed.", "aperia-ds5/format"],
  [["today"], "Use `getToday`, the same function renamed.", "aperia-ds5/format"],
  [["percent"], "Use `formatPercent`, the same function renamed.", "aperia-ds5/format"],
  [["initials"], "Use `getInitials`, the same function renamed.", "aperia-ds5/format"],
  [["plural"], "Use `formatCount`, the same function renamed.", "aperia-ds5/format"],
  [["listed"], "Use `formatList`, the same function renamed.", "aperia-ds5/format"],
  [["matches"], "Use `matchesSearch`, the same function renamed."],
].map(([importNames, instead, from = "aperia-ds5"]) => ({ name: from, importNames, message: `It is deprecated in aperia-ds5. ${instead}` }))

// The options of `no-restricted-imports` and `no-restricted-syntax`, for an app that sets its own: ESLint's flat config
// replaces a rule's options in each block that sets the rule rather than merging them, so an app's own block would
// silently drop these. Spread them into it, such as `"no-restricted-syntax": ["error", ...ds5Syntax, ...theApp's]`.
export const ds5Imports = {
  paths: [...restrictedImports, ...REMOVED, ...DEPRECATED],
  patterns: [
    {
      group: ["@radix-ui/*"],
      message: "Use the aperia-ds5 component (`Dialog`, `Popover`, `Tabs`...). A direct Radix part has none of the library's look or fixes.",
    },
  ],
}

export const ds5Syntax = [
  {
    selector:
      "JSXOpeningElement[name.name=/^(input|Input)$/] > JSXAttribute[name.name='type'][value.value='date']",
    message:
      'Use `DatePicker` from "aperia-ds5" (single day or range, YYYY-MM-DD values). A native date input looks different in every browser.',
  },
  // The count always says "items" (2026-11-30); the prop is gone from these components.
  {
    selector:
      "JSXOpeningElement[name.name=/^(ListPager|ListToolbar|DataTable|DataTableToolbar|DataTableContent|DataTablePagination)$/] > JSXAttribute[name.name='noun']",
    message: "The count always says items; remove noun.",
  },
  // Every sort starts ascending (2026-11-30); a sort field's `starts` is gone.
  {
    selector: "Property[key.name='starts'][value.value=/^(asc|desc)$/]",
    message: "Sort always starts ascending; remove `starts`.",
  },
]

export default [
  {
    name: "aperia-ds5/imports-and-forms",
    files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
    plugins: { "aperia-ds5": aperia },
    rules: {
      "aperia-ds5/split-container-step": "error",
      "aperia-ds5/toggle-group-required": "error",
      "aperia-ds5/part-order": "error",
      // A warning: a toolbar of actions alone still works; App Shell's "Give no action a row alone" says where they go.
      "aperia-ds5/lone-toolbar-actions": "warn",
      // A warning: other audit labels still work; Copy sets Created and Updated so every app reads the same.
      "aperia-ds5/record-event-labels": "warn",
      "aperia-ds5/control-in-field": "error",
      // Apps use components as shipped, adjusting them with className for layout only: a control's height, padding and
      // type size come from its `size` prop. (The repo's no-hand-built-control stays out of apps: a raw `<button>` has
      // valid uses there, such as a card title that opens its card.)
      "aperia-ds5/no-size-override": "error",
      // Buttons use the default size; sm, xs, icon-sm and icon-xs only in a dense row (Button, Choosing a size).
      "aperia-ds5/button-size-in-context": "error",
      // A warning: text off the scale or in capitals still reads; Typography sets the steps and the case.
      "aperia-ds5/type-scale": "warn",
      "no-restricted-imports": ["error", ds5Imports],
      "no-restricted-syntax": ["error", ...ds5Syntax],
    },
  },
]

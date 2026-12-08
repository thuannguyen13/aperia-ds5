# Figma library and Code Connect

Read this before any Figma work: editing the library, writing or publishing a Code Connect template, or comparing Figma with the code. The root `CLAUDE.md` keeps only the safety rules; the detail lives here. Dated decisions are in [`docs/decisions.md`](../decisions.md).

## Two libraries: Enhanced is live, the original is frozen

The design audit lands in a duplicate of the library, not in place, because Ask Nanci production uses the original Figma library and Figma has no version pinning: a publish there reaches its new files and offers updates to its existing ones.

- **Live: Aperia Shadcn Library (Enhanced)**, key `uXivJU4N3R0LWu0mbimHWt` (`https://www.figma.com/design/uXivJU4N3R0LWu0mbimHWt/Aperia-Shadcn-Library--Enhanced-?node-id=`). All Figma work and every Code Connect template targets this file. The code release that matches it is 0.3.0 and later.
- **Frozen: Aperia Shadcn Library (original)**, key `XERddNbyfcDl7jAmRDbgqt`. It matches 0.2.x, which Ask Nanci production runs from a copy in its own repo. Do not edit, publish or unpublish it, and do not publish Code Connect to it. If Ask Nanci production needs a fix there, make the same fix in Enhanced and note it.
- **Code Connect points at Enhanced**: every `// url=` header, story link and script names `uXivJU4N3R0LWu0mbimHWt`. Accordion, Combobox List and Select Menu point at the single components that replaced their sets. The mappings already published to the original stay there, and they match 0.2.x.
- **Keep Enhanced swappable.** Ask Nanci will later move to Enhanced with Figma's Swap library, which matches by name. Add tokens and variant values freely, but do not rename or delete existing ones; record any rename the audit forces (old → new) in the release notes. A product that needs its own look (for example Ask Nanci keeping a blue primary) gets a variable mode, not a second library. Once no file uses the original, unpublish and archive it, and give Enhanced the plain name.

## Code Connect

Templates are Code Connect v2 parserless files: `components/ui/<dir>/<kebab-name>.figma.ts`, one per Figma component, named after the code component it connects (`select-item.figma.ts`). When two templates connect the same code component to different Figma nodes, name them after the Figma component (`badge.figma.ts`, `badge-number.figma.ts`). `figma.config.json` includes `components/**/*.figma.ts` and excludes `components/ui/icon/**`, which publishes on its own through `npm run publish:icons`. Do not write `.figma.tsx` files or `figma.connect()`: that is the v1 parser format this repo migrated away from.

**Imports.** A template's example imports from `"aperia-ds5"`, as an app does (`import { Button } from "aperia-ds5"`), never from a path in this repo, so Dev Mode shows code an app can paste.

**When a template is needed.** A component that has a Figma component gets a template, so Dev Mode shows its code. A component with no Figma component, such as a code-only pattern (`ListToolbar`, `SortControl`) or a hook, gets none. `node scripts/check-coverage.mjs` lists which components have a template (the Status page shows the same rows), and the `// url=` headers name the mapped nodes.

**Before writing any `.figma.ts` template, always:**
1. Fetch the shadcn component docs (e.g. `https://ui.shadcn.com/docs/components/<name>`) to confirm available props and their exact names/types. A component with no shadcn page, such as an Aperia pattern, skips this step: the component source and `get_context_for_code_connect` are its two sources.
2. Call `get_context_for_code_connect` with the Figma node ID to get all component properties, variants, and descendants. Property names are case sensitive and some carry a `#id` suffix (`Items#21418:3`); copy them exactly.
3. Read the component source (`<name>.tsx`) to verify the props interface.
4. Cross-reference the sources (all three, or the last two without a shadcn page) before writing the template.

**File shape.** The header comments are read by tooling: `// url=` is the Figma node the template attaches to (`scripts/check-coverage.mjs` reads it too), `// component=` is the code component name Dev Mode shows. Every template follows that shape; `components/ui/alert/alert.figma.ts` is a complete one.

**Template API** (full reference in the `figma:figma-code-connect` skill):
- `figma.selectedInstance.getString`, `getBoolean`, `getEnum(name, map)` read TEXT, BOOLEAN and VARIANT properties. `getEnum` must map every value: an unmapped one renders `undefined`.
- `getInstanceSwap(name)?.executeTemplate().example` renders an INSTANCE_SWAP through the swapped component's own template. `findInstance(layer)` reaches a nested instance by layer name and returns an error handle when missing, so check `.type !== "ERROR"` first; `findText(layer)` does the same for text layers.
- `figma.properties.children(["Layer"])` renders named child instances through their templates; `figma.properties.slot(name)` renders a SLOT property.
- `figma.helpers.react.renderProp(name, value)` and `renderChildren(value)` print a prop or children and drop `undefined`.
- Interpolate template results inside `figma.code`. Joining them with `+` or `.join()` prints `[object Object]`.

**One template per Figma node.** When variants need different snippet structure (`Type=Default` vs `Type=Box`), branch inside that node's template on `figma.selectedInstance.getPropertyValue("Type")`, assign each branch to one `template` object, end with an `else` so every variant renders, and `export default template` once. Extend the existing branches instead of adding a second template for a node: two mappings on one node are what produced duplicate Dev Mode sidebar entries under v1.

**Comments in snippets.** Everything inside `figma.code` appears verbatim in the Dev Mode snippet panel, so a `{/* ... */}` JSX comment there reaches developers. Use it for placement hints for sub-components or non-obvious composition context. Ordinary `//` comments outside `figma.code` are not shown.

**Publishing.** `npm run cc:publish` passes `--skip-validation` because the Figma API response for this file exceeds the CLI's validation buffer. `npm run cc:publish -- --dry-run` lists every template that would publish and uploads nothing; run it after any template change. A real publish needs the owner's approval first (`CLAUDE.md#safety-rules`).

**Mapped nodes** are the `// url=` headers: `grep -h '^// url=' components/ui/*/*.figma.ts`. A node listed there needs only a shadcn refresh, not a new template.

## Finding nodes

Page IDs for component pages are in `PAGES` in `scripts/check-coverage.mjs`. The other pages are Documentation `580:9181`, Assets `43:396`, Style Guide `21275:5`, Blocks (Official) `477:11332`, Academy `18159:2277`, Plugin `18489:152194`, Components `580:9180`, Lucide Icons `1:433`, Utility Components `40:153`, Date Picker `244:2898` and Typography `22:1400`. Pass a page ID to `get_metadata` for its component node IDs; `get_metadata` without a node ID lists only some of the 72 pages, and `use_figma` returning `figma.root.children` gives the live list. The IDs were read from the original library; expect the same IDs in Enhanced.

Shell nodes: the App Shell component `30513:3115` (Style Guide page), whose layers are the shell's zones; its example instance with a sidebar and a top bar `30579:6630` (the sidebar-alone example `30579:7475` was removed); the `Sidebar` set `30513:3122` (Sidebar page `5143:200`). Data Table: `18719:212930`.

## The audit in Enhanced: Sales Portal is the source

Enhanced carries the design audit (Figma file `chnRsxcMfjWOmSpd7LdueI`), with Sales Portal's shipped styling as the source of truth: `../aperia-sale-portal/app/globals.css` plus its `data-slot` overrides. Titan is left out; it is based on Sales Portal. 0.3.0 moved that styling into this library, so Sales Portal can delete its overrides.

**One styling model, expressible in both code and Figma.** Each property is built the same way on both sides, so Figma, Dev Mode and Code Connect describe what the code renders:

| Property | Code | Figma |
|---|---|---|
| Color | CSS variable | Variable of the same name |
| Derived color | `color-mix(in oklab, var(--x) N%, transparent)` | Alias of `x` at N% opacity |
| Edge | `ring-[0.5px]`, no border | Stroke bound to `border-width/default` (0.5), Outside, not in layout |
| Elevation | Shadow tokens | Effect styles with the same values |
| State | Variant changing tokens | Variant changing bindings |

- Never store a computed value in Figma. A color code derives from another token is an alias (plus opacity) in Figma; a literal in code (hex or oklch) is that literal. Each changed or new variable's description holds its code source.
- Mix with `transparent`, not into a surface. A see-through mix composites the same in the browser and Figma on every surface; `color-mix(..., var(--card))` cannot be expressed in Figma. Sales Portal's `--border` and `--input` mix into `var(--card)`; ds5's mix into `transparent`.
- No transparent `border` under a ring. Sales Portal keeps a 1px transparent border on controls, which shifts their text 1px and has no Figma equivalent; ds5 controls have no such border, and focus and error use the ring alone.
- Before calling a token reuse or merge safe, trace every place it renders in Sales Portal (library classes, `globals.css` overrides, app components) and list the visible effects with file:line.
- **Figma has no props the code lacks.** Every variant property maps to a ds5 prop or a real state; looks the code gets from context (Dark mode, a project's own colors) stay out of the components.

### Tokens

Values follow Sales Portal (surfaces, muted text, destructive, sidebar), except `primary`: #0058cc in both modes, white text on it in Dark. In Light, the sidebar is the navy #002f67: code sets `--sidebar` and `--sidebar-primary-foreground` to it directly (no `--brand`). Figma still routes them through a hidden `colors/brand` variable; set the two sidebar variables to the value and retire `colors/brand` there too (pending approval). New tokens, kept to what no existing token covers:

| Token | Light / Dark | Why it exists |
|---|---|---|
| `control` | `var(--card)` / `oklch(0.31 0.006 286)` | Fill of controls and chosen items. Dark needs a step between `card` and `popover` so fields show on cards and inside popovers |
| `overlay` | black 10% / black 50% | Dim behind dialog and sheet, no blur. A 10% dim disappears in Dark |
| `--default-border-width` | 0.5px | Every border and divider |
| shadow colors | `foreground` 2% and 5% / black 20% and 30% | Shadows that deepen in Dark; hidden from publishing in Figma |

Merged or dropped instead of added: `border-strong` folded into `input` (`foreground` at 16%, the edge of every control); `sheet` dropped (dialog and sheet use `background`); the access-level colors stay in Sales Portal; so do the status colors (`--color-status-*`) and the amber warning alert (apps color the ds5 `Badge` and `Alert` through `className`, so colors are per project, not shared; Figma's Badge and Alert keep only their original variants).

`custom/muted\50` (muted at 50%, both modes) exists for Item Muted, because ds5's Item `muted` and Card footer are `bg-muted/50` and Figma's Item Muted used full `muted`.

### Recipes

Shipped as utilities in `styles/base.css`, used by the components:
- `surface`: `card` fill, `border` edge, `shadow-sm`, `rounded-xl`. Card, and tables and empty states on a page.
- `control`: `control` fill, `input` edge, `shadow-sm`. Every control has the fill (white in Light): input, textarea, select trigger, input group, combobox chips, checkbox, radio, outline button, outline toggle, Input OTP slot, the chosen tab. Sales Portal's rule leaves out the outline toggle and the OTP slot (transparent there); ds5 includes them. A pressed toggle keeps `bg-muted`.
- Choice cards (Checkbox, Radio and Switch with Type=Box; code: `FieldLabel` wrapping a `Field`): `control` fill under the card in every state, `border` edge; checked adds `primary` 5% (Dark 10%) on top and a `primary` 30% (Dark 20%) edge. Figma stacks two fills; code needs one opaque mix, `color-mix(in oklab, var(--primary) 5%, var(--control))`, since CSS can't stack two background colors. ds5's FieldLabel has the control recipe (`bg-control ring-[0.5px] ring-input shadow-sm`) when it wraps a `Field`. Figma stacks the selected edge too (`input`, then `primary` 30% on top); code: `ring-[color-mix(in_oklab,var(--primary)_30%,var(--input))]`, which composites the same.
- Panels (dialog, alert dialog, sheet): `background` fill, `border` edge, `shadow-lg`, `overlay` dim.
- Shadows have four steps (resting `sm`, menu `md`, panel `lg`, dragging `xl`); `md`, `lg` and `xl` each include `sm`.
- Every `outline` variant sits on `control` (the rule is in [`components.md`, Rules for every component](components.md#rules-for-every-component)): Button, Toggle, Badge and Badge Number. Badge `outline` gets `bg-control` (Sales Portal's control rule only matches `button`/`a`, and the badge is a `span`); Toggle `outline` gets the control recipe.

### Components in Figma

- **Removed as not in code:** menu `Color=Inverted` and `Appearance=Translucent` (Combobox List, ContextMenu, DropdownMenu Menu, Select Menu are single components; Inverted is Dark mode on the frame) and item `State=Hover (Translucent)`, with their only tokens `custom/popover\70` and `custom/foreground\10`; the original library gets the same removal by hand, and everything else stays name-compatible. Badge `Variant=Verified` (a shadcn demo; use any variant with Show Left Icon and color per project) and `custom/blue-500 dark:blue-600`; Accordion `Variant=Border`; ButtonGroup `Variant` (only `Orientation` left; the Buttons inside carry the variant); Toggle Group `Type=Fill` (`w-full` by className).
- **Kept because they map to code:** Toggle Group `Type` (`spacing` 0 vs >0; ds5 defaults `spacing` to 2, Figma's default is joined), Alert Dialog `Destructive` (`AlertDialogAction variant`), Kbd `Background=Primary` (the in-tooltip look ds5 applies by context).
- **Edges and focus:** 0.5px edges of surfaces, controls and panels sit Outside (dividers such as footer top lines stay Inside); focus and invalid states of controls use `focus/control` and `focus/control-destructive` (shadow-sm plus the halo; `focus/default` stays for non-controls such as primary buttons and tabs).
- **Sizes and shapes:** Button and Toggle at default, lg, icon and icon-lg sizes are `rounded-lg` (10px), xs and sm sizes `rounded-md`, as in code. The switch thumb is white in both modes with the control edge and shadow-sm (code: `bg-white`). Card title semibold. Disabled fields: Light keeps full opacity with `foreground` 4% fill and muted text at 70%; Dark is `control` at 50% opacity.
- **Icons:** code keeps Lucide's default stroke (strokeWidth 2 on the 24 grid, about 1.33px at 16px). In Figma every Lucide icon vector is bound to `stroke-width/stroke-[1-25]` (1.25); Figma does not scale a stroke when an instance is resized, so the bound value is what renders at every size.
- **Avatar:** the set has `Shape` (Circle / Square), code's `shape` prop. Square corners bind `border-radius/rounded-lg` at xl, lg and default, `rounded-md` at sm and `rounded-sm` at xs, as in code. Existing variants became `Shape=Circle`, so placed avatars do not change.
- **Variable pickers:** designers pick colors from `3. Mode` (the Light/Dark tokens, `base/*`) and `1. TailwindCSS`. Every color in `2. Theme` (the fixed `-light`/`-dark` halves Mode aliases, and the shadow colors) has no scope, so it shows in no picker: a Theme color would not switch with the mode. Only Theme's colors are hidden: its typography, radius, border width, container, breakpoint and shadow-size variables stay pickable. Give a new Theme color no scope too. The elevation effect styles (`shadow/sm`, `md`, `lg`, `xl`) and `focus/control`, `focus/control-destructive` carry descriptions naming the surfaces each is for, from the Surfaces and Elevation page.
- **Sidebar and account row:** the shell's sidebar is the `Sidebar` set (`30513:3122`; named `Sidebar / AppSidebar` in the file and published as `Sidebar`). Its footer holds the account row: a `Sidebar / SidebarMenuButton` `Type=Big Icon` instance named `Account` (exposed), with `Media` set to MediaAsset `Type=Avatar`, the name in `Text`, and the email or the role as text in the `Detail` slot, whose default is text (`Subtitle` shows it); collapsed, it is Big Icon `Collapsed=True` with the Avatar. Big Icon matches code's `SidebarMenuButton size="lg"`: name 14px/20px Medium, detail 12px/16px with no gap, at least 48px tall and 52px with a detail. Slots inside nested instances work, so the row needs no component of its own: the `Account` set (`30602:1157`) and `Sidebar / AccountDropdown` are deprecated (kept for swapping). The header's trigger is `Sidebar / Header Button` (32px, sidebar-accent hover); the logo stays a frame, because the kit button's 16px icon spot cannot hold the 24px mark. Code Connect: `components/ui/sidebar/sidebar.figma.ts` prints the parts composition, with the footer row through `sidebar-menu-button.figma.ts`.
- **Shell sizes and touch:** the shell binds to the Tailwind variables only. On a pointer device, sidebar entries and the sidebar trigger are 32px (`height/h-8`, `width/w-8`); every band from md up (the sidebar header, the pane header, the top bar) is 48px (`height/h-12`), 4px (`spacing/1`) around a 40px row (`height/h-10`); on a phone, the phone bar and the open sidebar's header are 56px (`height/h-14`), 8px (`spacing/2`) around the row, in the `Mobile=True` variants, with no gap between entries (`spacing/0`). Shell padding and every gap are 8px, and the first menu entry sits 12px under the sidebar's header. There is no touch mode or touch collection (a `6. Shell` collection was tried and removed): touch sizes live in the `Mobile=True` variants of `Sidebar` and `App Shell` as instance bindings (entries and the trigger 40px, a 4px gap, phone-bar buttons 40px). The md+ touch case (a tablet or touch laptop, where code's `pointer-coarse:` applies) is a docs note only; Figma does not draw it. The component holds the spec, so an instance needs no overrides.
- **Sheet:** the Sheet set (`220:4633`) matches `sheet.tsx`: a 1280×800px screen per `Position`, the panel floating 16px in, 576px wide (`max-w-xl`) on the right and left, `rounded-xl`, 0.5px border Outside, `shadow/lg`, a 56px header and the footer each with a divider, the close button the ghost `icon-sm` Button at top 14px / right 12px, and the footer's buttons in a row at its end, Cancel then the action. The panel's width is a cap, as in code: it fills the screen between its 16px margins up to `max-width/max-w-xl`. Figma cannot override a nested max width in an instance, so a wider sheet is a detached instance with the panel's max width bound to `max-w-2xl` or wider (the set's description says so); in code it is `className="sm:max-w-2xl"`.

### Not done yet in Figma

- The toggle group track, and table header without hover.
- The Data Table node (`18719:212930`) still puts the footer outside the card; code holds the pager in the card's footer. The owner updates Figma.
- Retire `colors/brand` (above, pending approval).

### Known gaps carried from the original library

`destructive-foreground` (Figma `#fef2f2`, code `#fafafa`), `secondary` in Dark (`#262626` vs `#27272a`), no `chart-6` mode variable, and the Input OTP slot fill pointing at `background` where code uses `control`.

### Left in Sales Portal, not in ds5

Not in Figma yet, or app-specific: the segmented toggle-group track, read-only fields (`data-readonly`), the sidebar fine-tuning (separator width, rail timing, menu text clip), destructive button colors in Dark, the chart focus outline, `.plain`, and its status and access-level colors.

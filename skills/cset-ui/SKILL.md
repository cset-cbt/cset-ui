---
name: cset-ui
description: Build Svelte 5 interfaces with the cset-ui component library (Tailwind CSS v4, Bits UI, CSET Blueprint design system). Use when a project imports from 'cset-ui', or when adding or reviewing buttons, forms, inputs, dialogs, confirmations, toasts, tables, navigation, app shells, theme or language setup in a CSET app (mycset, auth, cset-web, cset-ui-docs). Use it instead of hand-written markup for all of these.
---

# cset-ui

Shared component library for CSET apps: Svelte 5 components on Tailwind CSS v4 and Bits UI, with a light and dark theme and the Blueprint look (hairline borders, corner ticks, a faint grid).

Use its components for every control. Do not hand-write buttons, inputs, modals, toasts or navigation.

## When to use

- The project imports from `cset-ui`, or the task adds, changes or reviews UI in a CSET app.
- Setting up a new app: stylesheet, theme, language, toasts.
- Choosing a component: find it in the index below, then read its recipe in `references/`.

Not for projects that do not use cset-ui, or for non-Svelte code.

## Install

```bash
bun add github:cset-cbt/cset-ui#v0.13.1
```

Pin a release tag, and use the same tag in every app. Peers: `svelte` 5, `@sveltejs/kit` 2 (needed by `VersionBadge` and by `ConfirmDialog` form mode), and `tailwindcss` 4 with `@tailwindcss/vite`.

After install, this guide is at `node_modules/cset-ui/skills/cset-ui/`.

## Setup

1. Stylesheet. In `src/app.css`, Tailwind first, then cset-ui. No `@source` line is needed, and the Geist fonts are bundled.

   ```css
   @import 'tailwindcss';
   @import 'cset-ui/styles.css';
   ```

2. Theme before first paint. In the `<head>` of `src/app.html`. It applies the saved choice and otherwise follows the device, the same rule as `readTheme()`.

   ```html
   <script>
     {
       let theme = null;
       try {
         theme = localStorage.getItem('cset-theme');
       } catch (e) {}
       if (theme !== 'light' && theme !== 'dark') theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
       document.documentElement.dataset.theme = theme;
     }
   </script>
   ```

3. Toasts, only if the app uses `toast`: mount `Toaster` once in the root layout (see `references/toast.md`).

## Theme and language

- Colours are CSS tokens set on `:root` (light) and `[data-theme='dark']`. Use token classes, never hex: `bg-bg`, `bg-surface`, `bg-surface-muted`, `text-ink`, `text-ink-muted`, `border-border`, `border-border-strong`, `bg-accent-solid`, `text-on-accent-solid`, `text-accent`, `text-danger`, `text-success`, `text-warning`.
- Corners: `rounded-chip`, `rounded-control`, `rounded-menu`, `rounded-panel`. Shadow: `shadow-float`. Fonts: `font-sans`, `font-mono`.
- `dark:` follows `data-theme`, not the OS setting. The package defines that variant.
- Component classes sit in Tailwind's `components` layer, so a utility on the same element overrides them (for example `rounded-none`).
- Theme helpers: `readTheme()`, `applyTheme(theme)` (instant), `switchTheme(theme)` (animated, instant under reduced motion). `ThemeToggle` does the switching itself.
- Default labels are Vietnamese. Call `setUiLocale('en')` in the browser (in `onMount` or `$effect`), never on the server, because the locale is one module-level value. Labels you pass explicitly always win.
- Custom JavaScript transitions take `motionMs(ms)` as the duration; it returns 0 under reduced motion.
- Search: wrap both sides of a comparison in `foldText`, so "nguyen" finds "Nguyễn".

## Hard rules

- Import from the package root only: `import { Button, Dialog, toast } from 'cset-ui';`. Deep paths are not exported.
- Svelte 5 only: `$props`, `$state`, `$derived`, `$effect`, `{#snippet}` and `{@render}`; handlers are `onclick`, `onsubmit`. Never `export let`, `$$props`, `on:click`, `<slot>` or `svelte:fragment`.
- `Button` renders `type="button"` by default. Use `type="submit"` only to submit a form. `loading` disables the button and shows a spinner; use it while the action is in flight.
- Write button labels in sentence case; the style capitalises them. When a button shows data (a person's name, a title, a tag), add `font-sans tracking-normal normal-case`.
- Menu items (`DropdownMenu`) can carry `icon`, `checked` and `href`; use `href` for links instead of navigating in `onSelect`.
- Validation text goes in the `error` prop, help text in `hint`. Never write error markup by hand.
- Dialogs close through `bind:open`. Set `dismissible={false}` while the user has typed something that a stray click would lose.
- Mount `Toaster` once per app. `toast` calls do nothing visible without it.
- Use tokens and rem. No hex colours; no px for type or spacing (1px hairline borders are the only exception).
- No emoji. Use `Icon` for symbols. Sentence-case labels.
- Do not guess props, variants or defaults. Look them up (below). Do not invent a prop that the source does not declare.

## Props and types

1. `node_modules/cset-ui/dist/index.js` maps every export to its file: `grep -n "Dialog" node_modules/cset-ui/dist/index.js`.
2. The props type sits beside the component, for example `dist/components/dialog/dialog.svelte.d.ts`.
3. The component's `<script>` in the same folder shows defaults and behaviour.

If this guide and the installed source disagree, the source wins.

## Components

Every name is exported from `cset-ui`.

### Actions and overlays

| Name | Purpose |
| :--- | :--- |
| `Button` | Action button, or a link when `href` is set; `loading` while work is in progress |
| `toast`, `Toaster` | Notifications (`toast.success` and friends); mount `Toaster` once |
| `Toast` | One notification card; `Toaster` renders the stack |
| `Dialog` | Modal with title, description, header and footer snippets |
| `ConfirmDialog` | Yes or no before a destructive or irreversible action; plain or form mode |
| `Sheet` | Slide-over panel from the left, right, top or bottom |
| `Popover` | Floating panel anchored to a trigger |
| `Tooltip` | Hint on hover and focus, with an optional shortcut; `triggerLabel` for icon-only triggers |
| `DropdownMenu` | Action menu from `items`, with shortcuts, danger items and separators |
| `CommandPalette` | Searchable command list, opened with Ctrl K or Cmd K |

### Forms and controls

| Name | Purpose |
| :--- | :--- |
| `InputField` | Labelled text input or textarea, with hint and error text |
| `Select` | Dropdown from `items`, with optional colour swatches, hint and error |
| `DatePicker` | Calendar popover bound to an ISO `YYYY-MM-DD` string |
| `Checkbox` | Boolean checkbox with label, hint and error |
| `RadioGroup` | One choice from `items`, with descriptions, group label, hint and error |
| `Switch` | Boolean toggle with label and description |
| `Slider` | Range input in the accent colour |
| `SearchInput` | Search field with a leading icon; Enter submits only when it has a `name` |
| `FormMessage` | Inline `error` or `success` message |

### Data display

| Name | Purpose |
| :--- | :--- |
| `Card` | Surface container; `ticks` adds corner marks, `interactive` a hover lift |
| `Badge` | Tag with variant, colour and optional status dot |
| `Avatar`, `AvatarGroup` | Portrait with initials fallback and status dot; stack with a `+N` overflow tile |
| `Table` | Styled table; `stack` turns rows into labelled cards on phones |
| `StatCard` | Metric tile; a link when `href` is set |
| `EmptyState` | Placeholder with icon, text and actions |
| `Skeleton` | Loading placeholder |
| `Accordion` | Disclosure list; one item open at a time |
| `Collapsible` | Single disclosure panel |
| `Pagination` | Page controls with collapsed page numbers |

### Navigation and layout

| Name | Purpose |
| :--- | :--- |
| `AppShell` | Application frame: grouped sidebar, command palette, mobile drawer; the app supplies routing |
| `TopNav` | Horizontal site header with a sliding active indicator and a mobile menu |
| `PageHeader` | Eyebrow, title, description and actions; compact inside `AppShell` |
| `Tabs` | Tab switcher in `segmented` or `line` style |
| `SegmentedControl` | Compact group of mutually exclusive options, as buttons or links |
| `Breadcrumb` | Hierarchy trail |
| `ScrollArea` | Bounded scroll region with a slim scrollbar |

### Utilities

| Name | Purpose |
| :--- | :--- |
| `Icon` | Line icon by `name` (see `ICON_PATHS`); decorative unless `label` is set |
| `Logo` | CSET wordmark, coloured by the theme |
| `ThemeToggle` | Light and dark switch |
| `LocaleToggle` | Vietnamese and English switch; the app applies the choice with `setUiLocale` |
| `VersionBadge` | Shows the app's version (SvelteKit only) |
| `CircuitDivider`, `KeyboardIllustration` | Decorative drawings |

### Helpers

| Name | Purpose |
| :--- | :--- |
| `readTheme`, `applyTheme`, `switchTheme`, type `Theme` | Theme state |
| `setUiLocale`, type `UiLocale` | Language of the default labels |
| `foldText` | Accent-insensitive text for search |
| `motionMs` | Duration that is 0 under reduced motion |
| `isActive`, `activeHref`, types `NavItem`, `NavGroup` | Route matching for navigation |
| `ICON_PATHS`, type `IconName` | Icon names |

## Recipes

Read the reference that matches the task. Each is short and copy-ready.

- `references/forms.md`: a form with validation and loading submit; a live search filter.
- `references/dialogs.md`: `Dialog`, `ConfirmDialog` (plain and form mode), `Sheet`.
- `references/toast.md`: toast kinds, actions, updating a loading toast, `toast.promise`.
- `references/app-shell.md`: root layout with `AppShell` or `TopNav`, page headers, language.

## Before you finish

Run the project's `svelte-check` and fix every error and warning in the code you touched.

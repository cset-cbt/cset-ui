# cset-ui

> Blueprint / Schematic UI library for the CSET ecosystem, built on Svelte 5, Tailwind CSS v4 and Bits UI.

`cset-ui` is the shared design system for CSET web apps (`mycset`, `cset-auth`, `cset-web`, `cset-ui-docs`). It provides accessible components, design tokens and a light and dark theme system. The look is the club's Blueprint identity: self-hosted Geist type, hairline borders, corner ticks and a faint grid.

Live docs: [cset-ui-docs](https://cset-ui-docs.cset-software.workers.dev). Coding agents: see the [agent setup page](https://cset-ui-docs.cset-software.workers.dev/docs/agent-setup) and the [agent skill](#agent-skill).

---

## Installation

The package is installed from the GitHub tag. Use bun.

```bash
bun add github:cset-cbt/cset-ui#v0.12.1
```

### Peer dependencies

| Package | Range | Why |
| :--- | :--- | :--- |
| `svelte` | `^5.0.0` | Runes, snippets, transitions |
| `@sveltejs/kit` | `^2.0.0` | Required by `VersionBadge` (`$app/environment`) |
| `tailwindcss` | `^4.0.0` with `@tailwindcss/vite` | Styles are Tailwind v4 CSS |

`bits-ui` is a regular dependency and installs with the package.

---

## Setup

### 1. Stylesheet

In your global stylesheet (for example `src/app.css`), import Tailwind first and cset-ui second:

```css
@import 'tailwindcss';
@import 'cset-ui/styles.css';
```

`styles.css` scans the package's compiled `dist/` for utility classes, so you do not add a `@source` path. The Geist, Geist Mono and Geist Pixel fonts are bundled and loaded by `@font-face`; no font link is needed.

cset-ui's classes sit in Tailwind's `components` layer, so your utilities (`rounded-none`, `bg-bg`, `shadow-float`) override them. `dark:` variants follow the `data-theme` switch, not the OS setting; the package defines that variant.

### 2. Theme before first paint

Add this to the `<head>` of `src/app.html`. It applies the saved choice before the page paints. Without one it follows the device setting, the same rule `readTheme()` uses:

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

### 3. Toasts (optional)

Mount `Toaster` once in your root layout if you use `toast`:

```svelte
<script lang="ts">
  import { Toaster } from 'cset-ui';
</script>

<Toaster position="bottom-right" />
```

---

## Theming

Every colour is a CSS custom property set on `:root` (light) and `[data-theme='dark']`. Components read these tokens, so they follow the active theme with no extra code.

| Token | Use |
| :--- | :--- |
| `--ui-bg` | Page background |
| `--ui-surface`, `--ui-surface-muted` | Cards, inputs, hover fills |
| `--ui-border`, `--ui-border-strong` | Hairlines and control outlines |
| `--ui-ink`, `--ui-ink-muted` | Primary and secondary text |
| `--ui-accent`, `--ui-accent-solid`, `--ui-on-accent-solid` | Links, focus, primary buttons |
| `--ui-danger`, `--ui-danger-solid`, `--ui-on-danger-solid` | Errors and destructive actions |
| `--ui-success`, `--ui-warning` | Status colour |
| `--ui-focus` | Focus ring |
| `--ui-logo` | Logo fill |

In Tailwind, use the matching classes (`bg-surface`, `text-ink`, `text-ink-muted`, `border-border`, `bg-accent-solid`, `text-danger`). Do not hard-code hex colours in app code; they break one of the two themes.

Theme helpers are exported for custom toggles:

```ts
import { readTheme, applyTheme, switchTheme, type Theme } from 'cset-ui';

switchTheme(readTheme() === 'dark' ? 'light' : 'dark'); // animated wipe, instant under reduced motion
```

`applyTheme` switches without the wipe. Both store the choice under `cset-theme`.

### Motion

CSS animations and transitions are turned off under `prefers-reduced-motion: reduce`. Svelte's JavaScript transitions (`slide`, `fly`) read the same preference, so every animation in the library respects it.

Your own JavaScript transitions should do the same. `motionMs(ms)` returns `0` under reduced motion and `ms` otherwise:

```svelte
<div transition:fly={{ y: 8, duration: motionMs(200) }}>...</div>
```

### Language

Default labels (close buttons, pagination, placeholders, the confirm dialog) are Vietnamese. Switch them once for the whole library:

```ts
import { setUiLocale } from 'cset-ui';

setUiLocale('en'); // or 'vi', the default
```

Labels you pass explicitly always win. The library does not change the language by itself, so call `setUiLocale` from your own language switch (`LocaleToggle` only reports the choice).

Call it in the browser (from `onMount` or `$effect`). The language is one module-level value, so on the server every request would share it; render server pages with explicit labels instead.

### Search

`foldText` normalises text for search: lowercase, tone marks removed, `đ` as `d`. Use it on both sides of every comparison, so "nguyen" finds "Nguyễn".

```ts
import { foldText } from 'cset-ui';

const matches = members.filter((member) => foldText(member.name).includes(foldText(query.trim())));
```

---

## Component catalog

Import from the package root:

```svelte
<script lang="ts">
  import { Button, Dialog, InputField, Select, toast } from 'cset-ui';
</script>
```

### Overlays and actions

- **`Button`**: `variant` `primary | secondary | ghost | danger`, `size` `sm | md | lg`; set `href` to render a link. `type` defaults to `button`, so submit a form with `type="submit"`. `loading` disables the button, shows a spinner and sets `aria-busy`.
- **`toast`, `Toast`, `Toaster`**: `toast.success(title, { description })` and friends; mount `Toaster` once.
- **`Dialog`**: modal with `title`, `description`, `header`/`footer` snippets and an always-visible close button. The header and footer stay pinned while the body scrolls. `dismissible={false}` ignores outside clicks and Escape, so typed input survives a stray tap.
- **`ConfirmDialog`**: yes/no confirmation for destructive actions. Plain mode calls `onConfirm` and `onCancel`. Form mode (`action`, `fields`, optional `enhance`) POSTs a form: the confirm button shows a spinner, the dialog stays open on failure and closes on success.
- **`Sheet`**: slide-over panel from `left`, `right`, `top` or `bottom`.
- **`Tooltip`**: hover and focus hint with an optional shortcut; `triggerLabel` names icon-only triggers.
- **`Popover`**: floating panel anchored to a trigger.
- **`DropdownMenu`**: action menu from `items`, with shortcuts, `danger` items and `'separator'`.
- **`CommandPalette`**: searchable command list, opened with Ctrl K or Cmd K.

### Forms and controls

- **`InputField`**: labelled input or textarea with `hint` and `error`, both linked for screen readers. `multiline` renders four rows unless `rows` is given; inputs are 16px on touch screens so iOS does not zoom.
- **`Select`**: dropdown from `items`, with optional colour swatches, `hint` and `error`.
- **`DatePicker`**: calendar popover bound to an ISO `YYYY-MM-DD` string.
- **`Checkbox`**: boolean checkbox with a label, `hint` and `error`; `name` writes a hidden field.
- **`RadioGroup`**: single choice from `items`, with descriptions, a group `label`, `hint` and `error`.
- **`Switch`**: boolean toggle with label and description.
- **`Slider`**: range input in the accent colour.
- **`SearchInput`**: search field with a leading icon. Enter submits only when the field has a `name` (a GET search); otherwise it cannot submit a surrounding form.
- **`FormMessage`**: inline `error` or `success` message.

### Data display

- **`Card`**: surface container; `ticks` adds corner marks, `interactive` adds a hover lift.
- **`Badge`**: tag with `variant` `solid | outline | soft | schematic | pill`, `color` and an optional status dot.
- **`Avatar`**: portrait with initials fallback and a status dot; `statusLabels` localises the status text. The image loads lazily.
- **`AvatarGroup`**: stacked avatars with a `+N` overflow tile.
- **`Table`**: styled table with `striped` and `hoverable` rows. Scrolls sideways on small screens, or with `stack` becomes a list of labelled cards on phones (give each cell `data-label`).
- **`StatCard`**: metric tile; becomes a link when `href` is set.
- **`EmptyState`**: placeholder with an icon, description and actions.
- **`Skeleton`**: loading placeholder (`text`, `circular`, `rectangular`).
- **`Accordion`**: list of disclosure items, one open at a time.
- **`Collapsible`**: single disclosure panel.

### Navigation and layout

- **`Tabs`**: tab switcher with `segmented` or `line` variant.
- **`SegmentedControl`**: compact group of mutually exclusive options, as buttons or links.
- **`Pagination`**: page controls with collapsed page numbers and translatable labels.
- **`Breadcrumb`**: hierarchy trail; `label` names the landmark.
- **`PageHeader`**: eyebrow, title, description and an `actions` snippet.
- **`ScrollArea`**: bounded scroll region with a slim scrollbar.
- **`TopNav`**: horizontal header with a sliding active indicator and a mobile menu.
- **`AppShell`**: application frame with a grouped sidebar, command palette and mobile drawer. You supply routing through `onNavigate`.
- **`Icon`**: one of 38 single-weight line icons. `ICON_PATHS` and `IconName` are exported. Decorative unless you pass `label`.

### Utilities

- **`Logo`**: CSET wordmark as SVG, coloured by the theme.
- **`ThemeToggle`**: light and dark switch with an animated wipe.
- **`LocaleToggle`**: Vietnamese and English switch (`value`, `onLocaleChange`).
- **`VersionBadge`**: shows the consuming app's `kit.version.name`.
- **`CircuitDivider`**: decorative divider between sections.
- **`KeyboardIllustration`**: decorative keyboard line drawing.

### Helpers

- `readTheme`, `applyTheme`, `switchTheme`, type `Theme`: theme state.
- `isActive`, `activeHref`, types `NavItem`, `NavGroup`: route matching for navigation.
- `toast`, `toasts`, `dismissToast`, types `ToastItem`, `ToastOptions`, `ToastAction`, `ToastType`.
- `setUiLocale`, type `UiLocale`: language of the default labels.
- `foldText`: accent-insensitive normalisation for search.
- `motionMs`: a duration that is `0` under reduced motion.

Types for props and events are exported next to each component (for example `TabItem`, `SelectOption`, `RadioItem`, `MenuItem`, `CommandGroup`, `AccordionItem`, `BreadcrumbItem`, `SegmentedItem`).

Copy-ready examples for every component are in the docs.

---

## Example

```svelte
<script lang="ts">
  import { Card, PageHeader, InputField, Select, Button, toast } from 'cset-ui';

  let email = $state('');
  let role = $state('developer');

  function save() {
    toast.success('Settings synchronised');
  }
</script>

<Card class="p-6">
  <PageHeader eyebrow="SETTINGS" title="Member access">
    Configure identity federation and workspace roles.
  </PageHeader>

  <form onsubmit={save} class="mt-6 space-y-4">
    <InputField label="Email address" name="email" type="email" bind:value={email} required />

    <Select
      label="System role"
      items={[
        { value: 'admin', label: 'Administrator' },
        { value: 'developer', label: 'Developer' }
      ]}
      bind:value={role}
    />

    <Button type="submit" size="sm">Save configuration</Button>
  </form>
</Card>
```

---

## Agent skill

`skills/cset-ui/` is an agent skill: when to use the library, setup, theme tokens, hard rules, a component index and short recipes for forms, dialogs, toasts and the app shell. It points agents at the installed source for props, so it does not repeat the API. Install it into the coding agents on your machine with the [skills CLI](https://github.com/vercel-labs/skills):

```bash
npx skills add cset-cbt/cset-ui
```

After `bun add`, the same files are in `node_modules/cset-ui/skills/cset-ui/`.

## Development

```bash
bun install
bun run check    # svelte-check: must report 0 errors and 0 warnings
bun run package  # rebuild dist/ and copy src/lib/styles.css to styles.css
```

Components live in `src/lib/components/`, shared tokens and utilities in `src/lib/styles.css`, and the public surface in `src/lib/index.ts`. Keep files under 200 lines, split composite widgets into sub-modules, and use Svelte 5 runes only.

## Release process

Apps pin a git tag, so a release is a commit plus a tag. `dist/` and the root `styles.css` are committed build output.

1. Update `version` in `package.json` and add a `## [x.y.z]` entry to `CHANGELOG.md` (Keep a Changelog format).
2. Run `bun run check` and `bun run package`. Both must pass.
3. Commit `src/`, `skills/`, `dist/`, `styles.css`, `package.json`, `CHANGELOG.md` and `README.md` as `chore: release x.y.z`.
4. Tag and push: `git tag vx.y.z && git push origin main vx.y.z`.
5. Update the pinned tag in each consuming app (`bun add github:cset-cbt/cset-ui#vx.y.z`) and in `cset-ui-docs`.

Never move a published tag. Ship a fix as a new patch version.

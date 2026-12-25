# Changelog

All notable changes to this project are documented here (Keep a Changelog format).

## 0.13.2

The v0.13.1 tag missed the built files of the `ConfirmDialog` fix; use v0.13.2.

- Fixed: `ConfirmDialog` without body content no longer leaves a blank band above its buttons.

## 0.13.1

- Changed: the task state icons are a dashed ring, a pie that fills and a tick.
- Fixed: `DropdownMenu` items with `checked` are announced as selected.
- Fixed: `ConfirmDialog` without body content no longer leaves a blank band above its buttons.

## 0.13.0

- Added: `DropdownMenu` items take `icon`, `iconClass`, `checked`, `href`, `external` and `download`.
- Added: `Select` options take `icon` and `iconClass`.
- Added: task state icons `status-todo`, `status-doing`, `status-review` and `status-done`.

## 0.12.1

- Fixed: the first line of a `Switch` label sat above the centre of the switch.

## 0.12.0

- Changed: `Button` has cut corners at top left and bottom right, mono capitals and a slanted wipe on hover. Data shown inside a button needs `font-sans tracking-normal normal-case`.
- Changed: `Switch` floods with colour from the knob and draws a tick.
- Changed: Geist Mono ships as a variable font, so bold mono text is no longer synthesised.
- Added: `controls.css`, imported by `styles.css`.
- Added: an agent skill in `skills/cset-ui`: `SKILL.md` with setup, theme tokens, hard rules and a component index, plus recipes for forms, dialogs, toasts and the app shell. Install with `npx skills add cset-cbt/cset-ui`. The package ships the folder.
- Fixed: the README's `app.html` theme script falls back to the device setting, as `readTheme()` does, instead of light.
- Removed: the README links to `llms.txt` and `llms-full.txt`, which the docs site no longer serves.

## 0.11.3

The v0.11.2 tag missed the built files for this fix; use v0.11.3.

- Fixed: cards behind the front toast were clipped for a moment while the stack closed.

## 0.11.1

The v0.11.0 tag shipped these changes with the old version number; use v0.11.1.

- Changed: toasts stack as a short deck with the newest in front. Pointing at or focusing the stack spreads it into a list and holds every countdown; hidden tabs hold them too.
- Changed: each toast is a translucent card tinted by its status, with a drawn icon inside a countdown ring. A sideways swipe dismisses it.
- Added: `toast.update(id, type, title, options)` and `toast.promise(work, { loading, success, error })`; the type `ToastPromiseMessages`.

## 0.10.1

- Fixed: in compact density labels sat about 1px above the icon beside them; `text-xs` and `text-sm` now use whole line heights.

## 0.10.0

- Changed: one squarer corner scale (`--ui-radius-chip` 4px, `--ui-radius-control` 6px, `--ui-radius-menu` 8px, `--ui-radius-panel` 10px, also as `rounded-chip|control|menu|panel`). Buttons, tabs, segmented controls, pagination, inputs and badges are no longer pills.
- Changed: `Dialog` has a tighter header, a tinted footer and, below 40rem, opens as a bottom sheet with full-width footer buttons.
- Changed: `Toast` is compact, with a solid icon for success and failure, a bordered action button and no countdown bar. Pointing at or focusing a toast holds its timer; the newest toast sits nearest the screen edge and the stack animates.

## 0.9.0

- Changed: new neutral visual language. Near-black dark theme and plain light theme without the navy tint, the body glow or card shadows; pill buttons, tabs and badges; hairline cards; compact menus, tables and dialogs; `AppShell` puts the content in an inset panel with a quiet sidebar.
- Changed: `--control-sm/md/lg` are now 28/32/40px with a mouse and 36/40/46px on touch screens.
- Changed: `<body data-density="compact">` switches `text-sm` to 13px. Internal apps opt in; public pages keep the reading sizes.
- Changed: without a stored choice `readTheme()` follows the device setting. Apps must mirror this in their `app.html` boot script.
- Changed: `EmptyState` is a plain centred block without a dashed box or icon tile.
- Added: icons for task status and priority, attachments, files, uploads and storage.

## 0.8.0

- Changed: inside `AppShell`, `PageHeader` renders a compact title (`text-xl`) and a plain eyebrow. Public pages keep the large header.

## 0.7.1

- Fixed: in production builds a component stylesheet could load before the app's Tailwind CSS, which declared `components` as the lowest cascade layer and let preflight erase borders and backgrounds of cards, selects and fields. Every component style now declares the full layer order first.

## [0.7.0] - 2026-12-25

### Added
- `Button` `loading`: disables the button, shows a spinner and sets `aria-busy`. Use it for any action that takes time, so a second tap cannot repeat it.
- `ConfirmDialog` form mode: `action`, `fields` and `enhance` POST a form from the confirm button. The button shows its spinner, the dialog stays open on failure and closes on success. Without `action`, `onConfirm` works as before.
- `Dialog` `dismissible` (default `true`). `false` ignores outside clicks and Escape; the close button still closes.
- `Select`, `RadioGroup` and `Checkbox` accept `error` and `hint`, linked to the control with `aria-describedby`; `error` also sets `aria-invalid`.
- `Table` `stack`: on screens narrower than 40rem each row becomes a labelled card. Give each cell `data-label`.
- `setUiLocale(locale)` and type `UiLocale`: sets the language of the default labels (`'vi'` by default, or `'en'`).
- `foldText(value)`: lowercase, tone marks removed, `đ` as `d`, for accent-insensitive search.
- `motionMs(ms)` is exported. It returns `0` under reduced motion.

### Changed
- `Button` defaults to `type="button"`. A `Button` without a `type` no longer submits the form around it; submit with `type="submit"`.
- `Dialog` pins its header and footer and scrolls only the body, so a save error and the save button stay visible on phones.
- `FormMessage` with `variant="error"` scrolls itself into view when it appears.
- `InputField` `multiline` renders four rows by default; the `rows` prop overrides it.
- `Checkbox` `className` is applied to its wrapper, which also holds the message, instead of the label.
- `Avatar` loads its image lazily (`loading="lazy"`, `decoding="async"`).
- The default labels of `Dialog`, `Sheet`, `ConfirmDialog`, `CommandPalette`, `Pagination`, `DatePicker`, `Select`, `ThemeToggle`, `Toast`, `Toaster`, `Breadcrumb`, `Slider` and `Avatar` status names follow `setUiLocale`. They were Vietnamese, and `Slider` and `Avatar` were English before.
- `AppShell` `labels` accepts an optional `close` for its drawer's close button.

### Fixed
- Component classes sit in Tailwind's `components` layer, so utilities on the same element (`rounded-none`, `bg-bg`, `shadow-float`, `border-danger/...`) override them. Before, the library's unlayered rules won.
- `dark:` variants follow the `data-theme` switch, not the OS setting. The package defines the variant, so apps no longer need the `@custom-variant` line.
- `SearchInput` Enter does not submit a surrounding form unless the field has a `name`.
- `CommandPalette` search ignores tone marks and `đ`, so "dang" finds "Đặng".
- `CommandPalette` keeps the highlighted command in view while the arrow keys move through the list.
- Inputs and textareas are 16px on touch screens, so iOS does not zoom when a field is focused.
- `Dialog` `closeLabel` and the other default labels no longer show Vietnamese in English screens.

## [0.6.1] - 2026-12-25

### Fixed
- `PageHeader` wraps its description in a `div`: block content inside it produced invalid HTML and broke hydration.
- `Dialog` and `Sheet` always render their close button. Before, it disappeared when neither `title` nor `header` was set, leaving Escape as the only way out.
- `ConfirmDialog` calls `onCancel` on Escape, the close button and an overlay click, not only on its buttons.
- Trigger buttons of `Dialog`, `Sheet`, `Popover` and `Tooltip` keep their focus ring (`outline-none` removed).
- Svelte JavaScript transitions respect `prefers-reduced-motion`: `Accordion`, `Collapsible`, `TopNav` mobile menu, `Toast` and the `AppShell` page transition now skip motion when it is reduced.
- Interactive `Card` and `StatCard` no longer lift on hover under reduced motion; `Skeleton` stops its shimmer explicitly; button press scale is gated by `motion-safe`.
- `Sheet` with `side="top"` animates on close, like the other sides. Footers of `Dialog` and `Sheet` wrap on narrow screens.
- `Select` and `DatePicker` name their trigger with `aria-labelledby`, so screen readers announce the selected value. Previously an `aria-label` replaced it.
- `DatePicker` day buttons carry the full date and `aria-pressed` for the selected day.
- `CommandPalette` is a combobox over a listbox with `aria-activedescendant`, so assistive tech follows the highlighted command.
- `InputField` links its hint or error text to the control with `aria-describedby`.
- `Switch` links its description with `aria-describedby`; `Checkbox` uses its label as accessible name.
- `Toaster` is a labelled region, and error toasts use `role="alert"`.
- `Avatar` status dot has an accessible name. `Collapsible` links its trigger to its panel with `aria-controls`.
- `DropdownMenu` separators are real `separator` elements.
- `Badge` `schematic` variant had no styles and rendered as `soft`; it now has a square, dashed hairline frame.

### Changed
- `Icon` accepts an optional `label`. Without it the icon stays decorative (`aria-hidden`).
- `Tooltip` accepts `triggerLabel`.
- `Avatar` accepts `statusLabels` to localise the status text.
- `Breadcrumb` accepts `label` (default `Breadcrumb`) for its navigation landmark.
- `RadioGroup` accepts `label`, the accessible name of the group.

## [0.6.0] - 2026-12-25

### Added
- Icons: `megaphone`, `box`, `inbox`, `qr`, `edit`, `trash`, `download`, `printer`, `copy`.

## [0.5.1] - 2026-12-25

### Fixed
- `StatCard` renders word values in the UI face; only numbers use mono digits.
- `SearchInput` keeps its icon centred inside stretched flex rows.

### Added
- Translatable labels: `Pagination` (`label`, `previousLabel`, `nextLabel`), `DatePicker` (`previousLabel`, `nextLabel`), `Toaster` (`label`, `closeLabel`).

## [0.5.0] - 2026-12-25

### Added
- `AppShell` (grouped sidebar, command palette, mobile drawer) and `TopNav` with a sliding active indicator.
- `StatCard`, `EmptyState`, `SearchInput`, `SegmentedControl`, `Icon` (one stroke weight).
- `Button` sizes and `ghost` variant; `PageHeader` `actions` snippet; `InputField` `hint`/`error`.
- `switchTheme`: stepped left-to-right wipe on theme change.

### Changed
- Every component is Svelte 5 runes. Named slots are now snippets (`trigger`, `header`, `footer`, `actions`).
- New design tokens: calmer surfaces, rounded controls of equal height, sentence-case labels.
- `Card` no longer draws corner ticks unless `ticks` is set. Default theme is light.

### Fixed
- `InputField` `bind:value` never wrote back, which disabled every form built on it.
- `Sheet` and `Dialog` open/close animations; `Select` no longer submits its value twice.

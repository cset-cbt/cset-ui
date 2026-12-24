# Changelog

All notable changes to this project are documented here (Keep a Changelog format).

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

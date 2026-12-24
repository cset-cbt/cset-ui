# Changelog

All notable changes to this project are documented here (Keep a Changelog format).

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

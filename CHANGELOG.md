# Changelog

## 2.0.4

- Improve Marketplace description, relevant search keywords, installation guidance and product documentation.
- Clarify behavior and limitations; no changes to runtime functionality or extension IDs.

## [2.0.3] - 2026-12-24

- Rebranded all ten color theme labels, three file-icon labels, command palette entries, settings section, quick pickers, notifications, and theme information panel to WorldNote.
- Retained existing theme selection IDs, icon IDs, command IDs, settings keys, and color palettes for compatibility.

## [2.0.2] - 2026-12-24

- Updated the Marketplace icon to the official WorldNote logo. No theme colors, variants or settings changed.

All notable changes to the WorldNote Theme extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2026-07-23

### Complete Rewrite

- All 9 variants renamed with poetic names (Dusk, Frost, Abyss, Slate, Aura, Ash, Grove, Mist, Obsidian)
- Every variant now has **unique syntax colors** (not just background swaps)
- 500+ UI color tokens per variant (up from ~300)
- 30+ language support with comprehensive tokenColors
- Full semanticTokenColors for all variants

### Added

- **Mishu Dusk** (was Dark) - Warm brown-gray, flagship variant
- **Mishu Frost** (was Teal) - Cool blue-teal, icy crisp
- **Mishu Abyss** (was Ocean) - Deep ocean blue, mysterious
- **Mishu Slate** (was Carbon) - Dark industrial gray, minimal
- **Mishu Aura** (was Palenight) - Purple-violet, ethereal
- **Mishu Ash** (was Graphene) - Pure neutral gray, sterile
- **Mishu Grove** (was Deepforest) - Forest green, natural
- **Mishu Mist** (was Dark Soft) - Soft low-contrast, gentle
- **Mishu Obsidian** (was Midnight) - Near-black OLED, immersive

### Working Settings (NEW)

- **Accent Color** - 10 accent colors that sync cursor, buttons, badges, tabs, selections
- **Contrasted Tabs** - Makes active/inactive tabs visually distinct
- **Hide Shadows** - Removes widget and scrollbar shadows
- **Show Borders** - Adds borders between sidebar, activity bar, status bar
- **Compact Mode** - Reduces file explorer spacing
- **Bold Keywords** - Bold font weight for keywords (reload to apply)
- **Italic Comments** - Italic font style for comments (reload to apply)
- **High Contrast** - Increased foreground contrast (reload to apply)

### Icon Themes (NEW)

- **Mishu Icons** - Solid file icons (1150+ icons)
- **Mishu Icons Outlined** - Outlined variant
- **Mishu Icons Gradient** - Gradient variant

### Commands (NEW)

- `Mishu: Switch Theme` - Quick switcher with live preview
- `Mishu: Change Accent Color` - Accent picker with preview
- `Mishu: Set File Icon Theme` - Icon theme switcher with preview
- `Mishu: Toggle Contrasted Tabs`
- `Mishu: Toggle Hide Shadows`
- `Mishu: Toggle Show Borders`
- `Mishu: Toggle Compact Mode`
- `Mishu: Toggle Bold Keywords`
- `Mishu: Toggle Italic Comments`
- `Mishu: Toggle High Contrast`
- `Mishu: Open Settings`
- `Mishu: Reset to Defaults`

### Fixed

- Removed deprecated `activationEvents: ["onStartupFinished"]`
- Removed broken settings that never applied (cursorStyle, statusBarStyle, sidebarContrast, bracketPairGuides)
- Auto-migration from old theme names to new names

### Migration

Old theme names auto-migrate to new names:
- Mishu Teal -> Mishu Frost
- Mishu Ocean -> Mishu Abyss
- Mishu Carbon -> Mishu Slate
- Mishu Palenight -> Mishu Aura
- Mishu Graphene -> Mishu Ash
- Mishu Deepforest -> Mishu Grove
- Mishu Dark -> Mishu Dusk
- Mishu Dark Soft -> Mishu Mist
- Mishu Midnight -> Mishu Obsidian

---

## [1.0.1] - 2026-02-08

### Added

- Icon mappings for common file types
- Test file mappings
- README improvements

## [1.0.0] - 2026-02-08

### Added

- Initial release of Mishu Theme
- **Mishu Dark**: Balanced default theme with warm, low-contrast colors
- **Mishu Dark Soft**: Ultra-low contrast variant for sensitive eyes
- **Mishu Midnight**: Deep black variant optimized for OLED displays

### Features

- Semantic syntax highlighting based on code importance
- Complete UI theming (editor, sidebar, terminal, panels, etc.)
- Support for 15+ programming languages
- Bracket pair colorization
- Git decoration colors
- Debug and testing colors

---

## Version History Summary

| Version | Date       | Highlights                                              |
|---------|------------|---------------------------------------------------------|
| 2.0.0   | 2026-07-23 | Full rewrite: 9 unique variants, working settings, icons |
| 1.0.1   | 2026-02-08 | Added icon mappings, test mappings, README updates      |
| 1.0.0   | 2026-02-08 | Initial release with 3 dark variants                    |

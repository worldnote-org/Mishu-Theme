# WorldNote Theme

A customizable VS Code theme collection with nine dark palettes, one light palette, three file icon styles and adjustable accent colors.

[Install from VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=worldnote.worldnote-theme) · [Report an issue](https://github.com/worldnote-org/worldnote-theme/issues) · [WorldNote](https://worldnote.in)

```bash
code --install-extension worldnote.worldnote-theme
```

> **WorldNote migration:** This project is maintained by [WorldNote](https://worldnote.in). The WorldNote edition uses the extension ID `worldnote.worldnote-theme`, replacing [`codewithmishu.mishu-theme-pro`](https://marketplace.visualstudio.com/items?itemName=codewithmishu.mishu-theme-pro). When installing the WorldNote edition, disable or uninstall the legacy extension to avoid duplicate commands. Existing theme IDs, icon IDs, settings keys, and command IDs are retained for compatibility; their visible labels are now WorldNote-branded. Extension-specific stored state may require migration.


Designed for a quieter, readable editor, with distinct syntax palettes and configurable interface accents.

![Version](https://img.shields.io/badge/version-2.0.4-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![VS Code](https://img.shields.io/badge/VS%20Code-1.93%2B-blue)

---

## What This Theme Is

WorldNote Theme (formerly Mishu Theme Pro) is a color theme collection designed around one principle: **prioritize readable, low-contrast palettes without oversaturated colors**.

- No pure black (`#000000`)
- No pure white (`#ffffff`)
- No neon highlights
- No color overload
- Every variant has **unique syntax colors** (not just background swaps)

---

## Theme Variants

Each variant has its own distinct personality and syntax palette:

| Variant | Personality | Accent |
| ------- | ----------- | ------ |
| **WorldNote Dusk** | Warm brown-gray, flagship | `#7eb8da` |
| **WorldNote Frost** | Cool blue-teal, icy crisp | `#7cc8e8` |
| **WorldNote Abyss** | Deep ocean blue, mysterious | `#68a8d8` |
| **WorldNote Slate** | Dark industrial gray, minimal | `#78a8d0` |
| **WorldNote Aura** | Purple-violet, ethereal | `#b898d8` |
| **WorldNote Ash** | Pure neutral gray, sterile | `#88a8c8` |
| **WorldNote Grove** | Forest green, natural | `#78b8c8` |
| **WorldNote Mist** | Soft low-contrast, gentle | `#78a0c0` |
| **WorldNote Obsidian** | Near-black OLED, immersive | `#6898c0` |
| **WorldNote Light** | Warm off-white, eye-friendly | `#4888b8` |

---

## Features

### 9 Dark Variants + 1 Light Variant
Each variant has its own background, foreground, and complete syntax color palette. Not just background swaps.

### Working Customization Settings
8 settings that actually apply changes in real-time:

| Setting | What It Does |
| ------- | ------------ |
| **Accent Color** | Syncs cursor, buttons, badges, tabs, selections |
| **Contrasted Tabs** | Makes active/inactive tabs more distinct |
| **Hide Shadows** | Removes widget and scrollbar shadows |
| **Show Borders** | Adds borders between UI sections |
| **Compact Mode** | Reduces file explorer spacing |
| **Bold Keywords** | Bold font for keywords (reload to apply) |
| **Italic Comments** | Italic font for comments (reload to apply) |
| **High Contrast** | Increased foreground contrast (reload to apply) |

### 1150+ File Icons
Material-style file and folder icons with 3 variants: Solid, Outlined, and Gradient.

### Comprehensive Syntax Highlighting
Semantic token support for 30+ languages: JavaScript, TypeScript, Python, Rust, Go, C/C++, CSS, HTML, JSON, YAML, Markdown, SQL, Shell, PHP, Ruby, Swift, Kotlin, Dart, Svelte, Vue, TOML, Dockerfile, GraphQL, and more.

### 500+ UI Color Tokens
Complete coverage of editor, sidebar, activity bar, status bar, tabs, terminal, panels, notifications, quick input, git decorations, debug, testing, notebooks, chat, and more.

---

## Installation

### From VS Code Marketplace

1. Open VS Code
2. Press `Ctrl+Shift+X` (Windows/Linux) or `Cmd+Shift+X` (macOS)
3. Search for **"WorldNote Theme"**
4. Click **Install**
5. Press `Ctrl+K Ctrl+T` and select a WorldNote variant

### Commands

Access via Command Palette (`Ctrl+Shift+P`):

| Command | Description |
| ------- | ----------- |
| `WorldNote Theme: Switch Theme` | Quick switcher with live preview |
| `WorldNote Theme: Change Accent Color` | Pick accent with preview |
| `WorldNote Theme: Random Theme` | Pick a random variant |
| `WorldNote Theme: Set File Icon Theme` | Switch between Solid/Outlined/Gradient icons |
| `WorldNote Theme: Toggle Contrasted Tabs` | Distinct active/inactive tabs |
| `WorldNote Theme: Toggle Hide Shadows` | Flat UI without shadows |
| `WorldNote Theme: Toggle Show Borders` | Section borders |
| `WorldNote Theme: Toggle Compact Mode` | Tighter spacing |
| `WorldNote Theme: Toggle Bold Keywords` | Bold keywords |
| `WorldNote Theme: Toggle Italic Comments` | Italic comments |
| `WorldNote Theme: Toggle High Contrast` | Higher contrast |
| `WorldNote Theme: Show Theme Info` | Open info panel with theme details |
| `WorldNote Theme: Open Settings` | Open theme settings |
| `WorldNote Theme: Reset to Defaults` | Reset all settings |

---

## Screenshots

### Editor View
![Editor](images/sc1.png)

### Syntax Highlighting
![Syntax](images/sc2.png)

### Sidebar & Icons
![Sidebar](images/sc3.png)

### Terminal & Panels
![Terminal](images/sc4.png)

---

## Recommended Settings

```json
{
  "editor.semanticHighlighting.enabled": true,
  "editor.cursorBlinking": "smooth",
  "editor.cursorSmoothCaretAnimation": "on",
  "editor.bracketPairColorization.enabled": true,
  "editor.guides.bracketPairs": "active",
  "editor.minimap.renderCharacters": false,
  "editor.fontFamily": "'JetBrains Mono', 'Fira Code', Consolas, monospace",
  "editor.fontSize": 14,
  "editor.lineHeight": 1.6,
  "editor.fontLigatures": true
}
```

---

## Migration from v1.x

If you were using the old variant names, they auto-migrate:

| Old Name | New Name |
| -------- | -------- |
| Mishu Teal | WorldNote Frost |
| Mishu Ocean | WorldNote Abyss |
| Mishu Carbon | WorldNote Slate |
| Mishu Palenight | WorldNote Aura |
| Mishu Graphene | WorldNote Ash |
| Mishu Deepforest | WorldNote Grove |
| Mishu Dark | WorldNote Dusk |
| Mishu Dark Soft | WorldNote Mist |
| Mishu Midnight | WorldNote Obsidian |

---

## Contributing

```bash
git clone https://github.com/worldnote-org/worldnote-theme.git
cd worldnote-theme
code .
# Press F5 to launch Extension Development Host
```

---

## License

MIT License. See [LICENSE](LICENSE) for details.

---

**Maintained by [WorldNote](https://worldnote.in)**

## More WorldNote developer tools

- [WorldNote Commit](https://marketplace.visualstudio.com/items?itemName=worldnote.worldnote-commit)
- [WorldNote Tunnel](https://marketplace.visualstudio.com/items?itemName=worldnote.worldnote-tunnel)
- [WorldNote Launch](https://marketplace.visualstudio.com/items?itemName=worldnote.worldnote-launch)

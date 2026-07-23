import * as vscode from 'vscode';

interface QuickPickItemWithId extends vscode.QuickPickItem {
    id: string;
}

const ACCENT_COLORS: { [key: string]: { name: string; color: string } } = {
    teal: { name: 'Teal', color: '#7cc8e8' },
    cyan: { name: 'Cyan', color: '#7cd4d4' },
    blue: { name: 'Blue', color: '#7cb8e0' },
    purple: { name: 'Purple', color: '#b898d8' },
    pink: { name: 'Pink', color: '#d08898' },
    red: { name: 'Red', color: '#d08888' },
    orange: { name: 'Orange', color: '#d8a070' },
    yellow: { name: 'Yellow', color: '#d8c078' },
    green: { name: 'Green', color: '#88c8a0' },
    lime: { name: 'Lime', color: '#a0c890' }
};

const THEME_VARIANTS = [
    { label: '$(color-mode) Mishu Dusk', description: 'Warm brown-gray, flagship', id: 'Mishu Dusk' },
    { label: '$(color-mode) Mishu Frost', description: 'Cool blue-teal, icy crisp', id: 'Mishu Frost' },
    { label: '$(color-mode) Mishu Abyss', description: 'Deep ocean blue, mysterious', id: 'Mishu Abyss' },
    { label: '$(color-mode) Mishu Slate', description: 'Dark industrial gray', id: 'Mishu Slate' },
    { label: '$(color-mode) Mishu Aura', description: 'Purple-violet, ethereal', id: 'Mishu Aura' },
    { label: '$(color-mode) Mishu Ash', description: 'Pure neutral gray', id: 'Mishu Ash' },
    { label: '$(color-mode) Mishu Grove', description: 'Forest green, natural', id: 'Mishu Grove' },
    { label: '$(color-mode) Mishu Mist', description: 'Soft low-contrast, gentle', id: 'Mishu Mist' },
    { label: '$(color-mode) Mishu Obsidian', description: 'Near-black OLED, immersive', id: 'Mishu Obsidian' }
];

const ICON_THEMES = [
    { label: '$(file-media) Mishu Icons', description: 'Solid file icons', id: 'mishu-icons' },
    { label: '$(file-media) Mishu Icons Outlined', description: 'Outlined file icons', id: 'mishu-icons-outlined' },
    { label: '$(file-media) Mishu Icons Gradient', description: 'Gradient file icons', id: 'mishu-icons-gradient' }
];

const OLD_TO_NEW_THEME_MAP: { [key: string]: string } = {
    'Mishu Teal': 'Mishu Frost',
    'Mishu Ocean': 'Mishu Abyss',
    'Mishu Carbon': 'Mishu Slate',
    'Mishu Palenight': 'Mishu Aura',
    'Mishu Graphene': 'Mishu Ash',
    'Mishu Deepforest': 'Mishu Grove',
    'Mishu Dark': 'Mishu Dusk',
    'Mishu Dark Soft': 'Mishu Mist',
    'Mishu Midnight': 'Mishu Obsidian'
};

const OLD_TO_NEW_ICON_MAP: { [key: string]: string } = {
    'mishu-icons-teal': 'mishu-icons'
};

const THEME_BACKGROUNDS: { [key: string]: { editor: string; sidebar: string; widget: string; activityBar: string; statusBar: string } } = {
    'Mishu Dusk':       { editor: '#1c1e24', sidebar: '#16181e', widget: '#1e2028', activityBar: '#12141a', statusBar: '#12141a' },
    'Mishu Frost':      { editor: '#1a2332', sidebar: '#141c28', widget: '#1e2636', activityBar: '#101820', statusBar: '#101820' },
    'Mishu Abyss':      { editor: '#0c1018', sidebar: '#080c14', widget: '#10141c', activityBar: '#060a10', statusBar: '#060a10' },
    'Mishu Slate':      { editor: '#1a1a1e', sidebar: '#141418', widget: '#1e1e22', activityBar: '#101014', statusBar: '#101014' },
    'Mishu Aura':       { editor: '#1e1a2a', sidebar: '#181424', widget: '#221e2e', activityBar: '#14101e', statusBar: '#14101e' },
    'Mishu Ash':        { editor: '#1e1e1e', sidebar: '#181818', widget: '#222222', activityBar: '#141414', statusBar: '#141414' },
    'Mishu Grove':      { editor: '#141e18', sidebar: '#101a14', widget: '#18221c', activityBar: '#0c1610', statusBar: '#0c1610' },
    'Mishu Mist':       { editor: '#202228', sidebar: '#1a1c22', widget: '#24262c', activityBar: '#16181e', statusBar: '#16181e' },
    'Mishu Obsidian':   { editor: '#0a0a0e', sidebar: '#08080c', widget: '#0e0e12', activityBar: '#06060a', statusBar: '#06060a' }
};

function getCurrentThemeName(): string {
    return vscode.workspace.getConfiguration('workbench').get<string>('colorTheme', 'Mishu Dusk');
}

function getThemeColors(): { editor: string; sidebar: string; widget: string; activityBar: string; statusBar: string } {
    const name = getCurrentThemeName();
    return THEME_BACKGROUNDS[name] || THEME_BACKGROUNDS['Mishu Dusk'];
}

function hexToRgba(hex: string, alpha: string): string {
    return `${hex}${alpha}`;
}

export function activate(context: vscode.ExtensionContext) {
    migrateOldSettings();
    applyAllSettings();

    let originalTheme: string | undefined;
    let originalIconTheme: string | undefined;

    const switchThemeCmd = vscode.commands.registerCommand('mishu-theme.switchTheme', async () => {
        originalTheme = vscode.workspace.getConfiguration('workbench').get<string>('colorTheme');

        const quickPick = vscode.window.createQuickPick();
        quickPick.items = THEME_VARIANTS;
        quickPick.placeholder = 'Select a Mishu Theme variant (arrow keys to preview)';
        quickPick.title = 'Mishu Theme: Switch Theme';
        quickPick.matchOnDescription = true;

        quickPick.onDidChangeActive(async (items) => {
            if (items[0]) {
                const theme = (items[0] as QuickPickItemWithId).id;
                await vscode.workspace.getConfiguration('workbench').update(
                    'colorTheme', theme, vscode.ConfigurationTarget.Global
                );
            }
        });

        quickPick.onDidAccept(async () => {
            const selected = quickPick.selectedItems[0] as QuickPickItemWithId | undefined;
            if (selected) {
                await vscode.workspace.getConfiguration('workbench').update(
                    'colorTheme', selected.id, vscode.ConfigurationTarget.Global
                );
                vscode.window.showInformationMessage(`Switched to ${selected.id}`);
            }
            quickPick.hide();
        });

        quickPick.onDidHide(async () => {
            if (!quickPick.selectedItems.length && originalTheme) {
                await vscode.workspace.getConfiguration('workbench').update(
                    'colorTheme', originalTheme, vscode.ConfigurationTarget.Global
                );
            }
            quickPick.dispose();
        });

        quickPick.show();
    });

    const setColorThemeCmd = vscode.commands.registerCommand('mishu-theme.setColorTheme', async () => {
        vscode.commands.executeCommand('mishu-theme.switchTheme');
    });

    const changeAccentCmd = vscode.commands.registerCommand('mishu-theme.changeAccent', async () => {
        const items = Object.entries(ACCENT_COLORS).map(([key, value]) => ({
            label: `$(circle-filled) ${value.name}`,
            description: value.color,
            id: key
        }));

        const quickPick = vscode.window.createQuickPick();
        quickPick.items = items;
        quickPick.placeholder = 'Select an accent color (arrow keys to preview)';
        quickPick.title = 'Mishu Theme: Change Accent Color';

        quickPick.onDidChangeActive(async (activeItems) => {
            if (activeItems[0]) {
                await applyAccentColor((activeItems[0] as QuickPickItemWithId).id);
            }
        });

        quickPick.onDidAccept(async () => {
            const selected = quickPick.selectedItems[0] as QuickPickItemWithId | undefined;
            if (selected) {
                await vscode.workspace.getConfiguration('mishuTheme').update(
                    'accentColor', selected.id, vscode.ConfigurationTarget.Global
                );
                await applyAccentColor(selected.id);
                vscode.window.showInformationMessage(`Accent color changed to ${ACCENT_COLORS[selected.id].name}`);
            }
            quickPick.hide();
        });

        quickPick.onDidHide(() => { quickPick.dispose(); });
        quickPick.show();
    });

    const setFileIconThemeCmd = vscode.commands.registerCommand('mishu-theme.setFileIconTheme', async () => {
        originalIconTheme = vscode.workspace.getConfiguration('workbench').get<string>('iconTheme');

        const quickPick = vscode.window.createQuickPick();
        quickPick.items = ICON_THEMES;
        quickPick.placeholder = 'Select a file icon theme (arrow keys to preview)';
        quickPick.title = 'Mishu Theme: Set File Icon Theme';

        quickPick.onDidChangeActive(async (items) => {
            if (items[0]) {
                await vscode.workspace.getConfiguration('workbench').update(
                    'iconTheme', (items[0] as QuickPickItemWithId).id, vscode.ConfigurationTarget.Global
                );
            }
        });

        quickPick.onDidAccept(async () => {
            const selected = quickPick.selectedItems[0] as QuickPickItemWithId | undefined;
            if (selected) {
                await vscode.workspace.getConfiguration('workbench').update(
                    'iconTheme', selected.id, vscode.ConfigurationTarget.Global
                );
                vscode.window.showInformationMessage(`File icons set to ${selected.description}`);
            }
            quickPick.hide();
        });

        quickPick.onDidHide(async () => {
            if (!quickPick.selectedItems.length && originalIconTheme !== undefined) {
                await vscode.workspace.getConfiguration('workbench').update(
                    'iconTheme', originalIconTheme, vscode.ConfigurationTarget.Global
                );
            }
            quickPick.dispose();
        });

        quickPick.show();
    });

    const toggleContrastedTabsCmd = vscode.commands.registerCommand('mishu-theme.toggleContrastedTabs', async () => {
        const config = vscode.workspace.getConfiguration('mishuTheme');
        const current = config.get<boolean>('contrastedTabs', false);
        await config.update('contrastedTabs', !current, vscode.ConfigurationTarget.Global);
        await applyContrastedTabs(!current);
        vscode.window.showInformationMessage(`Contrasted tabs ${!current ? 'enabled' : 'disabled'}`);
    });

    const toggleHideShadowsCmd = vscode.commands.registerCommand('mishu-theme.toggleHideShadows', async () => {
        const config = vscode.workspace.getConfiguration('mishuTheme');
        const current = config.get<boolean>('hideShadows', false);
        await config.update('hideShadows', !current, vscode.ConfigurationTarget.Global);
        await applyHideShadows(!current);
        vscode.window.showInformationMessage(`Hide shadows ${!current ? 'enabled' : 'disabled'}`);
    });

    const toggleShowBordersCmd = vscode.commands.registerCommand('mishu-theme.toggleShowBorders', async () => {
        const config = vscode.workspace.getConfiguration('mishuTheme');
        const current = config.get<boolean>('showBorders', false);
        await config.update('showBorders', !current, vscode.ConfigurationTarget.Global);
        await applyShowBorders(!current);
        vscode.window.showInformationMessage(`Show borders ${!current ? 'enabled' : 'disabled'}`);
    });

    const toggleCompactCmd = vscode.commands.registerCommand('mishu-theme.toggleCompact', async () => {
        const config = vscode.workspace.getConfiguration('mishuTheme');
        const current = config.get<boolean>('compactMode', false);
        await config.update('compactMode', !current, vscode.ConfigurationTarget.Global);
        await applyCompactMode(!current);
        vscode.window.showInformationMessage(`Compact mode ${!current ? 'enabled' : 'disabled'}`);
    });

    const toggleBoldCmd = vscode.commands.registerCommand('mishu-theme.toggleBoldKeywords', async () => {
        const config = vscode.workspace.getConfiguration('mishuTheme');
        const current = config.get<boolean>('boldKeywords', true);
        await config.update('boldKeywords', !current, vscode.ConfigurationTarget.Global);
        vscode.window.showInformationMessage(`Bold keywords ${!current ? 'enabled' : 'disabled'}. Reload to apply.`);
    });

    const toggleItalicCmd = vscode.commands.registerCommand('mishu-theme.toggleItalicComments', async () => {
        const config = vscode.workspace.getConfiguration('mishuTheme');
        const current = config.get<boolean>('italicComments', true);
        await config.update('italicComments', !current, vscode.ConfigurationTarget.Global);
        vscode.window.showInformationMessage(`Italic comments ${!current ? 'enabled' : 'disabled'}. Reload to apply.`);
    });

    const toggleContrastCmd = vscode.commands.registerCommand('mishu-theme.toggleHighContrast', async () => {
        const config = vscode.workspace.getConfiguration('mishuTheme');
        const current = config.get<boolean>('highContrast', false);
        await config.update('highContrast', !current, vscode.ConfigurationTarget.Global);
        vscode.window.showInformationMessage(`High contrast ${!current ? 'enabled' : 'disabled'}. Reload to apply.`);
    });

    const enableIconsCmd = vscode.commands.registerCommand('mishu-theme.enableFileIcons', async () => {
        vscode.commands.executeCommand('mishu-theme.setFileIconTheme');
    });

    const resetCmd = vscode.commands.registerCommand('mishu-theme.resetSettings', async () => {
        const confirm = await vscode.window.showWarningMessage(
            'Reset all Mishu Theme settings to defaults?',
            { modal: true }, 'Yes', 'No'
        );
        if (confirm === 'Yes') {
            const config = vscode.workspace.getConfiguration('mishuTheme');
            for (const key of ['accentColor', 'contrastedTabs', 'hideShadows', 'showBorders', 'compactMode', 'boldKeywords', 'italicComments', 'highContrast']) {
                await config.update(key, undefined, vscode.ConfigurationTarget.Global);
            }
            const wb = vscode.workspace.getConfiguration('workbench');
            await wb.update('colorCustomizations', undefined, vscode.ConfigurationTarget.Global);
            await wb.update('list.indent', undefined, vscode.ConfigurationTarget.Global);
            vscode.window.showInformationMessage('Mishu Theme settings reset to defaults');
        }
    });

    const openSettingsCmd = vscode.commands.registerCommand('mishu-theme.openSettings', () => {
        vscode.commands.executeCommand('workbench.action.openSettings', 'mishuTheme');
    });

    const showInfoCmd = vscode.commands.registerCommand('mishu-theme.showInfo', () => {
        const panel = vscode.window.createWebviewPanel(
            'mishuThemeInfo', 'Mishu Theme', vscode.ViewColumn.One, { enableScripts: true }
        );
        panel.webview.html = getThemeInfoHtml();
        panel.webview.onDidReceiveMessage(message => {
            if (message.command === 'setColorTheme') {
                vscode.commands.executeCommand('mishu-theme.switchTheme');
            } else if (message.command === 'setFileIconTheme') {
                vscode.commands.executeCommand('mishu-theme.setFileIconTheme');
            }
        });
    });

    context.subscriptions.push(
        switchThemeCmd, setColorThemeCmd, changeAccentCmd, setFileIconThemeCmd,
        toggleContrastedTabsCmd, toggleHideShadowsCmd, toggleShowBordersCmd,
        toggleCompactCmd, toggleBoldCmd, toggleItalicCmd, toggleContrastCmd,
        enableIconsCmd, resetCmd, openSettingsCmd, showInfoCmd
    );

    context.subscriptions.push(
        vscode.workspace.onDidChangeConfiguration(e => {
            if (e.affectsConfiguration('mishuTheme.accentColor')) {
                const accent = vscode.workspace.getConfiguration('mishuTheme').get<string>('accentColor');
                if (accent && ACCENT_COLORS[accent]) { applyAccentColor(accent); }
            }
            if (e.affectsConfiguration('workbench.colorTheme')) {
                applyAllSettings();
            }
        })
    );
}

async function migrateOldSettings(): Promise<void> {
    const config = vscode.workspace.getConfiguration('workbench');
    const currentTheme = config.get<string>('colorTheme', '');
    if (OLD_TO_NEW_THEME_MAP[currentTheme]) {
        await config.update('colorTheme', OLD_TO_NEW_THEME_MAP[currentTheme], vscode.ConfigurationTarget.Global);
    }
    const currentIcon = config.get<string>('iconTheme', '');
    if (OLD_TO_NEW_ICON_MAP[currentIcon]) {
        await config.update('iconTheme', OLD_TO_NEW_ICON_MAP[currentIcon], vscode.ConfigurationTarget.Global);
    }
}

function applyAllSettings(): void {
    const config = vscode.workspace.getConfiguration('mishuTheme');
    const accent = config.get<string>('accentColor');
    if (accent && ACCENT_COLORS[accent]) { applyAccentColor(accent); }
    applyContrastedTabs(config.get<boolean>('contrastedTabs', false));
    applyHideShadows(config.get<boolean>('hideShadows', false));
    applyShowBorders(config.get<boolean>('showBorders', false));
    applyCompactMode(config.get<boolean>('compactMode', false));
}

async function applyAccentColor(accentId: string): Promise<void> {
    const color = ACCENT_COLORS[accentId]?.color;
    if (!color) return;
    const wb = vscode.workspace.getConfiguration('workbench');
    const current = wb.get<{ [key: string]: string }>('colorCustomizations') || {};
    const accentCustomizations: { [key: string]: string } = {
        'activityBar.activeBorder': color,
        'activityBar.activeFocusBorder': color,
        'activityBarBadge.background': color,
        'badge.background': color,
        'breadcrumb.focusForeground': color,
        'button.background': color,
        'button.hoverBackground': color,
        'checkbox.background': color,
        'editorCursor.foreground': color,
        'editor.findMatchBackground': hexToRgba(color, '40'),
        'editor.findMatchBorder': color,
        'editor.findMatchHighlightBackground': hexToRgba(color, '20'),
        'editor.findMatchHighlightBorder': hexToRgba(color, '40'),
        'editorSuggestWidget.selectedBackground': hexToRgba(color, '33'),
        'editorWidget.focusBorder': color,
        'extensionButton.prominentBackground': color,
        'focusBorder': hexToRgba(color, '60'),
        'input.activeBorder': color,
        'inputOption.activeBorder': hexToRgba(color, '60'),
        'list.activeSelectionBackground': hexToRgba(color, '33'),
        'list.highlightForeground': color,
        'menu.selectionBackground': hexToRgba(color, '33'),
        'minimap.findMatchHighlight': hexToRgba(color, '60'),
        'notificationLink.foreground': color,
        'panel.activeBorder': color,
        'panelTitle.activeBorder': color,
        'peekView.border': hexToRgba(color, '60'),
        'peekViewEditor.matchHighlightBackground': hexToRgba(color, '30'),
        'progressBar.background': color,
        'scrollbarSlider.activeBackground': hexToRgba(color, '66'),
        'settings.modifiedItemIndicator': color,
        'sideBar.activeSelectionBackground': hexToRgba(color, '33'),
        'sideBar.activeSelectionForeground': color,
        'sideBarSectionHeader.border': hexToRgba(color, '30'),
        'statusBarItem.remoteBackground': color,
        'statusBarItem.remoteForeground': getThemeColors().statusBar,
        'tab.activeBorderTop': color,
        'tab.activeModifiedBorder': color,
        'textLink.activeForeground': color,
        'textLink.foreground': color,
        'widget.border': hexToRgba(color, '30')
    };
    await wb.update('colorCustomizations', { ...current, ...accentCustomizations }, vscode.ConfigurationTarget.Global);
}

async function applyContrastedTabs(enabled: boolean): Promise<void> {
    const wb = vscode.workspace.getConfiguration('workbench');
    const current = wb.get<{ [key: string]: string }>('colorCustomizations') || {};
    const colors = getThemeColors();
    if (enabled) {
        current['tab.activeBackground'] = colors.editor;
        current['tab.inactiveBackground'] = colors.sidebar;
        current['tab.activeBorder'] = '#00000000';
    } else {
        delete current['tab.activeBackground'];
        delete current['tab.inactiveBackground'];
        delete current['tab.activeBorder'];
    }
    await wb.update('colorCustomizations', current, vscode.ConfigurationTarget.Global);
}

async function applyHideShadows(enabled: boolean): Promise<void> {
    const wb = vscode.workspace.getConfiguration('workbench');
    const current = wb.get<{ [key: string]: string }>('colorCustomizations') || {};
    if (enabled) {
        current['widget.shadow'] = '#00000000';
        current['scrollbar.shadow'] = '#00000000';
        current['editorStickyScroll.shadow'] = '#00000000';
    } else {
        delete current['widget.shadow'];
        delete current['scrollbar.shadow'];
        delete current['editorStickyScroll.shadow'];
    }
    await wb.update('colorCustomizations', current, vscode.ConfigurationTarget.Global);
}

async function applyShowBorders(enabled: boolean): Promise<void> {
    const wb = vscode.workspace.getConfiguration('workbench');
    const current = wb.get<{ [key: string]: string }>('colorCustomizations') || {};
    const colors = getThemeColors();
    const borderColor = '#ffffff15';
    if (enabled) {
        current['sideBar.border'] = borderColor;
        current['activityBar.border'] = borderColor;
        current['statusBar.border'] = borderColor;
        current['editorGroup.border'] = borderColor;
        current['panel.border'] = borderColor;
    } else {
        delete current['sideBar.border'];
        delete current['activityBar.border'];
        delete current['statusBar.border'];
        delete current['editorGroup.border'];
        delete current['panel.border'];
    }
    await wb.update('colorCustomizations', current, vscode.ConfigurationTarget.Global);
}

async function applyCompactMode(enabled: boolean): Promise<void> {
    const wb = vscode.workspace.getConfiguration('workbench');
    await wb.update('list.indent', enabled ? 4 : 8, vscode.ConfigurationTarget.Global);
}

function getThemeInfoHtml(): string {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mishu Theme</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 20px; background: #1a1d23; color: #d4d4d8; line-height: 1.6; }
        h1 { color: #7eb8da; margin-bottom: 10px; }
        h2 { color: #88b0d0; margin-top: 30px; }
        .feature { background: #252830; padding: 15px; border-radius: 8px; margin: 10px 0; border-left: 3px solid #7eb8da; }
        code { background: #2d3139; padding: 2px 6px; border-radius: 4px; font-family: 'Fira Code', monospace; }
        .btn { background: #7eb8da; color: #12141a; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-size: 14px; margin: 5px; }
        .btn:hover { opacity: 0.8; }
        .btn-secondary { background: #252830; color: #d4d4d8; border: 1px solid #7eb8da; }
    </style>
</head>
<body>
    <h1>Mishu Theme</h1>
    <p>A calm, low-contrast dark theme designed for eye comfort during long coding sessions.</p>
    <div>
        <button class="btn" onclick="setTheme()">Set Color Theme</button>
        <button class="btn btn-secondary" onclick="setIcons()">Set File Icon Theme</button>
    </div>
    <h2>Theme Variants</h2>
    <div class="feature">
        <strong>Mishu Dusk</strong> - Warm brown-gray, flagship<br>
        <strong>Mishu Frost</strong> - Cool blue-teal, icy crisp<br>
        <strong>Mishu Abyss</strong> - Deep ocean blue, mysterious<br>
        <strong>Mishu Slate</strong> - Dark industrial gray<br>
        <strong>Mishu Aura</strong> - Purple-violet, ethereal<br>
        <strong>Mishu Ash</strong> - Pure neutral gray<br>
        <strong>Mishu Grove</strong> - Forest green, natural<br>
        <strong>Mishu Mist</strong> - Soft low-contrast, gentle<br>
        <strong>Mishu Obsidian</strong> - Near-black OLED, immersive
    </div>
    <h2>Commands</h2>
    <div class="feature">
        <code>Mishu: Switch Theme</code> - Quick theme switcher with live preview<br>
        <code>Mishu: Change Accent Color</code> - Pick accent with preview<br>
        <code>Mishu: Set File Icon Theme</code> - Switch Solid/Outlined/Gradient<br>
        <code>Mishu: Toggle Contrasted Tabs</code> - Distinct active/inactive tabs<br>
        <code>Mishu: Toggle Hide Shadows</code> - Flat UI without shadows<br>
        <code>Mishu: Toggle Show Borders</code> - Section borders<br>
        <code>Mishu: Toggle Compact Mode</code> - Tighter spacing<br>
        <code>Mishu: Open Settings</code> - Open theme settings
    </div>
    <p style="margin-top: 40px; opacity: 0.7;">Made by CodeWithMishu</p>
    <script>
        const vscode = acquireVsCodeApi();
        function setTheme() { vscode.postMessage({ command: 'setColorTheme' }); }
        function setIcons() { vscode.postMessage({ command: 'setFileIconTheme' }); }
    </script>
</body>
</html>`;
}

export function deactivate() {}

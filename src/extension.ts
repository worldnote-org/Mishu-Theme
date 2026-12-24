import * as vscode from 'vscode';

interface QuickPickItemWithId extends vscode.QuickPickItem {
    id: string;
}

const ACCENT_COLORS: Record<string, { name: string; color: string }> = {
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
    { label: '$(color-mode) WorldNote Dusk', description: 'Warm brown-gray, flagship', id: 'Mishu Dusk' },
    { label: '$(color-mode) WorldNote Frost', description: 'Cool blue-teal, icy crisp', id: 'Mishu Frost' },
    { label: '$(color-mode) WorldNote Abyss', description: 'Deep ocean blue, mysterious', id: 'Mishu Abyss' },
    { label: '$(color-mode) WorldNote Slate', description: 'Dark industrial gray', id: 'Mishu Slate' },
    { label: '$(color-mode) WorldNote Aura', description: 'Purple-violet, ethereal', id: 'Mishu Aura' },
    { label: '$(color-mode) WorldNote Ash', description: 'Pure neutral gray', id: 'Mishu Ash' },
    { label: '$(color-mode) WorldNote Grove', description: 'Forest green, natural', id: 'Mishu Grove' },
    { label: '$(color-mode) WorldNote Mist', description: 'Soft low-contrast, gentle', id: 'Mishu Mist' },
    { label: '$(color-mode) WorldNote Obsidian', description: 'Near-black OLED, immersive', id: 'Mishu Obsidian' },
    { label: '$(color-mode) WorldNote Light', description: 'Warm off-white, eye-friendly', id: 'Mishu Light' }
];

const ICON_THEMES = [
    { label: '$(file-media) WorldNote Icons', description: 'Solid file icons', id: 'mishu-icons' },
    { label: '$(file-media) WorldNote Icons Outlined', description: 'Outlined file icons', id: 'mishu-icons-outlined' },
    { label: '$(file-media) WorldNote Icons Gradient', description: 'Gradient file icons', id: 'mishu-icons-gradient' }
];

const OLD_TO_NEW_THEME_MAP: Record<string, string> = {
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

const OLD_TO_NEW_ICON_MAP: Record<string, string> = {
    'mishu-icons-teal': 'mishu-icons'
};

const THEME_BACKGROUNDS: Record<string, { editor: string; sidebar: string; widget: string; activityBar: string; statusBar: string }> = {
    'Mishu Dusk':       { editor: '#1c1e24', sidebar: '#16181e', widget: '#1e2028', activityBar: '#12141a', statusBar: '#12141a' },
    'Mishu Frost':      { editor: '#1a2332', sidebar: '#141c28', widget: '#1e2636', activityBar: '#101820', statusBar: '#101820' },
    'Mishu Abyss':      { editor: '#0c1018', sidebar: '#080c14', widget: '#10141c', activityBar: '#060a10', statusBar: '#060a10' },
    'Mishu Slate':      { editor: '#1a1a1e', sidebar: '#141418', widget: '#1e1e22', activityBar: '#101014', statusBar: '#101014' },
    'Mishu Aura':       { editor: '#1e1a2a', sidebar: '#181424', widget: '#221e2e', activityBar: '#14101e', statusBar: '#14101e' },
    'Mishu Ash':        { editor: '#1e1e1e', sidebar: '#181818', widget: '#222222', activityBar: '#141414', statusBar: '#141414' },
    'Mishu Grove':      { editor: '#141e18', sidebar: '#101a14', widget: '#18221c', activityBar: '#0c1610', statusBar: '#0c1610' },
    'Mishu Mist':       { editor: '#202228', sidebar: '#1a1c22', widget: '#24262c', activityBar: '#16181e', statusBar: '#16181e' },
    'Mishu Obsidian':   { editor: '#0a0a0e', sidebar: '#08080c', widget: '#0e0e12', activityBar: '#06060a', statusBar: '#06060a' },
    'Mishu Light':      { editor: '#f5f1e8', sidebar: '#f0ece4', widget: '#faf8f2', activityBar: '#e8e4dc', statusBar: '#e8e4dc' }
};

const BORDER_COLOR = '#ffffff15';
const TRANSPARENT = '#00000000';
const DEFAULT_LIST_INDENT = 8;
const COMPACT_LIST_INDENT = 4;

const ACCENT_COLOR_KEYS = [
    'activityBar.activeBorder', 'activityBar.activeFocusBorder', 'activityBarBadge.background',
    'badge.background', 'breadcrumb.focusForeground', 'button.background', 'button.hoverBackground',
    'checkbox.background', 'editorCursor.foreground', 'editor.findMatchBackground',
    'editor.findMatchBorder', 'editor.findMatchHighlightBackground', 'editor.findMatchHighlightBorder',
    'editorSuggestWidget.selectedBackground', 'editorWidget.focusBorder',
    'extensionButton.prominentBackground', 'focusBorder', 'input.activeBorder',
    'inputOption.activeBorder', 'list.activeSelectionBackground', 'list.highlightForeground',
    'menu.selectionBackground', 'minimap.findMatchHighlight', 'notificationLink.foreground',
    'panel.activeBorder', 'panelTitle.activeBorder', 'peekView.border',
    'peekViewEditor.matchHighlightBackground', 'progressBar.background',
    'scrollbarSlider.activeBackground', 'settings.modifiedItemIndicator',
    'sideBar.activeSelectionBackground', 'sideBar.activeSelectionForeground',
    'sideBarSectionHeader.border', 'statusBarItem.remoteBackground',
    'statusBarItem.remoteForeground', 'tab.activeBorderTop', 'tab.activeModifiedBorder',
    'textLink.activeForeground', 'textLink.foreground', 'widget.border'
];

const CONTRASTED_TABS_KEYS = ['tab.activeBackground', 'tab.inactiveBackground', 'tab.activeBorder'];
const HIDE_SHADOWS_KEYS = ['widget.shadow', 'scrollbar.shadow', 'editorStickyScroll.shadow'];
const SHOW_BORDERS_KEYS = ['sideBar.border', 'activityBar.border', 'statusBar.border', 'editorGroup.border', 'panel.border'];

function hexWithAlpha(hex: string, alpha: string): string {
    return `${hex}${alpha}`;
}

function getCurrentThemeName(): string {
    return vscode.workspace.getConfiguration('workbench').get<string>('colorTheme', 'Mishu Dusk');
}

function getThemeColors() {
    const name = getCurrentThemeName();
    return THEME_BACKGROUNDS[name] || THEME_BACKGROUNDS['Mishu Dusk'];
}

async function safeUpdate(section: string, key: string, value: unknown, target = vscode.ConfigurationTarget.Global): Promise<void> {
    try {
        await vscode.workspace.getConfiguration(section).update(key, value, target);
    } catch (e) {
        // eslint-disable-next-line no-console
        console.error(`Failed to update ${section}.${key}:`, e);
    }
}

function getCurrentColorCustomizations(): Record<string, string> {
    return vscode.workspace.getConfiguration('workbench').get<Record<string, string>>('colorCustomizations') || {};
}

export function activate(context: vscode.ExtensionContext) {
    migrateOldSettings().catch(/* eslint-disable-line no-console */ console.error);
    applyAllSettings().catch(/* eslint-disable-line no-console */ console.error);

    let originalTheme: string | undefined;
    let originalIconTheme: string | undefined;

    const switchThemeCmd = vscode.commands.registerCommand('mishu-theme.switchTheme', async () => {
        originalTheme = vscode.workspace.getConfiguration('workbench').get<string>('colorTheme');

        const quickPick = vscode.window.createQuickPick<QuickPickItemWithId>();
        quickPick.items = THEME_VARIANTS;
        quickPick.placeholder = 'Select a WorldNote Theme variant (arrow keys to preview)';
        quickPick.title = 'WorldNote Theme: Switch Theme';
        quickPick.matchOnDescription = true;

        quickPick.onDidChangeActive(async (items) => {
            if (items[0]) {
                await safeUpdate('workbench', 'colorTheme', items[0].id);
            }
        });

        quickPick.onDidAccept(async () => {
            const selected = quickPick.selectedItems[0];
            if (selected) {
                await safeUpdate('workbench', 'colorTheme', selected.id);
                vscode.window.showInformationMessage(`Switched to ${selected.label.replace('$(color-mode) ', '')}`);
            }
            quickPick.hide();
        });

        quickPick.onDidHide(async () => {
            if (!quickPick.selectedItems.length && originalTheme) {
                await safeUpdate('workbench', 'colorTheme', originalTheme);
            }
            quickPick.dispose();
        });

        quickPick.show();
    });

    const setColorThemeCmd = vscode.commands.registerCommand('mishu-theme.setColorTheme', () => {
        vscode.commands.executeCommand('mishu-theme.switchTheme');
    });

    const changeAccentCmd = vscode.commands.registerCommand('mishu-theme.changeAccent', async () => {
        const items = Object.entries(ACCENT_COLORS).map(([key, value]) => ({
            label: `$(circle-filled) ${value.name}`,
            description: value.color,
            id: key
        }));

        const quickPick = vscode.window.createQuickPick<QuickPickItemWithId>();
        quickPick.items = items;
        quickPick.placeholder = 'Select an accent color (arrow keys to preview)';
        quickPick.title = 'WorldNote Theme: Change Accent Color';

        quickPick.onDidChangeActive(async (activeItems) => {
            if (activeItems[0]) {
                await applyAccentColor(activeItems[0].id);
            }
        });

        quickPick.onDidAccept(async () => {
            const selected = quickPick.selectedItems[0];
            if (selected) {
                await safeUpdate('mishuTheme', 'accentColor', selected.id);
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

        const quickPick = vscode.window.createQuickPick<QuickPickItemWithId>();
        quickPick.items = ICON_THEMES;
        quickPick.placeholder = 'Select a file icon theme (arrow keys to preview)';
        quickPick.title = 'WorldNote Theme: Set File Icon Theme';

        quickPick.onDidChangeActive(async (items) => {
            if (items[0]) {
                await safeUpdate('workbench', 'iconTheme', items[0].id);
            }
        });

        quickPick.onDidAccept(async () => {
            const selected = quickPick.selectedItems[0];
            if (selected) {
                await safeUpdate('workbench', 'iconTheme', selected.id);
                vscode.window.showInformationMessage(`File icons set to ${selected.description}`);
            }
            quickPick.hide();
        });

        quickPick.onDidHide(async () => {
            if (!quickPick.selectedItems.length && originalIconTheme !== undefined) {
                await safeUpdate('workbench', 'iconTheme', originalIconTheme);
            }
            quickPick.dispose();
        });

        quickPick.show();
    });

    const toggleContrastedTabsCmd = vscode.commands.registerCommand('mishu-theme.toggleContrastedTabs', async () => {
        const current = vscode.workspace.getConfiguration('mishuTheme').get<boolean>('contrastedTabs', false);
        await safeUpdate('mishuTheme', 'contrastedTabs', !current);
        await applyContrastedTabs(!current);
        vscode.window.showInformationMessage(`Contrasted tabs ${!current ? 'enabled' : 'disabled'}`);
    });

    const toggleHideShadowsCmd = vscode.commands.registerCommand('mishu-theme.toggleHideShadows', async () => {
        const current = vscode.workspace.getConfiguration('mishuTheme').get<boolean>('hideShadows', false);
        await safeUpdate('mishuTheme', 'hideShadows', !current);
        await applyHideShadows(!current);
        vscode.window.showInformationMessage(`Hide shadows ${!current ? 'enabled' : 'disabled'}`);
    });

    const toggleShowBordersCmd = vscode.commands.registerCommand('mishu-theme.toggleShowBorders', async () => {
        const current = vscode.workspace.getConfiguration('mishuTheme').get<boolean>('showBorders', false);
        await safeUpdate('mishuTheme', 'showBorders', !current);
        await applyShowBorders(!current);
        vscode.window.showInformationMessage(`Show borders ${!current ? 'enabled' : 'disabled'}`);
    });

    const toggleCompactCmd = vscode.commands.registerCommand('mishu-theme.toggleCompact', async () => {
        const current = vscode.workspace.getConfiguration('mishuTheme').get<boolean>('compactMode', false);
        await safeUpdate('mishuTheme', 'compactMode', !current);
        await applyCompactMode(!current);
        vscode.window.showInformationMessage(`Compact mode ${!current ? 'enabled' : 'disabled'}`);
    });

    const toggleBoldCmd = vscode.commands.registerCommand('mishu-theme.toggleBoldKeywords', async () => {
        const current = vscode.workspace.getConfiguration('mishuTheme').get<boolean>('boldKeywords', true);
        await safeUpdate('mishuTheme', 'boldKeywords', !current);
        await applyBoldKeywords(!current);
        vscode.window.showInformationMessage(`Bold keywords ${!current ? 'enabled' : 'disabled'}`);
    });

    const toggleItalicCmd = vscode.commands.registerCommand('mishu-theme.toggleItalicComments', async () => {
        const current = vscode.workspace.getConfiguration('mishuTheme').get<boolean>('italicComments', true);
        await safeUpdate('mishuTheme', 'italicComments', !current);
        await applyItalicComments(!current);
        vscode.window.showInformationMessage(`Italic comments ${!current ? 'enabled' : 'disabled'}`);
    });

    const toggleContrastCmd = vscode.commands.registerCommand('mishu-theme.toggleHighContrast', async () => {
        const current = vscode.workspace.getConfiguration('mishuTheme').get<boolean>('highContrast', false);
        await safeUpdate('mishuTheme', 'highContrast', !current);
        await applyHighContrast(!current);
        vscode.window.showInformationMessage(`High contrast ${!current ? 'enabled' : 'disabled'}`);
    });

    const enableIconsCmd = vscode.commands.registerCommand('mishu-theme.enableFileIcons', () => {
        vscode.commands.executeCommand('mishu-theme.setFileIconTheme');
    });

    const randomThemeCmd = vscode.commands.registerCommand('mishu-theme.randomTheme', async () => {
        const current = getCurrentThemeName();
        const others = THEME_VARIANTS.filter(v => v.id !== current);
        const pick = others[Math.floor(Math.random() * others.length)];
        await safeUpdate('workbench', 'colorTheme', pick.id);
        vscode.window.showInformationMessage(`Random theme: ${pick.label.replace('$(color-mode) ', '')}`);
    });

    const resetCmd = vscode.commands.registerCommand('mishu-theme.resetSettings', async () => {
        const confirm = await vscode.window.showWarningMessage(
            'Reset all WorldNote Theme settings to defaults?',
            { modal: true }, 'Yes', 'No'
        );
        if (confirm !== 'Yes') { return; }

        for (const key of ['accentColor', 'contrastedTabs', 'hideShadows', 'showBorders', 'compactMode', 'boldKeywords', 'italicComments', 'highContrast']) {
            await safeUpdate('mishuTheme', key, undefined);
        }

        const current = getCurrentColorCustomizations();
        for (const key of [...ACCENT_COLOR_KEYS, ...CONTRASTED_TABS_KEYS, ...HIDE_SHADOWS_KEYS, ...SHOW_BORDERS_KEYS]) {
            delete current[key];
        }
        await safeUpdate('workbench', 'colorCustomizations', current);

        const editor = vscode.workspace.getConfiguration('editor');
        const tokenColors = editor.get<Record<string, unknown>>('tokenColorCustomizations') || {};
        delete tokenColors['comments'];
        delete tokenColors['keywords'];
        delete tokenColors['strings'];
        if (Object.keys(tokenColors).length === 0) {
            await safeUpdate('editor', 'tokenColorCustomizations', undefined);
        } else {
            await safeUpdate('editor', 'tokenColorCustomizations', tokenColors);
        }

        await safeUpdate('workbench', 'list.indent', undefined);
        vscode.window.showInformationMessage('WorldNote Theme settings reset to defaults');
    });

    const openSettingsCmd = vscode.commands.registerCommand('mishu-theme.openSettings', () => {
        vscode.commands.executeCommand('workbench.action.openSettings', 'mishuTheme');
    });

    const showInfoCmd = vscode.commands.registerCommand('mishu-theme.showInfo', () => {
        const panel = vscode.window.createWebviewPanel(
            'mishuThemeInfo', 'WorldNote Theme', vscode.ViewColumn.One, { enableScripts: true }
        );
        panel.webview.html = getThemeInfoHtml();
        panel.webview.onDidReceiveMessage(message => {
            if (message.command === 'setColorTheme') {
                vscode.commands.executeCommand('mishu-theme.switchTheme');
            } else if (message.command === 'setFileIconTheme') {
                vscode.commands.executeCommand('mishu-theme.setFileIconTheme');
            } else if (message.command === 'randomTheme') {
                vscode.commands.executeCommand('mishu-theme.randomTheme');
            }
        });
    });

    context.subscriptions.push(
        switchThemeCmd, setColorThemeCmd, changeAccentCmd, setFileIconThemeCmd,
        toggleContrastedTabsCmd, toggleHideShadowsCmd, toggleShowBordersCmd,
        toggleCompactCmd, toggleBoldCmd, toggleItalicCmd, toggleContrastCmd,
        enableIconsCmd, randomThemeCmd, resetCmd, openSettingsCmd, showInfoCmd
    );

    context.subscriptions.push(
        vscode.workspace.onDidChangeConfiguration(e => {
            if (e.affectsConfiguration('mishuTheme.accentColor')) {
                const accent = vscode.workspace.getConfiguration('mishuTheme').get<string>('accentColor');
                if (accent && ACCENT_COLORS[accent]) { applyAccentColor(accent); }
            }
            if (e.affectsConfiguration('workbench.colorTheme')) {
                applyAllSettings().catch(/* eslint-disable-line no-console */ console.error);
            }
        })
    );
}

async function migrateOldSettings(): Promise<void> {
    const config = vscode.workspace.getConfiguration('workbench');
    const currentTheme = config.get<string>('colorTheme', '');
    if (OLD_TO_NEW_THEME_MAP[currentTheme]) {
        await safeUpdate('workbench', 'colorTheme', OLD_TO_NEW_THEME_MAP[currentTheme]);
    }
    const currentIcon = config.get<string>('iconTheme', '');
    if (OLD_TO_NEW_ICON_MAP[currentIcon]) {
        await safeUpdate('workbench', 'iconTheme', OLD_TO_NEW_ICON_MAP[currentIcon]);
    }
}

async function applyAllSettings(): Promise<void> {
    const config = vscode.workspace.getConfiguration('mishuTheme');
    const accent = config.get<string>('accentColor');
    if (accent && ACCENT_COLORS[accent]) { await applyAccentColor(accent); }
    await applyContrastedTabs(config.get<boolean>('contrastedTabs', false));
    await applyHideShadows(config.get<boolean>('hideShadows', false));
    await applyShowBorders(config.get<boolean>('showBorders', false));
    await applyCompactMode(config.get<boolean>('compactMode', false));
    await applyBoldKeywords(config.get<boolean>('boldKeywords', true));
    await applyItalicComments(config.get<boolean>('italicComments', true));
    await applyHighContrast(config.get<boolean>('highContrast', false));
}

async function applyAccentColor(accentId: string): Promise<void> {
    const color = ACCENT_COLORS[accentId]?.color;
    if (!color) { return; }
    const current = getCurrentColorCustomizations();
    const accentCustomizations: Record<string, string> = {
        'activityBar.activeBorder': color,
        'activityBar.activeFocusBorder': color,
        'activityBarBadge.background': color,
        'badge.background': color,
        'breadcrumb.focusForeground': color,
        'button.background': color,
        'button.hoverBackground': color,
        'checkbox.background': color,
        'editorCursor.foreground': color,
        'editor.findMatchBackground': hexWithAlpha(color, '40'),
        'editor.findMatchBorder': color,
        'editor.findMatchHighlightBackground': hexWithAlpha(color, '20'),
        'editor.findMatchHighlightBorder': hexWithAlpha(color, '40'),
        'editorSuggestWidget.selectedBackground': hexWithAlpha(color, '33'),
        'editorWidget.focusBorder': color,
        'extensionButton.prominentBackground': color,
        'focusBorder': hexWithAlpha(color, '60'),
        'input.activeBorder': color,
        'inputOption.activeBorder': hexWithAlpha(color, '60'),
        'list.activeSelectionBackground': hexWithAlpha(color, '33'),
        'list.highlightForeground': color,
        'menu.selectionBackground': hexWithAlpha(color, '33'),
        'minimap.findMatchHighlight': hexWithAlpha(color, '60'),
        'notificationLink.foreground': color,
        'panel.activeBorder': color,
        'panelTitle.activeBorder': color,
        'peekView.border': hexWithAlpha(color, '60'),
        'peekViewEditor.matchHighlightBackground': hexWithAlpha(color, '30'),
        'progressBar.background': color,
        'scrollbarSlider.activeBackground': hexWithAlpha(color, '66'),
        'settings.modifiedItemIndicator': color,
        'sideBar.activeSelectionBackground': hexWithAlpha(color, '33'),
        'sideBar.activeSelectionForeground': color,
        'sideBarSectionHeader.border': hexWithAlpha(color, '30'),
        'statusBarItem.remoteBackground': color,
        'statusBarItem.remoteForeground': getThemeColors().statusBar,
        'tab.activeBorderTop': color,
        'tab.activeModifiedBorder': color,
        'textLink.activeForeground': color,
        'textLink.foreground': color,
        'widget.border': hexWithAlpha(color, '30')
    };
    await safeUpdate('workbench', 'colorCustomizations', { ...current, ...accentCustomizations });
}

async function applyContrastedTabs(enabled: boolean): Promise<void> {
    const current = getCurrentColorCustomizations();
    const colors = getThemeColors();
    if (enabled) {
        current['tab.activeBackground'] = colors.editor;
        current['tab.inactiveBackground'] = colors.sidebar;
        current['tab.activeBorder'] = TRANSPARENT;
    } else {
        for (const key of CONTRASTED_TABS_KEYS) { delete current[key]; }
    }
    await safeUpdate('workbench', 'colorCustomizations', current);
}

async function applyHideShadows(enabled: boolean): Promise<void> {
    const current = getCurrentColorCustomizations();
    if (enabled) {
        current['widget.shadow'] = TRANSPARENT;
        current['scrollbar.shadow'] = TRANSPARENT;
        current['editorStickyScroll.shadow'] = TRANSPARENT;
    } else {
        for (const key of HIDE_SHADOWS_KEYS) { delete current[key]; }
    }
    await safeUpdate('workbench', 'colorCustomizations', current);
}

async function applyShowBorders(enabled: boolean): Promise<void> {
    const current = getCurrentColorCustomizations();
    if (enabled) {
        current['sideBar.border'] = BORDER_COLOR;
        current['activityBar.border'] = BORDER_COLOR;
        current['statusBar.border'] = BORDER_COLOR;
        current['editorGroup.border'] = BORDER_COLOR;
        current['panel.border'] = BORDER_COLOR;
    } else {
        for (const key of SHOW_BORDERS_KEYS) { delete current[key]; }
    }
    await safeUpdate('workbench', 'colorCustomizations', current);
}

async function applyCompactMode(enabled: boolean): Promise<void> {
    await safeUpdate('workbench', 'list.indent', enabled ? COMPACT_LIST_INDENT : DEFAULT_LIST_INDENT);
}

async function applyBoldKeywords(enabled: boolean): Promise<void> {
    const editor = vscode.workspace.getConfiguration('editor');
    const tokenColors = editor.get<Record<string, unknown>>('tokenColorCustomizations') || {};

    // Remove existing Mishu keyword rules
    let rules = (tokenColors['textMateRules'] as Array<Record<string, unknown>>) || [];
    rules = rules.filter((r: Record<string, unknown>) => r['_mishuKeyword'] !== true);

    if (!enabled) {
        rules.push({ scope: ['keyword', 'keyword.control', 'keyword.operator'], settings: { fontStyle: '' }, _mishuKeyword: true });
    }

    if (rules.length > 0) {
        tokenColors['textMateRules'] = rules;
    } else {
        delete tokenColors['textMateRules'];
    }

    if (Object.keys(tokenColors).length === 0) {
        await safeUpdate('editor', 'tokenColorCustomizations', undefined);
    } else {
        await safeUpdate('editor', 'tokenColorCustomizations', tokenColors);
    }
}

async function applyItalicComments(enabled: boolean): Promise<void> {
    const editor = vscode.workspace.getConfiguration('editor');
    const tokenColors = editor.get<Record<string, unknown>>('tokenColorCustomizations') || {};

    // Remove existing Mishu comment rules
    let rules = (tokenColors['textMateRules'] as Array<Record<string, unknown>>) || [];
    rules = rules.filter((r: Record<string, unknown>) => r['_mishuComment'] !== true);

    if (!enabled) {
        rules.push({ scope: ['comment', 'punctuation.definition.comment'], settings: { fontStyle: '' }, _mishuComment: true });
    }

    if (rules.length > 0) {
        tokenColors['textMateRules'] = rules;
    } else {
        delete tokenColors['textMateRules'];
    }

    if (Object.keys(tokenColors).length === 0) {
        await safeUpdate('editor', 'tokenColorCustomizations', undefined);
    } else {
        await safeUpdate('editor', 'tokenColorCustomizations', tokenColors);
    }
}

async function applyHighContrast(enabled: boolean): Promise<void> {
    const editor = vscode.workspace.getConfiguration('editor');
    const tokenColors = editor.get<Record<string, unknown>>('tokenColorCustomizations') || {};

    // Remove any existing Mishu HC textMateRules (by Mishu HC marker comment)
    let rules = (tokenColors['textMateRules'] as Array<Record<string, unknown>>) || [];
    rules = rules.filter((r: Record<string, unknown>) => r['_mishuHC'] !== true);

    if (enabled) {
        const hcRules = [
            { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#808890' }, _mishuHC: true },
            { scope: ['string', 'string.quoted'], settings: { foreground: '#a8d4a0' }, _mishuHC: true },
            { scope: ['keyword', 'keyword.control', 'keyword.operator'], settings: { foreground: '#d0a0c8' }, _mishuHC: true },
            { scope: ['variable', 'variable.other'], settings: { foreground: '#e0dcd0' }, _mishuHC: true },
            { scope: ['entity.name.function', 'support.function'], settings: { foreground: '#a0c8e8' }, _mishuHC: true },
            { scope: ['entity.name.class', 'entity.name.type', 'support.type'], settings: { foreground: '#e0c890' }, _mishuHC: true },
            { scope: ['constant', 'constant.numeric', 'constant.language'], settings: { foreground: '#e0b880' }, _mishuHC: true },
            { scope: ['storage', 'storage.type'], settings: { foreground: '#d0a0c8' }, _mishuHC: true }
        ];
        rules = [...rules, ...hcRules];
    }

    if (rules.length > 0) {
        tokenColors['textMateRules'] = rules;
    } else {
        delete tokenColors['textMateRules'];
    }

    if (Object.keys(tokenColors).length === 0) {
        await safeUpdate('editor', 'tokenColorCustomizations', undefined);
    } else {
        await safeUpdate('editor', 'tokenColorCustomizations', tokenColors);
    }
}

function getThemeInfoHtml(): string {
    const themeName = THEME_VARIANTS.find(variant => variant.id === getCurrentThemeName())?.label.replace('$(color-mode) ', '') || 'Other theme';
    const colors = getThemeColors();
    const accent = vscode.workspace.getConfiguration('mishuTheme').get<string>('accentColor') || 'teal';
    const accentColor = ACCENT_COLORS[accent]?.color || '#7cc8e8';

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline';">
    <title>WorldNote Theme</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 20px; background: ${colors.editor}; color: #d4d4d8; line-height: 1.6; margin: 0; }
        h1 { color: ${accentColor}; margin-bottom: 10px; }
        h2 { color: #88b0d0; margin-top: 30px; }
        .feature { background: ${colors.sidebar}; padding: 15px; border-radius: 8px; margin: 10px 0; border-left: 3px solid ${accentColor}; }
        code { background: ${colors.widget}; padding: 2px 6px; border-radius: 4px; font-family: 'Fira Code', monospace; }
        .btn { background: ${accentColor}; color: ${colors.statusBar}; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-size: 14px; margin: 5px; }
        .btn:hover { opacity: 0.8; }
        .btn-secondary { background: ${colors.sidebar}; color: #d4d4d8; border: 1px solid ${accentColor}; }
    </style>
</head>
<body>
    <h1>WorldNote Theme</h1>
    <p>A calm, low-contrast dark theme designed for eye comfort during long coding sessions.</p>
    <div>
        <button class="btn" onclick="setTheme()">Set Color Theme</button>
        <button class="btn btn-secondary" onclick="setIcons()">Set File Icon Theme</button>
        <button class="btn btn-secondary" onclick="randomTheme()">Random Theme</button>
    </div>
    <h2>Current: ${themeName}</h2>
    <h2>Theme Variants</h2>
    <div class="feature">
        <strong>WorldNote Dusk</strong> - Warm brown-gray, flagship<br>
        <strong>WorldNote Frost</strong> - Cool blue-teal, icy crisp<br>
        <strong>WorldNote Abyss</strong> - Deep ocean blue, mysterious<br>
        <strong>WorldNote Slate</strong> - Dark industrial gray<br>
        <strong>WorldNote Aura</strong> - Purple-violet, ethereal<br>
        <strong>WorldNote Ash</strong> - Pure neutral gray<br>
        <strong>WorldNote Grove</strong> - Forest green, natural<br>
        <strong>WorldNote Mist</strong> - Soft low-contrast, gentle<br>
        <strong>WorldNote Obsidian</strong> - Near-black OLED, immersive<br>
        <strong>WorldNote Light</strong> - Warm off-white, eye-friendly
    </div>
    <h2>Commands</h2>
    <div class="feature">
        <code>WorldNote Theme: Switch Theme</code> - Quick theme switcher with live preview<br>
        <code>WorldNote Theme: Change Accent Color</code> - Pick accent with preview<br>
        <code>WorldNote Theme: Random Theme</code> - Pick a random variant<br>
        <code>WorldNote Theme: Set File Icon Theme</code> - Switch Solid/Outlined/Gradient<br>
        <code>WorldNote Theme: Toggle Contrasted Tabs</code> - Distinct active/inactive tabs<br>
        <code>WorldNote Theme: Toggle Hide Shadows</code> - Flat UI without shadows<br>
        <code>WorldNote Theme: Toggle Show Borders</code> - Section borders<br>
        <code>WorldNote Theme: Toggle Compact Mode</code> - Tighter spacing<br>
        <code>WorldNote Theme: Toggle Bold Keywords</code> - Bold keywords<br>
        <code>WorldNote Theme: Toggle Italic Comments</code> - Italic comments<br>
        <code>WorldNote Theme: Toggle High Contrast</code> - Higher contrast<br>
        <code>WorldNote Theme: Open Settings</code> - Open theme settings
    </div>
    <p style="margin-top: 40px; opacity: 0.7;">Maintained by WorldNote</p>
    <script>
        const vscode = acquireVsCodeApi();
        function setTheme() { vscode.postMessage({ command: 'setColorTheme' }); }
        function setIcons() { vscode.postMessage({ command: 'setFileIconTheme' }); }
        function randomTheme() { vscode.postMessage({ command: 'randomTheme' }); }
    </script>
</body>
</html>`;
}

export function deactivate() {}

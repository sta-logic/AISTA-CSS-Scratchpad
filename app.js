/**
 * AISTA CSS Scratchpad - Core Application
 */

const editor = document.getElementById('editor');
const overlay = document.getElementById('overlay');
const visualOutput = document.getElementById('visual-output');
const tooltip = document.getElementById('tooltip');

const SUN_ICON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
const MOON_ICON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

const I18N = {
    en: {
        toggleSidebar: 'Toggle Snippets Sidebar',
        newTab: 'New Tab',
        closeAllTabs: 'Close All Tabs',
        contrastBaseTitle: 'Contrast Base Color',
        baseLabel: 'Base',
        switchLang: 'Switch Language (TR / EN)',
        switchTheme: 'Switch Theme',
        formatCss: 'Format CSS (Ctrl+Shift+F)',
        copyCss: 'Copy All CSS',
        downloadCss: 'Download Current CSS (.css)',
        downloadSnippetCss: 'Download as .css',
        cssDownloaded: 'Downloaded {name}',
        clearEditor: 'Clear Editor',
        togglePreview: 'Toggle Preview Panel',
        snippetsTitle: 'Snippets',
        exportSnippets: 'Export All Snippets (JSON)',
        importSnippets: 'Import Snippets (.json / .css)',
        saveSnippet: 'Save current CSS as snippet',
        clearAll: 'Clear All (delete all snippets)',
        closeSplit: 'Close split view',
        emptyOutput: 'Visualized output will appear here.',
        noColors: 'No colors or gradients detected.',
        noSnippets: 'No snippets saved. Click + to start.',
        editorPlaceholder: 'Paste or type CSS snippets here... (e.g., #ff0000, rgb(240 95 26 / 16%), linear-gradient(...))',
        modalTitle: 'Delete all snippets?',
        modalDesc: 'This will permanently remove <b>every</b> snippet in your library. Type <b>Delete</b> below to confirm.',
        modalPlaceholder: 'Delete',
        modalCancel: 'Cancel',
        modalConfirm: 'Delete All',
        saved: 'Saved!',
        newSnippetCreated: 'New snippet created',
        cssFormatted: 'CSS formatted',
        cssCopied: 'CSS copied to clipboard',
        allSnippetsDeleted: 'All snippets deleted',
        allTabsClosed: 'All tabs closed',
        undo: 'Undo',
        undone: 'Action undone',
        aiCleanTitle: 'Clean AI Traces - content is clean',
        aiDirtyTitle: 'Clean AI Traces - {n} trace(s) found, click to clean',
        aiAlreadyClean: 'Content is clean',
        aiCleaned: '{n} AI trace(s) cleaned',
        aiPopoverTitle: '{n} AI trace(s) detected',
        aiPopoverHint: 'Click icon to clean all traces',
        usages: '{n} usages',
        contrast: 'Contrast',
        fail: 'Fail',
        copied: 'Copied!',
        copyValue: 'Copy Value',
        clickPicker: 'Click to open color picker',
        openSideBySide: 'Open side-by-side',
        closeTab: 'Close tab',
        rename: 'Rename',
        delete: 'Delete',
        confirmDeleteSnippet: 'Are you sure you want to delete this snippet?',
        untitled: 'Untitled',
        newSnippetName: 'New Snippet',
        complementary: 'Complementary',
        analogous1: 'Analogous 1',
        analogous2: 'Analogous 2',
        exportedCount: '{n} snippet(s) exported',
        importedCount: '{n} snippet(s) imported',
        importInvalid: 'Invalid JSON snippet file',
        noSnippetsToExport: 'No snippets to export',
        searchPlaceholder: 'Search snippets...',
        noSearchMatches: 'No matching snippets.',
        dropTitle: 'Drop .css or .json files',
        dropSub: 'Files will be imported into your snippet library'
    },
    tr: {
        toggleSidebar: 'Snippet Panelini Aç/Kapat',
        newTab: 'Yeni Sekme',
        closeAllTabs: 'Tüm Sekmeleri Kapat',
        contrastBaseTitle: 'Kontrast Taban Rengi',
        baseLabel: 'Taban',
        switchLang: 'Dil Değiştir (TR / EN)',
        switchTheme: 'Tema Değiştir',
        formatCss: 'CSS Formatla (Ctrl+Shift+F)',
        copyCss: 'Tüm CSS\'i Kopyala',
        downloadCss: 'Mevcut CSS\'i İndir (.css)',
        downloadSnippetCss: '.css olarak indir',
        cssDownloaded: '{name} indirildi',
        clearEditor: 'Editörü Temizle',
        togglePreview: 'Önizleme Panelini Aç/Kapat',
        snippetsTitle: 'Snippetler',
        exportSnippets: 'Tüm Snippetleri Dışa Aktar (JSON)',
        importSnippets: 'Snippet İçe Aktar (.json / .css)',
        saveSnippet: 'Mevcut CSS\'i yeni snippet olarak kaydet',
        clearAll: 'Tümünü Temizle (tüm snippetleri sil)',
        closeSplit: 'Bölünmüş görünümü kapat',
        emptyOutput: 'Görselleştirilen renkler burada görünecek.',
        noColors: 'Renk veya gradyan bulunamadı.',
        noSnippets: 'Kayıtlı snippet yok. Başlamak için + butonuna tıklayın.',
        editorPlaceholder: 'CSS kodunu buraya yapıştırın veya yazın... (örn. #ff0000, rgb(240 95 26 / 16%), linear-gradient(...))',
        modalTitle: 'Tüm snippetler silinsin mi?',
        modalDesc: 'Kütüphanedeki <b>tüm</b> snippetler kalıcı olarak silinecek. Onaylamak için aşağıya <b>Sil</b> yazın.',
        modalPlaceholder: 'Sil',
        modalCancel: 'İptal',
        modalConfirm: 'Tümünü Sil',
        saved: 'Kaydedildi!',
        newSnippetCreated: 'Yeni snippet oluşturuldu',
        cssFormatted: 'CSS formatlandı',
        cssCopied: 'CSS panoya kopyalandı',
        allSnippetsDeleted: 'Tüm snippetler silindi',
        allTabsClosed: 'Tüm sekmeler kapatıldı',
        undo: 'Geri Al',
        undone: 'İşlem geri alındı',
        aiCleanTitle: 'AI İzlerini Sil - içerik temiz',
        aiDirtyTitle: 'AI İzlerini Sil - {n} iz bulundu, temizlemek için tıkla',
        aiAlreadyClean: 'İçerik temiz',
        aiCleaned: '{n} AI izi temizlendi',
        aiPopoverTitle: '{n} AI izi tespit edildi',
        aiPopoverHint: 'Tümünü temizlemek için ikona tıklayın',
        usages: '{n} kullanım',
        contrast: 'Kontrast',
        fail: 'Başarısız',
        copied: 'Kopyalandı!',
        copyValue: 'Değeri Kopyala',
        clickPicker: 'Renk seçiciyi açmak için tıklayın',
        openSideBySide: 'Yan yana aç',
        closeTab: 'Sekmeyi kapat',
        rename: 'Yeniden adlandır',
        delete: 'Sil',
        confirmDeleteSnippet: 'Bu snippet\'i silmek istediğinize emin misiniz?',
        untitled: 'Adsız',
        newSnippetName: 'Yeni Snippet',
        complementary: 'Tamamlayıcı',
        analogous1: 'Benzer 1',
        analogous2: 'Benzer 2',
        exportedCount: '{n} snippet dışa aktarıldı',
        importedCount: '{n} snippet içe aktarıldı',
        importInvalid: 'Geçersiz JSON snippet dosyası',
        noSnippetsToExport: 'Dışa aktarılacak snippet yok',
        searchPlaceholder: 'Snippet ara...',
        noSearchMatches: 'Eşleşen snippet bulunamadı.',
        dropTitle: '.css veya .json dosyalarını bırakın',
        dropSub: 'Dosyalar snippet kütüphanenize eklenecek'
    }
};

let currentLang = localStorage.getItem('css_lang') === 'tr' ? 'tr' : 'en';

function t(key, vars = {}) {
    const dict = I18N[currentLang] || I18N.en;
    let str = dict[key] !== undefined ? dict[key] : (I18N.en[key] || key);
    Object.entries(vars).forEach(([k, v]) => {
        str = str.replace(`{${k}}`, v);
    });
    return str;
}

const DEFAULT_MOCHA_CSS = `/*
 * Mocha Mousse Style CSS
 * Warm espresso surfaces, soft cream ink, and muted mocha accents.
 */

:root {
  --bg-color: #3e3732;               /* Primary dark espresso background */
  --toolbar-bg: #4a423d;             /* Elevated toolbar and card surface */
  --editor-bg: #3e3732;              /* Editor canvas */
  --text-color: #f3f2e8;             /* Warm cream primary text */
  --text-muted: #c4b4a6;             /* Muted secondary text */
  --accent-color: #bda087;           /* Warm mocha accent */
  --border-color: #62564f;           /* Subtle divider borders */
  --card-bg: #4a423d;                /* Card container background */

  --font-mono: "ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", monospace;
  --shadow-md: 0 10px 30px -5px rgba(0, 0, 0, 0.4);
}

body.light-mode {
  --bg-color: #ebe0d2;               /* Warm beige canvas */
  --toolbar-bg: #ffffff;             /* Crisp white toolbar */
  --editor-bg: #f3f2e8;              /* Cream editor floor */
  --text-color: #62564f;             /* Deep mocha text */
  --text-muted: #8e7262;             /* Muted brown text */
  --accent-color: #9a7b68;           /* Milk mocha accent */
  --border-color: #b7b396;           /* Soft taupe border */
  --card-bg: #f3f2e8;                /* Cream card surface */
}

body {
  background-color: var(--bg-color);
  color: var(--text-color);
  font-family: var(--font-mono);
  padding: 40px;
}

.sample-card {
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: var(--shadow-md);
  transition: transform 0.25s ease, border-color 0.25s ease;
}

.sample-card:hover {
  border-color: var(--accent-color);
  transform: translateY(-2px);
}

.sample-heading {
  color: var(--accent-color);
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 12px;
  letter-spacing: -0.02em;
}

.sample-heading p {
  color: var(--text-muted);
  font-weight: 400;
  font-size: 0.95rem;
  line-height: 1.6;
  margin-top: 8px;
}`;

const DEFAULT_TRINITY_CSS = `/*
 * Cream + Coral + Dark Navy: The Trinity
 * Editorial light canvas, vivid brand voltage, and deep dark product surfaces.
 */

:root {
  /* Brand Colors */
  --primary: #cc785c;                /* Brand voltage (coral) */
  --primary-active: #a9583e;         /* Coral press/active state */
  --accent-teal: #5db8a6;            /* Active connection & status dots */
  --accent-amber: #e8a55a;           /* Category badges & inline highlights */

  /* Surface Colors */
  --canvas: #faf9f5;                 /* Default page floor (cream) */
  --surface-soft: #f5f0e8;           /* Section dividers / soft bands */
  --surface-card: #efe9de;           /* Content & feature cards */
  --surface-dark: #181715;           /* Deep dark floor */
  --surface-dark-elevated: #252320;  /* Elevated cards inside dark bands */
  --hairline: #e6dfd8;               /* 1px borders on cream surfaces */

  /* Text Colors */
  --text-ink: #141413;               /* Headlines and primary text */
  --text-body: #3d3d3a;              /* Default running-text */
  --text-muted: #6c6a64;             /* Sub-headings & breadcrumbs */
  --text-on-dark: #faf9f5;           /* Cream-tinted white on dark */
}

.editorial-card {
  background-color: var(--surface-card);
  border: 1px solid var(--hairline);
  color: var(--text-body);
  border-radius: 12px;
  padding: 32px;
}

.cta-button {
  background-color: var(--primary);
  color: var(--text-on-dark);
  border-radius: 8px;
  padding: 12px 24px;
}

.cta-button:active {
  background-color: var(--primary-active);
}`;

// Regex Patterns (supports CSS Color Level 4 space-separated rgb/hsl & linear/radial/conic gradients)
const COLOR_PATTERNS = {
    HEX: /#([0-9a-fA-F]{3,4}){1,2}\b/g,
    RGB: /rgba?\(\s*[\d.]+%?(?:\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?(?:\s*,\s*[\d.]+%?)?|\s+[\d.]+%?\s+[\d.]+%?(?:\s*\/\s*[\d.]+%?)?)\s*\)/gi,
    HSL: /hsla?\(\s*[\d.]+(?:deg|rad|grad|turn)?(?:\s*,\s*[\d.]+%\s*,\s*[\d.]+%(?:\s*,\s*[\d.]+%?)?|\s+[\d.]+%\s+[\d.]+%(?:\s*\/\s*[\d.]+%?)?)\s*\)/gi,
    GRADIENT: /(?:linear|radial|conic)-gradient\s*\((?:[^)(]+|\((?:[^)(]+|\([^)(]*\))*\))*\)/gi,
    VAR_DEF: /--[a-zA-Z0-9-]+\s*:\s*([^;{}]+)/g,
    VAR_USE: /var\(--[a-zA-Z0-9-]+\)/g
};

const SYNTAX_PATTERNS = {
    COMMENT: /\/\*[\s\S]*?\*\//g,
    CLASS_SEL: /\.[a-zA-Z0-9_-]+\b/g,
    ID_SEL: /#[a-zA-Z_][a-zA-Z0-9_-]*\b/g,
    VAR_NAME: /--[a-zA-Z0-9_-]+/g,
    PROPERTY: /\b[a-zA-Z0-9_-]+(?=\s*\:)/g
};

const BLOCK_PATTERN = /([^{}]+)\s*\{([^}]+)\}/g;

function overlaps(start, end, tokenList) {
    return tokenList.some(t => {
        const tStart = t.index;
        const tEnd = t.index + t.length;
        return (start < tEnd && end > tStart);
    });
}

/**
 * Tokenize and Analyze Input
 */
function analyzeInput(text) {
    const colorMatches = [];
    const cssVars = new Map();

    // First pass: extract variable definitions
    let varMatch;
    COLOR_PATTERNS.VAR_DEF.lastIndex = 0;
    while ((varMatch = COLOR_PATTERNS.VAR_DEF.exec(text)) !== null) {
        const varName = varMatch[0].split(':')[0].trim();
        const varValue = varMatch[1].trim();
        cssVars.set(varName, varValue);
    }
    
    // Detect color-bearing tokens
    Object.entries(COLOR_PATTERNS).forEach(([type, regex]) => {
        if (type === 'VAR_DEF') return;
        let match;
        regex.lastIndex = 0;
        while ((match = regex.exec(text)) !== null) {
            let value = match[0];
            let resolvedValue = value;

            if (type === 'VAR_USE') {
                const varNameMatch = value.match(/--[a-zA-Z0-9-]+/);
                if (varNameMatch) {
                    const varName = varNameMatch[0];
                    resolvedValue = cssVars.get(varName) || value;
                }
            }

            colorMatches.push({
                type,
                value,
                resolvedValue,
                index: match.index,
                length: match[0].length,
                isColor: true
            });
            if (match.index === regex.lastIndex) regex.lastIndex++;
        }
    });

    colorMatches.sort((a, b) => a.index - b.index || b.length - a.length);

    const filteredColorTokens = [];
    let lastColorIndex = 0;
    
    for (const match of colorMatches) {
        if (match.index >= lastColorIndex) {
            filteredColorTokens.push(match);
            lastColorIndex = match.index + match.length;
        }
    }

    // Now, detect syntax-only tokens
    const syntaxMatches = [];
    Object.entries(SYNTAX_PATTERNS).forEach(([type, regex]) => {
        let match;
        regex.lastIndex = 0;
        while ((match = regex.exec(text)) !== null) {
            const start = match.index;
            const end = match.index + match[0].length;
            
            // Only add if it doesn't overlap with any filtered color tokens
            if (!overlaps(start, end, filteredColorTokens)) {
                syntaxMatches.push({
                    type,
                    value: match[0],
                    index: start,
                    length: match[0].length,
                    isColor: false
                });
            }
            if (match.index === regex.lastIndex) regex.lastIndex++;
        }
    });

    // Filter overlapping syntax matches among themselves
    syntaxMatches.sort((a, b) => a.index - b.index || b.length - a.length);
    const filteredSyntaxTokens = [];
    let lastSyntaxIndex = 0;
    for (const match of syntaxMatches) {
        if (match.index >= lastSyntaxIndex) {
            if (!overlaps(match.index, match.index + match.length, filteredColorTokens)) {
                filteredSyntaxTokens.push(match);
                lastSyntaxIndex = match.index + match.length;
            }
        }
    }

    // Combine and sort both lists to build the complete overlay
    const allTokens = [...filteredColorTokens, ...filteredSyntaxTokens];
    allTokens.sort((a, b) => a.index - b.index);

    BLOCK_PATTERN.lastIndex = 0;
    const hasBlocks = BLOCK_PATTERN.test(text);

    return {
        tokens: filteredColorTokens,
        allTokens: allTokens,
        isBlockMode: hasBlocks,
        cssVars
    };
}

// Global State
const state = {
    tokens: [],
    allTokens: [],
    isBlockMode: false,
    cssVars: new Map(),
    hoveredToken: null,
    paletteHighlight: null,
    activeTokenIdx: null,
    baseColor: {r:24, g:23, b:21}, // Default base color
    activeSnippetId: null,
    traces: [],          // Detected AI traces in the editor text
    openTabs: [],        // Snippet ids currently open as tabs
    compareTabId: null,  // Snippet id shown in the side-by-side pane
    lastSnapshot: null   // One-step undo snapshot for Format / AI Clean
};

/**
 * Notifications (with optional Undo action)
 */
let notificationTimer;
function showNotification(message = t('saved'), options = {}) {
    const notification = document.getElementById('notification');
    const textEl = document.getElementById('notificationText');
    const undoBtn = document.getElementById('notificationUndo');
    textEl.textContent = message;
    if (options.undoable && state.lastSnapshot) {
        undoBtn.textContent = t('undo');
        undoBtn.hidden = false;
    } else {
        undoBtn.hidden = true;
    }
    notification.classList.add('show');
    clearTimeout(notificationTimer);
    notificationTimer = setTimeout(() => {
        notification.classList.remove('show');
    }, options.undoable ? 5000 : 2200);
}

function saveUndoSnapshot() {
    state.lastSnapshot = {
        value: editor.value,
        caret: editor.selectionStart,
        snippetId: state.activeSnippetId,
        afterValue: null,
        needsManualCtrlZ: false
    };
}

function replaceEditorContentPreservingUndo(newText) {
    editor.focus();
    editor.setSelectionRange(0, editor.value.length);
    let nativeOk = false;
    try {
        nativeOk = document.execCommand('insertText', false, newText);
    } catch (e) {
        nativeOk = false;
    }
    if (!nativeOk || editor.value !== newText) {
        editor.value = newText;
        if (state.lastSnapshot) {
            state.lastSnapshot.afterValue = newText;
            state.lastSnapshot.needsManualCtrlZ = true;
        }
        return false;
    }
    if (state.lastSnapshot) {
        state.lastSnapshot.afterValue = newText;
        state.lastSnapshot.needsManualCtrlZ = false;
    }
    return true;
}

function restoreUndoSnapshot() {
    if (!state.lastSnapshot) return;
    const snap = state.lastSnapshot;
    if (snap.snippetId !== null && snap.snippetId !== state.activeSnippetId) {
        openInTab(snap.snippetId);
    }
    replaceEditorContentPreservingUndo(snap.value);
    state.lastSnapshot = null;
    handleInput();
    const pos = Math.min(snap.caret, editor.value.length);
    editor.focus();
    editor.setSelectionRange(pos, pos);
    showNotification(t('undone'));
}

let debounceTimer;

/**
 * AI Trace Detection & Cleaning
 * Each pattern optionally defines `replace` (default: remove entirely).
 * Line-anchored patterns consume the trailing newline so no empty line is left behind.
 */
const AI_PATTERNS = [
    // --- Commit / attribution lines ---
    { name: 'Co-Authored-By', regex: /^\s*Co-Authored-By:.*$\n?/gmi, example: 'Co-Authored-By: Claude <noreply@anthropic.com>' },
    { name: 'Signed-Off-By', regex: /^\s*Signed-off-by:.*$\n?/gmi, example: 'Signed-off-by: AI Assistant <ai@example.com>' },
    { name: 'Emoji Generated', regex: /^.*🤖\s*Generated (?:with|by).*$\n?/gmi, example: '🤖 Generated with Claude' },
    { name: 'Generated with', regex: /^.*\bGenerated (?:with|by)\b.*$\n?/gmi, example: 'Generated with Claude Code' },

    // --- Conversation / protocol artifacts ---
    { name: 'Function Calls', regex: /<function_calls>[\s\S]*?<\/function_calls>/gi, example: '<function_calls>...</function_calls>' },
    { name: 'Function Results', regex: /<function_results>[\s\S]*?<\/function_results>/gi, example: '<function_results>...</function_results>' },
    { name: 'Tool Result', regex: /<tool_result>[\s\S]*?<\/tool_result>/gi, example: '<tool_result>output</tool_result>' },
    { name: 'System Reminder', regex: /<system-reminder>[\s\S]*?<\/system-reminder>/gi, example: '<system-reminder>context</system-reminder>' },
    { name: 'Invoke Tags', regex: /<invoke\b[\s\S]*?<\/invoke>/gi, example: '<invoke name="fn">...</invoke>' },
    { name: 'Antml Tags', regex: /<\/?antml:[a-zA-Z_-]+(?:\s[^>]*)?>/gi, example: '<parameter>' },
    { name: 'Thinking Markers', regex: /<\|begin_of_thinking\|>[\s\S]*?<\|end_of_thinking\|>/gi, example: '<|begin_of_thinking|>...<|end_of_thinking|>' },
    { name: 'Thinking Tags', regex: /<(thinking|antThinking)>[\s\S]*?<\/\1>/gi, example: '<thinking>...</thinking>' },

    // --- Chat prefixes ---
    { name: 'Assistant Prefix', regex: /^Assistant:\s?.*$\n?/gm, example: 'Assistant: Here is the solution...' },
    { name: 'AI Prefix', regex: /^AI:\s?.*$\n?/gm, example: 'AI: The answer is...' },
    { name: 'Markdown AI Blockquote', regex: /^>\s*(?:AI|Assistant):.*$\n?/gm, example: '> AI: generated text' },
    { name: 'AI Section Headers', regex: /^#{1,6}\s*(?:AI Output|AI Notes|AI Response|Assistant Notes|Assistant Output)\b.*$\n?/gmi, example: '### AI Output' },
    { name: 'As an AI Disclaimer', regex: /\bAs an AI(?: language model| assistant)?\b[^.!\n]*[.!]?\s?/gi, example: 'As an AI language model, I cannot...' },

    // --- Code artifacts ---
    { name: 'OpenAI Imports', regex: /^\s*import\s+openai.*$\n?/gmi, example: 'import openai' },
    { name: 'Anthropic Imports', regex: /^\s*(?:from|import)\s+anthropic.*$\n?/gmi, example: 'from anthropic import Anthropic' },
    { name: 'Ollama Commands', regex: /\bollama\s+(?:run|pull)\s+[\w.:-]*/gi, example: 'ollama run mistral' },
    // Must run before 'Model Names' so the whole "model": "gpt-4" pair is removed at once
    { name: 'JSON Model Value', regex: /"model"\s*:\s*"(?:gpt|claude|gemini|llama|mistral|deepseek)[^"]*",?/gi, example: '"model": "gpt-4"' },
    { name: 'Model Names', regex: /\b(?:gpt-4[\w.]*|gpt-3\.5[\w.]*|gpt-5[\w.]*|claude-(?:opus|sonnet|haiku|instant|fable|mythos)[\w.-]*|gemini-(?:pro|ultra|flash)[\w.-]*|llama-?[234][\w.-]*|mixtral[\w.-]*|deepseek[\w.-]*)\b/gi, example: 'gpt-4 or claude-haiku' },
    { name: 'AI Newline Markers', regex: /\/\/n(?![a-zA-Z0-9])/g, example: '//n (AI newline marker)' },

    // --- Metadata ---
    { name: 'HTML AI Comment', regex: /<!--\s*ai-generated\s*-->\n?/gi, example: '<!-- ai-generated -->' },
    { name: 'Markdown AI Fence', regex: /^:::\s*(?:assistant|thinking|system)\s*$\n?/gmi, example: ':::assistant' },
    { name: 'YAML AI Metadata', regex: /^\s*(?:ai_generated|generated_by|ai_model|ai_version):.*$\n?/gmi, example: 'ai_generated: true' },
    { name: 'JSON AI Metadata', regex: /^\s*"(?:generator|ai_generated|ai_version|ai_model|prompt|completion)"\s*:.*$\n?/gmi, example: '"generator": "Claude"' },

    // --- Typographic fingerprints (replaced, not removed) ---
    { name: 'Non-breaking Space', regex: /\u00A0/g, replace: ' ', example: '[non-breaking space]' },
    { name: 'Invisible Characters', regex: /[\u00AD\u034F\u061C\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u206A-\u206F\u2724\uFEFF]/g, example: '[zero-width / BOM character]' },
    { name: 'Extra Long Dashes', regex: /[\u2014\u2013\u2015\u2012]{2,}/g, replace: '-', example: '--- (long dash run)' },
    { name: 'Special Dashes', regex: /[\u2014\u2013\u2015\u2012]/g, replace: '-', example: '- (em-dash variant)' },
    { name: 'Smart Double Quotes', regex: /[\u201C\u201D\u201E\u201F]/g, replace: '"', example: 'curly double quotes' },
    { name: 'Smart Single Quotes', regex: /[\u2018\u2019\u201A\u201B]/g, replace: "'", example: 'curly apostrophe' },
    { name: 'Horizontal Ellipsis', regex: /\u2026/g, replace: '...', example: '... (single-char ellipsis)' }
];

function detectAITraces(text) {
    const found = [];
    AI_PATTERNS.forEach(p => {
        p.regex.lastIndex = 0;
        let m;
        while ((m = p.regex.exec(text)) !== null) {
            if (m[0].length === 0) { p.regex.lastIndex++; continue; }
            found.push({ name: p.name, value: m[0], index: m.index, length: m[0].length, isTrace: true });
        }
    });
    // Longest match wins on overlaps (same strategy as color tokens)
    found.sort((a, b) => a.index - b.index || b.length - a.length);
    const filtered = [];
    let lastEnd = 0;
    for (const t of found) {
        if (t.index >= lastEnd) {
            filtered.push(t);
            lastEnd = t.index + t.length;
        }
    }
    return filtered;
}

function cleanAITraces(input) {
    let cleaned = input;
    // Repeat until stable so traces revealed by a removal are also caught
    for (let pass = 0; pass < 3; pass++) {
        const before = cleaned;
        AI_PATTERNS.forEach(p => {
            cleaned = cleaned.replace(p.regex, p.replace || '');
        });
        if (cleaned === before) break;
    }
    // Gentle whitespace tidy-up: never strips code indentation
    cleaned = cleaned.replace(/[ \t]+$/gm, '');
    cleaned = cleaned.replace(/\n{3,}/g, '\n\n');
    return cleaned.trim();
}

function updateAIStatus() {
    const btn = document.getElementById('aiCleanBtn');
    const popover = document.getElementById('aiTracePopover');
    if (!btn) return;
    const count = state.traces.length;
    btn.classList.toggle('ai-dirty', count > 0);
    btn.classList.toggle('ai-clean', count === 0);
    btn.title = count > 0
        ? t('aiDirtyTitle', { n: count })
        : t('aiCleanTitle');

    if (popover) {
        if (count === 0) {
            popover.hidden = true;
            popover.innerHTML = '';
        } else {
            const grouped = new Map();
            state.traces.forEach(tr => {
                grouped.set(tr.name, (grouped.get(tr.name) || 0) + 1);
            });
            const rows = Array.from(grouped.entries())
                .sort((a, b) => b[1] - a[1])
                .map(([name, cnt]) => `<div class="ai-popover-row"><span>${escapeHTML(name)}</span><span class="ai-popover-count">${cnt}</span></div>`)
                .join('');
            popover.innerHTML = `<div class="ai-popover-title">${escapeHTML(t('aiPopoverTitle', { n: count }))}</div><div class="ai-popover-list">${rows}</div><div class="ai-popover-hint">${escapeHTML(t('aiPopoverHint'))}</div>`;
        }
    }
}

/**
 * Update Overlay Layer
 */
function updateOverlay(text, analysis) {
    let html = '';
    let lastIndex = 0;
    // AI traces take priority: drop color/syntax tokens overlapping a trace range
    const traces = state.traces || [];
    const baseTokens = (analysis.allTokens || []).filter(t => !overlaps(t.index, t.index + t.length, traces));
    const tokens = [...baseTokens, ...traces].sort((a, b) => a.index - b.index);

    tokens.forEach((token) => {
        html += escapeHTML(text.substring(lastIndex, token.index));

        if (token.isTrace) {
            html += `<span class="hl-trace" title="${escapeHTML(token.name)}">${escapeHTML(token.value)}</span>`;
        } else if (token.isColor) {
            const colorValue = token.value;
            const resolvedValue = token.resolvedValue;
            const isHighlighted = state.paletteHighlight === colorValue;
            const colorTokenIdx = (analysis.tokens || []).findIndex(t => t.index === token.index && t.value === token.value);
            
            html += `<span class="hl-color ${isHighlighted ? 'hl-highlight' : ''}" data-token-idx="${colorTokenIdx}" data-value="${escapeHTML(colorValue)}" data-resolved="${escapeHTML(resolvedValue)}">${escapeHTML(token.value)}</span>`;
        } else {
            html += `<span class="hl-syntax hl-${token.type.toLowerCase()}">${escapeHTML(token.value)}</span>`;
        }
        
        lastIndex = token.index + token.length;
    });

    html += escapeHTML(text.substring(lastIndex));
    
    const oldStyle = document.getElementById('hl-dynamic-styles');
    if (oldStyle) oldStyle.remove();
    const styleEl = document.createElement('style');
    styleEl.id = 'hl-dynamic-styles';
    styleEl.textContent = (analysis.tokens || []).map((t, i) => `.hl-color[data-token-idx="${i}"] { --token-color: ${t.resolvedValue}; }`).join('\n');
    document.head.appendChild(styleEl);

    // Use a trailing break or space to ensure the overlay height matches the textarea when it ends with newlines
    overlay.innerHTML = html + (text.endsWith('\n') ? '\n' : '');
}

/**
 * Sync Scroll
 */
function syncScroll() {
    overlay.scrollTop = editor.scrollTop;
    overlay.scrollLeft = editor.scrollLeft;
}

const ENTITIES = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
};

function escapeHTML(str) {
    return str.replace(/[&<>"']/g, m => ENTITIES[m]);
}

/**
 * Color and Gradient Utilities
 */
function parseColor(color) {
    if (color.startsWith('var(')) {
        const varNameMatch = color.match(/--[a-zA-Z0-9-]+/);
        if (varNameMatch) {
            const varName = varNameMatch[0];
            color = state.cssVars.get(varName) || color;
        }
    }

    const div = document.createElement('div');
    div.style.color = color;
    div.style.position = 'absolute';
    div.style.visibility = 'hidden';
    document.body.appendChild(div);
    const computed = getComputedStyle(div).color;
    const isValid = div.style.color !== '';
    document.body.removeChild(div);
    
    if (!isValid) return null;

    const m = computed.match(/\d+(\.\d+)?/g);
    if (!m) return null;
    return {
        r: parseInt(m[0]),
        g: parseInt(m[1]),
        b: parseInt(m[2]),
        a: m[3] ? parseFloat(m[3]) : 1
    };
}

function getLuminance(r, g, b) {
    const a = [r, g, b].map(v => {
        v /= 255;
        return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

function getContrast(rgb1, rgb2) {
    const l1 = getLuminance(rgb1.r, rgb1.g, rgb1.b) + 0.05;
    const l2 = getLuminance(rgb2.r, rgb2.g, rgb2.b) + 0.05;
    return Math.max(l1, l2) / Math.min(l1, l2);
}

function getHarmony(r, g, b) {
    const hsl = rgbToHslData(r, g, b);
    return {
        complementary: hslToRgb((hsl.h + 180) % 360, hsl.s, hsl.l),
        analogous: [
            hslToRgb((hsl.h + 30) % 360, hsl.s, hsl.l),
            hslToRgb((hsl.h - 30 + 360) % 360, hsl.s, hsl.l)
        ],
        triadic: [
            hslToRgb((hsl.h + 120) % 360, hsl.s, hsl.l),
            hslToRgb((hsl.h + 240) % 360, hsl.s, hsl.l)
        ]
    };
}

function rgbToHslData(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;
    if (max === min) { h = s = 0; }
    else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }
    return { h: h * 360, s: s * 100, l: l * 100 };
}

function hslToRgb(h, s, l) {
    s /= 100; l /= 100;
    const k = n => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return {
        r: Math.round(255 * f(0)),
        g: Math.round(255 * f(8)),
        b: Math.round(255 * f(4))
    };
}

function rgbToHex(r, g, b, a = 1) {
    const toHex = x => x.toString(16).padStart(2, '0');
    const alpha = a < 1 ? toHex(Math.round(a * 255)) : '';
    return `#${toHex(r)}${toHex(g)}${toHex(b)}${alpha}`;
}

function rgbToHsl(r, g, b, a = 1) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;
    if (max === min) { h = s = 0; } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }
    const res = `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
    return a < 1 ? res.replace('hsl', 'hsla').replace(')', `, ${a})`) : res;
}

const GRADIENT_KEYWORDS = new Set(['to', 'top', 'bottom', 'left', 'right', 'at', 'center', 'deg', 'rad', 'grad', 'turn', 'ellipse', 'circle', 'closest-side', 'farthest-side', 'closest-corner', 'farthest-corner']);

function parseGradientStops(gradientStr) {
    const stopsMatch = gradientStr.match(/((?:rgba?|hsla?)\([^)]+\)|#[0-9a-f]{3,8}|[a-z-]+)\s*(\d+%)?/gi);
    if (!stopsMatch) return [];
    const stops = [];
    stopsMatch.forEach(m => {
        const parts = m.trim().split(/\s+/);
        const color = parts[0].toLowerCase();
        if (GRADIENT_KEYWORDS.has(color)) return;
        const p = parseColor(color);
        if (p) stops.push({ color, pos: parts[1] || '' });
    });
    return stops;
}

/**
 * Color Picker Logic
 */
const globalColorPicker = document.getElementById('globalColorPicker');

function openColorPicker(tokenIdx) {
    const token = state.tokens[tokenIdx];
    if (!token || token.type === 'GRADIENT') return;

    state.activeTokenIdx = tokenIdx;
    const p = parseColor(token.resolvedValue);
    if (p) {
        globalColorPicker.value = rgbToHex(p.r, p.g, p.b);
        globalColorPicker.click();
    }
}

globalColorPicker.addEventListener('input', (e) => {
    if (state.activeTokenIdx === null) return;
    const token = state.tokens[state.activeTokenIdx];
    const newColor = e.target.value;
    const text = editor.value;
    editor.value = text.substring(0, token.index) + newColor + text.substring(token.index + token.length);
    handleInput();
});

/**
 * Snippet Library Logic
 */
const snippetSidebar = document.getElementById('snippetSidebar');
const snippetList = document.getElementById('snippetList');
const snippetSearchInput = document.getElementById('snippetSearchInput');

function toggleSnippets() {
    snippetSidebar.classList.toggle('open');
    if (snippetSidebar.classList.contains('open')) renderSnippets();
}

function getSnippets() {
    return JSON.parse(localStorage.getItem('css_snippets') || '[]');
}

function createSnippet(content) {
    const snippets = getSnippets();
    const name = content ? (content.substring(0, 20).replace(/\n/g, ' ') || t('untitled')) : t('newSnippetName');
    const newSnippet = { id: Date.now(), name, content };

    snippets.push(newSnippet);
    localStorage.setItem('css_snippets', JSON.stringify(snippets));
    openInTab(newSnippet.id);
    return newSnippet;
}

function saveSnippet() {
    // This now acts as "New Snippet" (opens in a new tab)
    autoSaveSnippet();
    createSnippet(editor.value.trim());
    showNotification(t('newSnippetCreated'));
}

function autoSaveSnippet() {
    if (!state.activeSnippetId) return;
    
    let snippets = JSON.parse(localStorage.getItem('css_snippets') || '[]');
    const idx = snippets.findIndex(s => s.id === state.activeSnippetId);
    
    if (idx !== -1) {
        snippets[idx].content = editor.value;
        localStorage.setItem('css_snippets', JSON.stringify(snippets));
        // Live-refresh the split pane if it mirrors the snippet being edited
        if (state.compareTabId === state.activeSnippetId) renderCompare();
    }
}

function manualSave() {
    autoSaveSnippet();
    showNotification(t('saved'));
}

function renderSnippets() {
    const snippets = JSON.parse(localStorage.getItem('css_snippets') || '[]');
    const query = snippetSearchInput ? snippetSearchInput.value.trim().toLowerCase() : '';
    const filtered = query ? snippets.filter(s => s.name.toLowerCase().includes(query)) : snippets;

    if (snippets.length === 0) {
        snippetList.innerHTML = `<div class="empty-state">${escapeHTML(t('noSnippets'))}</div>`;
        return;
    }
    if (filtered.length === 0) {
        snippetList.innerHTML = `<div class="empty-state">${escapeHTML(t('noSearchMatches'))}</div>`;
        return;
    }
    snippetList.innerHTML = '';

    filtered.forEach(snippet => {
        const isActive = state.activeSnippetId === snippet.id;
        const item = document.createElement('div');
        item.className = `snippet-item ${isActive ? 'active' : ''}`;
        
        const nameSpan = document.createElement('span');
        nameSpan.className = 'snippet-name';
        nameSpan.textContent = snippet.name;
        
        const actions = document.createElement('div');
        actions.className = 'snippet-actions';
        
        const downloadBtn = document.createElement('button');
        downloadBtn.className = 'snippet-action-btn';
        downloadBtn.innerHTML = '↓';
        downloadBtn.title = t('downloadSnippetCss');
        downloadBtn.onclick = (e) => { e.stopPropagation(); downloadCSSFile(snippet.name, snippet.content); };

        const renameBtn = document.createElement('button');
        renameBtn.className = 'snippet-action-btn';
        renameBtn.innerHTML = '✎';
        renameBtn.title = t('rename');
        renameBtn.onclick = (e) => { e.stopPropagation(); startRename(snippet.id, nameSpan); };

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'snippet-action-btn delete';
        deleteBtn.innerHTML = '&times;';
        deleteBtn.title = t('delete');
        deleteBtn.onclick = (e) => { e.stopPropagation(); deleteSnippet(snippet.id); };

        actions.appendChild(downloadBtn);
        actions.appendChild(renameBtn);
        actions.appendChild(deleteBtn);
        
        item.appendChild(nameSpan);
        item.appendChild(actions);

        item.onclick = () => openInTab(snippet.id);
        
        snippetList.appendChild(item);
    });
}

function startRename(id, element) {
    const oldName = element.textContent;
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'snippet-name-input';
    input.value = oldName;
    
    element.replaceWith(input);
    input.focus();
    input.select();
    
    const finish = () => {
        const newName = input.value.trim() || oldName;
        let snippets = JSON.parse(localStorage.getItem('css_snippets') || '[]');
        const idx = snippets.findIndex(s => s.id === id);
        if (idx !== -1) {
            snippets[idx].name = newName;
            localStorage.setItem('css_snippets', JSON.stringify(snippets));
        }
        renderSnippets();
        renderTabs();
        if (state.compareTabId === id) renderCompare();
    };
    
    input.onblur = finish;
    input.onkeydown = (e) => {
        if (e.key === 'Enter') finish();
        if (e.key === 'Escape') renderSnippets();
    };
}

function deleteSnippet(id) {
    if (!confirm(t('confirmDeleteSnippet'))) return;
    const snippets = getSnippets().filter(s => s.id !== id);
    localStorage.setItem('css_snippets', JSON.stringify(snippets));
    if (state.openTabs.includes(id)) {
        closeTab(id); // handles compare pane + switching to a neighbor tab
    } else if (state.activeSnippetId === id) {
        state.activeSnippetId = null;
    }
    renderSnippets();
}

function slugifyFilename(name) {
    const clean = (name || 'scratchpad')
        .toLowerCase()
        .replace(/[^a-z0-9-_]+/g, '-')
        .replace(/^-+|-+$/g, '');
    return (clean || 'scratchpad') + '.css';
}

function downloadCSSFile(name, content) {
    const filename = slugifyFilename(name);
    const blob = new Blob([content || ''], { type: 'text/css;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    showNotification(t('cssDownloaded', { name: filename }));
}

function exportSnippets() {
    const snippets = getSnippets();
    if (snippets.length === 0) {
        showNotification(t('noSnippetsToExport'));
        return;
    }
    const payload = {
        app: 'AISTA CSS Scratchpad',
        version: '1.4.0',
        exportedAt: new Date().toISOString(),
        snippets
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const date = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `aista-css-snippets-${date}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showNotification(t('exportedCount', { n: snippets.length }));
}

async function importSnippetsFromFiles(fileList) {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;

    const existing = getSnippets();
    const existingIds = new Set(existing.map(s => s.id));
    let added = 0;
    let lastAddedId = null;
    let nextId = Date.now();
    let hadError = false;

    for (const file of files) {
        try {
            const text = await file.text();
            const isJson = file.name.toLowerCase().endsWith('.json');

            if (isJson) {
                const parsed = JSON.parse(text);
                const list = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.snippets) ? parsed.snippets : null);
                if (!list) throw new Error('Invalid format');
                list.forEach(item => {
                    if (!item || typeof item.content !== 'string') return;
                    const name = typeof item.name === 'string' && item.name.trim() ? item.name.trim() : t('untitled');
                    const isDup = existing.some(s => s.name === name && s.content === item.content);
                    if (isDup) return;
                    let id = typeof item.id === 'number' && !existingIds.has(item.id) ? item.id : nextId++;
                    while (existingIds.has(id)) id = nextId++;
                    existingIds.add(id);
                    existing.push({ id, name, content: item.content });
                    lastAddedId = id;
                    added++;
                });
            } else {
                const name = file.name.replace(/\.[^/.]+$/, '').trim() || t('untitled');
                let id = nextId++;
                while (existingIds.has(id)) id = nextId++;
                existingIds.add(id);
                existing.push({ id, name, content: text });
                lastAddedId = id;
                added++;
            }
        } catch (err) {
            hadError = true;
        }
    }

    if (added > 0) {
        localStorage.setItem('css_snippets', JSON.stringify(existing));
        renderSnippets();
        if (lastAddedId !== null && files.some(f => !f.name.toLowerCase().endsWith('.json'))) {
            openInTab(lastAddedId);
        }
        showNotification(t('importedCount', { n: added }));
    } else if (hadError) {
        showNotification(t('importInvalid'));
    } else {
        showNotification(t('importedCount', { n: 0 }));
    }
}

/**
 * Tab System
 * Open snippets behave like browser tabs; state persisted in localStorage.
 */
const tabListEl = document.getElementById('tabList');
const closeAllTabsBtn = document.getElementById('closeAllTabsBtn');
const comparePane = document.getElementById('comparePane');
const compareContent = document.getElementById('compareContent');
const compareTitle = document.getElementById('compareTitle');

const SPLIT_ICON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="7.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="7.5" height="16" rx="1.5"/></svg>';

function persistTabs() {
    localStorage.setItem('css_open_tabs', JSON.stringify({
        open: state.openTabs,
        active: state.activeSnippetId,
        compare: state.compareTabId
    }));
}

function renderTabs() {
    const snippets = getSnippets();
    tabListEl.innerHTML = '';

    state.openTabs.forEach(id => {
        const snippet = snippets.find(s => s.id === id);
        if (!snippet) return;

        const tab = document.createElement('div');
        const isActive = id === state.activeSnippetId;
        tab.className = `tab ${isActive ? 'active' : ''} ${id === state.compareTabId ? 'comparing' : ''}`;
        tab.setAttribute('role', 'tab');
        tab.setAttribute('aria-selected', isActive ? 'true' : 'false');

        const name = document.createElement('span');
        name.className = 'tab-name';
        name.textContent = snippet.name;
        name.title = snippet.name;

        const splitBtn = document.createElement('button');
        splitBtn.className = 'tab-btn';
        splitBtn.innerHTML = SPLIT_ICON_SVG;
        splitBtn.title = t('openSideBySide');
        splitBtn.onclick = (e) => { e.stopPropagation(); openCompare(id); };

        const closeBtn = document.createElement('button');
        closeBtn.className = 'tab-btn tab-close';
        closeBtn.innerHTML = '&times;';
        closeBtn.title = t('closeTab');
        closeBtn.onclick = (e) => { e.stopPropagation(); closeTab(id); };

        tab.appendChild(name);
        tab.appendChild(splitBtn);
        tab.appendChild(closeBtn);
        tab.onclick = () => activateTab(id);
        tabListEl.appendChild(tab);
    });

    if (closeAllTabsBtn) {
        closeAllTabsBtn.hidden = state.openTabs.length === 0;
    }
}

function closeAllTabs() {
    if (state.openTabs.length === 0) return;
    autoSaveSnippet();
    state.openTabs = [];
    state.activeSnippetId = null;
    closeCompare();
    editor.value = '';
    handleInput();
    persistTabs();
    renderTabs();
    renderSnippets();
    showNotification(t('allTabsClosed'));
}

function openInTab(id) {
    if (!state.openTabs.includes(id)) state.openTabs.push(id);
    activateTab(id);
}

function activateTab(id) {
    if (state.activeSnippetId !== id) {
        autoSaveSnippet();
        const snippet = getSnippets().find(s => s.id === id);
        if (!snippet) return;
        state.activeSnippetId = id;
        editor.value = snippet.content;
        handleInput();
    }
    persistTabs();
    renderTabs();
    renderSnippets();
}

function closeTab(id) {
    const idx = state.openTabs.indexOf(id);
    if (idx === -1) return;
    state.openTabs.splice(idx, 1);
    if (state.compareTabId === id) closeCompare();
    if (state.activeSnippetId === id) {
        autoSaveSnippet();
        state.activeSnippetId = null;
        const next = state.openTabs[Math.min(idx, state.openTabs.length - 1)];
        if (next !== undefined) {
            activateTab(next); // persists + renders
            return;
        }
        editor.value = '';
        handleInput();
    }
    persistTabs();
    renderTabs();
    renderSnippets();
}

/**
 * Side-by-side Compare Pane
 */
function buildStaticHighlight(text, analysis) {
    let html = '';
    let last = 0;
    (analysis.allTokens || []).forEach(t => {
        html += escapeHTML(text.substring(last, t.index));
        if (t.isColor) {
            html += `<span class="hl-color" style="--token-color: ${escapeHTML(t.resolvedValue)}">${escapeHTML(t.value)}</span>`;
        } else {
            html += `<span class="hl-syntax hl-${t.type.toLowerCase()}">${escapeHTML(t.value)}</span>`;
        }
        last = t.index + t.length;
    });
    return html + escapeHTML(text.substring(last));
}

function openCompare(id) {
    state.compareTabId = id;
    comparePane.hidden = false;
    renderCompare();
    persistTabs();
    renderTabs();
}

function closeCompare() {
    state.compareTabId = null;
    comparePane.hidden = true;
    persistTabs();
    renderTabs();
}

function renderCompare() {
    if (state.compareTabId === null) return;
    const snippet = getSnippets().find(s => s.id === state.compareTabId);
    if (!snippet) { closeCompare(); return; }
    const content = state.compareTabId === state.activeSnippetId ? editor.value : snippet.content;
    compareTitle.textContent = snippet.name;
    compareContent.innerHTML = buildStaticHighlight(content, analyzeInput(content));
}

/**
 * Update Visual Previews
 */
function updateVisualPreviews(analysis) {
    const colorTokens = analysis.tokens;
    state.cssVars = analysis.cssVars;
    const isBlockMode = analysis.isBlockMode;
    document.body.classList.toggle('block-mode', isBlockMode);
    document.getElementById('formatBtn').disabled = !isBlockMode;

    if (colorTokens.length === 0) {
        visualOutput.innerHTML = `<div class="empty-state">${escapeHTML(t('noColors'))}</div>`;
        return;
    }

    const palette = new Map();
    colorTokens.forEach(t => {
        const key = t.value.toLowerCase();
        if (!palette.has(key)) palette.set(key, { ...t, count: 0 });
        palette.get(key).count++;
    });

    const fragment = document.createDocumentFragment();
    const sortedPalette = Array.from(palette.values()).sort((a, b) => b.count - a.count).slice(0, 100);

    sortedPalette.forEach(token => {
        const card = document.createElement('div');
        card.className = 'preview-card';
        card.dataset.value = token.value;
        
        let extraHTML = '';
        if (token.type === 'GRADIENT') {
            const stops = parseGradientStops(token.value);
            if (stops.length > 0) {
                extraHTML += '<div class="gradient-stops">';
                stops.forEach(s => {
                    extraHTML += `<span class="stop-dot" style="background: ${s.color}" title="${escapeHTML(s.color)} ${s.pos}"></span>`;
                });
                extraHTML += '</div>';
            }
        } else {
            const p = parseColor(token.resolvedValue);
            if (p) {
            const hex = rgbToHex(p.r, p.g, p.b, p.a);
            const rgb = p.a < 1 ? `rgba(${p.r}, ${p.g}, ${p.b}, ${p.a})` : `rgb(${p.r}, ${p.g}, ${p.b})`;
            const hsl = rgbToHsl(p.r, p.g, p.b, p.a);

            // Dynamic WCAG 2.2 contrast check against the BASE color in the header
            const bCont = state.baseColor ? getContrast(p, state.baseColor) : getContrast(p, {r:15, g:23, b:42});
            const cClass = bCont >= 4.5 ? 'contrast-pass' : (bCont >= 3 ? 'contrast-large' : 'contrast-fail');
            const cText = bCont >= 7 ? 'AAA' : (bCont >= 4.5 ? 'AA' : (bCont >= 3 ? 'AA Large' : t('fail')));

            const harm = getHarmony(p.r, p.g, p.b);

                const harmHTML = `<div class="harmony-panel">
                    <div class="harmony-swatch" style="background: rgb(${harm.complementary.r},${harm.complementary.g},${harm.complementary.b})" title="${escapeHTML(t('complementary'))}" data-copy="rgb(${harm.complementary.r},${harm.complementary.g},${harm.complementary.b})"></div>
                    <div class="harmony-swatch" style="background: rgb(${harm.analogous[0].r},${harm.analogous[0].g},${harm.analogous[0].b})" title="${escapeHTML(t('analogous1'))}" data-copy="rgb(${harm.analogous[0].r},${harm.analogous[0].g},${harm.analogous[0].b})"></div>
                    <div class="harmony-swatch" style="background: rgb(${harm.analogous[1].r},${harm.analogous[1].g},${harm.analogous[1].b})" title="${escapeHTML(t('analogous2'))}" data-copy="rgb(${harm.analogous[1].r},${harm.analogous[1].g},${harm.analogous[1].b})"></div>
                </div>`;

                extraHTML += `<div class="multi-formats">
                    <button class="fmt-btn" data-copy="${hex}">HEX</button>
                    <button class="fmt-btn" data-copy="${rgb}">RGB</button>
                    <button class="fmt-btn" data-copy="${hsl}">HSL</button>
                </div>
                <div class="contrast-badge ${cClass}">${escapeHTML(t('contrast'))}: ${bCont.toFixed(1)} (${escapeHTML(cText)})</div>
                ${harmHTML}`;
            }
        }

        card.innerHTML = `<div class="preview-swatch"></div><div class="preview-info">
            <div class="preview-header"><div class="preview-type">${token.type}</div><div class="usage-badge">${escapeHTML(t('usages', { n: token.count }))}</div></div>
            <div class="preview-value">${escapeHTML(token.value)}</div>${extraHTML}</div>`;

        card.querySelector('.preview-swatch').style.background = token.resolvedValue;

        card.addEventListener('click', (e) => {
            const btn = e.target.closest('.fmt-btn');
            const swatch = e.target.closest('.harmony-swatch');
            if (btn) copyValue(btn.dataset.copy, btn);
            else if (swatch) copyValue(swatch.dataset.copy);
            else if (e.target.closest('.preview-swatch')) {
                const fIdx = state.tokens.findIndex(t => t.value === token.value);
                if (fIdx !== -1) openColorPicker(fIdx);
            } else {
                copyValue(token.value);
                const valEl = card.querySelector('.preview-value');
                const orig = valEl.textContent;
                valEl.textContent = t('copied');
                setTimeout(() => valEl.textContent = orig, 1000);
            }

            // Highlight/select card on click
            const cards = visualOutput.querySelectorAll('.preview-card');
            cards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
        });

        card.addEventListener('mouseenter', () => {
            state.paletteHighlight = token.value;
            preserveCaret(editor, () => { updateOverlay(editor.value, state); });
        });

        card.addEventListener('mouseleave', () => {
            state.paletteHighlight = null;
            preserveCaret(editor, () => { updateOverlay(editor.value, state); });
        });

        fragment.appendChild(card);
    });

    visualOutput.innerHTML = '';
    visualOutput.appendChild(fragment);
}

/**
 * Tooltip Interactions
 */
const wrapper = document.querySelector(".editor-wrapper");
let tooltipTimeout;

function scheduleHideTooltip(delay = 200) {
    clearTimeout(tooltipTimeout);
    tooltipTimeout = setTimeout(() => {
        if (!tooltip.matches(':hover')) {
            hideTooltip();
        }
        tooltipTimeout = null;
    }, delay);
}

// Keep tooltip open when hovering it
tooltip.addEventListener('mouseenter', () => {
    clearTimeout(tooltipTimeout);
    tooltipTimeout = null;
});

tooltip.addEventListener('mouseleave', () => {
    hideTooltip();
});

wrapper.addEventListener("mousemove", (e) => {
    const x = e.clientX, y = e.clientY;
    if (e.target.closest('#tooltip')) { clearTimeout(tooltipTimeout); tooltipTimeout = null; return; }
    const tokens = overlay.querySelectorAll('.hl-color');
    let target = null;
    for (const span of tokens) {
        const rect = span.getBoundingClientRect();
        if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) { target = span; break; }
    }
    if (!target) {
        scheduleHideTooltip(200);
        return;
    }
    clearTimeout(tooltipTimeout); tooltipTimeout = null;
    const idx = parseInt(target.dataset.tokenIdx);
    const token = state.tokens[idx];
    if (token) showTooltip(e.pageX, e.pageY, token, idx);
});

wrapper.addEventListener("mouseleave", () => {
    scheduleHideTooltip(300);
});

document.body.addEventListener('click', (e) => {
    if (e.target === editor) {
        const x = e.clientX, y = e.clientY;
        const tokens = overlay.querySelectorAll('.hl-color');
        let target = null;
        for (const span of tokens) {
            const rect = span.getBoundingClientRect();
            if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) { target = span; break; }
        }
        const cards = visualOutput.querySelectorAll('.preview-card');
        if (target) {
            const idx = parseInt(target.dataset.tokenIdx);
            const value = target.getAttribute('data-value');
            const targetVal = value.toLowerCase();
            
            cards.forEach(c => c.classList.remove('selected'));
            for (const card of cards) {
                if (card.dataset.value.toLowerCase() === targetVal) {
                    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    card.classList.add('selected');
                    break;
                }
            }
        } else {
            // Clicked inside editor but NOT on a color token: clear selections
            cards.forEach(c => c.classList.remove('selected'));
        }
    } else {
        // Clicked outside editor: if not clicking a preview card, clear all card selections
        if (!e.target.closest('.preview-card')) {
            const cards = visualOutput.querySelectorAll('.preview-card');
            cards.forEach(c => c.classList.remove('selected'));
        }
    }
});

function showTooltip(x, y, token, tokenIdx) {
    tooltip.style.display = 'block';
    tooltip.style.pointerEvents = 'auto';
    let extra = '';
    const stops = token.type === 'GRADIENT' ? parseGradientStops(token.value) : [];
    if (token.type === 'GRADIENT') {
        extra = `<div class="gradient-stops" style="margin-top:8px">${stops.map(() => `<span class="stop-dot"></span>`).join('')}</div>`;
    }
    const isGradient = token.type === 'GRADIENT';
    tooltip.innerHTML = `<div class="tooltip-swatch" style="${isGradient ? '' : 'cursor: pointer;'}" title="${isGradient ? '' : escapeHTML(t('clickPicker'))}"></div><div class="tooltip-formats">
        <div style="font-weight:bold; color:var(--accent-color); margin-bottom:4px">${token.type}</div>
        <div style="word-break:break-all; margin-bottom:10px">${escapeHTML(token.value)}</div>${extra}
        <button class="copy-small-btn" style="width:100%" id="tooltipCopy">${escapeHTML(t('copyValue'))}</button></div>`;
    
    const swatch = tooltip.querySelector('.tooltip-swatch');
    swatch.style.background = token.resolvedValue;
    if (!isGradient) {
        swatch.onclick = () => openColorPicker(tokenIdx);
    }
    
    if (token.type === 'GRADIENT') {
        const dots = tooltip.querySelectorAll('.stop-dot');
        dots.forEach((dot, i) => { if (stops[i]) dot.style.background = stops[i].color; });
    }
    document.getElementById('tooltipCopy').onclick = () => copyValue(token.value, document.getElementById('tooltipCopy'));
    tooltip.offsetHeight; tooltip.classList.add('visible');
    moveTooltip(x, y);
}

function moveTooltip(x, y) {
    const rect = tooltip.getBoundingClientRect();
    const padding = 15;
    let left = x + padding, top = y + padding;
    if (left + rect.width > window.innerWidth) left = x - rect.width - padding;
    if (top + rect.height > window.innerHeight) top = y - rect.height - padding;
    tooltip.style.left = left + 'px'; tooltip.style.top = top + 'px';
}

function hideTooltip() {
    tooltip.classList.remove('visible');
    setTimeout(() => { if (!tooltip.classList.contains('visible')) tooltip.style.display = 'none'; }, 200);
}

function copyValue(value, targetElement) {
    navigator.clipboard.writeText(value).then(() => {
        if (targetElement) {
            const orig = targetElement.textContent;
            targetElement.textContent = t('copied');
            setTimeout(() => targetElement.textContent = orig, 1500);
        }
    });
}

window.copyValue = copyValue;

function normalizeLineBreaks(css) {
    return css
        .replace(/\r\n?/g, '\n')      // CRLF / lone CR -> LF
        .replace(/[ \t]+$/gm, '')      // trailing whitespace per line
        .replace(/\n{3,}/g, '\n\n');   // 3+ consecutive newlines -> one blank line
}

function beautifyCSS(css) {
    // Protect comments so their content is never re-flowed or split by { } ; :
    const comments = [];
    const protectedCSS = normalizeLineBreaks(css).replace(/\/\*[\s\S]*?\*\//g, m => {
        comments.push(m);
        return `\u0001${comments.length - 1}\u0001`;
    });

    let formatted = '', indentLevel = 0, indent = '    ';
    const cleanCSS = protectedCSS.replace(/\s+/g, ' ');
    const rawTokens = cleanCSS.split(/(\u0001\d+\u0001|{|}|;|:)/);
    let parenDepth = 0;
    rawTokens.forEach((token) => {
        const trimmed = token.trim();
        if (!trimmed && token !== ' ') return;
        const openParens = (token.match(/\(/g) || []).length;
        const closeParens = (token.match(/\)/g) || []).length;
        const oldParenDepth = parenDepth;
        parenDepth += openParens - closeParens;
        if (oldParenDepth === 0) {
            const commentMatch = trimmed.match(/^\u0001(\d+)\u0001$/);
            if (commentMatch) {
                const comment = comments[parseInt(commentMatch[1])];
                const prev = formatted.trimEnd();
                if (prev === '') {
                    formatted = comment + '\n';
                } else if (prev.endsWith(';')) {
                    // Trailing comment: keep on the same line as the declaration
                    formatted = prev + ' ' + comment + '\n' + indent.repeat(indentLevel);
                } else if (prev.endsWith('{')) {
                    // First comment inside a block: own line
                    formatted = prev + '\n' + indent.repeat(indentLevel) + comment + '\n' + indent.repeat(indentLevel);
                } else {
                    // Standalone comment between rules
                    formatted = prev + '\n\n' + indent.repeat(indentLevel) + comment + '\n' + indent.repeat(indentLevel);
                }
            }
            else if (trimmed === '{') formatted = formatted.trimEnd() + ' {\n' + indent.repeat(++indentLevel);
            else if (trimmed === '}') { indentLevel = Math.max(0, indentLevel - 1); formatted = formatted.trimEnd() + '\n' + indent.repeat(indentLevel) + '}\n\n'; }
            else if (trimmed === ';') formatted = formatted.trimEnd() + ';\n' + indent.repeat(indentLevel);
            // Colon outside a block is a pseudo-selector (:root, :hover) - no space.
            // Only trailing spaces are trimmed there, so a preceding newline survives.
            else if (trimmed === ':') {
                formatted = indentLevel > 0
                    ? formatted.trimEnd() + ': '
                    : formatted.replace(/[ \t]+$/, '') + ':';
            }
            else if (trimmed) formatted += trimmed;
        } else formatted += token;
    });

    return formatted
        .replace(/\u0001(\d+)\u0001/g, (m, i) => comments[parseInt(i)]) // safety net
        .trim()
        .replace(/\n[ \t]+\n/g, '\n\n'); // clear whitespace-only lines; keeps nested } indentation intact
}

function preserveCaret(textarea, callback) {
    const start = textarea.selectionStart, end = textarea.selectionEnd;
    callback();
    requestAnimationFrame(() => { textarea.selectionStart = start; textarea.selectionEnd = end; });
}

let lastText = '';
function handleInput() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
        const text = editor.value;
        if (text === lastText) return;
        lastText = text;
        
        autoSaveSnippet(); // Persistent auto-save
        
        const analysis = analyzeInput(text);
        state.tokens = analysis.tokens;
        state.allTokens = analysis.allTokens;
        state.isBlockMode = analysis.isBlockMode;
        state.traces = detectAITraces(text);
        updateAIStatus();
        requestAnimationFrame(() => {
            preserveCaret(editor, () => { updateOverlay(text, analysis); syncScroll(); });
            updateVisualPreviews(analysis);
        });
    }, 50);
}

editor.addEventListener('input', handleInput);
editor.addEventListener('scroll', () => syncScroll(), { passive: true });

// Theme Persistence & Smart BASE Sync
const DEFAULT_DARK_BASE = '#181715';
const DEFAULT_LIGHT_BASE = '#faf9f5';
const themeToggleBtn = document.getElementById('themeToggleBtn');
function applyTheme(theme, { syncBase = false } = {}) {
    const isLight = theme === 'light';
    document.body.classList.toggle('light-mode', isLight);
    document.body.classList.toggle('dark-mode', !isLight);
    themeToggleBtn.innerHTML = isLight ? MOON_ICON_SVG : SUN_ICON_SVG;
    localStorage.setItem('css_theme', isLight ? 'light' : 'dark');

    if (syncBase && typeof baseColorInput !== 'undefined' && baseColorInput) {
        const cur = baseColorInput.value.trim().toLowerCase();
        if (isLight && cur === DEFAULT_DARK_BASE) {
            updateBaseColor(DEFAULT_LIGHT_BASE);
        } else if (!isLight && cur === DEFAULT_LIGHT_BASE) {
            updateBaseColor(DEFAULT_DARK_BASE);
        }
    }
}

const initialTheme = localStorage.getItem('css_theme') === 'light' ? 'light' : 'dark';
applyTheme(initialTheme);

themeToggleBtn.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('light-mode') ? 'dark' : 'light';
    applyTheme(nextTheme, { syncBase: true });
});

// Language Toggle (TR / EN)
const langToggleBtn = document.getElementById('langToggleBtn');
function applyLanguage() {
    document.documentElement.lang = currentLang;
    if (langToggleBtn) langToggleBtn.textContent = currentLang.toUpperCase();

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        el.innerHTML = t(el.dataset.i18nHtml);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        el.title = t(el.dataset.i18nTitle);
    });

    editor.placeholder = t('editorPlaceholder');
    if (snippetSearchInput) snippetSearchInput.placeholder = t('searchPlaceholder');
    const modalInput = document.getElementById('confirmModalInput');
    if (modalInput) modalInput.placeholder = t('modalPlaceholder');

    updateAIStatus();
    renderTabs();
    renderSnippets();
    if (state.tokens) {
        updateVisualPreviews({ tokens: state.tokens, isBlockMode: state.isBlockMode, cssVars: state.cssVars });
    }
}

langToggleBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'tr' : 'en';
    localStorage.setItem('css_lang', currentLang);
    applyLanguage();
});

// Base Color Controls
const baseColorInput = document.getElementById('baseColorInput');
const baseColorPicker = document.getElementById('baseColorPicker');

function updateBaseColor(value) {
    const p = parseColor(value);
    if (p) {
        state.baseColor = p;
        baseColorInput.value = value;
        baseColorPicker.value = rgbToHex(p.r, p.g, p.b);
        
        // Update visual output background for context
        const visualOutput = document.getElementById('visual-output');
        if (visualOutput) {
            visualOutput.style.backgroundColor = value;
        }

        // Force refresh previews
        updateVisualPreviews({ tokens: state.tokens, isBlockMode: state.isBlockMode, cssVars: state.cssVars });
    }
}

baseColorInput.addEventListener('change', (e) => updateBaseColor(e.target.value));
baseColorPicker.addEventListener('input', (e) => updateBaseColor(e.target.value));

document.getElementById('snippetToggleBtn').addEventListener('click', toggleSnippets);
document.getElementById('saveSnippetBtn').addEventListener('click', saveSnippet);
if (snippetSearchInput) {
    snippetSearchInput.addEventListener('input', renderSnippets);
}

// Drag & Drop (.css / .json / .txt) anywhere on the window
const dropOverlay = document.getElementById('dropOverlay');
let dragCounter = 0;

function hasDraggedFiles(e) {
    return e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files');
}

window.addEventListener('dragenter', (e) => {
    if (!hasDraggedFiles(e)) return;
    e.preventDefault();
    dragCounter++;
    if (dropOverlay) dropOverlay.hidden = false;
});

window.addEventListener('dragover', (e) => {
    if (!hasDraggedFiles(e)) return;
    e.preventDefault();
});

window.addEventListener('dragleave', (e) => {
    if (!hasDraggedFiles(e)) return;
    dragCounter = Math.max(0, dragCounter - 1);
    if (dragCounter === 0 && dropOverlay) dropOverlay.hidden = true;
});

window.addEventListener('drop', (e) => {
    if (!hasDraggedFiles(e)) return;
    e.preventDefault();
    dragCounter = 0;
    if (dropOverlay) dropOverlay.hidden = true;
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        importSnippetsFromFiles(e.dataTransfer.files);
    }
});
document.getElementById('exportSnippetsBtn').addEventListener('click', exportSnippets);
const importSnippetsInput = document.getElementById('importSnippetsInput');
document.getElementById('importSnippetsBtn').addEventListener('click', () => {
    importSnippetsInput.value = '';
    importSnippetsInput.click();
});
importSnippetsInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files.length > 0) {
        importSnippetsFromFiles(e.target.files);
    }
});

const previewSection = document.querySelector(".preview-section");
const toggleBtn = document.getElementById("togglePreview");
let previewVisible = true;
toggleBtn.addEventListener("click", () => {
    previewVisible = !previewVisible;
    previewSection.style.display = previewVisible ? "block" : "none";
    // flex:1 handles the width; clearing the inline style keeps the split pane usable
    document.querySelector(".editor-section").style.width = "";
});

document.getElementById('notificationUndo').addEventListener('click', restoreUndoSnapshot);

document.getElementById('formatBtn').addEventListener('click', () => {
    const before = editor.value;
    const formatted = beautifyCSS(before);
    if (formatted === before) return;
    saveUndoSnapshot();
    const s = editor.selectionStart, e = editor.selectionEnd;
    replaceEditorContentPreservingUndo(formatted);
    handleInput();
    editor.setSelectionRange(Math.min(s, formatted.length), Math.min(e, formatted.length));
    showNotification(t('cssFormatted'), { undoable: true });
});

document.getElementById('clearBtn').addEventListener('click', () => {
    if (!editor.value) return;
    saveUndoSnapshot();
    replaceEditorContentPreservingUndo('');
    handleInput();
    editor.focus();
});

const aiCleanBtn = document.getElementById('aiCleanBtn');
const aiTracePopover = document.getElementById('aiTracePopover');

aiCleanBtn.addEventListener('mouseenter', () => {
    if (state.traces.length > 0 && aiTracePopover) {
        aiTracePopover.hidden = false;
    }
});
aiCleanBtn.addEventListener('mouseleave', () => {
    if (aiTracePopover) aiTracePopover.hidden = true;
});

aiCleanBtn.addEventListener('click', () => {
    const count = state.traces.length;
    if (count === 0) {
        showNotification(t('aiAlreadyClean'));
        return;
    }
    saveUndoSnapshot();
    const caret = editor.selectionStart;
    const cleaned = cleanAITraces(editor.value);
    replaceEditorContentPreservingUndo(cleaned);
    if (aiTracePopover) aiTracePopover.hidden = true;
    handleInput();
    const pos = Math.min(caret, editor.value.length);
    editor.setSelectionRange(pos, pos);
    showNotification(t('aiCleaned', { n: count }), { undoable: true });
});

// Tab bar & compare pane controls
document.getElementById('newTabBtn').addEventListener('click', () => {
    autoSaveSnippet();
    createSnippet('');
});
closeAllTabsBtn.addEventListener('click', closeAllTabs);

// Scrollbar is hidden on the tab list; translate the wheel into horizontal scroll
tabListEl.addEventListener('wheel', (e) => {
    if (tabListEl.scrollWidth <= tabListEl.clientWidth) return;
    e.preventDefault();
    tabListEl.scrollLeft += (e.deltaY || e.deltaX);
}, { passive: false });
document.getElementById('compareCloseBtn').addEventListener('click', closeCompare);

// Clear All (with type-to-confirm safety layer)
const confirmModal = document.getElementById('confirmModal');
const confirmModalInput = document.getElementById('confirmModalInput');
const confirmModalOk = document.getElementById('confirmModalOk');

function openClearAllModal() {
    confirmModalInput.value = '';
    confirmModalOk.disabled = true;
    confirmModal.hidden = false;
    confirmModalInput.focus();
}

function closeClearAllModal() {
    confirmModal.hidden = true;
}

document.getElementById('clearAllBtn').addEventListener('click', openClearAllModal);
document.getElementById('confirmModalCancel').addEventListener('click', closeClearAllModal);
confirmModal.addEventListener('click', (e) => { if (e.target === confirmModal) closeClearAllModal(); });

confirmModalInput.addEventListener('input', () => {
    const val = confirmModalInput.value.trim().toLowerCase();
    confirmModalOk.disabled = val !== 'delete' && val !== 'sil';
});
confirmModalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !confirmModalOk.disabled) confirmModalOk.click();
    if (e.key === 'Escape') closeClearAllModal();
});

confirmModalOk.addEventListener('click', () => {
    localStorage.setItem('css_snippets', '[]');
    state.openTabs = [];
    state.activeSnippetId = null;
    closeCompare();
    editor.value = '';
    handleInput();
    createSnippet(''); // start over with a fresh empty tab
    closeClearAllModal();
    showNotification(t('allSnippetsDeleted'));
});
document.getElementById('copyBtn').addEventListener('click', () => {
    navigator.clipboard.writeText(editor.value).then(() => {
        showNotification(t('cssCopied'));
    });
});

document.getElementById('downloadCssBtn').addEventListener('click', () => {
    const active = getSnippets().find(s => s.id === state.activeSnippetId);
    const name = active ? active.name : 'scratchpad';
    downloadCSSFile(name, editor.value);
});

editor.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'F') { e.preventDefault(); document.getElementById('formatBtn').click(); }
    if (e.ctrlKey && e.key === 's') { e.preventDefault(); manualSave(); }
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'z' && state.lastSnapshot && state.lastSnapshot.needsManualCtrlZ && editor.value === state.lastSnapshot.afterValue) {
        e.preventDefault();
        restoreUndoSnapshot();
        return;
    }
    if (e.key === 'Tab') {
        e.preventDefault();
        const start = editor.selectionStart;
        const end = editor.selectionEnd;
        const value = editor.value;
        const indent = '    '; // 4 spaces
        editor.value = value.substring(0, start) + indent + value.substring(end);
        editor.selectionStart = editor.selectionEnd = start + indent.length;
        handleInput();
    }
});

function initializeSnippets() {
    let snippets = JSON.parse(localStorage.getItem('css_snippets') || '[]');

    // Seed default Welcome Guide, Trinity Style, and Mocha Mousse on first launch.
    // The css_seeded flag prevents re-seeding defaults after a deliberate "Clear All".
    const alreadySeeded = localStorage.getItem('css_seeded') === '1';

    if (!alreadySeeded && snippets.length === 0) {
        const welcomeSnippet = {
            id: 1,
            name: "welcome.css",
            content: editor.value
        };
        const trinitySnippet = {
            id: 2,
            name: "Trinity Style",
            content: DEFAULT_TRINITY_CSS
        };
        const mochaSnippet = {
            id: 3,
            name: "Mocha Mousse",
            content: DEFAULT_MOCHA_CSS
        };

        snippets = [welcomeSnippet, trinitySnippet, mochaSnippet];
        localStorage.setItem('css_snippets', JSON.stringify(snippets));
        state.activeSnippetId = 1;
        editor.value = welcomeSnippet.content;
    } else {
        const lastActive = snippets.find(s => s.id === state.activeSnippetId) || snippets[0];
        if (lastActive) {
            state.activeSnippetId = lastActive.id;
            editor.value = lastActive.content;
        }
    }
    localStorage.setItem('css_seeded', '1');

    // Restore open tabs from the previous session
    try {
        const savedTabs = JSON.parse(localStorage.getItem('css_open_tabs') || 'null');
        const currentSnippets = getSnippets();
        if (savedTabs && Array.isArray(savedTabs.open)) {
            state.openTabs = savedTabs.open.filter(id => currentSnippets.some(s => s.id === id));
            const savedActive = state.openTabs.includes(savedTabs.active) ? savedTabs.active : state.openTabs[0];
            if (savedActive !== undefined) {
                state.activeSnippetId = savedActive;
                const activeSnippet = currentSnippets.find(s => s.id === savedActive);
                if (activeSnippet) editor.value = activeSnippet.content;
            }
            if (savedTabs.compare !== null && state.openTabs.includes(savedTabs.compare)) {
                state.compareTabId = savedTabs.compare;
                comparePane.hidden = false;
            }
        }
    } catch (e) { /* corrupted tab state - start fresh */ }
    if (state.activeSnippetId !== null && !state.openTabs.includes(state.activeSnippetId)) {
        state.openTabs.push(state.activeSnippetId);
    }
    persistTabs();
    renderTabs();
    if (state.compareTabId !== null) renderCompare();

    renderSnippets();

    // Synchronously parse and render immediately
    const text = editor.value;
    const analysis = analyzeInput(text);
    state.tokens = analysis.tokens;
    state.allTokens = analysis.allTokens;
    state.isBlockMode = analysis.isBlockMode;
    state.traces = detectAITraces(text);
    applyLanguage();
    requestAnimationFrame(() => {
        preserveCaret(editor, () => { updateOverlay(text, analysis); syncScroll(); });
        updateVisualPreviews(analysis);
    });
}

initializeSnippets();
handleInput();
updateBaseColor(initialTheme === 'light' ? DEFAULT_LIGHT_BASE : baseColorInput.value);
window.analyzeInput = analyzeInput;

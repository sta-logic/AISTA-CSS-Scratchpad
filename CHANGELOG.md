# Changelog

This log tracks the architectural refinements and feature implementations completed per session to maintain project continuity.

## [1.4.0] - 2026-12-02
### Added
- **AISTA Brand & Inline SVG Logo:** Integrated `AISTA CSS Scratchpad` inline SVG logo with `currentColor` + coral accent support for both Dark and Light modes.
- **100% Offline-First Zero-Dependency Architecture:** Replaced `unpkg.com/lucide` CDN with inline SVGs and embedded default `Trinity Style` and `Mocha Mousse` snippets directly in `app.js` for full `file://` compatibility.
- **TR / EN Language Switcher:** Added client-side Turkish/English i18n toggle (`localStorage: css_lang`) updating all UI labels, tooltips, notifications, cards, and modals live.
- **Welcome Guide (`welcome.css`):** First-launch interactive CSS guide showcasing shortcuts, features, modern CSS Color 4 syntax, and live gradients.
- **Close All Tabs:** Added one-click button next to `+` in the tab bar to close all open tabs without deleting snippets from the library.
- **Native `Ctrl+Z` Undo & Toast Undo:** Preserved native browser undo stack after Format CSS, Clean AI Traces, and Clear Editor via `execCommand('insertText')` with snapshot fallback + toast Undo action.
- **AI Trace Preview Popover:** Hovering over the blinking red AI Clean button lists detected trace categories and counts before cleaning.
- **WCAG 2.2 Precision & Modern CSS Colors:** Updated luminance threshold to `0.04045`, added amber `AA Large (3:1)` contrast badge, space-separated CSS Color 4 (`rgb(r g b / a)`, `hsl(h s l / a)`), and `radial-gradient` / `conic-gradient` support.
- **Export / Import & Drag-and-Drop:** Added single-snippet `.css` download (header and sidebar rows), full-library `.json` export, multi-file `.json`/`.css`/`.txt` import, and full-window Drag & Drop overlay.
- **Sidebar Search & Theme Persistence:** Added instant snippet filter input, persistent Dark/Light theme (`localStorage: css_theme`), and smart default `BASE` color sync on theme toggle.

---

## [1.3.0] - 2026-07-07
### Added
- **Tab System:** Browser-style tabs inside the header (between the sidebar toggle and the BASE control — no extra row). Snippets open as tabs, switch instantly, and open/active/compare state persists across reloads (`css_open_tabs` in localStorage). Tab overflow scrolls with the mouse wheel; the scrollbar stays hidden.
- **Split View (Compare Pane):** Every tab has a split icon that opens that snippet read-only (with full syntax/color highlighting) next to the editor for side-by-side comparison. Live-updates while editing the mirrored snippet.
- **AI Trace Cleaner ("AI İzlerini Sil"):** Warning-triangle button next to Format CSS. Green when content is clean; blinks red when any of ~30 AI trace patterns are detected (attribution lines, conversation/protocol tags, chat prefixes, AI imports/model names, metadata, invisible unicode, em-dashes, smart quotes...). Detected traces are painted red inside the editor overlay; one click removes/normalizes them all. Cleaning never strips code indentation.
- **Clear All Snippets:** Red trash button in the sidebar header with a type-`Delete`-to-confirm modal. A `css_seeded` flag prevents default snippets from re-seeding after a deliberate Clear All.
- **New Tab button (+)** in the tab bar creates an empty snippet.

### Fixed
- **Preview card overlap (root cause):** `.visual-output` grid froze every row at the card's 110px min-height, so taller card content (formats + contrast + harmony) bled onto the next card. Switched to flex column; cards now grow with their content (`flex-shrink: 0`, `align-items: flex-start`).
- **Card hover:** `scale(1.02)` overlapped neighboring cards; replaced with `translateY(-2px)`.
- **Formatter comment mangling:** `beautifyCSS` split comments on `{ } ; :`; comments are now placeholder-protected and re-inserted (trailing comments stay inline, standalone comments get their own line).
- **Formatter pseudo-class bug:** `.btn:active` no longer becomes `.btn: active`; `:root` stays intact.
- **Formatter nested blocks:** closing `}` of nested rules (e.g. inside `@media`) keeps its indentation.

### Changed
- **Logo** moved from absolute-center to far left, before the sidebar toggle.
- **Format CSS** now runs `normalizeLineBreaks` first (CRLF→LF, trailing whitespace, 3+ blank lines collapsed) and is idempotent.
- **Snippet click** opens the snippet in a tab instead of replacing the editor silently.
- **Editor overlay** gained a `.hl-trace` layer (background + 2px underline only — zero layout shift, same guarantee as 1.2.0).

### State Schema (additions)
```javascript
state.traces = [];          // Detected AI traces {name, value, index, length, isTrace}
state.openTabs = [];        // Snippet ids open as tabs
state.compareTabId = null;  // Snippet id mirrored in the split pane
```

---

# Changelog - Session June 9, 2026

## [1.2.0] - 2026-06-09
### Added
- **Dynamic WCAG System:** Contrast calculation now targets `state.baseColor` (header control) instead of static values.
- **Persistent Snippet Manager:**
    - Refactored snippet logic from "static list" to "active document" model.
    - Implemented `autoSaveSnippet()` triggered by debounced input.
    - Added `manualSave()` with `Ctrl+S` binding.
    - Added Rename functionality with inline `<input>` switching.
- **Notification System:** Added a toast notification element (`#notification`) for save feedback.
- **Visual Context:** The preview panel background now syncs with the header's BASE color for real-world contrast testing.

### Fixed
- **Editor Displacement Bug:** Removed `display: inline-flex` and `::before` pseudo-elements from `.hl-color` spans. This fixed the character-offset issue where the cursor didn't match the text position.
- **Line Overlap Issue:** Standardized `line-height` and removed layout-shifting elements to prevent overlapping lines during text wrapping.
- **Trailing Newline Scroll Sync:** Fixed overlay height mismatch by ensuring trailing newlines in `textarea` are mirrored in the `overlay` HTML.
- **Sub-pixel Alignment:** Set `text-rendering: auto` and `word-spacing: 0` to ensure identical rendering between interaction and visualization layers.

### Changed
- **Performance:** Reduced input debounce from `150ms` to `50ms` for near-instant feedback.
- **Editor CSS:** Switched color highlights to use `border-bottom` and `background-color` instead of complex box-shadows to ensure zero layout shift.

### State Schema (Current)
```javascript
const state = {
    tokens: [],             // Detected color/gradient tokens
    isBlockMode: false,     // True if {} blocks detected (enables Format)
    cssVars: new Map(),     // Extracted --var-name: value mappings
    paletteHighlight: null, // Value of the color currently hovered in sidebar
    activeTokenIdx: null,   // Index of token being edited via Picker
    baseColor: {r, g, b},   // RGB object from header "BASE" control
    activeSnippetId: null   // Currently open snippet for auto-saving
};
```

---
*Next focus: Performance profiling for very large CSS files (>5000 lines) if needed.*

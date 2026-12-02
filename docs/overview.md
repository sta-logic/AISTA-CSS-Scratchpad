# AISTA CSS Scratchpad v1.4 Mimari ve Genel Bakış

Bu belge, **AISTA CSS Scratchpad v1.4** uygulamasının teknik mimarisini, veri akışını, sıfır bağımlılıklı çevrimdışı yapısını ve durum yönetimini açıklar.

---

## 1. Genel Sistem Mimarisi

AISTA CSS Scratchpad, herhangi bir derleme aracı (bundler), paket yöneticisi veya dış CDN gerektirmeden doğrudan tarayıcıda (`file://` veya HTTP/HTTPS) çalışan tek sayfalık (SPA) bir istemci uygulamasıdır.

- **index.html:** Uygulama iskeleti, inline SVG marka logosu, tüm arayüz ikonları, onay modalı, sürükle-bırak katmanı ve ilk açılış `welcome.css` içeriği.
- **styles.css:** CSS Custom Properties tabanlı Karanlık/Aydınlık tema sistemi, editör-overlay piksel hizalama kuralları, sekme çubuğu, Split View ve önizleme kartları.
- **app.js:** CSS renk ve sözdizimi analiz motoru, WCAG 2.2 kontrast hesaplayıcı, AI Gözcü, TR/EN dil sistemi (`I18N`), sekme/snippet yöneticisi ve Export/Import modülü.

---

## 2. Editör ve Overlay Katman Mimarisi

Uygulama, standart bir `<textarea id="editor">` ile onun tam arkasında konumlandırılan `<div id="overlay">` katmanını üst üste bindirerek çalışır:

- `#editor` şeffaf metin (`color: transparent`) ve görünür imleç (`caret-color`) taşır; tüm metin düzenleme, kopyalama, yapıştırma ve doğal `Ctrl+Z` işlemleri tarayıcının yerel textarea motorunda gerçekleşir.
- `#overlay` birebir aynı `font-family`, `font-size` (`14px`), `line-height` (`24px`), `padding` (`24px`), `tab-size` (`4`) ve `white-space: pre-wrap` kurallarını paylaşır.
- **Sıfır kayma (Zero Layout Shift) kuralı:** Overlay içindeki `.hl-color`, `.hl-syntax` ve `.hl-trace` etiketlerine hiçbir zaman `display: inline-flex`, yatay `padding` veya yatay `border` verilmez; yalnızca arka plan ve alt çizgi (`border-bottom`) uygulanır. Bu sayede imleç konumu uzun ve sarılmış satırlarda dahi metinle tam hizalı kalır.
- Kaydırma (`scroll`) olayları `syncScroll()` ile `passive: true` olarak `#overlay`'e yansıtılır.

---

## 3. Veri Akışı ve Analiz Döngüsü

1. Kullanıcı yazma veya yapıştırma yaptığında `handleInput()` 50 ms debounce ile tetiklenir.
2. `autoSaveSnippet()` aktif snippet içeriğini `localStorage`'a yazar; aynı snippet Split View panelinde açıksa karşılaştırma görünümü anında yenilenir.
3. `analyzeInput(text)` üç aşamalı tarama yapar:
   - `:root` ve blok içi `--degisken: deger` tanımlarını `Map` yapısına toplar.
   - Renk ve gradyan token'larını (`HEX`, `RGB`, `HSL`, `GRADIENT`, `VAR_USE`) yakalar ve `var(--token)` değerlerini çözer.
   - Renk token'larıyla çakışmayan sözdizimi token'larını (`COMMENT`, `CLASS_SEL`, `ID_SEL`, `VAR_NAME`, `PROPERTY`) ekler.
4. `detectAITraces(text)` 30+ desenle yapay zeka izlerini tarar; çakışmalarda en uzun eşleşme önceliklidir ve AI izleri overlay'de en üst katmanda gösterilir.
5. `requestAnimationFrame` içinde `updateOverlay()` ve `updateVisualPreviews()` çalıştırılarak DOM güncellenir ve `preserveCaret()` imleç konumunu korur.

---

## 4. Durum Şeması ve Yerel Depolama (`localStorage`)

### Uygulama Durumu (`state`)
```javascript
const state = {
    tokens: [],          // Tespit edilen renk ve gradyan token'ları
    allTokens: [],       // Renk + sözdizimi birleşik token listesi
    isBlockMode: false,  // CSS blokları ({}) varsa Format CSS aktif olur
    cssVars: new Map(),  // --degisken: deger eşlemeleri
    hoveredToken: null,  // Üzerinde gezinilen token
    paletteHighlight: null, // Önizleme kartında hover edilen renk
    activeTokenIdx: null,   // Renk seçicide düzenlenen token indeksi
    baseColor: { r, g, b }, // Header BASE kontrast taban rengi
    activeSnippetId: null,  // Aktif sekmedeki snippet kimliği
    traces: [],          // Tespit edilen AI izleri
    openTabs: [],        // Açık sekme kimlikleri
    compareTabId: null,  // Split View panelindeki snippet kimliği
    lastSnapshot: null   // Format / AI Clean için geri alma yedeği
};
```

### `localStorage` Anahtarları

| Anahtar | İçerik |
| :--- | :--- |
| `css_snippets` | Tüm snippet listesi (`[{ id, name, content }]`) |
| `css_open_tabs` | Açık sekmeler, aktif sekme ve Split View durumu (`{ open, active, compare }`) |
| `css_seeded` | Varsayılan örneklerin (`welcome.css`, `Trinity Style`, `Mocha Mousse`) yüklendiğini işaretler (`"1"`) |
| `css_theme` | Tema tercihi (`"dark"` veya `"light"`) |
| `css_lang` | Arayüz dili (`"en"` veya `"tr"`) |

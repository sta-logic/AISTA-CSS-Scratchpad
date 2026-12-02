# AISTA CSS Scratchpad

**Tarayıcıda çalışan gerçek zamanlı CSS renk görselleştirici, WCAG 2.2 kontrast denetleyici, bölünmüş karşılaştırma editörü ve yapay zeka izi temizleyicisi tek sayfada.**

![Lisans: MIT](https://img.shields.io/badge/lisans-MIT-5db8a6)
![Sürüm](https://img.shields.io/badge/s%C3%BCr%C3%BCm-1.4-cc785c)
![Kurulum gerekmez](https://img.shields.io/badge/kurulum-gerekmez-e8a55a)
![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-141413)

**[Canlı Demo: sta-logic.github.io/AISTA-CSS-Scratchpad](https://sta-logic.github.io/AISTA-CSS-Scratchpad/)**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/screenshot-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./docs/screenshot-light.png">
  <img alt="AISTA CSS Scratchpad arayüz görünümü" src="./docs/screenshot-dark.png">
</picture>

> **Çift tıkla çalışır.** Kurulum yok, derleme yok, sunucu yok, dış CDN yok. Klasörü indirin, `index.html` dosyasına çift tıklayın, hepsi bu.

AISTA CSS Scratchpad, saf HTML5, CSS3 ve Vanilla JavaScript ile yazılmış, tamamen istemci tarafında çalışan bir CSS tasarım ve erişilebilirlik çalışma alanıdır. Bilinçli olarak sıfır üçüncü taraf bağımlılık, sıfır paket yöneticisi ve sıfır derleme adımıyla tasarlandı. Tüm snippet'leriniz, açık sekmeleriniz ve tema tercihleriniz tarayıcınızın yerel depolamasında (`localStorage`) tutulur; hiçbir veri bir sunucuya gönderilmez.

## Özellikler

- **Canlı renk ve sözdizimi vurgusu:** HEX, RGB/RGBA, HSL/HSLA, modern CSS Color 4 boşluklu sözdizimi (`rgb(240 95 26 / 16%)`), `linear-gradient`, `radial-gradient`, `conic-gradient` ve `:root` CSS değişkenlerini (`var(--token)`) gerçek zamanlı çözümler ve kayma olmadan vurgular.
- **Dinamik WCAG 2.2 kontrast denetimi:** Üst çubuktaki `Base / Taban` rengine göre tespit edilen her renk için anlık kontrast oranı ile `AAA (7:1)`, `AA (4.5:1)`, `AA Large (3:1)` ve `Fail` rozetleri üretir.
- **Renk araçları ve uyum paleti:** Her renk kartında tek tıkla HEX / RGB / HSL kopyalama, sistem renk seçici ile doğrudan kod güncelleme ve Tamamlayıcı (Complementary) + Benzer (Analogous) renk önerileri sunar.
- **Sekmeli çalışma ve Split View:** Snippet'leri tarayıcı sekmeleri gibi yönetin, tek tıkla yan yana bölünmüş karşılaştırma (Split View) açın veya tüm sekmeleri tek butonla kapatın.
- **AI Gözcü (AI İzlerini Sil):** Metindeki 30+ yapay zeka izini (atıf satırları, protokol etiketleri, sohbet önekleri, model adları, görünmez Unicode karakterler, uzun tire ve akıllı tırnaklar) kırmızıyla işaretler, fare üzerine gelindiğinde özet panelde listeler ve tek tıkla temizler veya normalize eder.
- **CSS Formatlama ve doğal `Ctrl+Z`:** Yorum satırlarını ve iç içe blokları koruyan CSS formatlayıcı (`Ctrl+Shift+F`). Formatlama, AI temizliği ve editör temizliği sonrası hem doğal `Ctrl+Z` hem de bildirim içi `Undo / Geri Al` çalışır.
- **Snippet yöneticisi, arama ve sürükle-bırak:** Snippet ekleme, yeniden adlandırma, anlık arama, sürükle-bırak `.css`/`.json` içe aktarma, tekli `.css` indirme, toplu `.json` yedekleme ve onaylı `Clear All`.
- **Çift dil (TR / EN) ve kalıcı tema:** Üst çubuktan anında Türkçe/İngilizce geçişi, karanlık/aydınlık tema kaydı ve tema geçişinde akıllı `Base` renk senkronizasyonu.

## Hızlı Başlangıç

Hemen denemek için [canlı demoyu](https://sta-logic.github.io/AISTA-CSS-Scratchpad/) açın. Kendi bilgisayarınızda çalıştırmak için:

1. Bu depoyu zip olarak indirin (**Code > Download ZIP**) ve klasöre çıkarın. Git kullanıyorsanız `git clone https://github.com/sta-logic/AISTA-CSS-Scratchpad.git` de olur.
2. `index.html` dosyasına **çift tıklayın**.
3. Herhangi bir modern tarayıcıda (Chrome, Edge, Firefox, Safari, Brave) açılır; ilk açılışta `welcome.css` rehberi, `Trinity Style` ve `Mocha Mousse` örnek temaları hazır gelir.

Başka hiçbir şeye ihtiyaç yoktur: Node.js, Python, yerel sunucu, `npm install` veya derleme adımı gerekmez.

> **Tamamen çevrimdışı:** Sıfır dış kütüphane, sıfır CDN ve sıfır harici yazı tipi isteği. Tüm ikonlar ve logo inline SVG olarak gömülüdür; internet bağlantısı olmadan `file://` protokolünde eksiksiz çalışır.

## Klavye Kısayolları

| Kısayol | İşlev |
| :--- | :--- |
| `Ctrl` + `S` | Aktif snippet'i manuel kaydet |
| `Ctrl` + `Shift` + `F` | CSS kodunu formatla |
| `Ctrl` + `Z` | Geri al (Format CSS ve AI İzlerini Sil dahil) |
| `Tab` | 4 boşluk girinti ekle |
| Renge tıkla | Renk seçiciyi aç / önizleme kartını odakla |
| Kartın üzerine gel | Rengin editördeki tüm kullanımlarını vurgula |

## Teknoloji

Çekirdek tamamen saf HTML5, modern CSS3 değişkenleri ve Vanilla JavaScript (ES6+) ile yazılmıştır. Üçüncü taraf kütüphane veya dış CDN kullanmaz; tüm arayüz ikonları ve marka logosu inline SVG olarak yer alır.

## Proje Yapısı

```
AISTA-CSS-Scratchpad/
├── index.html             # Uygulama iskeleti, inline SVG ikonlar ve welcome.css başlangıcı
├── styles.css             # Karanlık/aydınlık tema, overlay, sekmeler, split view ve bileşen stilleri
├── app.js                 # CSS analiz motoru, WCAG 2.2, AI Gözcü, i18n (TR/EN) ve snippet yöneticisi
├── favicon.ico            # Klasik uygulama ikonu
├── favicon.png            # PNG uygulama ikonu
├── CHANGELOG.md           # Sürüm değişiklik günlüğü
├── LICENSE                # MIT Lisansı
└── docs/
    ├── overview.md        # Mimari, overlay hizası ve veri akışı
    ├── features.md        # Özellik, desen ve fonksiyon referansı
    ├── usage.md           # Adım adım kullanım kılavuzu
    ├── screenshot-dark.png  # Karanlık tema arayüz ekran görüntüsü
    └── screenshot-light.png # Aydınlık tema arayüz ekran görüntüsü
```

## Dokümantasyon

1. [Mimari ve Genel Bakış](./docs/overview.md): tokenizer, overlay katmanı, durum şeması ve `localStorage` anahtarları.
2. [Özellik ve Fonksiyon Referansı](./docs/features.md): renk motoru, WCAG 2.2 hesaplaması, AI Gözcü desenleri, Split View ve Export/Import.
3. [Kullanım Kılavuzu](./docs/usage.md): sekmeler, karşılaştırma paneli, sürükle-bırak ve günlük iş akışı ipuçları.

## Gizlilik

Tüm snippet'ler, sekmeler ve tercihler yalnızca tarayıcınızın `localStorage` alanında saklanır. AISTA CSS Scratchpad herhangi bir sunucuya veri göndermez. Tarayıcı verisini temizlemeden önce sol paneldeki **Export (JSON)** butonuyla yedek almanız önerilir.

## Lisans

[MIT Lisansı](./LICENSE) kapsamında dağıtılır. Telif hakkı (c) 2026 Stalogic.

## İletişim

- Web: [stalogic.net](https://stalogic.net)
- E-posta: [contact@stalogic.net](mailto:contact@stalogic.net)

# AISTA CSS Scratchpad v1.4 Özellik ve Fonksiyon Referansı

Bu belge, uygulamada yer alan tüm araçların, renk analiz motorunun, WCAG 2.2 kontrast sisteminin ve AI Gözcü desenlerinin teknik ayrıntılarını özetler.

---

## 1. Renk ve Gradyan Algılama Motoru

- **HEX:** 3, 4, 6 ve 8 haneli HEX kodları (`#fff`, `#cc785c`, `#181715cc`).
- **RGB / RGBA (Klasik ve CSS Color 4):** Hem virgüllü `rgba(255, 255, 255, 0.4)` hem boşluklu `rgb(240 95 26 / 16%)` sözdizimi.
- **HSL / HSLA (Klasik ve CSS Color 4):** Hem `hsla(120deg, 40%, 50%, 0.5)` hem `hsl(168 45% 12%)` sözdizimi.
- **Gradyanlar:** `linear-gradient(...)`, `radial-gradient(...)` ve `conic-gradient(...)` ifadeleri iç içe parantezlerle birlikte yakalanır ve durak noktaları (color stops) önizleme kartında renk noktaları olarak listelenir.
- **CSS Değişkenleri:** `--degisken: deger` tanımları haritalanır ve `var(--degisken)` kullanımları gerçek renk değerine çözülerek kartta gösterilir.

---

## 2. Dinamik WCAG 2.2 Kontrast Denetimi

Her renk kartı, üst çubuktaki `Base / Taban` rengine karşı WCAG 2.2 göreli parlaklık (relative luminance) formülüyle değerlendirilir (`0.04045` doğrusallaştırma eşiği):

| Kontrast Oranı | Rozet | Anlam |
| :--- | :--- | :--- |
| `>= 7.0 : 1` | **AAA** (Yeşil) | Gelişmiş erişilebilirlik standardı |
| `>= 4.5 : 1` | **AA** (Yeşil) | Normal metinler için standart geçer not |
| `>= 3.0 : 1` | **AA Large** (Amber) | Büyük metin (18pt / 14pt kalın) ve UI bileşenleri için geçer not |
| `< 3.0 : 1` | **Fail / Başarısız** (Kırmızı) | Yetersiz kontrast |

- Önizleme panelinin arka planı seçili `Base` rengiyle eşleşir, böylece renkler gerçek zemin bağlamında görülür.
- Tema geçişinde (Dark <-> Light), kullanıcı özel bir `Base` rengi seçmediyse varsayılan zemin (`#181715` <-> `#faf9f5`) otomatik senkronize edilir.

---

## 3. Renk Araçları ve Uyum Önerileri

- **Format Dönüştürme:** Her kartta tek tıkla `HEX`, `RGB` ve `HSL` kopyalama butonları bulunur.
- **Renk Uyumu (Harmony):** HSL uzayında hesaplanan **Tamamlayıcı (Complementary, +180°)** ve **Benzer (Analogous, +30° / -30°)** renk kutucukları tek tıkla panoya kopyalanır.
- **Doğrudan Renk Seçici:** Editördeki bir rengin ipucundaki (tooltip) önizleme kutusuna veya sağ paneldeki renk karesine tıklayarak sistem renk seçiciyle kodu doğrudan güncelleyebilirsiniz.

---

## 4. Sekmeler ve Split View (Yan Yana Karşılaştırma)

- **Tarayıcı tipi sekmeler:** Sol panelden tıklanan snippet'ler üst çubukta sekme olarak açılır. Taşan sekmeler fare tekerleğiyle yatay kaydırılır.
- **Split View:** Her sekmedeki bölünmüş ekran ikonu, o snippet'i editörün sağında salt okunur ve renk vurgulu olarak açar. Aynı snippet düzenlenirken karşılaştırma paneli canlı güncellenir.
- **Tüm Sekmeleri Kapat:** `+` butonunun yanındaki kapatma ikonu açık tüm sekmeleri tek tıkla kapatır; snippet kütüphanesindeki kayıtlı dosyaları silmez.

---

## 5. AI Gözcü (AI İzlerini Sil)

Editördeki metni 30'dan fazla desenle gerçek zamanlı tarar:

- **Atıf ve commit satırları:** `Co-Authored-By`, `Signed-off-by`, `Generated with / by`, robot emojili üretim satırları.
- **Protokol ve düşünme etiketleri:** `<function_calls>`, `<function_results>`, `<tool_result>`, `<system-reminder>`, `<invoke>`, `<thinking>`, `<|begin_of_thinking|>`, `antml:` etiketleri.
- **Sohbet önekleri ve kalıpları:** `Assistant:`, `AI:`, `> AI:`, `### AI Output`, `As an AI...` sorumluluk reddi cümleleri.
- **Kod ve metadata izleri:** `import openai`, `from anthropic`, `ollama run/pull`, model adları (`gpt-4`, `claude-sonnet`, `gemini-pro` vb.), `//n` belirteçleri, `<!-- ai-generated -->`, `:::assistant`, YAML/JSON AI metadata satırları.
- **Tipografik parmak izleri (silmek yerine normalize edilir):** Görünmez sıfır genişlikli/BOM karakterleri kaldırılır; kırılmaz boşluk (`\u00A0`) düz boşluğa, uzun tireler (`—`, `–`, `―`) düz `-` karakterine, kıvrık tırnaklar düz `"` / `'` karakterine ve tek karakterli üç nokta (`…`) `...` dizisine dönüştürülür.

İz bulunduğunda uyarı ikonu kırmızı yanıp söner; fare üzerine gelindiğinde yakalanan iz kategorileri ve sayıları özet panelde görünür. Temizleme sonrası doğal `Ctrl+Z` ve bildirim içi `Undo / Geri Al` ile işlem geri alınabilir.

---

## 6. CSS Formatlama, Export / Import ve Dil Sistemi

- **CSS Formatlama (`Ctrl+Shift+F`):** Satır sonlarını normalize eder (`CRLF -> LF`), yorum bloklarını korur (satır sonu yorumları aynı satırda, bağımsız yorumlar ayrı satırda kalır), `:root` ve `.btn:active` gibi seçicileri bozmaz ve iç içe blok girintilerini korur.
- **Dışa / İçe Aktarma:**
  - **Tekli `.css` indirme:** Hem üst araç çubuğundaki indirme butonuyla aktif editörü hem de sidebar'daki her snippet satırının `↓` butonuyla ilgili snippet'i `.css` dosyası olarak indirin.
  - **Toplu `.json` yedekleme:** Sidebar başlığındaki Export butonu tüm kütüphaneyi tek JSON dosyasında dışa aktarır.
  - **Çoklu `.json` / `.css` / `.txt` içe aktarma ve Sürükle-Bırak:** Import butonundan veya dosyaları doğrudan pencereye sürükleyip bırakarak kütüphanenize ekleyin.
- **TR / EN Dil Seçeneği:** Üst çubuktaki `EN / TR` butonu tüm arayüz metinlerini, ipuçlarını, kartları ve onay pencerelerini anında değiştirir.

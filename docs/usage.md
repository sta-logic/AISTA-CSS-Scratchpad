# AISTA CSS Scratchpad v1.4 Kullanım Kılavuzu

Bu kılavuz, AISTA CSS Scratchpad ile günlük CSS renk inceleme, erişilebilirlik testi ve tema karşılaştırma iş akışınızı adım adım anlatır.

---

## 1. Başlangıç ve İlk Ekran

1. `index.html` dosyasını tarayıcınızda açın (veya canlı demoyu ziyaret edin).
2. İlk açılışta `welcome.css` rehberi aktif sekmede açılır; sol panelde `Trinity Style` ve `Mocha Mousse` örnek temaları hazır bulunur.
3. Üst çubuktaki `EN / TR` butonuyla arayüz dilini, güneş/ay ikonuyla Karanlık/Aydınlık temayı seçebilirsiniz. Seçimleriniz otomatik hatırlanır.

---

## 2. Renkleri İnceleme ve WCAG 2.2 Kontrast Testi

1. Editöre CSS kodunuzu yapıştırın veya doğrudan yazın.
2. Sağdaki önizleme panelinde tespit edilen tüm renkler ve gradyanlar kullanım sayısına göre kartlara ayrılır.
3. Üst çubuktaki **Base / Taban** kutusuna sayfanızın arka plan rengini yazın (veya renk kutusundan seçin):
   - Sağ panel zemini anında o renge bürünür.
   - Her karttaki kontrast rozeti `AAA`, `AA`, `AA Large` veya `Fail` olarak güncellenir.
4. Bir kartın üzerine geldiğinizde o rengin editördeki tüm kullanımları vurgulanır; kartın içindeki **HEX / RGB / HSL** veya renk uyumu kutucuklarına tıklayarak değeri tek tıkla kopyalayabilirsiniz.
5. Bir rengi değiştirmek için sağ karttaki büyük renk karesine veya editörde rengin üzerine gelince açılan ipucu kutusuna tıklayın; seçtiğiniz yeni renk koda anında işlenir.

---

## 3. Sekmeler ve Yan Yana Karşılaştırma (Split View)

1. Sol üstteki panel ikonuyla **Snippets** kenar çubuğunu açın.
2. Herhangi bir snippet'e tıkladığınızda üst çubukta yeni bir sekme olarak açılır.
3. İki temayı yan yana görmek için karşılaştırmak istediğiniz sekmenin üzerindeki **bölünmüş ekran** ikonuna tıklayın. Sağ tarafta salt okunur ve renk vurgulu karşılaştırma paneli açılır.
4. Çok fazla sekme biriktiğinde `+` butonunun yanındaki **Tüm Sekmeleri Kapat** ikonuna basarak çalışma alanını tek tıkla ferahlatabilirsiniz (kayıtlı snippet'leriniz silinmez).

---

## 4. AI Gözcü ile Metin Temizleme ve Geri Alma

1. Editörde yapay zeka kaynaklı gizli iz, model adı, görünmez karakter veya uzun tire varsa üst çubuktaki üçgen uyarı ikonu **kırmızı yanıp söner** ve izler kod içinde kırmızıyla işaretlenir.
2. İkonun üzerine fareyi getirdiğinizde hangi iz türünden kaç adet bulunduğunu özet panelde görebilirsiniz.
3. İkona tıkladığınızda tüm izler tek seferde temizlenir veya düz karakterlere normalize edilir.
4. İşlemden vazgeçerseniz sağ alttaki bildirimde çıkan **Undo / Geri Al** butonuna basabilir veya istediğiniz zaman doğrudan `Ctrl + Z` kullanabilirsiniz.

---

## 5. CSS Formatlama, Arama ve Yedekleme

- **Format CSS:** `Ctrl + Shift + F` kısayoluyla veya sihirli değnek ikonuyla dağınık CSS kodunu yorumları bozmadan düzenleyin.
- **Snippet Arama:** Sol panelin üstündeki arama kutusuna tema adını yazarak kayıtlı snippet'ler arasında anında filtreleme yapın.
- **Tekli `.css` İndirme:** Aktif editörü üst çubuktaki indirme ikonuyla, listedeki herhangi bir snippet'i ise satırındaki `↓` ikonuyla `.css` olarak kaydedin.
- **Toplu Yedekleme ve Geri Yükleme:** Sol panel başlığındaki **Export** butonuyla tüm kütüphaneyi `.json` olarak yedekleyin; **Import** butonuyla veya dosyaları doğrudan tarayıcı penceresine sürükleyip bırakarak `.css` ve `.json` dosyalarını içeri alın.
- **Tümünü Temizle:** Sol paneldeki kırmızı çöp kutusu tüm kütüphaneyi kalıcı olarak siler; yanlışlıkla silmeyi önlemek için açılan pencerede `Delete` (veya `Sil`) yazmanız gerekir.

# Site yeniden tasarımı — tasarım notu

Tarih: 2026-12-13 · Durum: onay bekliyor

## Amaç ve neden
Site, staj ve değişim programı başvurularında bakılacak bir vitrin. Sahibi genel görünümü "çok basit" buluyor ve daha profesyonel bir hava istiyor. Bugünkü görünümü zayıflatan nedenler:

- Proje sayfaları sadece metin panelleri; tek görsel büyük bir ikon (`.visual`). LLMBastion'ın güçlü sonucu (F1 0.945) düz paragrafta gömülü.
- Ana sayfa ile proje sayfaları iki ayrı tasarım sistemi: tema ana sayfada `html.dark`, proje sayfalarında `body.dark`; `projects.html` içinde ayrı bir inline `<style>` bloğu var.
- CSS yama katmanlarıyla büyümüş (`project.css`'te V4–V9, `styles.css`'te ek bloklar, `!important`'lar).
- Kariyer kartlarındaki logolar `ui-avatars.com`'dan gelen renkli harf kutuları; yetenekler kendi verilmiş yüzde çubukları.

## Seçilen görsel yön
**A · Editoryal Koyu** (sahibi tarayıcıda üç örnekten seçti). Siyah/gri zemin, çok büyük tipografi, ince çizgiler, renk vurgusu yok; tek "vurgu" açık renkli (kırık beyaz) birincil düğme. Referans hava: Linear / Vercel.

## Hedefler
1. Tüm sayfalar (ana sayfa, proje arşivi, 6 proje sayfası, 404) tek bir tasarım sisteminden beslenir.
2. LLMBastion sayfasında sonuçlar ve mimari görünür olur (metrik kartları + istek akışı şeması).
3. Mevcut davranışlar aynen çalışır: TR/EN geçişi, açık/koyu tema, WhatsApp formu, sohbet widget'ı, daktilo efekti, kaydırma ilerleme çubuğu, reveal animasyonları.
4. Mobil (850 / 560 / 390 px kırılımları) ve `prefers-reduced-motion` korunur.

## Hedef olmayanlar
- İçerik metinlerini, sertifika/kariyer verisini, i18n anahtarlarını değiştirmek.
- Framework, derleme adımı veya yeni araç eklemek (Astro vb. değerlendirildi, bu boyuttaki site için fazla).
- Sahibinin vermediği içerik uydurmak: ekran görüntüsü, ek metrik, gerçek kurum logosu.

## Anti-hedefler (başarısızlık sayılır)
- Eski sayfalarla yeni sayfalar yan yana farklı görünüyorsa.
- Açık tema bozuk/okunmaz kalıyorsa ya da tema geçişi bir sayfada çalışmıyorsa.
- Yeni metin (metrik etiketi, şema adımı) yalnız TR'de kalıp EN'de boş görünüyorsa.
- Süs için eklenmiş animasyon/gölge katmanları geri geliyorsa (V4–V9 tarzı yamalar).

## Yaklaşımlar (konuşmada değerlendirildi)
1. Yerinde yeniden boyama: en hızlı, ama yama katmanları ve ikili tema mantığı kalır, yeni parçalar sığmaz.
2. **Ortak tasarım temeli + sayfaları taşıma (seçildi, sahibi onayladı):** görünümü gerçekten değiştirir, araç yükü getirmez.
3. Statik site aracı: uzun vadede temiz, bu site için aşırı ve `data-lang` yapısıyla uyumsuz.

## Tasarım

### Dosya yapısı
- `base.css` (yeni): tasarım değişkenleri, sıfırlama, tipografi, üst çubuk/nav, düğme, kart, rozet (chip), footer, reveal, ortak mobil kurallar.
- `styles.css`: yalnız ana sayfaya özgü bölümler (hero, hakkımda, kariyer, sertifika, iletişim, sohbet). Yama blokları silinir, baştan yazılır.
- `project.css`: yalnız proje sayfası ve arşiv bileşenleri. `projects.html`'deki inline `<style>` buraya taşınır.
- Her sayfa `base.css` + kendi dosyasını yükler. `404.html` de `base.css` kullanır.

### Tema
Tek mekanizma: `<html>` üzerinde `dark` sınıfı. Proje sayfalarında da `<head>` içine ana sayfadaki gibi küçük bir satır içi betik konur (yanıp sönme olmasın); `project.js` temayı `html`'e uygular. `localStorage["theme"]` anahtarı aynı kalır. Kayıtlı tercih yoksa tema ziyaretçinin sistem temasından seçilir (mevcut davranış korunur; sahibi onayladı).

### Renk ve tipografi
- Koyu: zemin `#0b0d12`, yüzey `#11141b`, çizgi `#1d212b`, metin `#e8eaf0`, ikincil metin `#7c8396`. Açık tema aynı yapının tersi: zemin `#f7f7f5`, yüzey `#fff`, çizgi `#e5e5e0`, metin `#0b0d12`, ikincil `#5b6275`.
- Birincil düğme: koyu temada kırık beyaz zemin/siyah yazı, açık temada siyah zemin/beyaz yazı. İkincil: ince çizgili.
- Yazı tipi Inter (şu an `font-family`'de adı geçiyor ama hiç yüklenmiyor): Google Fonts'tan yüklenir, `display=swap`. Başlıklar 700, negatif harf aralığı; hero adı `clamp` ile çok büyük. Metrikler `font-variant-numeric: tabular-nums`.

### Ana sayfa
- Hero: küçük büyük-harf üst satır (bölüm/üniversite), dev ad, daktilo rolü, kısa özet, CV düğmesi + sosyal ikonlar (çerçevesiz, ince).
- Yetenekler: yüzde çubukları kalkar; alanlara göre gruplanmış rozetler (Diller / Sistem ve ağ / Donanım) ve her birinde mevcut seviye metni (Orta / Başlangıç) küçük etiket olarak durur.
- Kariyer kartları: dış servis (`ui-avatars.com`) bağımlılığı kalkar; kurum işareti CSS ile yapılmış tek renkli monogram karo.
- Öne çıkan iki proje kartı: büyük başlık, ince çizgi, ok bağlantısı; kart içinde metrik satırı yok (yalnız LLMBastion sayfasında).
- Sohbet widget'ı yeni renklere uyarlanır, davranışı değişmez.

### Proje sayfaları
- Hero: büyük başlık, tek paragraf, düğmeler; sağda Durum/Rol/Yıl künyesi (mevcut `.meta`) ince çizgili liste olur.
- Paneller: kart yerine çizgiyle ayrılmış editoryal bölümler (başlık solda, metin sağda geniş ekranda; mobilde tek sütun).
- `.visual` ikon yer tutucusu kaldırılır. Yerine isteğe bağlı `.figure` alanı gelir (görsel dosyası verilince doldurulur; boşken hiç görünmez).
- **LLMBastion:** (a) `.metrics`: Precision 0.935, Recall 0.956, F1 0.945 büyük sayı kartları; altında mevcut dipnot ("proje içi kontrollü test sonucudur; üretim garantisi değildir") korunur. (b) `.pipeline`: istek → RuleGuard → SemanticGuard v2 → RiskEngine → DataGuard v2 → yanıt akışı; HTML/CSS ile çizilir, görsel dosyası gerekmez, mobilde dikey akar.
- Arşiv (`projects.html`): öne çıkan kart geniş, diğerleri iki sütun ızgara; mor "V9" düğme stili kalkar, ortak ikincil düğme kullanılır.

### Hareket
Yalnızca: reveal (kaydırınca belirme), üst ilerleme çubuğu, düğme/bağlantı hover'ında hafif geçiş. Parlama (shimmer), scale-hover ve süs gölgeleri kaldırılır. `prefers-reduced-motion` altında hepsi kapalı.

### Yeni metinlerin çevirisi
Yeni etiketler (Precision/Recall/F1 başlıkları, şema adımları, yetenek grup adları) TR+EN olarak `project.js` / `app.js` sözlüklerine eklenir; mevcut `data-pi18n` / `data-lang` mekanizması kullanılır.

## Sahibinin kararları
- Yön: A · Editoryal Koyu. Yaklaşım: ortak tasarım temeli.
- Yetenek çubuklarının kalkması ve monogram karolar: önerilerim arasındaydı, genel yönle birlikte onaylandı (aşağıdaki sorular bunları teyit ediyor).

## Benim kararlarım (değiştirebilirsiniz)
- Açık tema aynen kalır (kırık beyaz editoryal ters çevirme), silinmez.
- Inter'in Google Fonts'tan yüklenmesi (şimdiki `cdnjs` bağımlılığına bir dış bağımlılık daha eklenir).
- `.superpowers/` klasörü için `.gitignore` eklenir.
- Yeni görsel/metrik uydurulmaz; yalnız sitede zaten yazan sayılar öne çıkarılır.

## Doğrulama
Her sayfa tarayıcıda 1280 / 768 / 375 px genişliklerde, açık+koyu tema ve TR+EN dillerinde açılıp bakılır; konsolda hata ve kırık istek olmamalı; WhatsApp formu, tema ve dil düğmeleri, sohbet widget'ı ve daktilo efekti elle denenir. Tek geri dönüş yolu git.

## Builder'a bırakılanlar
Tam piksel boşlukları, tam ölçek değerleri, panel ızgarasının kırılım noktaları, şema oklarının çizimi.

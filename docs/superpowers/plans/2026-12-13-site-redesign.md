# Site Yeniden Tasarımı Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ana sayfa, proje arşivi, 6 proje sayfası ve 404'ü tek bir "Editoryal Koyu" tasarım sisteminden beslemek; LLMBastion sayfasına metrik kartları ve istek akışı şeması eklemek.

**Architecture:** Yeni `base.css` (değişkenler, tipografi, düğme, rozet, footer, reveal) her sayfada ilk yüklenir; `styles.css` (yalnız ana sayfa) ve `project.css` (yalnız proje/arşiv) baştan yazılır, yama katmanları silinir. Tema tek mekanizmaya iner: `<html class="dark">`. Statik site: derleme adımı yok, test çerçevesi yok; doğrulama grep kontrolleri + tarayıcıda elle bakmaktır.

**Tech Stack:** Düz HTML/CSS/JS, Font Awesome 6.7.2 (cdnjs), Inter (Google Fonts, yeni), GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-13-site-redesign-design.md`

## Global Constraints

- Branch: `site-redesign` (main'e doğrudan commit yok). Push yok; sahibi isterse yapılır.
- Koyu tema (`html.dark`): zemin `#0b0d12`, yüzey `#11141b`, çizgi `#1d212b`, metin `#e8eaf0`, ikincil `#7c8396`. Açık tema (`:root`): zemin `#f7f7f5`, yüzey `#ffffff`, çizgi `#e5e5e0`, metin `#0b0d12`, ikincil `#5b6275`.
- Birincil düğme: koyu temada kırık beyaz zemin + siyah yazı, açık temada siyah zemin + beyaz yazı. Renkli vurgu/gradient yok.
- Metin/zemin kontrastı en az 4.5:1 (her iki temada, ikincil metin dahil).
- Kayıtlı tema yoksa sistem temasına uyulur; `localStorage["theme"]` (`"dark"|"light"`) anahtarı değişmez.
- Hareket yalnızca: `.reveal`, üst ilerleme çubuğu, düğme/bağlantı hover geçişi. Shimmer, scale-hover, süs gölgesi yok; `prefers-reduced-motion` altında hepsi kapalı.
- CSS'te `!important` yok; "V4/V9" gibi yama blokları yok.
- Kırılımlar korunur: 850 / 560 / 390 px. Yatay kaydırma hiçbir genişlikte (320 px dahil) oluşmaz.
- Yeni içerik/sayı uydurulmaz. Yalnız sitede zaten yazan Precision 0.935, Recall 0.956, F1 0.945 öne çıkarılır; "proje içi kontrollü test, üretim garantisi değil" dipnotu korunur.
- Yeni her metin TR ve EN olarak bulunur (aşağıdaki Interfaces bloklarındaki mekanizmalarla).
- JS'in bağlı olduğu kimlik/sınıflar aynen kalır: `#langToggle #langToggleMobile #themeToggle #themeToggleMobile #menuToggle #mobileMenu(.open) #typedText #scrollProgressBar #backToTop(.visible) #chatFloatWrap #chatWindow(.hidden) #chatMinimizedBar #chatMinimize #chatMessages #chatQuickReplies #chatInput #sendChatBtn #contactForm #contactStatus #contactSubmitBtn #honeypot_field #senderName #senderPhone #senderMessage #projectLangToggle .nav-links a(.active) .nav-cta .education-info(.open) .education-info-btn .reveal(.visible) .pressed html.chat-open [data-lang] [data-lang-placeholder] [data-pi18n] [data-btn-i18n] [data-pi18n-link] [data-section-index]`.
- Önemli tuzak: `project.js` `applyLang()` her açılışta `[data-section-index]` panellerinin `<h2>` dışındaki tüm çocuklarını silip `PAGES[sayfa][dil].sections` içindeki HTML dizesiyle yeniden yazar. Proje sayfası içeriği (metrik, şema dahil) bu dizelerde yaşar; yalnız statik HTML'e eklenen şey görünmez olur. Panel CSS'i tek sarmalayıcı eleman varsaymamalı.

## Review Focus

1. Kayıtlı tema yokken sistem açık temadaysa her sayfa açık temada okunur açılır (kontrast, kenarlık, düğme).
2. Proje sayfasında EN'e geçip yenileyince (`projectLang`) LLMBastion metrik/şema İngilizce kalır ve düzen bozulmaz; TR'ye dönünce aynı.
3. 320 ve 375 px'te şema dikey akar, metrik kartları taşmaz, yatay kaydırma yok; uzun başlıklar ("Möbius Şeridi Satranç", "ESP32 Akıllı Sensör Ağı") ve rozetler satır kırar.
4. `prefers-reduced-motion: reduce` altında `.reveal` içerikleri görünür kalır (opacity 0'da takılmaz).
5. Yetenek çubukları kalkınca `app.js` konsolda hata vermez; `.figure` boşken yer kaplamaz; hiçbir sayfa konsolda 404/hata üretmez.

---

## Yapı (dosya sorumlulukları)

- `base.css` (yeni): değişkenler, sıfırlama, Inter tipografisi, `.shell/.container`, `.btn`, `.chip/.tag`, `.icon-btn`, `.eyebrow/.kicker`, `.footer`, `.reveal`, odak halkası, reduced-motion.
- `styles.css`: yalnız ana sayfa (nav, hero, hakkımda/yetenek, projeler, kariyer, sertifika, iletişim, sohbet, 404 hero). Baştan yazılır.
- `project.css`: yalnız proje detay + arşiv + yeni `.metrics/.pipeline/.figure`. Baştan yazılır; `projects.html`'deki inline `<style>` buraya taşınır.
- `app.js`, `project.js`: tema, yetenek çubuğu kodu, sözlükler ve LLMBastion içeriği için küçük düzenlemeler.

## Task 1: Dal, .gitignore ve tema birleştirme

**Files:**
- Create: `.gitignore`
- Modify: `project.js`, `project.css`, `projects.html`, `llm-bastion.html`, `esp32.html`, `smart-seat.html`, `kelimelik.html`, `mobius-chess.html`, `todo-project.html`

**Interfaces:**
- Produces: tüm sayfalarda tema `document.documentElement.classList.contains("dark")` ile okunur/yazılır. Sonraki görevlerdeki CSS yalnız `html.dark` seçicisini kullanır.

- [ ] **Step 1:** `git checkout -b site-redesign`; `.gitignore` oluştur, tek satır: `.superpowers/`. Spec ve plan dosyalarını (`docs/superpowers/`) bu görevin commit'ine dahil et.
- [ ] **Step 2:** `project.css` içindeki `body.dark` seçicilerini `html.dark` yap (ve `project.js` içinde `document.body.classList` kullanılan üç yeri `document.documentElement.classList` yap: ilk kayıtlı-tema kontrolü, `syncTheme`, tıklama işleyicisi).
- [ ] **Step 3:** 7 proje-türü sayfanın (`projects.html` + 6 proje sayfası) `<head>` sonuna `index.html` satır 11–24'teki betiğin tema kısmını ekle (yalnız `localStorage.getItem("theme")` + `matchMedia` ile `html`'e `dark` ekleyen satırlar; scrollRestoration kısmı gerekmez).
- [ ] **Step 4:** Doğrula: `python -m http.server 8080` (arka planda) ve tarayıcıda `projects.html` ile `llm-bastion.html`'de tema düğmesine bas. Beklenen: tema değişir, yenilemede korunur, yenilemede açılış anında beyaz/siyah yanıp sönme yok; konsolda hata yok. `grep -rn "body.dark\|body.classList" *.css *.js *.html` → çıktı yok.
- [ ] **Step 5: Commit** — `git add .gitignore docs project.js project.css *.html && git commit -m "unify theme on html.dark, add gitignore, add redesign spec and plan"`

## Task 2: base.css ve yazı tipi

**Files:**
- Create: `base.css`
- Modify: `index.html`, `projects.html`, 6 proje sayfası, `404.html` (yalnız `<head>`)

**Interfaces:**
- Produces (CSS değişkenleri, `:root` açık / `html.dark` koyu değerlerle): `--bg --surface --surface-2 --line --text --muted --btn-bg --btn-fg --radius (10px) --radius-lg (14px) --font`. Sonraki görevler yalnız bunları kullanır, ham renk yazmaz.
- Produces (sınıflar): `.shell`/`.container` (genişlik `min(1120px,100% - 40px)`, mobilde 22 px, ≤390 px'te 16 px kenar), `.btn` + `.btn-primary`/`.primary` + `.btn-secondary`/`.secondary` (her iki adlandırma desteklenir; sayfalar şu an ikisini de kullanıyor), `.chip` ve `.tag` (aynı görünüm), `.icon-btn` (40×40, ince çerçeve), `.eyebrow` ve `.kicker` (küçük büyük-harf üst satır; `.kicker-dot` gizlenir), `.footer`, `.reveal`/`.reveal.visible`, `.pressed` (hafif opaklık), `:focus-visible` halkası.

- [ ] **Step 1:** `base.css`'i yaz. Yazı tipi yığını `"Inter",ui-sans-serif,-apple-system,"Segoe UI",sans-serif`; gövde 16 px/1.65; başlıklar 700, `letter-spacing:-.03em`; `font-variant-numeric:tabular-nums` `.metric-value` için. Düğme: yükseklik ≥44 px, `--radius`, hover'da yalnız `opacity`/`border-color` geçişi. `@media (prefers-reduced-motion:reduce)` altında `.reveal{opacity:1;transform:none;transition:none}` ve tüm geçişler kapalı. Kontrast kuralını Global Constraints'teki değerlerle sağla.
- [ ] **Step 2:** 9 sayfanın `<head>`'ine, mevcut CSS bağlantısından **önce** ekle: Google Fonts bağlantıları (`preconnect` iki satır + `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap`) ve `<link rel="stylesheet" href="base.css">`.
- [ ] **Step 3:** Doğrula: `grep -L 'base.css' *.html` → çıktı yok (yalnız 404 dahil 9 sayfa hepsi bağlı). Tarayıcıda `index.html` ve `llm-bastion.html` açık: metin Inter ile görünür; eski stiller henüz üstte olduğundan sayfa ciddi bozulmaz; konsolda 404 yok.
- [ ] **Step 4: Commit** — `git add -A && git commit -m "add base.css design tokens and Inter font"`

## Task 3: Proje sayfaları ve arşiv — yeni görünüm

**Files:**
- Modify (baştan yaz): `project.css`
- Modify: `projects.html` (inline `<style>` bloğunu sil), `project.js` (`PAGES` dizelerinden `<div class="visual">…</div>` sil), 6 proje sayfası (statik `.visual` sil)

**Interfaces:**
- Consumes: Task 2 değişkenleri/sınıfları.
- Produces (`project.css`): `.topbar .topbar-inner .back .actions-top`, `.hero .hero-grid .lead .buttons`, `.meta .meta-row`, `.content-grid`, `.panel`, `.aside .aside-title .side-link`, `.figure` (isteğe bağlı; boş/yoksa `:empty{display:none}`), arşiv için `.archive .archive-head .archive-grid .archive-card(.featured) .archive-content .flag .archive-actions`. Yeni LLMBastion bileşen sınıfları Task 4'te eklenir; bu görevde tanımlanmaz.

- [ ] **Step 1:** `project.css`'i sıfırdan yaz (eski dosyanın hiçbir yama bloğunu taşıma). Düzen: hero'da dev başlık (`clamp(2.6rem,7vw,5.2rem)`, satır yüksekliği ~0.95), solda metin/sağda ince çizgili künye listesi (`.meta`; kart gölgesi yok); `.panel` kart değil üstte 1 px çizgili editoryal bölüm — ≥850 px'te iki sütun (başlık 180–220 px solda, içerik sağda; `.panel>h2` ilk sütun, `.panel>:not(h2)` ikinci sütun, çocuk sayısı değişse de çalışmalı), altında tek sütun; `.aside` ≥850 px'te sticky; arşivde `.featured` kart tüm genişlik, diğerleri iki sütun (≤700 px tek sütun), kartlar ince çizgili, hover'da yalnız çizgi rengi; `.archive-actions .btn` ortak ikincil düğme (mor stil yok).
- [ ] **Step 2:** `projects.html` içindeki `<style>…</style>` bloğunu tamamen sil (yeni `project.css` arşivi kapsıyor). `project.js` `PAGES` TR+EN dizelerinde ve 6 sayfanın statik HTML'inde `<div class="visual"><i …></i></div>` düğümlerini sil.
- [ ] **Step 3:** Doğrula. `grep -rn "!important\|class=\"visual\"\|\.visual" project.css project.js *.html` → çıktı yok. Tarayıcıda 7 sayfayı 1280, 768, 375 px'te aç; her iki temada ve TR/EN dillerinde bak. Beklenen: hepsi aynı dilde, yatay kaydırma yok, kontrast okunur, `.back` ve künye doğru, tema/dil düğmeleri çalışır, konsolda hata yok. Sistem teması açıkken (kayıt silinmiş, `resize_window colorScheme:"light"`) 7 sayfayı kontrol et (Review Focus 1).
- [ ] **Step 4: Commit** — `git add -A && git commit -m "restyle project pages and archive on shared tokens"`

## Task 4: LLMBastion metrikleri ve istek akışı şeması

**Files:**
- Modify: `project.js` (`"llm-bastion.html"` TR+EN `sections`), `llm-bastion.html` (statik yedek), `project.css`

**Interfaces:**
- Consumes: Task 3 `.panel`.
- Produces (`project.css` sınıfları):
  - `.metrics` > 3 × `.metric` > `.metric-value` + `.metric-label`; ≥560 px'te 3 sütun, altında tek sütun. Sayılar büyük, `tabular-nums`.
  - `.pipeline` > `.pipe-step` dizisi (içinde `.pipe-name`, isteğe bağlı `.pipe-note`); uç adımlar `.pipe-step.is-io`; adımlar arası ok CSS pseudo-element ile çizilir (görsel dosya yok); ≥850 px yatay, altında dikey.

- [ ] **Step 1:** `project.js` `"llm-bastion.html"` tr/en: `sections[0]` (Ne yapıyor? / What does it do?) içeriğinin sonuna `<div class="pipeline">` ekle; adımlar sırayla: İstek/Request (`is-io`), RuleGuard, SemanticGuard v2, RiskEngine, DataGuard v2, Yanıt/Response (`is-io`). `sections[2]` (Test sonuçları ve altyapı / Test results…) dizesinin başına `<div class="metrics">` ekle: üç metrik `0.935 Precision`, `0.956 Recall`, `0.945 F1` (etiketler TR ve EN'de aynı kalabilir, "Precision/Recall/F1" teknik terim). Mevcut paragraflar (dipnot dahil) dokunulmadan kalır.
- [ ] **Step 2:** `llm-bastion.html` statik içeriğinde aynı iki bloğu aynı yerlere koy (JS çalışmasa da görünür kalsın). `project.css`'e `.metrics` ve `.pipeline` stillerini yaz; yalnız Task 2 değişkenleri.
- [ ] **Step 3:** Doğrula. Tarayıcıda `llm-bastion.html`'i 1280, 375 ve 320 px'te aç; TR→EN→yenile→TR dene (Review Focus 2). Beklenen: şema 1280'de yatay tek satır, 375/320'de dikey ve taşmaz; üç metrik 1280'de yan yana, 375'te alt alta; EN'de de bloklar durur; dipnot cümlesi görünür. `grep -n "0.935\|0.956\|0.945" llm-bastion.html project.js` → her dosyada TR ve EN karşılıkları listelenir. Reduced-motion: DevTools yerine `prefers-reduced-motion` emülasyonu yoksa `base.css` kuralının varlığını `grep -n "reduced-motion" base.css` ile doğrula (Review Focus 4).
- [ ] **Step 4: Commit** — `git commit -am "add LLMBastion metric cards and request pipeline"`

## Task 5: Ana sayfa ve 404 — yeni görünüm

**Files:**
- Modify (baştan yaz): `styles.css`
- Modify: `404.html` (yalnız gerekirse sınıf adı)

**Interfaces:**
- Consumes: Task 2 değişkenleri/sınıfları. Markup bu görevde değişmez (içerik değişiklikleri Task 6'da); Task 6'nın sınıfları için buraya yer ayır: `.skill-groups .skill-group .skill-group-title .skill-list .skill-item .skill-name .skill-level` ve `.org-mark` (Task 6 stilleri `styles.css`'e kendi ekler).

- [ ] **Step 1:** `styles.css`'i sıfırdan yaz; yalnız ana sayfaya özgü bölümler: `.scroll-progress`, `.nav` (+ `.nav-inner .nav-links .nav-cta .nav-tools .menu-btn`, mobil `.mobile-menu(.open)`), `.hero` (küçük büyük-harf `.hero-university` üst satır, dev `h1`, `.hero-role`, `.hero-bio`, `.socials` çerçevesiz ince ikonlar, `.hero-actions`), `.section(.alt)`, `.about-grid`, `.project-grid/.project-card/.project-icon/.tags/.project-actions/.all-projects`, `.career-*`, `.org-avatar` (Task 6'ya kadar eski `img` hâliyle okunur kalır), `.education-info` tooltip(.open), `.certs/.cert`, `.contact-card/.form-grid/.field/.form-control/.status`, `.footer` ek kuralları, `.back-to-top(.visible)`, sohbet (`.chat-*`, `.hidden`, `.quick-replies`, `html.chat-open` davranışı). Eski dosyanın davranış kuralları (örn. `.chat-window.hidden`, `.mobile-menu.open`, `.nav-links a.active`) aynen korunur; görünüm yeni tokenlarla. Bölümler çizgiyle ayrılır, `.alt` bölümü yüzey rengiyle.
- [ ] **Step 2:** Doğrula. `index.html`'i 1280, 768, 375 px'te, iki temada, TR/EN'de gez. Elle dene: mobil menü aç/kapa, nav aktif bağlantı vurgusu kaydırırken değişir, geri-yukarı düğmesi 520 px sonrası çıkar, sohbet penceresi aç/kapa ve mesaj gönder, iletişim formu boş gönderimde doğrulama uyarısı verir (WhatsApp'a gerçek gönderim yapma), eğitim bilgi baloncuğu açılır, daktilo efekti çalışır. `grep -n "!important" styles.css` → çıktı yok. `404.html`'i `/olmayan` yolundan aç, yeni görünümde okunur.
- [ ] **Step 3: Commit** — `git add -A && git commit -m "restyle homepage and 404 on shared tokens"`

## Task 6: Yetenek rozetleri ve monogram karolar

**Files:**
- Modify: `index.html`, `app.js`, `styles.css`

**Interfaces:**
- Consumes: Task 5 yer ayırdığı sınıflar.
- Produces (`app.js` `LANG` sözlüğü, tr ve en): `skills_langs` ("Diller"/"Languages"), `skills_systems` ("Sistem ve ağ"/"Systems & networking"), `skills_hardware` ("Donanım"/"Hardware"). Mevcut `skill_mid`/`skill_beginner` anahtarları kullanılır.

- [ ] **Step 1:** `index.html` `.skills-card` içindeki yedi `.skill-row` çubuğunu üç `.skill-group`'a çevir: Diller (Python, C#, Java, C — hepsi `skill_mid`), Sistem ve ağ (Ağ Yönetimi `skill_mid`, Linux `skill_beginner`), Donanım (ESP32 `skill_beginner`). Her `.skill-item`: ikon + `.skill-name` + `.skill-level[data-lang]`; grup başlığı `.skill-group-title[data-lang]`. `.skill-track/.skill-bar/data-width` markup'ı tamamen kalkar.
- [ ] **Step 2:** `app.js`: satır 69'daki `skillObs`/`.skill-bar` kodunu sil; `LANG.tr` ve `LANG.en`'e üç yeni anahtarı ekle.
- [ ] **Step 3:** `index.html` kariyer/eğitim kartlarındaki sekiz `<img class="org-avatar" src="https://ui-avatars.com/…">` öğesini `<span class="org-mark" aria-hidden="true">G</span>` ile değiştir (harfler: G, Ak, HÜ, YZ, K, TOG, GÜ, 75; Gazi Topluluğu için G, Gazi Üniversitesi eğitim kartı için GÜ). `styles.css`'e `.org-mark` (40×40, `--surface-2` zemin, ince çizgi, `--radius`, ortalı kalın yazı) ve `.skill-*` stillerini yaz; `.org-avatar` kurallarını sil. Rozetler uzun metinde satır kırar.
- [ ] **Step 4:** Doğrula. `grep -rn "ui-avatars\|skill-bar\|skill-track\|data-width\|org-avatar" *.html *.css *.js` → çıktı yok. Tarayıcıda `index.html` konsolu temiz (Review Focus 5); TR↔EN geçişinde grup başlıkları ve seviyeler çevrilir; 375 ve 320 px'te kariyer satırları taşmaz.
- [ ] **Step 5: Commit** — `git add -A && git commit -m "replace skill bars with grouped badges and monogram marks"`

## Task 7: Son kontrol ve temizlik

**Files:**
- Modify: yalnız bulunan hatalar. Sorunsuzsa dosya değişmez.

- [ ] **Step 1:** Çapraz kontrol komutları, hepsi çıktısız olmalı: `grep -rn "!important" *.css`; `grep -rn "body.dark" *.css *.js *.html`; `grep -rnE "V[0-9]+ " *.css`; `grep -rn "ui-avatars" .`. `base.css` bağlantısı için `grep -L 'base.css' *.html` çıktısız.
- [ ] **Step 2:** 9 sayfa × {1280, 375, 320 px} × {açık, koyu} × {TR, EN} taraması (Review Focus 1–5'in hepsi): yatay kaydırma yok, konsolda hata/404 yok, kontrast okunur, `sitemap.xml` ve `robots.txt` dokunulmamış (`git diff --stat main -- sitemap.xml robots.txt` boş).
- [ ] **Step 3:** Bulunan sorunları ilgili görevin dosyasında düzelt ve commit et (`fix:` önekiyle). Sorun yoksa commit yok. Sonucu sahibine raporla; main'e birleştirme/push için onay iste.

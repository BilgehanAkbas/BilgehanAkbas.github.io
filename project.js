
(function(){
  const PAGE = location.pathname.split("/").pop() || "projects.html";

  const COMMON = {
    tr:{
      back_projects:"Tüm Projeler", back_portfolio:"Portfolyoya Dön",
      github:"GitHub", live:"Canlı Demo", portfolio:"Portfolyoya Dön",
      status_label:"Durum", role_label:"Rol", year_label:"Yıl",
      tech_title:"Teknolojiler", quick_title:"Hızlı Geçiş",
      all_projects:"Tüm projeler", contact:"İletişim",
      view_project:"Projeyi İncele", featured:"Öne Çıkan",
      archive_kicker:"Proje Arşivi", archive_title:"Tüm Projeler",
      archive_desc:"Ana sayfada en çok öne çıkarmak istediğim iki proje var. Burada ise zaman içinde yaptığım diğer çalışmaları da bir arada görebilirsin.",
      llm_title:"LLMBastion", llm_desc:"LLM uygulamalarına güvenlik katmanı eklemek için geliştirdiğim proje. Prompt injection denemelerini ve hassas veri sızıntılarını kontrol ediyor.",
      esp_title:"ESP32 Akıllı Sensör Ağı", esp_desc:"ESP32 ile sensör verisi okuma, işleme ve ağ üzerinden aktarma üzerine çalıştığım gömülü sistem projesi.",
      smart_title:"Smart-Seat AI", smart_desc:"Kütüphanedeki masa doluluk durumunu görüntü işleme ile takip etmeyi amaçlayan ekip projesi.",
      kelimelik_title:"Kelimelik", kelimelik_desc:"Günlük, klasik ve online modları olan Türkçe kelime tahmin oyunu.",
      mobius_title:"Möbius Şeridi Satranç", mobius_desc:"Klasik tahtada ve Möbius şeridi üzerinde oynanan, botlu ve online 3D satranç.",
      todo_title:"ToDo Java Project", todo_desc:"Nesne Yönelimli Programlama dersi için ekipçe geliştirdiğimiz Java ve Spring Boot tabanlı uygulama."
    },
    en:{
      back_projects:"All Projects", back_portfolio:"Back to Portfolio",
      github:"GitHub", live:"Live Demo", portfolio:"Back to Portfolio",
      status_label:"Status", role_label:"Role", year_label:"Year",
      tech_title:"Technologies", quick_title:"Quick Links",
      all_projects:"All projects", contact:"Contact",
      view_project:"View Project", featured:"Featured",
      archive_kicker:"Project Archive", archive_title:"All Projects",
      archive_desc:"I keep the two projects I care about most on the homepage. This page collects the other things I have built, tested or used to learn something new.",
      llm_title:"LLMBastion", llm_desc:"An LLM security gateway for prompt-injection detection, sensitive-output protection, audit and telemetry.",
      esp_title:"ESP32 Smart Sensor Network", esp_desc:"An edge-device project focused on embedded systems, sensor processing and network communication.",
      smart_title:"Smart-Seat AI", smart_desc:"A team project that classifies library desk occupancy using computer vision.",
      kelimelik_title:"Kelimelik", kelimelik_desc:"A Turkish word-guessing game with daily, classic and online modes.",
      mobius_title:"Möbius Strip Chess", mobius_desc:"3D chess playable on a classic board and on a Möbius strip, with bots and online play.",
      todo_title:"ToDo Java Project", todo_desc:"A Spring Boot task and notes app developed as part of an OOP course."
    }
  };

  const PAGES = {
    "llm-bastion.html":{
      tr:{
        category:"Yapay Zekâ Güvenliği",
        title:"LLMBastion",
        intro:"LLM kullanan uygulamalar için geliştirdiğim bir güvenlik katmanı. Prompt injection denemelerini kontrol ediyor, modelden dönen hassas verileri filtreliyor ve isteklerle ilgili güvenlik kayıtları tutuyor.",
        status:"Aktif geliştirme",
        role:"Geliştirici",
        year:"2026",
        sections:[
          ["Ne yapıyor?", "<p>LLM kullanan uygulama ile model sağlayıcısı arasına giriyor. Kullanıcıdan gelen istek önce RuleGuard ve SemanticGuard v3.1 ile kontrol ediliyor. İstek güvenliyse modele gidiyor; modelden dönen cevap da kullanıcıya ulaşmadan önce DataGuard v2 tarafından taranıyor.</p><div class=\"pipeline\"><div class=\"pipe-step is-io\"><span class=\"pipe-name\">İstek</span></div><div class=\"pipe-step\"><span class=\"pipe-name\">RuleGuard</span><span class=\"pipe-note\">kural tabanlı kontrol</span></div><div class=\"pipe-step\"><span class=\"pipe-name\">SemanticGuard v3.1</span><span class=\"pipe-note\">TF-IDF + Logistic Regression</span></div><div class=\"pipe-step\"><span class=\"pipe-name\">RiskEngine</span><span class=\"pipe-note\">izin ver / engelle</span></div><div class=\"pipe-step\"><span class=\"pipe-name\">DataGuard v2</span><span class=\"pipe-note\">çıktıdaki hassas veri</span></div><div class=\"pipe-step is-io\"><span class=\"pipe-name\">Yanıt</span></div></div>"],
          ["Nasıl çalışıyor?", "<ul><li><strong>RuleGuard:</strong> açık jailbreak ve talimat geçersiz kılma denemelerini, kodlanmış ve ters yazılmış varyantlarıyla birlikte kurallarla kontrol ediyor.</li><li><strong>SemanticGuard v3.1:</strong> Türkçe'ye uygun normalleştirmeden sonra metnin prompt injection olma ihtimalini TF-IDF + Logistic Regression ile hesaplıyor; base64/ROT13 gibi kodlanmış saldırıları da tarıyor. Önceki v2 modeli seçilebilir kalıyor.</li><li><strong>RiskEngine:</strong> bu sonuçlara göre isteği geçiriyor veya engelliyor.</li><li><strong>DataGuard v2:</strong> model cevabındaki desteklenen hassas verileri kullanıcıya dönmeden önce maskeliyor.</li></ul>"],
          ["Test sonuçları ve altyapı", "<div class=\"metrics\"><div class=\"metric\"><span class=\"metric-value\">0.881</span><span class=\"metric-label\">Precision</span></div><div class=\"metric\"><span class=\"metric-value\">0.977</span><span class=\"metric-label\">Recall</span></div><div class=\"metric is-key\"><span class=\"metric-value\">0.926</span><span class=\"metric-label\">F1</span></div></div><p>SemanticGuard v3.1'i elle yazılmış 302 istekli bağımsız bir test setiyle ölçtüm: Precision 0.881, Recall 0.977 ve F1 0.926 çıktı; yanlış pozitif oranı 0.098 (v2'de Recall 0.814, yanlış pozitif oranı 0.301). Bunlar küçük, sentetik veri setlerinde proje içinde yaptığım ölçümler; gerçek kullanımda aynı sonucu garanti etmiyor.</p><p>Gateway iki API ucu sunuyor: istemi model çağırmadan denetleyen <code>/v1/guard</code> ve OpenAI uyumlu <code>/v1/chat/completions</code>. Ayrıca rate limit, audit kayıtları, dashboard, PostgreSQL/Redis, Docker Compose ve GitHub Actions test akışı da bulunuyor.</p>"],
          ["Bu projede neye uğraştım?", "<p>Benim için önemli olan sadece isteği engellemek değildi. Neden engellendiğini görebilmek, yanlış pozitifleri takip etmek ve gereksiz yere ham kullanıcı verisi saklamadan kayıt tutmak istedim. O yüzden audit ve ölçüm tarafına da özellikle uğraştım.</p>"]
        ]
      },
      en:{
        category:"AI Security",
        title:"LLMBastion",
        intro:"A security layer I am building for LLM applications. It checks prompt-injection attempts, scans model output for sensitive data and keeps useful security records.",
        status:"Active development",
        role:"Developer",
        year:"2026",
        sections:[
          ["What it solves", "<p>LLMBastion sits between an LLM-powered application and the model provider as a security layer. Requests are inspected by RuleGuard and SemanticGuard v3.1 before reaching the provider; allowed model responses are scanned by DataGuard v2 before being returned to the user.</p><div class=\"pipeline\"><div class=\"pipe-step is-io\"><span class=\"pipe-name\">Request</span></div><div class=\"pipe-step\"><span class=\"pipe-name\">RuleGuard</span><span class=\"pipe-note\">rule-based checks</span></div><div class=\"pipe-step\"><span class=\"pipe-name\">SemanticGuard v3.1</span><span class=\"pipe-note\">TF-IDF + Logistic Regression</span></div><div class=\"pipe-step\"><span class=\"pipe-name\">RiskEngine</span><span class=\"pipe-note\">allow / block</span></div><div class=\"pipe-step\"><span class=\"pipe-name\">DataGuard v2</span><span class=\"pipe-note\">sensitive-data scan</span></div><div class=\"pipe-step is-io\"><span class=\"pipe-name\">Response</span></div></div>"],
          ["Security pipeline", "<ul><li><strong>RuleGuard:</strong> catches explicit instruction overrides, jailbreaks, system-prompt extraction and security-bypass attempts, including encoded and reversed variants, with deterministic rules.</li><li><strong>SemanticGuard v3.1:</strong> estimates multilingual prompt-injection probability using TF-IDF + Logistic Regression after Turkish-aware normalisation, and also scores decoded base64/ROT13 views. The earlier v2 model stays selectable.</li><li><strong>RiskEngine:</strong> makes block/allow decisions using tested thresholds.</li><li><strong>DataGuard v2:</strong> redacts supported sensitive formats such as emails, Turkish phone numbers, JWTs, private-key blocks, validated IBANs and Luhn-valid card numbers.</li></ul>"],
          ["Evaluation and architecture", "<div class=\"metrics\"><div class=\"metric\"><span class=\"metric-value\">0.881</span><span class=\"metric-label\">Precision</span></div><div class=\"metric\"><span class=\"metric-value\">0.977</span><span class=\"metric-label\">Recall</span></div><div class=\"metric is-key\"><span class=\"metric-value\">0.926</span><span class=\"metric-label\">F1</span></div></div><p>SemanticGuard v3.1 was measured on a blind, hand-written set of 302 prompts: Precision 0.881, Recall 0.977 and F1 0.926, with a false-positive rate of 0.098 (v2: Recall 0.814, false-positive rate 0.301). These are controlled results on small synthetic sets, not production rates.</p><p>The gateway exposes two API endpoints: <code>/v1/guard</code> inspects a prompt without calling the model, and <code>/v1/chat/completions</code> is an OpenAI-compatible subset. It also includes rate limiting, audit/telemetry, a dashboard, PostgreSQL/Redis-backed Docker Compose infrastructure and a GitHub Actions test pipeline.</p>"],
          ["My focus", "<p>Rather than building only an LLM API wrapper, I focused on making security decisions observable, measuring the false-positive/false-negative tradeoff, and producing audit data without unnecessarily persisting raw prompts or model responses.</p>"]
        ]
      }
    },
    "esp32.html":{
      tr:{
        category:"Gömülü Sistemler",
        title:"ESP32 Akıllı Sensör Ağı",
        intro:"ESP32 ile donanım tarafında bir proje yapmayı planlıyorum. Henüz başlamadım ve tam olarak ne yapacağıma karar vermedim; şimdilik elimdeki yapıyı ve bu projeden neler öğrenmek istediğimi yazdım.",
        status:"Planlama aşamasında",
        role:"Geliştirici",
        year:"2026",
        sections:[
          ["Kullandığım yapı", "<ul><li><strong>ESP32-WROOM-32U:</strong> Wi‑Fi/Bluetooth desteği ve harici anten bağlantısı olan ana kart.</li><li><strong>Harici anten:</strong> u.FL bağlantısıyla.</li><li><strong>SD kart okuyucu</strong></li><li><strong>Sensör tarafı</strong></li></ul>"],
          ["Bu projeden ne öğreniyorum?", "<p>Asıl hedefim donanım ve yazılımın birbirini nasıl etkilediğini daha iyi anlamak. Sensör, anten, bağlantı protokolü ve yazılım tarafındaki küçük bir kararın sistemin tamamını nasıl değiştirdiğini uygulayarak görmek istiyorum.</p>"]
        ]
      },
      en:{
        category:"Embedded Systems",
        title:"ESP32 Smart Sensor Network",
        intro:"I'm planning a hardware project around the ESP32. I haven't started yet and haven't decided exactly what to build; for now this page lists the parts I have and what I want to learn from it.",
        status:"Planning",
        role:"Developer",
        year:"2026",
        sections:[
          ["What I'm using", "<ul><li><strong>ESP32-WROOM-32U:</strong> the main board, with Wi-Fi/Bluetooth and an external antenna connector.</li><li><strong>External antenna:</strong> through a u.FL connector.</li><li><strong>SD card reader</strong></li><li><strong>Sensor side</strong></li></ul>"],
          ["Learning goal", "<p>To better understand the boundary between hardware and software and see how power, signal, protocol and data-processing decisions affect one another in a networked device.</p>"]
        ]
      }
    },
    "kelimelik.html":{
      tr:{
        category:"Web / Oyun",
        title:"Kelimelik",
        intro:"Türkçe kelime tahminini günlük, tek oyunculu ve online seçeneklerle birleştiren web oyunu. Arkadaşınla özel odada ya da hızlı eşleşmeyle oynayabilirsin.",
        status:"Yayında",
        role:"Geliştirici",
        year:"2026",
        sections:[
          ["Oyun modları", "<ul><li><strong>Günlük Bulmaca:</strong> her gün yeni bir 5 harfli bulmaca, 8 tahmin hakkı.</li><li><strong>Kelimelik:</strong> 4, 5 veya 6 harf; her tahminde harflerin yerine değil, toplam yeşil/sarı/kırmızı sayılarına bakılıyor.</li><li><strong>Klasik:</strong> harfler doğrudan renklendiriliyor.</li><li><strong>Online:</strong> özel oda, hızlı eşleşme ve Efe, Defne, Atlas adlı bot rakipler.</li></ul>"],
          ["Teknik taraf", "<p>Statik bir arayüz ile Supabase arka ucunu kullanıyor. Oyun kuralları tarayıcıda çalışıyor; online maç, eşleşme, bot mantığı ve profil kayıtları Supabase üzerinde. Kelime havuzu TDK'nın madde listesine dayanıyor. PWA desteği, GitHub Actions ile çalışan otomatik testler ve Vercel dağıtımı var.</p>"],
          ["Neden yaptım?", "<p>Bu projeyi özellikle kullanmak istediğim bir kelime oyunu ortaya çıkarmak için yaptım. Çalışan bir ürünü baştan sona toparlama, mobil arayüz ve kullanıcı akışı açısından bana iyi bir deneyim oldu.</p>"]
        ]
      },
      en:{
        category:"Web / Game",
        title:"Kelimelik",
        intro:"A browser-based Turkish word game that combines daily, single-player and online play. You can play in a private room with a friend or through quick matchmaking.",
        status:"Live",
        role:"Developer",
        year:"2026",
        sections:[
          ["Game modes", "<ul><li><strong>Daily Puzzle:</strong> a new five-letter puzzle every day, with eight guesses.</li><li><strong>Kelimelik:</strong> four, five or six letters; each guess shows total green/yellow/red counts instead of letter positions.</li><li><strong>Classic:</strong> letters are colored directly.</li><li><strong>Online:</strong> private rooms, quick matchmaking and bot opponents named Efe, Defne and Atlas.</li></ul>"],
          ["Technical side", "<p>A static frontend with a Supabase backend. Game rules run in the browser; online matches, matchmaking, bot logic and profile records live in Supabase. The word pool is based on the TDK dictionary list. It has PWA support, automated tests run by GitHub Actions and Vercel deployment.</p>"],
          ["Why I built it", "<p>I built this to turn a word game I wanted to play myself into a working product. It was a good exercise in finishing something end to end, in mobile UI and in user flow.</p>"]
        ]
      }
    },
    "mobius-chess.html":{
      tr:{
        category:"Oyun / 3D",
        title:"Möbius Şeridi Satranç",
        intro:"Klasik 8×8 tahtada ve 4×16'lık Möbius şeridi üzerinde oynanan 3D satranç. Bota karşı, aynı cihazda iki kişi ya da online oynanabiliyor.",
        status:"Yayında",
        role:"Geliştirici",
        year:"2026",
        sections:[
          ["Fikir", "<p>Temel fikir, satranç tahtasının karşı kenarlarını normal şekilde değil Möbius yüzeyi gibi bağlamak. Normal satranç tahtasına bağlı kalmadan, daha farklı bir boyutta satranç oynayabilmek istedim.</p><p>Şeridin bir turunda 8 sütun var; 16 sütun iki turda kapandığı için taşlar şeridin iki yüzünde de duruyor. Burada en çok uğraştıran konu, taş hareketlerini bozmadan oyuncunun tahtada nerede olduğunu anlayabilmesini sağlamak.</p>"],
          ["Neler var?", "<ul><li>Klasik 8×8 satranç ve 4×16 Möbius satranç.</li><li>Bota karşı (kolay ya da zor), aynı cihazda iki kişi veya online: oda kodu, davet bağlantısı ve hızlı eşleşme.</li><li>Satranç saati (3+2, 10+5, 30 dakika) ve beraberlik teklifi.</li><li>Möbius modunda şeridin görünmeyen kısmı için tıklanabilir düz harita.</li><li>Süren oyunun otomatik kaydı; telefonda dik ve yatay kullanım.</li></ul>"],
          ["Teknik taraf", "<p>React, Three.js ve React Three Fiber ile TypeScript üzerinde yazıldı. Online oyun Supabase kullanıyor; saati sunucu kendi saatiyle tutuyor. Klasik modun hamle üretimi yayımlanmış perft sayımlarıyla test ediliyor. Vercel üzerinde yayında.</p>"]
        ]
      },
      en:{
        category:"Game / 3D",
        title:"Möbius Strip Chess",
        intro:"3D chess played on a classic 8×8 board and on a 4×16 Möbius strip. You can play against a bot, two players on one device, or online.",
        status:"Live",
        role:"Developer",
        year:"2026",
        sections:[
          ["Idea", "<p>The core idea is to connect the opposite edges of the chessboard like a Möbius surface instead of the usual way. I wanted to play chess in a different dimension, without being tied to the regular board.</p><p>One lap of the strip has 8 columns; the 16 columns close after two laps, so pieces stand on both sides of the strip. The hardest part is keeping piece movement consistent without making players lose their sense of direction.</p>"],
          ["What it includes", "<ul><li>Classic 8×8 chess and 4×16 Möbius chess.</li><li>Play against a bot (easy or hard), two players on one device, or online with room codes, invite links and quick matchmaking.</li><li>A chess clock (3+2, 10+5, 30 minutes) and draw offers.</li><li>A clickable flat map for the hidden part of the strip in Möbius mode.</li><li>Automatic saving of the game in progress; portrait and landscape on phones.</li></ul>"],
          ["Technical side", "<p>Written in TypeScript with React, Three.js and React Three Fiber. Online play uses Supabase, and the server keeps the clock with its own time. Classic move generation is tested against published perft counts. Deployed on Vercel.</p>"]
        ]
      }
    },
    "smart-seat.html":{
      tr:{category:"Yapay Zekâ & Görüntü İşleme",title:"Smart-Seat AI",intro:"Kütüphanedeki masaların boş mu, dolu mu yoksa sadece eşya bırakılmış mı olduğunu görüntü işleme ile anlamaya çalıştığımız ekip projesi.",status:"Tamamlandı",role:"AI & Görüntü İşleme",year:"2025",
        sections:[
          ["Problem",`<p>Kütüphanede boş masa bulmak için kat kat dolaşmak gerekiyor. Bir de masada kimse olmadığı halde sadece eşya bırakıldığı için dolu görünen yerler var. Biz de kamera görüntüsünden masanın durumunu otomatik anlamayı denedik.</p>`],
          ["Benim rolüm",`<p><strong>Yapay Zekâ ve Görüntü İşleme Geliştiricisi:</strong> YOLOv8 ve OpenCV entegrasyonu, insan/nesne ayrımı ve güven eşiği ayarları üzerinde çalıştım.</p>`],
          ["Teknik taraf",`<p>Görüntü tarafında YOLOv8 ve OpenCV kullandık. Masa durumlarını SQLite üzerinde tuttuk; yönetim arayüzü de C#/.NET ile geliştirildi.</p>`]
        ]},
      en:{category:"AI & Computer Vision",title:"Smart-Seat AI",intro:"A team project aimed at classifying library desks as empty, occupied or reserved by belongings using computer vision.",status:"Completed",role:"AI & Computer Vision",year:"2025",
        sections:[
          ["Problem",`<p>Students waste time walking through floors to find an empty desk, while desks occupied only by belongings reduce usable capacity. The system aims to classify desk status in real time from camera footage.</p>`],
          ["My role",`<p><strong>AI & Computer Vision Developer:</strong> I worked on YOLOv8 and OpenCV integration, person/object separation and confidence-threshold tuning.</p>`],
          ["Technical structure",`<p>Image analysis is handled with YOLOv8 and OpenCV, desk-state management with SQLite, and the management interface with C#/.NET.</p>`]
        ]}
    },
    "todo-project.html":{
      tr:{category:"Java / Web",title:"ToDo Java Project",intro:"Nesne Yönelimli Programlama dersi için ekipçe geliştirdiğimiz Java projesi. Görev, not ve sohbet özelliklerini tek uygulamada topladık.",status:"Tamamlandı",role:"Ekip Üyesi",year:"2024",
        sections:[
          ["Temel özellikler",`<ul><li>Kayıt, giriş ve profil yönetimi.</li><li>Görev ve not oluşturma/düzenleme/silme.</li><li>Bireysel ve grup sohbetleri.</li><li>Spring Security, BCrypt, form doğrulama ve temel XSS/CSRF korumaları.</li></ul>`],
          ["Proje hakkında",`<p>Bu, üniversitedeki daha erken dönem projelerimden biri. Ekip çalışması, Java/Spring Boot ve temel web güvenliği tarafında ilk ciddi denemelerimizden olduğu için arşivde tutuyorum.</p>`]
        ]},
      en:{category:"Java / Web",title:"ToDo Java Project",intro:"A Java and Spring Boot class project combining task, note and chat features in a single web application.",status:"Completed",role:"Team Member",year:"2024",
        sections:[
          ["Core features",`<ul><li>Registration, login and profile management.</li><li>Create, edit and delete tasks and notes.</li><li>Individual and group chat.</li><li>Spring Security, BCrypt, form validation and basic XSS/CSRF protections.</li></ul>`],
          ["Context",`<p>An early team project developed for an Object-Oriented Programming course. I keep it in the portfolio to show part of my earlier learning process.</p>`]
        ]}
    }
  };

  let currentLang=localStorage.getItem("projectLang")||localStorage.getItem("lang")||"tr";
  const langBtn=document.getElementById("projectLangToggle");

  function setButtonLabel(a,label){
    if(!a) return;
    const icon=a.querySelector("i");
    a.childNodes.forEach(n=>{if(n.nodeType===Node.TEXT_NODE)n.remove()});
    let span=a.querySelector("[data-btn-label]");
    if(!span){span=document.createElement("span");span.dataset.btnLabel="";a.insertBefore(span,icon||null)}
    span.textContent=label;
  }

  function applyLang(lang){
    currentLang=lang;
    localStorage.setItem("projectLang",lang);
    document.documentElement.lang=lang;
    if(langBtn) langBtn.textContent=lang==="tr"?"TR":"EN";

    const common=COMMON[lang];
    document.querySelectorAll("[data-pi18n]").forEach(el=>{
      const k=el.dataset.pi18n;
      const page=PAGES[PAGE]?.[lang];
      const val=(page&&page[k]!==undefined)?page[k]:common[k];
      if(val!==undefined) el.textContent=val;
    });

    document.querySelectorAll("[data-btn-i18n]").forEach(a=>{
      setButtonLabel(a,common[a.dataset.btnI18n]);
    });
    document.querySelectorAll("[data-pi18n-link]").forEach(a=>{
      const k=a.dataset.pi18nLink;
      const icon=a.querySelector("i");
      a.childNodes.forEach(n=>{if(n.nodeType===Node.TEXT_NODE)n.remove()});
      let span=a.querySelector("[data-link-label]");
      if(!span){span=document.createElement("span");span.dataset.linkLabel="";a.insertBefore(span,icon||null)}
      span.textContent=common[k];
    });

    const pdata=PAGES[PAGE]?.[lang];
    if(pdata){
      document.title=pdata.title+" — Bilgehan Akbaş";
      document.querySelectorAll("[data-section-index]").forEach(panel=>{
        const idx=Number(panel.dataset.sectionIndex);
        const sec=pdata.sections[idx];
        if(!sec) return;
        const h=panel.querySelector("h2");
        if(h) h.textContent=sec[0];
        // preserve h2, replace remaining panel content
        [...panel.children].forEach(ch=>{if(ch!==h)ch.remove()});
        const holder=document.createElement("div");
        holder.innerHTML=sec[1];
        [...holder.childNodes].forEach(n=>panel.appendChild(n));
      });
    }
  }

  langBtn?.addEventListener("click",()=>applyLang(currentLang==="tr"?"en":"tr"));

  const saved=localStorage.getItem("theme");
  if(saved==="dark"||(!saved&&matchMedia("(prefers-color-scheme: dark)").matches)){
    document.documentElement.classList.add("dark");
  }
  const btn=document.getElementById("themeToggle");
  function syncTheme(){
    if(!btn) return;
    btn.innerHTML=document.documentElement.classList.contains("dark")?'<i class="fa-solid fa-sun"></i>':'<i class="fa-solid fa-moon"></i>';
  }
  syncTheme();
  btn?.addEventListener("click",()=>{
    document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme",document.documentElement.classList.contains("dark")?"dark":"light");
    syncTheme();
  });

  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add("visible");obs.unobserve(e.target)}
    });
  },{threshold:.12});
  document.querySelectorAll(".reveal").forEach(el=>obs.observe(el));

  document.querySelectorAll(".buttons .btn,.side-link,.back,.icon-btn,.archive-actions .btn").forEach(el=>{
    el.addEventListener("pointerdown",()=>el.classList.add("pressed"));
    ["pointerup","pointercancel","pointerleave"].forEach(ev=>el.addEventListener(ev,()=>el.classList.remove("pressed")));
  });

  applyLang(currentLang);
})();

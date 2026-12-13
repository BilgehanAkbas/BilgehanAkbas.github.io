/* Built-in FAQ answers for the chat widget: no server, answers come from what the site already says. */
(function(){
  const KB={
    tr:{
      fallback:"Bunu tam anlayamadım. Projelerim, yeteneklerim, deneyimim, sertifikalarım, okulum ya da iletişim hakkında sorabilirsin.",
      intents:[
        {keys:["merhaba","selam","hey","naber","iyi gunler"],reply:"Merhaba! Projelerim, yeteneklerim, deneyimim ya da sertifikalarım hakkında bir şey sorabilirsin."},
        {keys:["tesekkur","sagol","eyvallah"],reply:"Rica ederim! Başka merak ettiğin bir şey olursa yaz."},
        {keys:["llm","llmbastion","bastion","prompt injection","guvenlik katmani"],reply:"LLMBastion, LLM kullanan uygulamalar için geliştirdiğim güvenlik katmanı. Prompt injection denemelerini RuleGuard ve SemanticGuard v3.1 ile kontrol ediyor, modelden dönen hassas verileri DataGuard ile maskeliyor ve güvenlik kayıtları tutuyor. Python ve FastAPI ile yazıyorum; hâlâ aktif geliştiriyorum."},
        {keys:["esp32","esp 32","sensor","gomulu","donanim"],reply:"ESP32 Akıllı Sensör Ağı, ESP32 ile yapmayı planladığım donanım projesi. Henüz başlamadım ve tam olarak ne yapacağıma karar vermedim; elimde ESP32, harici anten, SD kart okuyucu ve sensör tarafı var. Donanım ve yazılımın birbirini nasıl etkilediğini öğrenmek istiyorum."},
        {keys:["smart seat","smartseat","kutuphane","masa doluluk","yolo","opencv","kamera"],reply:"Smart-Seat AI, kütüphane masalarının boş, dolu ya da sadece eşya bırakılmış olduğunu kamera görüntüsünden anlamaya çalışan ekip projesi. Görüntü tarafında YOLOv8 ve OpenCV üzerinde çalıştım; masa durumları SQLite'ta, yönetim arayüzü C#/.NET ile."},
        {keys:["kelimelik","kelime oyun","wordle"],reply:"Kelimelik, günlük, klasik ve online modları olan Türkçe kelime tahmin oyunu. Online tarafında özel oda, hızlı eşleşme ve bot rakipler var; Supabase ve Vercel ile yayında."},
        {keys:["mobius","satranc","chess"],reply:"Möbius Şeridi Satranç, klasik 8×8 tahtada ve 4×16'lık Möbius şeridi üzerinde oynanan 3D satranç. Bota karşı, aynı cihazda ya da online oynanıyor. React, Three.js ve TypeScript ile yaptım."},
        {keys:["todo","to-do","spring","gorev"],reply:"ToDo Java Project, Nesne Yönelimli Programlama dersi için ekipçe geliştirdiğimiz Java ve Spring Boot uygulaması: görev, not ve sohbet özellikleri var. Üniversitedeki erken dönem projelerimden."},
        {keys:["proje","calistigin","yaptigin"],reply:"En çok arkasında durduğum iki proje LLMBastion (LLM güvenlik katmanı) ve ESP32 Akıllı Sensör Ağı. Ayrıca Smart-Seat AI, Kelimelik, Möbius Şeridi Satranç ve ToDo Java Project var. Hepsi Projeler bölümünde ve Tüm projeler sayfasında. İstersen birini adıyla sor."},
        {keys:["yetenek","beceri","teknoloji","python","java","linux","dil bil","programlama"],reply:"Python, C#, Java ve C'de orta seviyedeyim. Ağ yönetiminde orta, Linux ve ESP32'de başlangıç seviyesindeyim."},
        {keys:["akbank"],reply:"Akbank Siber Güvenlik Analisti Eğitim Programı'nı Şubat–Haziran 2026 arasında tamamladım."},
        {keys:["topluluk","baskan","tea talk","teatalk","ar-ge","kariyer gunleri"],reply:"Gazi Üniversitesi Yapay Zekâ Topluluğu'nda Başkan Yardımcısıyım; Ar-Ge, Tea Talk ve Kariyer Günleri ekiplerini yönetiyorum. Daha önce iletişim sorumlusu ve iletişim komitesi başkanı olarak çalıştım."},
        {keys:["deneyim","kariyer","tecrube","calis","is "],reply:"Gazi Üniversitesi Yapay Zekâ Topluluğu'nda iletişim sorumlusu, iletişim komitesi başkanı ve Ağustos 2026'dan beri başkan yardımcısıyım. Akbank Siber Güvenlik Analisti Eğitim Programı'nı tamamladım, Hüma UAV yazılım takımında yer aldım ve Yapay Zeka ve Teknoloji Akademisi'nde Yapay Zeka Uygulamaları Geliştirme eğitimi aldım. Kızılay ve TOG'da gönüllüyüm."},
        {keys:["sertifika","belge","kurs"],reply:"Cisco: CyberOps Associate, CCNA Introduction to Networks, Introduction to Cybersecurity, Linux Unhatched. BTK Akademi: Python Programlama Dili, Makine Öğrenmesi, Python ile Makine Öğrenmesi Uygulamaları, Derin Öğrenmeye Giriş, Siber Güvenliğe Giriş. Ayrıca Techcareer.net Bootcamp Fest'4: Data Science 101."},
        {keys:["okul","universite","bolum","mezun","gazi","ortalama","gpa","egitim","lise"],reply:"Gazi Üniversitesi Bilgisayar Mühendisliği 3. sınıf öğrencisiyim (Ekim 2023 - Haziran 2028). Lise: Muğla 75. Yıl Fen Lisesi."},
        {keys:["staj","degisim","erasmus","is ariyor","ise alim"],reply:"Staj ve değişim programlarıyla farklı ekiplerde çalışma deneyimi kazanmak istiyorum. İletişim bölümünden bana yazabilirsin."},
        {keys:["hobi","bos zaman","uzay","kahve","strateji","ilgi"],reply:"Siber güvenlik ve yapay zekâ ilgi alanlarım. Boş zamanlarımda uzay teknolojilerini takip eder, kahveyle uğraşır, strateji oyunları oynarım."},
        {keys:["iletisim","ulas","mail","eposta","e-posta","linkedin","github","whatsapp","telefon"],reply:"Sayfanın altındaki iletişim formundan WhatsApp üzerinden bana yazabilirsin. LinkedIn, GitHub, Medium ve e-posta bağlantıları da en üstte."},
        {keys:["cv","ozgecmis"],reply:"CV'mi ana sayfanın en üstündeki CV İndir düğmesinden indirebilirsin."},
        {keys:["kimsin","taniyin","tanit","hakkinda","hakkimda","bilgehan"],reply:"Ben Bilgehan. Gazi Üniversitesi Bilgisayar Mühendisliği 3. sınıf öğrencisiyim ve Gazi Yapay Zekâ Topluluğu'nda Başkan Yardımcısıyım. Siber güvenlik, yapay zekâ ve donanım tarafında projeler geliştiriyorum."}
      ]
    },
    en:{
      fallback:"I didn't quite get that. You can ask about my projects, skills, experience, certificates, education or how to contact me.",
      intents:[
        {keys:["hello","hi","hey","good morning"],reply:"Hi! You can ask me about my projects, skills, experience or certificates."},
        {keys:["thanks","thank you"],reply:"You're welcome! Ask me anything else you're curious about."},
        {keys:["llm","llmbastion","bastion","prompt injection","security layer"],reply:"LLMBastion is a security layer I built for LLM applications. It checks prompt-injection attempts with RuleGuard and SemanticGuard v3.1, redacts sensitive data in model output with DataGuard, and keeps security records. It's written in Python and FastAPI and still in active development."},
        {keys:["esp32","esp 32","sensor","embedded","hardware"],reply:"The ESP32 Smart Sensor Network is a hardware project I'm planning around the ESP32. I haven't started yet and haven't decided exactly what to build; I have an ESP32, an external antenna, an SD card reader and a sensor side. I want to learn how hardware and software affect each other."},
        {keys:["smart seat","smartseat","library","desk occupancy","yolo","opencv","camera"],reply:"Smart-Seat AI is a team project that tells whether a library desk is empty, occupied or just holding belongings from camera footage. I worked on the YOLOv8 and OpenCV side; desk states are kept in SQLite and the management interface is C#/.NET."},
        {keys:["kelimelik","word game","wordle"],reply:"Kelimelik is a Turkish word-guessing game with daily, classic and online modes. Online play has private rooms, quick matchmaking and bot opponents; it runs on Supabase and Vercel."},
        {keys:["mobius","chess"],reply:"Möbius Strip Chess is 3D chess played on a classic 8×8 board and on a 4×16 Möbius strip. You can play against a bot, on one device or online. I built it with React, Three.js and TypeScript."},
        {keys:["todo","to-do","spring"],reply:"ToDo Java Project is a Java and Spring Boot app my team built for an Object-Oriented Programming course, with tasks, notes and chat. It is one of my earlier university projects."},
        {keys:["project","built","made"],reply:"The two projects I stand behind most are LLMBastion (an LLM security layer) and the ESP32 Smart Sensor Network. There's also Smart-Seat AI, Kelimelik, Möbius Strip Chess and the ToDo Java Project, all in the Projects section and on the All projects page. Ask about any of them by name."},
        {keys:["skill","technolog","python","java","linux","language","programming"],reply:"I'm at an intermediate level in Python, C#, Java and C, intermediate in network administration, and a beginner in Linux and ESP32."},
        {keys:["akbank"],reply:"I completed the Akbank Cyber Security Analyst Training Program between February and June 2026."},
        {keys:["communit","president","tea talk","teatalk","r&d","career days"],reply:"I'm the Vice President of the Gazi University AI Community and I lead the R&D, Tea Talk and Career Days teams. Before that I was communications officer and head of the communications committee."},
        {keys:["experience","career","work","job"],reply:"At the Gazi University AI Community I've been communications officer, head of the communications committee and, since August 2026, vice president. I completed the Akbank Cyber Security Analyst program, was on the Hüma UAV software team, and took the AI Applications Development program at the AI and Technology Academy. I also volunteer at Kızılay and TOG."},
        {keys:["certificate","certification","course"],reply:"Cisco: CyberOps Associate, CCNA Introduction to Networks, Introduction to Cybersecurity, Linux Unhatched. BTK Akademi: Python Programming, Machine Learning, Machine Learning Applications with Python, Introduction to Deep Learning, Introduction to Cybersecurity. Plus Techcareer.net Bootcamp Fest'4: Data Science 101."},
        {keys:["school","universit","degree","graduat","gpa","educat","high school"],reply:"I'm a 3rd year Computer Engineering student at Gazi University (October 2023 - June 2028). High school: Muğla 75. Yıl Science High School."},
        {keys:["intern","exchange","erasmus","hire","hiring"],reply:"I'd like internships and exchange programs to gain experience in different teams. You can write to me from the contact section."},
        {keys:["hobby","hobbies","free time","space","coffee","strategy","interest"],reply:"Cybersecurity and AI are my main interests. In my free time I follow space technology, tinker with coffee and play strategy games."},
        {keys:["contact","reach","mail","email","linkedin","github","whatsapp","phone"],reply:"You can message me on WhatsApp through the contact form at the bottom of the page. LinkedIn, GitHub, Medium and email links are at the top."},
        {keys:["cv","resume"],reply:"You can download my CV with the Download CV button at the top of the homepage."},
        {keys:["who","about","introduce","bilgehan"],reply:"I'm Bilgehan, a 3rd year Computer Engineering student at Gazi University and Vice President of the Gazi AI Community. I build projects in cybersecurity, AI and hardware."}
      ]
    }
  };

  const normalize=s=>s.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/ı/g,"i").replace(/['’]/g," ");

  // Short keys must be whole words ("hi" must not match "which"); longer keys match as word prefixes ("proje" matches "projeler").
  function hits(text,key){
    const k=normalize(key).trim();
    const esc=k.replace(/[.*+?^${}()|[\]]/g,"$&");
    const re=new RegExp("(^|[^a-z0-9])"+esc+(k.length<=3?"($|[^a-z0-9])":""));
    return re.test(text);
  }

  window.answerFaq=function(input,lang){
    const kb=KB[lang]||KB.tr;
    const text=normalize(input);
    let best=null,bestScore=0;
    kb.intents.forEach(intent=>{
      const score=intent.keys.reduce((n,k)=>n+(hits(text,k)?1:0),0);
      if(score>bestScore){best=intent;bestScore=score}
    });
    return best?best.reply:kb.fallback;
  };
})();

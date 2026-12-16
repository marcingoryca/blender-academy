/* ============================================================
   FORMA — i18n: PL / EN
   - resolves language from ?lang=en|pl or localStorage("forma-lang")
   - swaps FORMA_DATA bundles (Polish canonical vs English bundle)
   - translates static DOM strings (exact text nodes + attributes)
   - exposes WL(pl, en) for dynamic UI strings in platform.js / landing.js / tools.js
   ============================================================ */
(function () {
  "use strict";

  var KEY = "forma-lang";
  var query = "";
  try { query = new URLSearchParams(location.search).get("lang") || ""; } catch (e) {}
  var saved = "";
  try { saved = localStorage.getItem(KEY) || ""; } catch (e) {}
  var lang = query === "en" || query === "pl" ? query : (saved === "en" ? "en" : "pl");
  var en = lang === "en";

  window.WIZJA_LANG = lang;
  window.FORMA_I18N = { lang: lang, en: en };
  window.WL = function (pl, enText) { return en ? enText : pl; };

  /* ---------- swap data bundles ---------- */
  var D = window.FORMA_DATA;
  if (D) {
    if (en) {
      if (Array.isArray(D.enCourses)) D.courses = D.enCourses;
      if (Array.isArray(D.enPaths)) D.paths = D.enPaths;
      if (Array.isArray(D.enAchievements)) D.achievements = D.enAchievements;
    }
  }

  document.documentElement.setAttribute("lang", lang);

  var TITLE = {
    landing: { pl: "FORMA — akademia Blendera 3D", en: "FORMA — Blender 3D academy" },
    platform: { pl: "Platforma — FORMA", en: "Platform — FORMA" }
  };
  var DESC = {
    landing: {
      pl: "Naucz się Blendera od podstaw do zaawansowanych scen: modelowanie, sculpting, rigging, animacja, materiały PBR, światło, render, Geometry Nodes i postprodukcja. Praktyczne lekcje po polsku.",
      en: "Learn Blender from the basics to advanced scenes: modeling, sculpting, rigging, animation, PBR materials, lighting, rendering, Geometry Nodes and post-production. Practical lessons in English."
    },
    platform: {
      pl: "Interaktywna platforma nauki Blendera: modelowanie, sculpting, materiały, światło, animacja i Geometry Nodes. Lekcje, quizy i piaskownica po polsku.",
      en: "An interactive Blender learning platform: modeling, sculpting, materials, lighting, animation and Geometry Nodes. Lessons, quizzes and a sandbox in English."
    }
  };

  /* ---------- PL -> EN dictionary (static DOM) ---------- */
  var DICT = {
    /* brand / navigation */
    "akademia 3D": "3D academy",
    "FORMA — strona główna": "FORMA — home",
    "Ścieżki": "Tracks",
    "Program": "Curriculum",
    "Metoda": "Method",
    "Wejdź do platformy": "Enter the platform",
    "Zacznij naukę": "Start learning",
    "Modelowanie": "Modeling",

    /* hero */
    "Akademia Blendera · po polsku": "Blender academy · in English",
    "Od pierwszej kostki do": "From your first cube to",
    "gotowej sceny.": "a finished scene.",
    "Blender od absolutnych podstaw po świadomy lookdev i render. Modelowanie, sculpting, rigging, animacja, materiały PBR, światło, Geometry Nodes i postprodukcja — bez kolekcjonowania tutoriali.":
      "Blender from absolute basics to deliberate lookdev and rendering. Modeling, sculpting, rigging, animation, PBR materials, lighting, Geometry Nodes and post-production — without hoarding tutorials.",
    "Zacznij za darmo": "Start for free",
    "Zobacz program": "See the curriculum",
    "kursów": "courses",
    "lekcji": "lessons",
    "lekcje": "lessons",
    "narzędzia praktyki": "practice tools",
    "po polsku": "in English",
    "5 obiektów": "5 objects",
    "44 lekcje": "44 lessons",
    "· od kostki do renderu": "· from cube to render",
    "· Topologia · Bevel · Subdivision · Sculpting · Retopologia · PBR · Shading · HDRI · Eevee · Cycles · Animacja · Rigging · Geometry Nodes · Render ·":
      "· Topology · Bevel · Subdivision · Sculpting · Retopology · PBR · Shading · HDRI · Eevee · Cycles · Animation · Rigging · Geometry Nodes · Render ·",

    /* tracks / program sections */
    "Dwie ścieżki": "Two tracks",
    "Jeden warsztat. Dwie": "One workshop. Two",
    "drogi.": "paths.",
    "Możesz iść ścieżką modelowania i animacji albo lookdevu i renderu. Fundamenty są wspólne: świadome myślenie formą.":
      "You can follow the modeling and animation track or the lookdev and rendering track. Fundamentals are shared: deliberate thinking in form.",
    "Dziesięć kursów.": "Ten courses.",
    "Zero lania wody.": "Zero fluff.",
    "Każda lekcja kończy się konkretnym ćwiczeniem w Blenderze. Wiedza, którą od razu wykorzystasz we własnym pliku.":
      "Every lesson ends with a concrete exercise in Blender. Knowledge you will use right away in your own file.",

    /* method */
    "Uczysz się": "You learn by",
    "robieniem,": "doing,",
    "nie oglądaniem.": "not watching.",
    "Zamiast godzin teorii dostajesz krótką dawkę wiedzy, interaktywną piaskownicę i zadanie do wykonania. Postęp zapisuje się automatycznie.":
      "Instead of hours of theory you get a short dose of knowledge, an interactive sandbox and a task to complete. Your progress is saved automatically.",
    "Czytasz zwięźle": "Read concisely",
    "Każda lekcja to jedna konkretna umiejętność, skróty i typowe błędy. Bez historii Blendera.":
      "Each lesson teaches one concrete skill, shortcuts and common mistakes. No Blender history lessons.",
    "Testujesz w piaskownicy": "Test in the sandbox",
    "Kamera, topologia, światło i materiał PBR — narzędzia, które tłumaczą teorię ruchem i suwakiem.":
      "Camera, topology, lighting and PBR material — tools that explain theory with motion and sliders.",
    "Robisz swój projekt": "Build your own project",
    "Każda lekcja ma ćwiczenie. Każdy kurs — quiz i gotowy efekt, który możesz pokazać.":
      "Every lesson has an exercise. Every course has a quiz and a finished result you can show.",
    "Piaskownica · kamera i kadr": "Sandbox · camera and framing",
    "żywa demonstracja": "live demo",

    /* lookdev */
    "Ścieżka 02": "Track 02",
    "Lookdev i render.": "Lookdev and rendering.",
    "Od": "From",
    "materiału": "material",
    "do kadru.": "to the frame.",
    "Nie uczymy kopiowania presetów. Uczymy języka światła i powierzchni: PBR, roughness, HDRI, setup 3-punktowy, Eevee i Cycles. Od pierwszego shadera po finalny render produktu.":
      "We do not teach copying presets. We teach the language of light and surfaces: PBR, roughness, HDRI, three-point setup, Eevee and Cycles. From the first shader to the final product render.",
    "Materiały PBR": "PBR materials",
    "Światło studyjne": "Studio lighting",
    "HDRI": "HDRI",
    "Eevee / Cycles": "Eevee / Cycles",
    "Finalny render": "Final render",
    "Wejdź w ścieżkę lookdevu": "Enter the lookdev track",
    "Paleta materiałów": "Material palette",
    "Materiały": "Materials",
    "Kopiuj #f59e4a": "Copy #f59e4a",
    "Kopiuj #60a5fa": "Copy #60a5fa",
    "Kopiuj #3ddc97": "Copy #3ddc97",
    "Kopiuj #f4f2ed": "Copy #f4f2ed",
    "Kopiuj #1b2030": "Copy #1b2030",
    "gotowe": "ready",

    /* FAQ */
    "Zanim": "Before",
    "zaczniemy.": "we begin.",
    "Najczęstsze pytania osób, które chcą nauczyć się Blendera świadomie, a nie kolekcjonować tutoriale.":
      "The most common questions from people who want to learn Blender deliberately, not collect tutorials.",
    "Czy kurs jest dla zupełnie początkujących?": "Is the course for complete beginners?",
    "Tak. Ścieżka startuje od interfejsu, nawigacji i pierwszej kostki. Nie zakładamy żadnej wcześniejszej wiedzy o 3D. Jeśli znasz podstawy, możesz zacząć od modelowania hard-surface lub materiałów.":
      "Yes. The track starts with the interface, navigation and the first cube. We assume no prior 3D knowledge. If you know the basics, you can start with hard-surface modeling or materials.",
    "Czy potrzebuję mocnego komputera?": "Do I need a powerful computer?",
    "Do nauki modelowania i Eevee wystarczy przeciętny laptop. Cycles i duże sceny lubią więcej RAM-u i GPU, ale pierwsze kursy spokojnie wykonasz na skromnym sprzęcie.":
      "An average laptop is enough to learn modeling and Eevee. Cycles and big scenes like more RAM and GPU, but you can complete the first courses on modest hardware.",
    "Czy Blender jest darmowy?": "Is Blender free?",
    "Tak. Blender jest otwartoźródłowy i darmowy, również do pracy komercyjnej. Wystarczy pobrać aktualną wersję ze strony blender.org.":
      "Yes. Blender is open-source and free, including for commercial work. Just download the current version from blender.org.",
    "Ile czasu zajmie cała ścieżka?": "How long does the whole track take?",
    "Łącznie to około 40 godzin lekcji i drugie tyle praktyki. W tempie jednej lekcji dziennie — miesiąc do solidnych podstaw, trzy do świadomego lookdevu i postprodukcji. Tempo zależy od Ciebie; platforma pamięta postęp.":
      "In total it is about 40 hours of lessons and the same again in practice. At one lesson a day — a month to solid basics, three months to deliberate lookdev and post-production. The pace is up to you; the platform remembers your progress.",
    "Czy dostanę certyfikat?": "Will I get a certificate?",
    "Platforma zapisuje ukończone lekcje, wyniki quizów, poziom XP i odznaki. To wersja demonstracyjna — generowanie certyfikatów PDF nie jest częścią tego wydania.":
      "The platform saves completed lessons, quiz results, XP level and badges. This is a demo version — PDF certificate generation is not part of this release.",

    /* CTA */
    "Otwórz nowy plik.": "Open a new file.",
    "I": "And",
    "zacznij.": "begin.",
    "Bez rejestracji, bez karty. Postęp zapisuje się w Twojej przeglądarce, a każdą lekcję możesz wrócić w dowolnym momencie.":
      "No registration, no card. Progress is saved in your browser, and you can return to any lesson at any time.",
    "Przejdź do platformy": "Go to the platform",
    "Najpierw program": "Curriculum first",

    /* footer */
    "Niezbędnik warsztatowy dla osób, które myślą formą. Blender, lookdev i render bez zbędnych ozdobników.":
      "An essential workshop companion for people who think in form. Blender, lookdev and rendering without unnecessary decoration.",
    "Platforma": "Platform",
    "Panel nauki": "Learning panel",
    "Katalog kursów": "Course catalog",
    "Piaskownica": "Sandbox",
    "Odznaki": "Badges",
    "Lookdev i render": "Lookdev and rendering",
    "Fundamenty": "Fundamentals",
    "Informacje": "Information",
    "Dokumentacja": "Documentation",
    "© 2026 FORMA · akademia Blendera 3D": "© 2026 FORMA · Blender 3D academy",
    "Wersja demonstracyjna — postęp zapisuje się lokalnie w przeglądarce":
      "Demo version — progress is saved locally in your browser",

    /* platform shell */
    "Nawigacja platformy": "Platform navigation",
    "Strona główna": "Home",
    "FORMA v1.0": "FORMA v1.0",
    "Otwórz menu": "Open menu",
    "Szukaj w platformie": "Search the platform",
    "Szukaj…": "Search…",
    "Wyszukiwarka platformy": "Platform search",
    "Szukaj kursu, lekcji, tematu…": "Search courses, lessons, topics…",
    "Szukaj": "Search",
    "Zamknij wyszukiwarkę": "Close search",
    "Platforma wymaga włączonego JavaScriptu. Włącz go w przeglądarce, aby korzystać z lekcji i zapisu postępów.":
      "The platform requires JavaScript. Enable it in your browser to use the lessons and save your progress."
  };

  var ATTR_DICT = {
    "FORMA — strona główna": "FORMA — home",
    "Nawigacja platformy": "Platform navigation",
    "Otwórz menu": "Open menu",
    "Szukaj w platformie": "Search the platform",
    "Wyszukiwarka platformy": "Platform search",
    "Szukaj kursu, lekcji, tematu…": "Search courses, lessons, topics…",
    "Szukaj": "Search",
    "Zamknij wyszukiwarkę": "Close search",
    "Paleta materiałów": "Material palette",
    "Kopiuj #f59e4a": "Copy #f59e4a",
    "Kopiuj #60a5fa": "Copy #60a5fa",
    "Kopiuj #3ddc97": "Copy #3ddc97",
    "Kopiuj #f4f2ed": "Copy #f4f2ed",
    "Kopiuj #1b2030": "Copy #1b2030"
  };

  function normKey(s) {
    return String(s).replace(/\s+/g, " ").trim();
  }

  function translateTextValue(raw) {
    if (!raw) return raw;
    var trimmed = raw.trim();
    if (!trimmed) return raw;
    var key = normKey(trimmed);
    if (!Object.prototype.hasOwnProperty.call(DICT, key)) return raw;
    var trans = DICT[key];
    if (trimmed === raw) return trans;
    var lead = raw.match(/^\s*/)[0];
    var trail = raw.match(/\s*$/)[0];
    return lead + trans + trail;
  }

  function translateDom(root) {
    if (!en || !root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentNode;
      if (!parent) continue;
      var tag = parent.nodeName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "NOSCRIPT") continue;
      var next = translateTextValue(node.nodeValue);
      if (next !== node.nodeValue) node.nodeValue = next;
    }
    var attrs = ["placeholder", "aria-label", "title", "alt"];
    Array.prototype.forEach.call(root.querySelectorAll("[placeholder],[aria-label],[title],[alt]"), function (el) {
      attrs.forEach(function (a) {
        var val = el.getAttribute(a);
        if (!val) return;
        var key = normKey(val);
        if (ATTR_DICT[key]) el.setAttribute(a, ATTR_DICT[key]);
      });
    });
  }

  /* ---------- meta / title ---------- */
  function applyMeta() {
    var isPlatform = !!document.getElementById("view");
    var t = TITLE[isPlatform ? "platform" : "landing"];
    document.title = t[lang];
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", DESC[isPlatform ? "platform" : "landing"][lang]);
  }

  /* ---------- lang switch ---------- */
  function syncSwitch() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang-btn]"), function (btn) {
      var active = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function setLang(next) {
    var target = next === "en" ? "en" : "pl";
    try { localStorage.setItem(KEY, target); } catch (e) {}
    try {
      var url = new URL(location.href);
      url.searchParams.set("lang", target);
      location.href = url.toString();
    } catch (e) {
      location.reload();
    }
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-lang-btn]") : null;
    if (!btn) return;
    var next = btn.getAttribute("data-lang-btn");
    if (next && next !== lang) setLang(next);
  });

  /* ---------- run ---------- */
  if (en) {
    translateDom(document.body);
    applyMeta();
  }
  syncSwitch();

  window.FORMA_TRANSLATE = translateDom;
  window.FORMA_SYNC_LANG = syncSwitch;
})();

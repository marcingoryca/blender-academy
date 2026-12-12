Full AI GENERATED PLATFORM!

Use with caution and at own risk

Now in Polish only


# FORMA — akademia Blendera 3D

Interaktywna, polskojęzyczna platforma do nauki Blendera — od pierwszej kostki po świadomy lookdev i render. Projekt jest w całości statyczny: działa z pliku `index.html`, bez budowania, bez npm i bez zewnętrznych obrazów.

## Jak uruchomić

1. Otwórz `index.html` w przeglądarce (dwuklik lub `file:///.../blender-academy/index.html`).
2. Kliknij **Zacznij za darmo** albo **Wejdź do platformy**.
3. Postęp, quizy i notatki zapisują się lokalnie w `localStorage` pod kluczem `forma.v1`.

Nie jest potrzebny serwer lokalny. Wszystkie ścieżki są względne, a grafiki to SVG/CSS.

## Co zawiera platforma

- **10 kursów** i **44 lekcje** w dwóch ścieżkach:
  - **Blender 3D** — Fundamenty, Modelowanie, Sculpting, Animacja, Rigging i postacie.
  - **Lookdev i render** — Materiały PBR, Światło i render, Geometry Nodes, Projekt końcowy, Kompozycja i postprodukcja.
- Lekcje z blokami treści: teoria, skróty klawiszowe, ćwiczenia, ostrzeżenia i interaktywne demonstracje.
- **Quizy** (4–6 pytań na kurs) z wyjaśnieniami i zapisem najlepszego wyniku.
- **Piaskownica** z czterema narzędziami canvas:
  - kamera i głębia ostrości,
  - topologia i Subdivision Surface,
  - setup świetlny 3-punktowy,
  - materiał PBR (roughness, metallic, kolor).
- **Panel nauki**: postęp, seria dni, XP, poziomy, rekomendacje.
- **Katalog kursów** z filtrami ścieżki, poziomu i wyszukiwaniem.
- **Odznaki** (12) i poziomy od Nowicjusza do Legendy.
- **Wyszukiwarka** (`Ctrl+K` lub `/`) po kursach i lekcjach.
- **Notatki** do każdej lekcji, zapisywane automatycznie.
- Pełna obsługa klawiatury w wyszukiwarce i nawigacja hash SPA.

## Struktura projektu

```
blender-academy/
├─ index.html                  # landing
├─ platform.html               # aplikacja SPA
├─ README.md
└─ assets/
   ├─ css/
   │  └─ style.css             # design system, landing, platforma
   └─ js/
      ├─ data.js               # model danych, ścieżki, odznaki, helpery
      ├─ courses-blender.js    # Fundamenty
      ├─ courses-blender-2.js  # Modelowanie, Sculpting
      ├─ courses-blender-3.js  # Animacja
      ├─ courses-render.js     # Materiały PBR
      ├─ courses-render-2.js   # Światło, Geometry Nodes, Projekt
      ├─ courses-blender-4.js  # Rigging i postacie
      ├─ courses-render-3.js   # Kompozycja i postprodukcja
      ├─ icons.js              # zestaw ikon SVG
      ├─ tools.js              # interaktywne narzędzia canvas
      ├─ platform.js           # routing, widoki, quizy, postęp
      └─ landing.js            # renderowanie landingu
```

## Mapa kursów

| Ścieżka | Kurs | Lekcje |
| --- | --- | --- |
| Blender 3D | Fundamenty Blendera | 5 |
| Blender 3D | Modelowanie | 4 |
| Blender 3D | Sculpting | 4 |
| Blender 3D | Animacja | 4 |
| Blender 3D | Rigging i postacie | 4 |
| Lookdev i render | Materiały i tekstury PBR | 4 |
| Lookdev i render | Światło i render | 4 |
| Lookdev i render | Geometry Nodes | 7 |
| Lookdev i render | Projekt: scena produktowa | 4 |
| Lookdev i render | Kompozycja i postprodukcja | 4 |

Łącznie: **10 kursów**, **44 lekcje**, około **40 godzin** materiału.

## Jak dodawać treść

Nowe kursy dopisuje się w plikach `courses-*.js` przez helpery z `window.FD`:

```js
c({
  id: "nowy-kurs",
  title: "Nowy kurs",
  // ...
  modules: [{ title: "Moduł", lessons: [ l("x-01", "Temat", 12, 40, "Streszczenie", [
    p("Akapit"),
    list("Punkt 1", "Punkt 2"),
    demo("camera")
  ]) ] }],
  quiz: { title: "Quiz", questions: [/* ... */] }
});
```

Dostępne bloki: `p`, `h`, `lead`, `list`, `steps`, `tip`, `warn`, `note`, `keys`, `quote`, `demo`, `exercise`.

Dostępne dema: `camera`, `topology`, `light`, `material`. Nowe demo wymaga funkcji w `tools.js` i wpisu w `DEMO_TITLES` w `platform.js`.

## Technologia

- Czysty HTML, CSS i JavaScript (klasyczne skrypty, bez modułów).
- Hash routing (`#/dashboard`, `#/course/:id`, `#/lesson/:id`, `#/quiz/:id`, `#/practice`, `#/badges`).
- `localStorage` jako jedyne źródło trwałego stanu.
- Canvas 2D do interaktywnych demonstracji.
- Brak zależności produkcyjnych i procesu budowania.

## Status

Wersja demonstracyjna. Wszystkie lekcje, quizy, odznaki i narzędzia działają lokalnie. Generowanie certyfikatów PDF nie jest częścią tego wydania.

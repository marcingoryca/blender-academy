(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.FD;

  c({
    id: "fundamenty",
    title: "Fundamenty Blendera",
    subtitle: "Interfejs, nawigacja i pierwsze sceny — bez zgadywania.",
    level: "Podstawy",
    hours: 2.5,
    accent: "#f59e4a",
    palette: ["#f59e4a", "#3b82f6"],
    motif: "ui",
    icon: "compass",
    description: "Zanim zaczniesz modelować, musisz czuć się swobodnie w 3D. Ten kurs uczy nawigacji, skrótów, trybów pracy i niezniszczalnego workflow od pierwszego pliku.",
    outcomes: [
      "Swobodnie poruszasz się w viewportcie i układasz workspace.",
      "Rozumiesz obiekty, dane, modyfikatory i kolekcje.",
      "Budujesz proste sceny z zachowaniem skali i porządku."
    ],
    modules: [
      {
        title: "Start w 3D",
        lessons: [
          l("b-01", "Interfejs, który ma sens", 10, 35,
            "Blender wygląda gęsto tylko do momentu, aż zrozumiesz logikę obszarów, trybów i kontekstu.",
            [
              lead("Najczęstszy błąd początkujących to walka z interfejsem zamiast z formą. Dobre ustawienie przestrzeni pracy daje spokój i szybkość."),
              h("Cztery rzeczy, które musisz znać"),
              list(
                "3D Viewport to Twoja scena — tu patrzysz, zaznaczasz i pracujesz.",
                "Outliner to hierarchia projektu: obiekty, kolekcje, widoczność.",
                "Properties to panel decyzji: render, świat, materiał, modyfikatory, dane.",
                "Timeline/Dope Sheet pojawia się, gdy zaczynasz myśleć ruchem."
              ),
              keys([["Numpad .", "Wycentruj widok na zaznaczeniu"], ["T / N", "Pokaż/ukryj panele boczne"], ["Ctrl + Space", "Maksymalizuj obszar"], ["F3", "Wyszukaj polecenie"]]),
              tip("Zapisz własny workspace", "Ustaw okna pod swoje zadanie i zapisz wariant. Osobny układ do modelowania, osobny do shadingu i animacji oszczędza mnóstwo klików."),
              exercise("Ustaw warsztat 3D", "Przygotuj Blendera do codziennej pracy.", "Ustaw jednostki na metry", "Włącz Cavity i statystyki sceny", "Zapisz workspace pod nazwą „Modelowanie”")
            ]
          ),
          l("b-02", "Nawigacja i orientacja w scenie", 12, 40,
            "Kto nie umie patrzeć na scenę, ten modeluje na ślepo.",
            [
              p("Nawigacja w 3D to odpowiednik zoomu i ręki w programach 2D. Musi być odruchowa."),
              h("Kamera widoku to nie kamera renderu"),
              p("Viewportem obracasz, żeby zrozumieć formę. Kamera renderu to osobny obiekt, który decyduje, co zobaczy widz. Rozdziel te dwa pojęcia od razu."),
              keys([["MMB", "Obróć widok"], ["Shift + MMB", "Przesuń widok"], ["Scroll", "Przybliż/oddal"], ["1/3/7", "Widok przód/prawo/góra"]]),
              demo("camera"),
              warn("Nie modeluj z jednego kąta. Co kilka ruchów obróć scenę — błąd proporcji najłatwiej ukrywa się w stałym widoku."),
              note("Gizmo i oś", "Jeśli gubisz orientację, patrz na gizmo osi w rogu viewportu. X, Y, Z to nie dekoracja — to mapa Twojej sceny.")
            ]
          ),
          l("b-03", "Obiekty, dane i transformacje", 14, 45,
            "Zrozum różnicę między obiektem a jego geometrią, a Blender przestanie Cię zaskakiwać.",
            [
              p("W Blenderze przesuwasz obiekt, ale edytujesz jego dane. To rozróżnienie jest fundamentem całego programu."),
              h("Trzy transformacje"),
              list(
                "G — przesuń (Grab).",
                "R — obróć (Rotate).",
                "S — skaluj (Scale).",
                "X/Y/Z po skrócie blokuje oś. To szybsze i dokładniejsze niż ciągnięcie myszą na oko."
              ),
              steps(
                "Dodaj kostkę (Shift + A).",
                "Przesuń ją klawiszem G i zablokuj oś X.",
                "Obróć R, przeskaluj S, a potem sprawdź panel Transform.",
                "Zastosuj skalę: Ctrl + A → Scale, zanim dodasz modyfikatory."
              ),
              tip("Apply scale to nie fanaberia", "Niezastosowana skala psuje bevel, UV, fizykę i modyfikatory. Jeśli coś zachowuje się dziwnie, sprawdź skalę."),
              exercise("Trzy kostki, trzy role", "Zbuduj prostą scenę: podłoga, kolumna, detal. Każdy obiekt nazwij i zastosuj skalę.")
            ]
          )
        ]
      },
      {
        title: "Porządek i workflow",
        lessons: [
          l("b-04", "Tryby edycji i selekcja", 16, 50,
            "Edit Mode to miejsce, gdzie naprawdę powstaje forma.",
            [
              lead("Object Mode zarządza obiektami. Edit Mode edytuje siatkę: wierzchołki, krawędzie i ściany."),
              h("Składniki siatki"),
              list(
                "Vertex — punkt.",
                "Edge — krawędź między punktami.",
                "Face — ściana, zwykle quad.",
                "Dobry model da się czytać jako przepływ quadsów, nie przypadkowych trójkątów."
              ),
              demo("topology"),
              keys([["Tab", "Object/Edit Mode"], ["1/2/3", "Vertex/Edge/Face"], ["Alt + klik", "Zaznacz pętlę"], ["Ctrl + R", "Loop cut"]]),
              warn("Unikaj ngonów na powierzchniach, które będą wyginane lub subdividowane. Wyglądają niewinnie, ale psują cienie i deformacje."),
              exercise("Wyczyść siatkę", "Weź domyślną kostkę i dodaj sensowną topologię.", "Zrób 3 loop cuty", "Wytłocz jedną ścianę", "Usuń zbędne wierzchołki Merge by Distance")
            ]
          ),
          l("b-05", "Kolekcje, modyfikatory i zapis", 14, 50,
            "Porządek w pliku to umiejętność produkcyjna, nie pedanteria.",
            [
              p("Scena rośnie szybciej, niż myślisz. Bez nazw i kolekcji za godzinę nie znajdziesz własnej kamery."),
              h("Niezniszczalny workflow"),
              list(
                "Używaj kolekcji: GEO, LIGHT, CAM, REF.",
                "Nazywaj obiekty od razu.",
                "Modyfikatory zostawiaj żywe tak długo, jak się da.",
                "Zapisuj wersje pliku: scena_v01, scena_v02 — cofanie historii projektu to luksus."
              ),
              keys([["M", "Przenieś do kolekcji"], ["Ctrl + S", "Zapisz"], ["Shift + D", "Duplikuj"], ["Alt + D", "Duplikuj linked"]]),
              tip("Linked duplicate", "Alt + D tworzy kopię współdzielącą dane. Zmienisz jedną siatkę — zmienią się wszystkie. Idealne do powtarzalnych elementów."),
              exercise("Porządki w scenie", "Zbuduj mały zestaw 6 obiektów i uporządkuj go.", "Trzy kolekcje", "Nazwy bez „Cube.001”", "Jeden modyfikator zostaw nieaplikowany")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: fundamenty Blendera",
      questions: [
        {
          q: "Co robi skrót G w Blenderze?",
          options: ["Grupuje obiekty", "Przesuwa zaznaczenie (Grab)", "Włącza gładkie cieniowanie", "Generuje geometrię"],
          answer: 1,
          explain: "G to Grab — przesunięcie. Po nim możesz nacisnąć X, Y lub Z, żeby zablokować oś."
        },
        {
          q: "Dlaczego warto zastosować skalę przed użyciem modyfikatorów?",
          options: ["Żeby zmienić kolor obiektu", "Żeby uniknąć błędów bevel, UV i deformacji", "Żeby skrócić czas renderu", "Żeby zapisać plik"],
          answer: 1,
          explain: "Niezastosowana skala powoduje nierównomierne działanie wielu narzędzi i modyfikatorów."
        },
        {
          q: "Czym różni się Object Mode od Edit Mode?",
          options: ["Object Mode jest tylko do renderu", "W Edit Mode edytujesz składniki siatki obiektu", "Edit Mode zmienia kamerę", "Nie ma różnicy"],
          answer: 1,
          explain: "Object Mode operuje na obiektach jako całości, a Edit Mode na wierzchołkach, krawędziach i ścianach."
        },
        {
          q: "Jaki skrót wycentruje widok na zaznaczonym obiekcie?",
          options: ["F12", "Numpad .", "Shift + A", "Ctrl + J"],
          answer: 1,
          explain: "Numpad . (Frame Selected) centruje i dopasowuje widok do zaznaczenia."
        }
      ]
    }
  });
})();

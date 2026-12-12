(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.FD;
  c({
    id: "kompozycja",
    title: "Kompozycja i postprodukcja",
    subtitle: "Render passes, Compositor i kolor — od surowego renderu do gotowego kadru.",
    level: "Zaawansowany",
    hours: 3.5,
    accent: "#38bdf8",
    palette: ["#38bdf8", "#a78bfa"],
    motif: "comp",
    icon: "image",
    description: "Naucz się kończyć obraz w Blenderze: świadomie używać passów, Compositora, zarządzania kolorem i formatów wyjściowych.",
    outcomes: ["Rozumiesz render passes i ich zastosowanie.", "Budujesz prosty graf w Compositorze.", "Kontrolujesz kolor, ekspozycję i finalny format."],
    modules: [
      { title: "Od renderu do obrazu", lessons: [
        l("r-20","Render passes bez tajemnic",14,55,"Jeden render to nie wszystkie dane, jakie dostajesz.",[
          lead("Render passes rozdzielają obraz na składowe: kolor, cień, odbicia, AO, głębię. Dzięki temu poprawiasz obraz bez ponownego renderowania scen."),
          list("Combined to gotowy obraz.","AO i Shadow pomagają dopracować kontakt i ciężar.","Cryptomatte pozwala maskować obiekty bez ręcznego obrysowywania.","Denoising Data bywa potrzebne, gdy denoise robisz w Compositorze."),
          h("Gdzie to włączyć"),
          steps("Wejdź w View Layer Properties.","Rozwiń Passes.","Włącz potrzebne passy, np. AO, Shadow, Cryptomatte.","Wyrenderuj scenę i sprawdź, czy pojawiły się w Render Layers."),
          warn("Nie włączaj wszystkiego „na zapas”. Każdy pass zwiększa pamięć i czas. Wybierz te, których naprawdę użyjesz."),
          exercise("Trzy passy", "Wyrenderuj scenę z Combined, AO i Shadow. Porównaj, co wnosi każdy z nich.")
        ]),
        l("r-21","Compositor: pierwszy graf",16,60,"Compositor to miejsce, gdzie render staje się obrazem.",[
          lead("W Compositorze łączysz passy i dodajesz efekty. To nie zamiennik dobrego światła — to ostatni szlif."),
          steps("Otwórz workspace Compositing.","Włącz Use Nodes.","Podłącz Render Layers do Composite.","Dodaj Glare i ustaw typ Bloom lub Fog Glow.","Dodaj Color Balance i dopracuj cień/światło.","Porównaj wynik z renderem bez Compositora."),
          list("Glare dodaje kontrolowany blask — z umiarem.","Color Balance reguluje temperaturę i kontrast.","Lens Distortion symuluje obiektyw, ale łatwo przesadzić.","Viewer node pomaga podglądać etap pośredni."),
          tip("Efekt ma być niewidoczny", "Najlepsza postprodukcja nie krzyczy „filter”. Jeśli od razu widać glow i vignette, prawdopodobnie jest za mocno."),
          exercise("Compositor w praktyce", "Zbuduj graf: Render Layers → Glare → Color Balance → Composite.", "Blask jest subtelny", "Cienie pozostają czytelne", "Porównanie przed/po")
        ]),
        l("r-22","Kolor, ekspozycja i AgX",14,55,"Kolor to decyzja, nie przypadkowy suwak.",[
          lead("Zarządzanie kolorem decyduje, jak jasne wartości przechodzą w biel, a ciemne w czerń. AgX, Filmic i Standard to różne filozofie obrazu."),
          list("AgX dobrze kontroluje jasne światła i wygląda naturalnie.","Filmic to starszy, wciąż spotykany standard.","Standard daje surowe, kontrastowe kolory — łatwo o przepalenia.","Exposure i Look pozwalają szybko zmienić nastrój."),
          steps("Ustaw View Transform na AgX.","Dostrój Exposure pod docelowy kadr.","Wybierz Look, np. delikatny kontrast.","Sprawdź, czy czerń nie jest zlana, a biel nie przepalona.","Zapisz ustawienia dla całej serii."),
          warn("Nie poprawiaj koloru w złym monitorze", "Jeśli możesz, pracuj na skalibrowanym ekranie. Inaczej „neutralny” kadr może być mocno przesunięty."),
          exercise("Trzy warianty kolorystyczne", "Wyrenderuj ten sam kadr w AgX, Standard i z innym Look. Wskaż, który najlepiej wspiera nastrój.")
        ]),
        l("r-23","Final polish i prezentacja",16,60,"Ostatnie 10% pracy decyduje, jak obraz jest odbierany.",[
          lead("Final to nie tylko wyższa rozdzielczość. To spójny kadr, sensowny format i wersja, którą można pokazać."),
          list("PNG 8/16-bit do prezentacji, OpenEXR gdy potrzebujesz danych.","Ustal proporcje kadru przed finalnym renderem.","Delikatny grain i vignette pomagają, ale nie ratują złego światła.","Zapisz wersję roboczą i finalną — porównanie uczy najwięcej."),
          steps("Ustaw rozdzielczość i proporcję docelową.","Włącz denoise i sprawdź, czy nie zjada detalu.","Dodaj subtelny polish w Compositorze.","Wyrenderuj final i obejrzyj go w skali 100%.","Zapisz plik z czytelną nazwą wersji."),
          keys([["F12","Render"],["Ctrl+F12","Render animacji"],["F3","Save Image"],["Shift+Alt+S","Zapisz jako"]]),
          note("Konsekwencja wygrywa", "Seria trzech kadrów w spójnym świetle i kolorze wygląda lepiej niż jeden efektowny render bez kontekstu."),
          exercise("Gotowy kadr", "Oddaj finalny render z podpisem: cel, format, użyte passy i decyzje kolorystyczne.", "Jeden finalny plik", "Spis użytych passów", "Krótki opis decyzji")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: kompozycja i postprodukcja",
      questions: [
        { q:"Po co włącza się render passes?", options:["Żeby render był wolniejszy", "Żeby mieć osobne dane do korekty obrazu", "Żeby zmienić topologię", "Żeby usunąć kamerę"], answer:1, explain:"Passy rozdzielają obraz na składowe, które można korygować osobno." },
        { q:"Co robi node Glare w Compositorze?", options:["Dodaje blask/poświatę", "Modeluje siatkę", "Tworzy rig", "Pisze skrypt"], answer:0, explain:"Glare dodaje efekt świetlny, np. Bloom lub Fog Glow." },
        { q:"Który View Transform zwykle najlepiej panuje nad jasnymi światłami?", options:["Standard", "AgX", "Raw", "None"], answer:1, explain:"AgX lepiej kompresuje bardzo jasne wartości." },
        { q:"Kiedy OpenEXR ma przewagę nad PNG?", options:["Gdy potrzebujesz większej ilości danych i zakresu tonalnego", "Zawsze, bo jest mniejszy", "Tylko do modelowania", "Nigdy"], answer:0, explain:"EXR przechowuje więcej danych, co przydaje się w postprodukcji." }
      ]
    }
  });
})();

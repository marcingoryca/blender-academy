(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.FD;
  c({
    id: "modelowanie",
    title: "Modelowanie hard-surface",
    subtitle: "Czysta topologia i świadome bryły — od bloku do detalu.",
    level: "Podstawy+",
    hours: 4,
    accent: "#60a5fa",
    palette: ["#60a5fa", "#34d399"],
    motif: "mask",
    icon: "penTool",
    description: "Naucz się budować twarde powierzchnie: od prymitywów i blokoutu, przez bevel i subdiv, po detale, które wytrzymują zbliżenie.",
    outcomes: ["Budujesz formy z prostych brył.", "Kontrolujesz topologię pod subdivision surface.", "Używasz modyfikatorów bez niszczenia modelu."],
    modules: [
      { title: "Blok i forma", lessons: [
        l("b-06","Blokout i proporcje",14,50,"Dobry model zaczyna się od dużych brył, nie od śrubek.",[
          lead("Blokout to decyzja o proporcjach. Jeśli bryła jest zła, detal jej nie uratuje."),
          h("Myśl jak rzeźba z pudeł"),
          list("Zacznij od prymitywów.","Sprawdzaj sylwetkę i proporcje.","Dodawaj detale dopiero, gdy duże formy działają.","Pracuj w skali świata rzeczywistego."),
          keys([["Shift+A","Dodaj obiekt"],["Ctrl+1/2/3","Subdivision level"],["X","Usuń"],["I","Inset"]]),
          exercise("Zablokuj przedmiot","Wybierz prosty obiekt (np. latarkę) i zbuduj go z 5-8 brył.", "Tylko duże formy", "Nazwy obiektów", "Sprawdzenie sylwetki z 3 stron")
        ]),
        l("b-07","Bevel, extrude i kontrola krawędzi",16,55,"Twarde powierzchnie żyją z jakości krawędzi.",[
          p("Extrude dodaje objętość, inset buduje ramki, bevel łapie światło. Te trzy ruchy robią większość hard-surface."),
          steps("Zaznacz ścianę i naciśnij E, żeby ją wytłoczyć.","Użyj I, aby stworzyć wewnętrzną ramkę.","Dodaj bevel (Ctrl+B) na ostrych krawędziach.","Sprawdź shading w MatCap/Studio."),
          tip("Bevel na modyfikatorze","Bevel modifier z limitem kąta daje czystszy workflow niż ręczne fazowanie wszystkiego."),
          warn("Zbyt szeroki bevel na słabej topologii tworzy pinching. Najpierw napraw siatkę, potem szerokość."),
          keys([["E","Extrude"],["I","Inset"],["Ctrl+B","Bevel"],["M","Merge"]])
        ]),
        l("b-08","Subdivision bez bólu",18,60,"Subdivision Surface wymaga dyscypliny, ale daje piękną formę.",[
          p("Subdiv powiela geometrię i wygładza powierzchnię. Działa świetnie, gdy pętle wspierają krawędzie."),
          list("Stosuj quady tam, gdzie forma się wygina.","Supporting loops kontrolują twardość krawędzi.","Shade Auto Smooth + Weighted Normal często naprawia shading.","Nie aplikuj subdiv, dopóki nie musisz."),
          demo("topology"),
          note("Kiedy nie używać subdiv","Proste bryły, low poly i część assetów game-ready lepiej zostawić bez subdiv. Dobierz narzędzie do celu."),
          exercise("Narożnik kontrolowany","Zamodeluj panel z jednym ostrym i jednym miękkim narożnikiem używając tego samego subdiv.")
        ]),
        l("b-09","Booleany i sprzątanie siatki",16,55,"Boolean to przyspieszacz, nie wymówka od topologii.",[
          p("Wycięcia booleanem są szybkie, ale zostawiają trudną siatkę. Używaj ich świadomie."),
          list("Boolean modifier trzymaj live na etapie konceptu.","Stosuj prostsze obiekty tnące.","Po zastosowaniu posprzątaj pętle i shading.","Jeśli model ma być subdividowany, zaplanuj topologię wokół cięcia."),
          warn("Nie stosuj booleana na bałaganie. Im więcej złych cięć, tym trudniejszy ratunek."),
          exercise("Panel z otworami","Zrób obudowę z trzema otworami: okrągłym, prostokątnym i niestandardowym.", "Czytelny shading", "Brak broken normals", "Nazwane cuttery w osobnej kolekcji")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: modelowanie hard-surface",
      questions: [
        { q:"Co daje blokout?", options:["Finalne detale","Sprawdzenie proporcji i sylwetki","Gotowe UV","Materiał PBR"], answer:1, explain:"Blokout ustala duże formy i proporcje przed detalem." },
        { q:"Który skrót odpowiada za extrude?", options:["E","G","R","S"], answer:0, explain:"E (Extrude) wysuwa zaznaczoną geometrię." },
        { q:"Do czego służą supporting loops przy subdiv?", options:["Do zmiany koloru","Do kontroli twardości krawędzi","Do renderu","Do animacji kości"], answer:1, explain:"Dodatkowe pętle przy krawędziach utrzymują jej kształt po wygładzeniu." },
        { q:"Jak bezpieczniej używać bevel w hard-surface?", options:["Zawsze ręcznie na losowych krawędziach","Jako modifier z limitem kąta, gdy to możliwe","Nigdy","Tylko po renderze"], answer:1, explain:"Bevel modifier jest elastyczny i łatwiejszy do poprawy." }
      ]
    }
  });

  c({
    id: "sculpting",
    title: "Sculpting organiczny",
    subtitle: "Forma, płaszczyzny i detal — od gliny do charakteru.",
    level: "Średni",
    hours: 4.5,
    accent: "#34d399",
    palette: ["#34d399", "#a78bfa"],
    motif: "brush",
    icon: "brush",
    description: "Sculpting to praca jak w glinie. Zbudujesz formę główną, nauczysz się płaszczyzn i dodasz detal bez zamiany modelu w worek ziemniaków.",
    outcomes: ["Rozumiesz etapy sculptu: primary/secondary/tertiary.", "Używasz podstawowych pędzli świadomie.", "Kontrolujesz gęstość siatki i symetrię."],
    modules: [
      { title: "Forma organiczna", lessons: [
        l("b-10","Pędzle i remesh",14,55,"Sculpt zaczyna się od masy, nie od porów skóry.",[
          p("W sculptingu najpierw łapiesz objętość. Detal bez formy wygląda tanio."),
          list("Clay Strips buduje płaszczyzny.","Grab przesuwa duże masy.","Smooth uspokaja przejścia.","Remesh daje świeżą, równą siatkę do rzeźbienia."),
          demo("topology"),
          keys([["F","Rozmiar pędzla"],["Shift","Smooth"],["Ctrl","Odwróć działanie pędzla"],["R","Remesh voxel"]]),
          tip("Low to high","Obracaj model często i zostaw detal na koniec. Zbliżenie kusi, ale zabija proporcje."),
          exercise("Bryła głowy", "Z trzech sfer zbuduj uproszczoną głowę.", "Tylko duże formy", "Widoczna żuchwa i czaszka", "Bez detalu skóry")
        ]),
        l("b-11","Płaszczyzny i anatomia",16,60,"Czytelna forma to gra płaszczyzn, nie gładki blob.",[
          p("Płaszczyzny pomagają oku zrozumieć objętość. Nawet stylizowana rzeźba potrzebuje struktury."),
          steps("Zablokuj główne kierunki formy.","Użyj Flatten/Trim do uproszczenia płaszczyzn.","Wzmocnij przełomy światła.","Dopiero potem wygładź wybrane miejsca."),
          warn("Smooth na wszystkim zabija formę. Używaj go jak gumki — punktowo."),
          exercise("Forma kamienia", "Wyrzeźb kamień lub prostą głowę stylizowaną z wyraźnymi płaszczyznami.")
        ]),
        l("b-12","Dyntopo vs multires",14,50,"Różne etapy sculptu potrzebują innej gęstości siatki.",[
          list("Dyntopo dodaje geometrię lokalnie — świetne do konceptu.","Remesh daje równą siatkę.","Multires pozwala rzeźbić detale na modelu z zachowaną bazą.","Retopologia jest potrzebna, gdy model ma być animowany lub zoptymalizowany."),
          note("Nie wszystko musi być jednym workflow", "Koncept możesz zrobić w dyntopo, a finalny asset przygotować przez retopo i multires."),
          keys([["Ctrl+2","Subdiv level (multires)"],["Shift+R","Preview remesh"],["Ctrl+R","Remesh"]])
        ]),
        l("b-13","Detal i prezentacja",14,55,"Detal ma sens tylko wtedy, gdy wspiera formę.",[
          p("Pory, zadrapania i fałdy są na końcu. Najpierw sprawdź sylwetkę, proporcje i światło."),
          list("Dodawaj detal warstwami.","Przełączaj matcap i światło studyjne.","Rób przerwy — świeże oko widzi błędy proporcji.","Zapisuj iteracje."),
          exercise("Studium detalu", "Dodaj secondary details do wcześniejszej rzeźby, ale zachowaj czytelne primary forms.")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: sculpting",
      questions: [
        { q:"Co jest najważniejsze na początku sculptu?", options:["Pory skóry","Duże formy i proporcje","Tekstura 4K","HDRI"], answer:1, explain:"Primary forms budują całą rzeźbę." },
        { q:"Do czego służy remesh?", options:["Do renderowania","Do tworzenia równomiernej siatki","Do UV","Do animacji"], answer:1, explain:"Remesh przebudowuje siatkę na równą gęstość wokselową." },
        { q:"Dlaczego nadmiar smooth jest problemem?", options:["Zwiększa FPS","Zabija płaszczyzny i formę","Zmienia jednostki","Usuwa materiał"], answer:1, explain:"Zbyt dużo wygładzania rozmywa strukturę formy." },
        { q:"Kiedy warto zostawić detal na później?", options:["Zawsze","Nigdy","Gdy forma główna nie jest jeszcze gotowa","Tylko w renderze Cycles"], answer:2, explain:"Detal na złej bazie utrwala błędy." }
      ]
    }
  });
})();

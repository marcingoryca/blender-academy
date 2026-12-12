(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.FD;
  c({
    id: "rigging",
    title: "Rigging i postacie",
    subtitle: "Armatura, wagi i kontrolery — od prostego szkieletu do ruchomej postaci.",
    level: "Średni",
    hours: 5,
    accent: "#f472b6",
    palette: ["#f472b6", "#818cf8"],
    motif: "rig",
    icon: "user",
    description: "Rigging to sztuka sterowania geometrią. Zbudujesz armatury, nauczysz się ważyć siatkę, dodasz IK i złożysz czytelny rig postaci.",
    outcomes: ["Budujesz armatury i parentujesz siatkę.", "Kontrolujesz deformację przez weight paint.", "Używasz IK, FK i kontrolerów w praktyce."],
    modules: [
      { title: "Szkielet i deformacja", lessons: [
        l("b-18","Armatura i pierwsze kości",16,60,"Rig to szkielet, który porusza siatką za Ciebie.",[
          lead("Armature to obiekt z kośćmi. Kości nie renderują się — służą do sterowania geometrią, kamerą albo innymi obiektami."),
          h("Dwa tryby, dwie role"),
          list("Edit Mode ustawia kości: długość, kierunek, nazwy.","Pose Mode porusza kościami i testuje deformację.","Rest Position pokazuje siatkę bez wpływu pozy.","Kość ma head, tail i roll — kierunek ma znaczenie."),
          steps("Dodaj Armature (Shift+A → Armature).","W Edit Mode ustaw kości wzdłuż formy.","Nazwij kości: spine, arm.L, arm.R.","Zaznacz siatkę, potem armaturę i Ctrl+P → With Automatic Weights.","Wejdź w Pose Mode (Ctrl+Tab) i sprawdź, czy siatka podąża."),
          keys([["Shift+A","Dodaj obiekt"],["Ctrl+Tab","Przełącz Pose Mode"],["Ctrl+P","Parentowanie"],["Ctrl+A","Zastosuj skalę"]]),
          tip("Zastosuj skalę przed rigiem", "Jeśli siatka ma nieskierowaną skalę, automatic weights potrafią się rozjechać. Ctrl+A → Scale before parentowania."),
          warn("Nie ustawiaj kości „na oko” w Object Mode. Edycja szkieletu odbywa się w Edit Mode armature."),
          exercise("Pierwszy szkielet", "Zbuduj prosty rig dla lampy, robota albo ogona.", "Co najmniej 3 kości", "Kości mają czytelne nazwy", "Siatka deformuje się w Pose Mode")
        ]),
        l("b-19","Ważenie i czysta deformacja",18,65,"Automatic weights to start, nie wyrok.",[
          lead("Wagi mówią, jak mocno każda kość wpływa na dany wierzchołek. Zła waga to zapadnięty staw albo guma zamiast kolana."),
          list("Vertex Group to lista wpływu kości na siatkę.","Weight Paint maluje wagi bezpośrednio na modelu.","Wartość 1 oznacza pełny wpływ, 0 brak wpływu.","Wagi sumują się — Normalize All porządkuje podział."),
          demo("topology"),
          h("Testuj skrajnościami"),
          p("Zegnij staw do granicy i sprawdź, gdzie siatka się łamie. Dopiero potem poprawiaj wagi. Delikatne pozy ukrywają problemy."),
          steps("W Pose Mode ustaw ekstremalne zgięcie.","Znajdź obszar, który się zapada lub rozjeżdża.","Wejdź w Weight Paint i pomaluj wpływ kości.","Użyj Normalize All, żeby suma wag była poprawna.","Powtórz test i porównaj z poprzednią wersją."),
          warn("Efekt candy wrapper", "Skręcanie wokół osi kości potrafi ścisnąć siatkę jak owinięty cukierek. Pomagają dodatkowe pętle podporowe i lepsze wagi, nie większa liczba modyfikatorów."),
          tip("Mniej, ale świadomie", "Nie maluj każdego wierzchołka osobno. Najpierw ustaw dobre pętle w modelu, potem poprawiaj tylko problematyczne strefy."),
          exercise("Wagi pod kontrolą", "Zegnij łokieć lub kolano o 90° i doprowadź deformację do porządku.", "Brak zapadniętego stawu", "Brak rozjeżdżających się wierzchołków", "Wagi znormalizowane")
        ])
      ]},
      { title: "Kontrola i praktyka", lessons: [
        l("b-20","IK, FK i kontrolery",18,70,"FK ustawia kąty, IK dąży do celu.",[
          lead("FK (Forward Kinematics) obraca kości po kolei w hierarchii. IK (Inverse Kinematics) liczy kąty tak, żeby koniec łańcucha trafił w cel."),
          list("IK świetnie działa w nogach i ramionach.","Chain Length ogranicza, ile kości bierze udział w rozwiązaniu.","Pole Target ustala kierunek zgięcia kolana lub łokcia.","Kontrolery to osobne kości lub Empty, którymi animujesz rig."),
          steps("Zbuduj łańcuch 2–3 kości.","Dodaj Empty jako target IK.","Na ostatniej kości dodaj constraint Inverse Kinematics.","Ustaw Target i Chain Count.","Dodaj Pole Target, żeby kolano nie skręcało się w złą stronę."),
          keys([["Ctrl+Tab","Pose Mode"],["Shift+A","Dodaj Empty lub kość"],["Alt+P","Wyczyść parentowanie"],["F3","Szukaj polecenia"]]),
          tip("Kość kontrolna nie deformuje", "Kontrolery ustaw jako nie-deformujące. Deformacja ma zostać na kościach, które naprawdę poruszają siatkę."),
          note("Nazewnictwo to połowa sukcesu", "Kontrolery trzymaj w osobnej kolekcji i nazywaj wg funkcji: foot_ik.L, hand_ik.R, root. Wracasz do tego po tygodniu."),
          exercise("Ramię z IK", "Zbuduj ramię z 3 kości i steruj nim przez Empty.", "Target porusza końcem łańcucha", "Łokieć zgina się w jedną stronę", "Rig da się animować bez dotykania kości deformujących")
        ]),
        l("b-21","Rig postaci krok po kroku",22,80,"Pełny rig to system, nie pojedyncza kość.",[
          lead("Dobra postać ma czytelną hierarchię: root, hips, kręgosłup, głowa, kończyny i kontrolery. Reszta to konsekwencja porządku."),
          h("Kolejność pracy"),
          steps("Ustaw root w punkcie zerowym sceny.","Zbuduj łańcuch: hips → spine → chest → neck → head.","Dodaj kończyny i zaznacz, gdzie mają być stawy.","Dodaj IK w nogach i rękach oraz pole target.","Dodaj kontrolery i ukryj kości deformujące w viewporcie.","Przetestuj 3 pozy: neutralną, skrajną i dynamiczną."),
          list("Root służy do przenoszenia całej postaci.","Kości deformujące nazwij konsekwentnie, z sufiksami .L/.R.","Kontrolery mogą mieć własne kształty (Custom Shape).","Zapisz wersję riga przed eksperymentami."),
          note("Nie zaczynaj od twarzy", "Najpierw ciało i czytelny ruch. Mimika to osobny etap — blend shapes albo osobny rig twarzy."),
          quote("Rig jest dobry wtedy, gdy animator zapomina, że go używa.", "Zasada warsztatu"),
          exercise("Rig krok po kroku", "Zbuduj prostą postać humanoidalną lub robota i przygotuj ją do animacji.", "Minimum 10 kości", "IK w nogach lub rękach", "Test trzech różnych póz", "Czytelne nazwy i kolekcje")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: rigging",
      questions: [
        { q:"Co robi Parent → With Automatic Weights?", options:["Tworzy materiały", "Przypisuje siatce wagi kości", "Renderuje animację", "Ustawia kamerę"], answer:1, explain:"Blender liczy początkowe wagi wpływu kości na wierzchołki siatki." },
        { q:"Do czego służy Weight Paint?", options:["Do malowania tekstur PBR", "Do precyzyjnej kontroli wpływu kości", "Do kompozycji renderu", "Do UV unwrap"], answer:1, explain:"Weight Paint edytuje wagi przypisane do vertex groups." },
        { q:"Czym różni się IK od FK?", options:["IK dąży do celu, FK ustawia kąty w hierarchii", "IK działa tylko w Eevee", "FK jest zawsze szybsze", "Nie ma różnicy"], answer:0, explain:"IK rozwiązuje łańcuch do celu; FK obraca kości po kolei." },
        { q:"Co warto zrobić przed parentowaniem siatki?", options:["Zastosować skalę obiektu", "Usunąć wszystkie materiały", "Wyłączyć podgląd", "Dodać 10 modyfikatorów"], answer:0, explain:"Nieskierowana skala potrafi zaburzyć automatic weights." }
      ]
    }
  });
})();

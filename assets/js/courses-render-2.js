(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.FD;
  c({
    id: "swiatlo",
    title: "Światło i render",
    subtitle: "Eevee, Cycles, HDRI i kompozycja kadru.",
    level: "Średni",
    hours: 4,
    accent: "#fbbf24",
    palette: ["#fbbf24", "#f97316"],
    motif: "light",
    icon: "sun",
    description: "Światło tworzy nastrój i czytelność formy. Ustawisz klasyczny setup, poznasz Eevee/Cycles i wyrenderujesz świadomy kadr.",
    outcomes: ["Budujesz setup 3-punktowy.", "Dobierasz silnik renderu do zadania.", "Kontrolujesz ekspozycję, cień i nastrój."],
    modules: [{ title: "Kadry i silniki", lessons: [
      l("r-05","Kamera i kompozycja",12,45,"Render to decyzja kadrowa, nie tylko guzik F12.",[
        p("Zanim zapalisz światła, ustaw kadr. Kompozycja decyduje, co widz zobaczy i co poczuje."),
        list("Trójpodział i linie prowadzące pomagają, ale nie są prawem.","Długa ogniskowa spłaszcza, szeroka dramatyzuje.","Zostaw oddech wokół obiektu.","Pracuj na proporcji docelowego renderu."),
        demo("camera"),
        keys([["Numpad 0","Widok kamery"],["Ctrl+Alt+0","Kamera do widoku"],["F","Ogniskowa (w widoku kamery)"]]),
        exercise("Trzy kadry", "Wykadruj ten sam obiekt na 3 sposoby: hero, detal, szeroki kontekst.")
      ]),
      l("r-06","Światło 3-punktowe",16,60,"Klasyczny setup działa, bo jest czytelny.",[
        lead("Key light nadaje kierunek, fill łagodzi cienie, rim odcina sylwetkę od tła."),
        demo("light"),
        list("Key: najjaśniejsze, z boku.","Fill: słabsze, miękkie, nie zabija cienia.","Rim/back: podkreśla krawędź i formę.","Tło może być prawie czarne, a scena nadal będzie czytelna."),
        exercise("Setup studyjny", "Oświetl pojedynczy obiekt setupem 3-punktowym i porównaj z jednym światłem.")
      ]),
      l("r-07","Eevee vs Cycles",14,50,"Wybierz silnik pod cel, nie pod modę.",[
        p("Eevee jest szybki i świetny do lookdevu/stylizacji. Cycles daje fizyczniejsze światło i odbicia kosztem czasu."),
        list("Eevee: realtime, dobre do motion i stylu.","Cycles: path tracing, lepsze szkło/caustics/GI.","Możesz lookdev robić w Eevee, final w Cycles.","Samples, denoise i light bounces mają realny wpływ na czas."),
        warn("Nie podkręcaj samples w nieskończoność, jeśli problemem jest złe światło. Najpierw ustaw scenę."),
        keys([["F12","Render"],["Z","Shading menu"],["Shift+Z","Rendered viewport"]])
      ]),
      l("r-08","HDRI i atmosfera",14,55,"HDRI daje szybki, wiarygodny start oświetlenia.",[
        p("HDRI to mapa środowiska, która świeci na scenę. Świetna do lookdevu i realistycznych odbić."),
        steps("W Shader Editorze przełącz na World.","Dodaj Environment Texture.","Wczytaj HDRI i obracaj mapowanie.","Dodaj area light jako key, jeśli HDRI jest za płaskie."),
        tip("HDRI + key light", "Samo HDRI bywa zbyt miękkie. Dodanie jednego kierunkowego światła daje fokus."),
        exercise("Ten sam obiekt, dwa nastroje", "Wyrenderuj obiekt w ciepłym i zimnym HDRI.")
      ])
    ]}],
    quiz:{title:"Quiz: światło i render", questions:[
      {q:"Co zwykle robi key light?",options:["Tylko rozmywa tło","Nadaje główny kierunek światła i cienia","Zmienia UV","Zastępuje materiał"],answer:1,explain:"Key light jest głównym źródłem światła sceny."},
      {q:"Kiedy Eevee jest dobrym wyborem?",options:["Gdy chcesz szybki lookdev lub realtime","Gdy zawsze chcesz fizyczne caustics","Nigdy","Tylko do sculptingu"],answer:0,explain:"Eevee jest szybki i praktyczny do podglądu i stylizowanych scen."},
      {q:"Co robi HDRI w świecie sceny?",options:["Zmienia topologię","Oświetla scenę mapą środowiska","Dodaje keyframe'y","Usuwa cienie"],answer:1,explain:"Environment Texture emituje światło i odbicia na podstawie obrazu."},
      {q:"Co poprawić najpierw, gdy render wygląda płasko?",options:["Samples do 5000","Kompozycję światła i kontrast","Nazwy kolekcji","Rozdzielczość na 8K"],answer:1,explain:"Płaskość zwykle wynika ze światła, nie z liczby sampli."}
    ]}
  });

  c({
    id: "geonodes",
    title: "Geometry Nodes",
    subtitle: "Proceduralne myślenie: instancje, pola i powtarzalność.",
    level: "Zaawansowany",
    hours: 5,
    accent: "#818cf8",
    palette: ["#818cf8", "#22d3ee"],
    motif: "geo",
    icon: "grid",
    description: "Geometry Nodes pozwalają budować systemy zamiast pojedynczych obiektów. Zrozum dane, atrybuty, instancje i zamień procedury w wielokrotnego użytku assety.",
    outcomes: ["Tworzysz zaawansowane setupy Geometry Nodes.", "Kontrolujesz atrybuty i scatter przez maski.", "Budujesz proceduralne assety z parametrami."],
    modules: [{ title: "Proceduralne podstawy", lessons: [
      l("r-09","Mental model Geometry Nodes",14,55,"Myśl systemem: wejście, operacja, wynik.",[
        lead("Geometry Nodes to nie magia. To przepływ danych: geometria wchodzi, node'y ją zmieniają, geometria wychodzi."),
        demo("topology"),
        list("Group Input dostarcza geometrię.","Group Output oddaje wynik.","Node'y transformują, filtrują lub tworzą dane.","Małe zmiany parametrów dają wiele wariantów.")
      ]),
      l("r-10","Instancje na punktach",16,60,"Scatter to najszybsza droga do zrozumienia mocy node'ów.",[
        steps("Dodaj Plane i modifier Geometry Nodes.","Użyj Distribute Points on Faces.","Podłącz Instance on Points.","Wybierz instancję (np. mały kamień) i przeskaluj losowo."),
        tip("Instancje są lekkie","Instance on Points nie kopiuje ciężkiej geometrii tak jak zwykły duplikat."),
        exercise("Rozsyp kamienie", "Stwórz scatter 50-200 instancji na płaszczyźnie z losową skalą i rotacją.")
      ]),
      l("r-11","Pola, noise i kontrola",14,55,"Pole to wartość zależna od kontekstu — np. pozycja lub losowość.",[
        p("Pola pozwalają zmieniać wynik per punkt/instancja. Dzięki temu scena nie wygląda jak kopia-wklej."),
        list("Noise Texture daje organiczną zmienność.","Color Ramp kontroluje zakres.","Position/Normal mogą sterować deformacją.","Math node to klej logiki."),
        warn("Nazwy socketów i typy danych mają znaczenie. Jeśli coś nie działa, sprawdź, co łączysz.")
      ]),
      l("r-12","Proceduralny asset",16,60,"Zbuduj coś, co da się łatwo wariantować.",[
        p("Siła procedury jest w parametrach. Jeden model może mieć 20 wersji bez ręcznego modelowania."),
        exercise("Proceduralny płot lub las", "Zbuduj prosty system z parametrami: gęstość, skala, losowość.", "Minimum 3 parametry w Group Input", "Wynik da się zmienić suwakiem", "Scena jest czytelna")
      ])
    ]}, { title: "Atrybuty i produkcja", lessons: [
      l("r-17","Atrybuty, czyli dane na geometrii",16,60,"Atrybut to wartość zapisana przy wierzchołku, ścianie lub instancji.",[
        lead("Atrybuty pozwalają przenosić dane przez cały graf: od pozycji i normalnych po własne maski, kolory i skale."),
        list("Typy: float, integer, vector, color, boolean.","Domena: point, edge, face, corner, spline, instance.","Store Named Attribute zapisuje wartość pod nazwą.","Named Attribute odczytuje ją później w grafie.","Capture Attribute robi migawkę wartości w danym miejscu."),
        h("Po co nazywać dane"),
        p("Nazwa jest kontraktem. Jeśli zapiszesz atrament pod nazwą „mask”, każdy node może jej użyć bez plątaniny połączeń. To szczególnie ważne, gdy graf rośnie."),
        steps("Zbuduj prosty efekt na punktach.","Dodaj Store Named Attribute i nazwij wynik.","W innym miejscu odczytaj go przez Named Attribute.","Zmień domenę i sprawdź, jak zmienia się wynik."),
        tip("Atrybut to nie vertex group", "Vertex group to w praktyce float attribute na punktach. Możesz ją czytać i zapisywać jak każdy inny atrybut."),
        exercise("Własna maska", "Zapisz atrybut sterujący skalą instancji i odczytaj go w drugim miejscu grafu.", "Atrybut ma czytelną nazwę", "Działa na wybranej domenie", "Efekt zmienia się po edycji wartości")
      ]),
      l("r-18","Scatter z kontrolą: maski i gęstość",18,65,"Losowość bez kontroli to chaos. Kontrola bez losowości to nuda.",[
        lead("Dobry scatter nie rozsypuje wszystkiego wszędzie. Używa maski gęstości, kierunku i wariantów instancji, żeby scena wyglądała celowo."),
        list("Density w Distribute Points on Faces przyjmuje pole.","Vertex group lub atrybut mogą wyciszyć wybrane obszary.","Align Euler to Vector ustawia instancje zgodnie z normalną.","Collection Info + Instance Index pozwala mieszać kilka wariantów.","Random Value dodaje zmienność skali i rotacji."),
        steps("Rozsyp punkty na płaszczyźnie.","Podłącz maskę gęstości (np. atrament) do Density.","Ustaw rotację instancji względem normalnej.","Wczytaj kolekcję kilku obiektów i losuj wariant.","Sprawdź gęstość w widoku i na renderze."),
        warn("Uważaj na nakładanie się instancji", "Zbyt wysoka gęstość i duża skala powodują przenikanie. Lepiej mniej, ale czytelniej — albo dodaj losowe przesunięcie i skalę."),
        tip("Maska z malowania", "Pomaluj vertex group na siatce i użyj jej jako maski. To najszybszy sposób, żeby „posadzić” roślinność tylko tam, gdzie chcesz."),
        exercise("Las z maską", "Zrób scatter z trzema wariantami obiektów i maską gęstości.", "Minimum 3 warianty instancji", "Maska wycisza część obszaru", "Instancje alignują się do normalnej", "Gęstość jest sterowalna")
      ]),
      l("r-19","Procedura jako asset",18,70,"Zbuduj raz, używaj w każdym projekcie.",[
        lead("Największa siła Geometry Nodes to powtarzalność. Dobrze zrobiona grupa node'ów staje się narzędziem, nie jednorazowym setupem."),
        list("Group Input wystawia parametry bez wchodzenia w graf.","Node group można oznaczyć jako Asset i wrzucić do biblioteki.","Realize Instances zamienia instancje w prawdziwą geometrię — używaj świadomie.","Widok uproszczony i ograniczenie podglądu ratują wydajność.","Wersjonuj assety tak jak kod."),
        steps("Zaznacz działający fragment grafu i zrób z niego grupę (Ctrl+G).","Wejdź do grupy (Tab) i uporządkuj wejścia.","Wystaw najważniejsze parametry w Group Input.","Oznacz grupę jako Asset i dodaj do biblioteki.","Przetestuj asset w nowym pliku."),
        keys([["Ctrl+G","Grupuj zaznaczone node'y"],["Tab","Wejdź/wyjdź z grupy"],["F3","Szukaj polecenia"],["Ctrl+Shift+S","Zapisz jako"]]),
        note("Asset to nie kopia", "Gdy edytujesz asset, zmiana może wpłynąć na wszystkie pliki, które go używają. Dlatego wersjonowanie i czytelne nazwy mają znaczenie."),
        exercise("Własny asset", "Zamień swój scatter w grupę z parametrami i zapisz jako asset.", "Minimum 3 parametry w Group Input", "Grupa ma opis i nazwę", "Asset działa w nowym pliku")
      ])
    ]}],
    quiz:{title:"Quiz: Geometry Nodes", questions:[
      {q:"Co jest główną ideą Geometry Nodes?",options:["Malowanie tekstur","Proceduralny przepływ danych geometrii","Nagrywanie dźwięku","Tylko animacja postaci"],answer:1,explain:"Node'y przetwarzają geometrię krok po kroku."},
      {q:"Po co używać instancji?",options:["Są cięższe","Pozwalają wydajnie powielać obiekty","Usuwają materiały","Zastępują kamerę"],answer:1,explain:"Instancje są wydajne i łatwe do kontrolowania."},
      {q:"Co daje Noise w setupie proceduralnym?",options:["Stałą wartość","Naturalną zmienność","Zapis pliku","UV unwrap"],answer:1,explain:"Noise wprowadza kontrolowaną losowość/zmienność."},
      {q:"Co warto wystawić do Group Input?",options:["Parametry, które chcesz sterować szybko","Wszystkie błędy","Tylko nazwę pliku","Nic"],answer:0,explain:"Group Input daje wygodne sterowanie setupem."},
      {q:"Czym jest atrybut w Geometry Nodes?",options:["Dane zapisane na geometrii pod nazwą","Rodzaj kamery","Materiał PBR","Modyfikator renderu"],answer:0,explain:"Atrybut przechowuje wartości powiązane z elementami geometrii."},
      {q:"Po co używać Realize Instances?",options:["Żeby zamienić instancje w realną geometrię","Żeby przyspieszyć każdy render","Żeby usunąć atrybuty","Żeby zmienić silnik renderu"],answer:0,explain:"Realize Instances materializuje instancje, co bywa potrzebne np. do dalszej edycji."}
    ]}
  });

  c({
    id: "projekt",
    title: "Projekt: scena produktowa",
    subtitle: "Od briefu do finalnego renderu.",
    level: "Zaawansowany",
    hours: 4,
    accent: "#fb7185",
    palette: ["#fb7185", "#f59e0b"],
    motif: "pro",
    icon: "trophy",
    description: "Składasz wszystko w jeden projekt: model, materiał, światło, kamera i render. Celem jest gotowy kadr, nie kolekcja node'ów.",
    outcomes: ["Planujesz scenę od referencji do renderu.", "Łączysz modelowanie, shading i oświetlenie.", "Oddajesz spójny finalny obraz."],
    modules: [{ title: "Finalny workflow", lessons: [
      l("r-13","Brief i referencje",12,45,"Dobry render zaczyna się przed Blenderem.",[
        p("Zbierz referencje: forma, materiał, światło, nastrój. Jedna dobra plansza oszczędza godziny błądzenia."),
        list("Określ produkt/temat sceny.","Wybierz 3-5 referencji.","Zdecyduj nastrój i proporcję kadru.","Ustal, co jest bohaterem kadru."),
        exercise("Mini brief", "Napisz 5 zdań briefu i wybierz paletę 3 kolorów dla sceny.")
      ]),
      l("r-14","Model i materiał",18,65,"Zbuduj bohatera sceny i nadaj mu wiarygodną powierzchnię.",[
        steps("Zrób blokout.","Dopracuj model średnim detalem.","Nadaj materiał PBR.","Sprawdź model w świetle studyjnym."),
        demo("material"),
        warn("Nie uciekaj w mikrodetal, jeśli kadr jest szeroki. Detal musi być adekwatny do planu.")
      ]),
      l("r-15","Oświetlenie i kompozycja",16,60,"Wydobądź formę i stwórz fokus.",[
        p("Ustaw key light, fill i rim. Potem dopracuj tło i odbicia tak, żeby produkt był bohaterem."),
        demo("light"),
        list("Sprawdź sylwetkę.","Kontroluj najjaśniejszy punkt kadru.","Dodaj cień kontaktowy.","Zrób testowe rendery 540p przed finalem.")
      ]),
      l("r-16","Render i final",14,55,"Domknięcie projektu to też umiejętność.",[
        steps("Ustaw rozdzielczość i format.","Wybierz Eevee lub Cycles.","Włącz denoise i sensowny sampling.","Zapisz wersję finalną i porównaj z referencją."),
        keys([["F12","Render"],["Ctrl+F12","Render animacji"],["F3","Save Image"]]),
        exercise("Finalny kadr", "Oddaj jeden render bohatera sceny. Oceń: forma, materiał, światło, kompozycja.")
      ])
    ]}],
    quiz:{title:"Quiz: projekt końcowy", questions:[
      {q:"Co warto zrobić przed modelowaniem sceny?",options:["Losowo dodać światła","Zebrać referencje i ustalić brief","Renderować 8K","Aplikować wszystkie modyfikatory"],answer:1,explain:"Referencje i brief nadają kierunek pracy."},
      {q:"Dlaczego testowe rendery są ważne?",options:["Żeby zużyć dysk","Żeby szybko sprawdzić światło i kompozycję","Bo final nie działa","Żeby usunąć UV"],answer:1,explain:"Małe testy oszczędzają czas przed finalnym renderem."},
      {q:"Co jest bohaterem sceny produktowej?",options:["Przypadkowy obiekt","Produkt/obiekt główny","Tylko tło","Liczba sampli"],answer:1,explain:"Światło i kompozycja powinny wspierać główny obiekt."},
      {q:"Kiedy warto przestać dodawać detal?",options:["Nigdy","Gdy detal nie jest widoczny lub nie wspiera kadru","Gdy plik ma mniej niż 1 MB","Po pierwszym keyframie"],answer:1,explain:"Detal musi być adekwatny do kadru i celu."}
    ]}
  });
})();

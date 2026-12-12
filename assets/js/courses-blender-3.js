(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.FD;
  c({
    id: "animacja",
    title: "Animacja i ruch",
    subtitle: "Keyframe, timing i kamera — ruch, który ma sens.",
    level: "Średni",
    hours: 3.5,
    accent: "#a78bfa",
    palette: ["#a78bfa", "#f59e4a"],
    motif: "motion",
    icon: "play",
    description: "Animacja to nie tylko klatki kluczowe. To timing, rytm i decyzje kamery. Nauczysz się poruszać obiektami, kamerą i prostym rigem.",
    outcomes: ["Ustawiasz keyframe'y i kontrolujesz timing.", "Rozumiesz krzywe animacji.", "Animujesz kamerę i prosty obiekt z charakterem."],
    modules: [
      { title: "Podstawy ruchu", lessons: [
        l("b-14","Keyframe i timeline",12,45,"Ruch zaczyna się od prostego: co, kiedy i gdzie.",[
          p("Keyframe zapisuje wartość w czasie. Dwa keyframe'y tworzą zmianę, a timing nadaje jej sens."),
          keys([["I","Wstaw keyframe"],["Space","Odtwórz"],["←/→","Klatka"],["Shift+←/→","Początek/koniec"]]),
          steps("Ustaw obiekt w pozycji startowej.","Wstaw keyframe Location.","Przejdź do innej klatki, przesuń obiekt.","Wstaw kolejny keyframe i odtwórz."),
          tip("Najpierw blocking","Ustaw najważniejsze pozy, potem dopiero wygładzaj ruch."),
          exercise("Odbicie piłki", "Zanimujesz prostą piłkę odbijającą się 3 razy.", "Widoczna zmiana tempa", "Kontakt z podłogą", "Koniec spokojniejszy niż start")
        ]),
        l("b-15","Graph Editor i timing",16,55,"Krzywe mówią prawdę o ruchu.",[
          p("Timeline pokazuje kiedy. Graph Editor pokazuje jak. To tam ruch przestaje być drewniany."),
          list("Ease-in/out daje naturalne przyspieszenia.","Liniowa krzywa wygląda mechanicznie.","Przesada bywa czytelniejsza niż realizm.","Mniej keyframe'ów, lepsze decyzje."),
          warn("Nie poprawiaj każdego keyframe'a osobno bez patrzenia na całość. Najpierw rytm, potem detal."),
          exercise("Dociążenie ruchu", "Popraw animację piłki w Graph Editor, żeby miała ciężar.")
        ]),
        l("b-16","Kamera i kompozycja ruchu",14,50,"Kamera też jest aktorem.",[
          p("Dobra animacja kamery prowadzi oko, a nie walczy z nim."),
          list("Używaj dłuższych ogniskowych do spokoju, krótszych do dramatyzmu.","Ruch kamery powinien mieć powód.","Unikaj chaosu: pan, zoom i obrót naraz to proszenie się o mdłości.","Zostaw widzowi czas na odczytanie kadru."),
          keys([["Ctrl+Alt+0","Ustaw kamerę do widoku"],["G Z Z","Dolly kamery"],["Numpad 0","Widok kamery"]]),
          exercise("Prosty dolly", "Zrób 3-sekundowy najazd kamery na obiekt i ustaw lekki ease-in/out.")
        ]),
        l("b-17","Rigowanie w pigułce",16,60,"Nawet prosty rig daje ogromną kontrolę.",[
          p("Rig to szkielet sterowania. Nie musisz budować skomplikowanego człowieka, żeby zrozumieć zasadę."),
          steps("Dodaj armature (Shift+A → Armature).","W Edit Mode ustaw kości wzdłuż obiektu.","Zrób Parent → With Automatic Weights.","Przełącz na Pose Mode i testuj ruch."),
          note("Mały rig, duża lekcja", "Zacznij od machającego ogona, lampy albo prostego robota. To uczy więcej niż skomplikowany rig pobrany z internetu."),
          exercise("Kiwnięcie", "Zrób prosty rig z 3 kości i zanimuj kiwnięcie obiektu.")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: animacja",
      questions: [
        { q:"Co zapisuje keyframe?", options:["Tylko kolor", "Wartość parametru w czasie", "Rozdzielczość renderu", "Nazwę obiektu"], answer:1, explain:"Keyframe przechowuje wartość (np. pozycję) dla konkretnej klatki." },
        { q:"Do czego służy Graph Editor?", options:["Do modelowania", "Do edycji krzywych i timingu animacji", "Do UV", "Do malowania tekstur"], answer:1, explain:"Graph Editor pokazuje przebieg wartości w czasie." },
        { q:"Co zwykle robi się najpierw w animacji?", options:["Detal twarzy", "Blocking kluczowych póz", "Render końcowy", "Symulacja włosów"], answer:1, explain:"Blocking ustala najważniejsze pozycje i rytm." },
        { q:"Dlaczego ruch liniowy często wygląda sztucznie?", options:["Bo jest za szybki", "Bo brakuje naturalnego przyspieszenia i zwolnienia", "Bo wymaga GPU", "Bo działa tylko w Eevee"], answer:1, explain:"Naturalny ruch zwykle ma ease-in i ease-out." }
      ]
    }
  });
})();

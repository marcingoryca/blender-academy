(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.FD;
  c({
    id: "materialy",
    title: "Materiały i tekstury PBR",
    subtitle: "Surface, roughness, normal — materiały, które reagują na światło.",
    level: "Podstawy+",
    hours: 3.5,
    accent: "#22d3ee",
    palette: ["#22d3ee", "#6366f1"],
    motif: "color",
    icon: "palette",
    description: "Naucz się budować materiały PBR: od base color i roughness, przez normal mapy, po spójny lookdev obiektów.",
    outcomes: ["Rozumiesz podstawowe mapy PBR.", "Budujesz materiały w Shader Editorze.", "Unikasz plastiku i przesadzonych efektów."],
    modules: [
      { title: "PBR w praktyce", lessons: [
        l("r-01","Shader Editor i Principled BSDF",14,50,"Jeden node robi dużo — jeśli rozumiesz, co steruje.",[
          lead("Principled BSDF to serce większości materiałów. Nie musisz budować sieci z 50 node'ów, żeby zrobić dobry metal czy plastik."),
          h("Najważniejsze wejścia"),
          list("Base Color — kolor/albedo.","Roughness — jak rozmyte są odbicia.","Metallic — metal czy dielektryk.","Normal — mikrodetal powierzchni."),
          demo("material"),
          tip("Roughness robi robotę","Najwięcej realizmu siedzi w roughness. Perfekcyjnie gładka powierzchnia rzadko wygląda prawdziwie."),
          keys([["Shift+A","Dodaj node"],["Ctrl+Shift+LPM","Podgląd node"],["Ctrl+T","Setup tekstur (Node Wrangler)"]])
        ]),
        l("r-02","Tekstury i UV",16,55,"Tekstura bez sensownego UV to proszenie się o rozciągnięcia.",[
          p("UV to rozłożenie 3D na 2D. Dzięki temu tekstura wie, gdzie się położyć."),
          steps("Zaznacz szwy (Ctrl+E → Mark Seam).","Użyj U → Unwrap.","Sprawdź rozciągnięcia checkerem.","Podłącz tekstury: color, roughness, normal."),
          warn("Nie podłączaj normal mapy bezpośrednio do Normal. Użyj node'a Normal Map."),
          exercise("PBR na kostce", "Nadaj kostce materiał drewna lub metalu z 3 mapami.")
        ]),
        l("r-03","Lookdev i spójność",14,50,"Materiały nie żyją w próżni — ocenia się je w świetle.",[
          p("Dobry lookdev to test materiału w różnych warunkach. Ten sam shader może wyglądać świetnie w jednym HDRI i fatalnie w innym."),
          list("Sprawdzaj materiał w jasnym i ciemnym świetle.","Porównuj skale detalu między obiektami.","Trzymaj spójny poziom brudu/zużycia.","Unikaj skrajnych wartości bez powodu."),
          demo("light"),
          exercise("Trzy materiały", "Zrób plastik, metal i tkaninę. Każdy ma inną roughness i charakter odbicia.")
        ]),
        l("r-04","Niedestrukcyjne nakładanie detalu",14,50,"Mieszaj shadery i maski zamiast niszczyć bazę.",[
          p("Naklejki, kurz, rdza i krawędzie zużycia najlepiej budować przez maski i mix node'y."),
          list("Mix Shader/Color Mix do łączenia warstw.","Noise i Ambient Occlusion jako maski.","Color Ramp do kontroli kontrastu maski.","Zostaw bazowy materiał czytelny."),
          note("Mniej znaczy więcej", "Brud i zużycie mają opowiadać historię. Losowe plamy wszędzie wyglądają jak błąd, nie realizm.")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: materiały PBR",
      questions: [
        { q:"Co kontroluje Roughness?", options:["Kolor bazowy", "Rozmycie/ostrość odbić", "Wysokość modelu", "Głośność sceny"], answer:1, explain:"Roughness określa, jak gładka lub chropowata jest powierzchnia dla odbić." },
        { q:"Jak podłączyć normal mapę?", options:["Bezpośrednio do Base Color", "Przez node Normal Map do wejścia Normal", "Do Roughness", "Nie da się"], answer:1, explain:"Normal mapę trzeba zinterpretować przez node Normal Map." },
        { q:"Dlaczego materiał warto testować w różnym świetle?", options:["Bo HDRI zmienia geometrię", "Bo materiał wygląda inaczej zależnie od warunków", "Bo inaczej nie zapisze pliku", "Bo to wymagane przez Cycles"], answer:1, explain:"Lookdev w jednym świetle może ukryć problemy materiału." },
        { q:"Co zwykle najbardziej poprawia realizm prostego materiału?", options:["Losowy kolor", "Przemyślana roughness", "Więcej subdiv", "Wyższy sample count"], answer:1, explain:"Roughness mocno wpływa na wiarygodność powierzchni." }
      ]
    }
  });
})();

/* FORMA — English: courses-render.js */
window.WIZJA_LANG = "en";
(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.FD;
  c({
    id: "materialy",
    title: "PBR materials and textures",
    subtitle: "Surface, roughness, normal — materials that respond to light.",
    level: "Basics+",
    hours: 3.5,
    accent: "#22d3ee",
    palette: ["#22d3ee", "#6366f1"],
    motif: "color",
    icon: "palette",
    description: "Learn to build PBR materials: from base color and roughness, through normal maps, to consistent object lookdev.",
    outcomes: ["You understand basic PBR maps.", "You build materials in the Shader Editor.", "You avoid plastic looks and exaggerated effects."],
    modules: [
      { title: "PBR in practice", lessons: [
        l("r-01", "Shader Editor and Principled BSDF", 14, 50, "One node does a lot — if you understand what drives it.", [
          lead("Principled BSDF is the heart of most materials. You do not need a web of 50 nodes to make a good metal or plastic."),
          h("The most important inputs"),
          list("Base Color — the color/albedo.", "Roughness — how blurred the reflections are.", "Metallic — metal or dielectric.", "Normal — micro-detail of the surface."),
          demo("material"),
          tip("Roughness does the work", "Most realism lives in roughness. A perfectly smooth surface rarely looks real."),
          keys([["Shift+A", "Add a node"], ["Ctrl+Shift+LMB", "Preview node"], ["Ctrl+T", "Texture setup (Node Wrangler)"]])
        ]),
        l("r-02", "Textures and UVs", 16, 55, "A texture without sensible UVs is asking for stretching.", [
          p("UV maps 3D onto 2D. That is how the texture knows where to sit."),
          steps("Mark seams (Ctrl+E → Mark Seam).", "Use U → Unwrap.", "Check stretching with a checker map.", "Hook up the textures: color, roughness, normal."),
          warn("Do not plug a normal map straight into Normal. Use a Normal Map node."),
          exercise("PBR on a cube", "Give the cube a wood or metal material with 3 maps.")
        ]),
        l("r-03", "Lookdev and consistency", 14, 50, "Materials do not live in a vacuum — they are judged in light.", [
          p("Good lookdev means testing a material under different conditions. The same shader can look great in one HDRI and terrible in another."),
          list("Check the material in bright and dark light.", "Compare detail scale between objects.", "Keep dirt/wear at a consistent level.", "Avoid extreme values without a reason."),
          demo("light"),
          exercise("Three materials", "Make plastic, metal and fabric. Each has a different roughness and reflection character.")
        ]),
        l("r-04", "Non-destructive layering of detail", 14, 50, "Mix shaders and masks instead of destroying the base.", [
          p("Stickers, dust, rust and worn edges are best built with masks and mix nodes."),
          list("Mix Shader/Color Mix to combine layers.", "Noise and Ambient Occlusion as masks.", "Color Ramp to control mask contrast.", "Keep the base material readable."),
          note("Less is more", "Dirt and wear should tell a story. Random stains everywhere look like a mistake, not realism.")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: PBR materials",
      questions: [
        { q: "What does Roughness control?", options: ["Base color", "The blur/sharpness of reflections", "Model height", "Scene volume"], answer: 1, explain: "Roughness determines how smooth or rough the surface is for reflections." },
        { q: "How do you hook up a normal map?", options: ["Directly to Base Color", "Through a Normal Map node into Normal", "To Roughness", "It cannot be done"], answer: 1, explain: "A normal map must be interpreted by a Normal Map node." },
        { q: "Why test a material in different lighting?", options: ["Because HDRI changes geometry", "Because a material looks different depending on conditions", "Because otherwise the file will not save", "Because Cycles requires it"], answer: 1, explain: "Lookdev in a single light can hide material problems." },
        { q: "What usually improves the realism of a simple material most?", options: ["A random color", "Thoughtful roughness", "More subdiv", "A higher sample count"], answer: 1, explain: "Roughness strongly affects how believable a surface looks." }
      ]
    }
  });
})();

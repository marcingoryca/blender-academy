/* FORMA — English: courses-blender-2.js */
window.WIZJA_LANG = "en";
(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.FD;

  c({
    id: "modelowanie",
    title: "Hard-surface modeling",
    subtitle: "Clean topology and deliberate forms — from blockout to detail.",
    level: "Basics+",
    hours: 4,
    accent: "#60a5fa",
    palette: ["#60a5fa", "#34d399"],
    motif: "mask",
    icon: "penTool",
    description: "Learn to build hard surfaces: from primitives and blockout, through bevel and subdiv, to details that hold up in a close-up.",
    outcomes: ["You build forms from simple solids.", "You control topology for subdivision surface.", "You use modifiers without destroying the model."],
    modules: [
      { title: "Blockout and form", lessons: [
        l("b-06", "Blockout and proportions", 14, 50, "A good model starts with big masses, not with screws.", [
          lead("Blockout is a decision about proportions. If the mass is wrong, detail will not save it."),
          h("Think like a sculptor with boxes"),
          list("Start with primitives.", "Check the silhouette and proportions.", "Add details only once the big forms work.", "Work at real-world scale."),
          keys([["Shift+A", "Add an object"], ["Ctrl+1/2/3", "Subdivision level"], ["X", "Delete"], ["I", "Inset"]]),
          exercise("Block out an object", "Pick a simple object (e.g. a flashlight) and build it from 5–8 solids.", "Big forms only", "Named objects", "Silhouette checked from 3 sides")
        ]),
        l("b-07", "Bevel, extrude and edge control", 16, 55, "Hard surfaces live on the quality of their edges.", [
          p("Extrude adds volume, inset builds frames, bevel catches light. These three moves do most of hard-surface work."),
          steps("Select a face and press E to extrude it.", "Use I to create an inner frame.", "Add a bevel (Ctrl+B) on sharp edges.", "Check the shading in MatCap/Studio."),
          tip("Bevel with a modifier", "A Bevel modifier with an angle limit gives a cleaner workflow than chamfering everything by hand."),
          warn("An overly wide bevel on poor topology creates pinching. Fix the mesh first, then the width."),
          keys([["E", "Extrude"], ["I", "Inset"], ["Ctrl+B", "Bevel"], ["M", "Merge"]])
        ]),
        l("b-08", "Subdivision without pain", 18, 60, "Subdivision Surface demands discipline but gives a beautiful form.", [
          p("Subdiv multiplies geometry and smooths the surface. It works great when loops support the edges."),
          list("Use quads where the form bends.", "Supporting loops control edge hardness.", "Shade Auto Smooth + Weighted Normal often fixes shading.", "Do not apply subdiv until you have to."),
          demo("topology"),
          note("When not to use subdiv", "Simple solids, low poly and some game-ready assets are better left without subdiv. Match the tool to the goal."),
          exercise("Controlled corner", "Model a panel with one sharp and one soft corner using the same subdiv.")
        ]),
        l("b-09", "Booleans and mesh cleanup", 16, 55, "Boolean is a shortcut, not an excuse to skip topology.", [
          p("Boolean cuts are fast, but they leave difficult topology. Use them deliberately."),
          list("Keep the Boolean modifier live during concepting.", "Use simpler cutter objects.", "After applying, clean up loops and shading.", "If the model will be subdivided, plan topology around the cut."),
          warn("Do not boolean a mess. The more bad cuts, the harder the rescue."),
          exercise("Panel with holes", "Make a housing with three holes: round, rectangular and irregular.", "Readable shading", "No broken normals", "Cutters named in a separate collection")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: hard-surface modeling",
      questions: [
        { q: "What does blockout give you?", options: ["Final details", "Checking proportions and silhouette", "Finished UVs", "A PBR material"], answer: 1, explain: "Blockout sets the big forms and proportions before detail." },
        { q: "Which shortcut extrudes?", options: ["E", "G", "R", "S"], answer: 0, explain: "E (Extrude) pushes the selected geometry out." },
        { q: "What are supporting loops for under subdiv?", options: ["Changing color", "Controlling edge hardness", "Rendering", "Bone animation"], answer: 1, explain: "Extra loops near edges keep their shape after smoothing." },
        { q: "How do you use bevel more safely in hard-surface?", options: ["Always by hand on random edges", "As a modifier with an angle limit when possible", "Never", "Only after rendering"], answer: 1, explain: "A Bevel modifier is flexible and easier to adjust." }
      ]
    }
  });

  c({
    id: "sculpting",
    title: "Organic sculpting",
    subtitle: "Form, planes and detail — from clay to character.",
    level: "Intermediate",
    hours: 4.5,
    accent: "#34d399",
    palette: ["#34d399", "#a78bfa"],
    motif: "brush",
    icon: "brush",
    description: "Sculpting is working like clay. You will build the primary form, learn planes and add detail without turning the model into a sack of potatoes.",
    outcomes: ["You understand the stages of sculpting: primary/secondary/tertiary.", "You use basic brushes deliberately.", "You control mesh density and symmetry."],
    modules: [
      { title: "Organic form", lessons: [
        l("b-10", "Brushes and remesh", 14, 55, "Sculpting starts with mass, not with skin pores.", [
          p("In sculpting you capture volume first. Detail without form looks cheap."),
          list("Clay Strips builds planes.", "Grab moves big masses.", "Smooth calms transitions.", "Remesh gives a fresh, even mesh to sculpt on."),
          demo("topology"),
          keys([["F", "Brush size"], ["Shift", "Smooth"], ["Ctrl", "Invert brush direction"], ["R", "Voxel remesh"]]),
          tip("Low to high", "Rotate the model often and leave detail for the end. Zooming in tempts, but kills proportions."),
          exercise("Head mass", "Build a simplified head from three spheres.", "Big forms only", "Visible jaw and cranium", "No skin detail")
        ]),
        l("b-11", "Planes and anatomy", 16, 60, "A readable form is a play of planes, not a smooth blob.", [
          p("Planes help the eye understand volume. Even a stylized sculpture needs structure."),
          steps("Lock the main directions of the form.", "Use Flatten/Trim to simplify planes.", "Strengthen the light breaks.", "Only then smooth selected areas."),
          warn("Smooth on everything kills the form. Use it like an eraser — spot by spot."),
          exercise("Stone form", "Sculpt a stone or a simple stylized head with clear planes.")
        ]),
        l("b-12", "Dyntopo vs multires", 14, 50, "Different sculpting stages need different mesh density.", [
          list("Dyntopo adds geometry locally — great for concepting.", "Remesh gives an even mesh.", "Multires lets you sculpt details on a model with the base preserved.", "Retopology is needed when the model will be animated or optimized."),
          note("Not everything has to be one workflow", "You can concept in dyntopo and prepare the final asset through retopo and multires."),
          keys([["Ctrl+2", "Subdiv level (multires)"], ["Shift+R", "Preview remesh"], ["Ctrl+R", "Remesh"]])
        ]),
        l("b-13", "Detail and presentation", 14, 55, "Detail only makes sense when it supports the form.", [
          p("Pores, scratches and folds come last. First check the silhouette, proportions and light."),
          list("Add detail in layers.", "Switch matcaps and studio light.", "Take breaks — fresh eyes see proportion errors.", "Save iterations."),
          exercise("Detail study", "Add secondary details to an earlier sculpt while keeping readable primary forms.")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: sculpting",
      questions: [
        { q: "What matters most at the start of a sculpt?", options: ["Skin pores", "Big forms and proportions", "A 4K texture", "An HDRI"], answer: 1, explain: "Primary forms carry the whole sculpture." },
        { q: "What is remesh for?", options: ["Rendering", "Creating an even mesh", "UVs", "Animation"], answer: 1, explain: "Remesh rebuilds the mesh to an even voxel density." },
        { q: "Why is too much smoothing a problem?", options: ["It raises FPS", "It kills planes and form", "It changes units", "It removes the material"], answer: 1, explain: "Too much smoothing blurs the structure of the form." },
        { q: "When should detail wait for later?", options: ["Always", "Never", "When the primary form is not ready yet", "Only in Cycles renders"], answer: 2, explain: "Detail on a bad base locks in mistakes." }
      ]
    }
  });
})();

/* FORMA — English: courses-render-3.js */
window.WIZJA_LANG = "en";
(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.FD;
  c({
    id: "kompozycja",
    title: "Composition and post-production",
    subtitle: "Render passes, the Compositor and color — from raw render to finished frame.",
    level: "Advanced",
    hours: 3.5,
    accent: "#38bdf8",
    palette: ["#38bdf8", "#a78bfa"],
    motif: "comp",
    icon: "image",
    description: "Learn to finish an image in Blender: use passes deliberately, build a Compositor graph, manage color and choose output formats.",
    outcomes: ["You understand render passes and what they are for.", "You build a simple Compositor graph.", "You control color, exposure and the final format."],
    modules: [
      { title: "From render to image", lessons: [
        l("r-20", "Render passes demystified", 14, 55, "One render is not all the data you get.", [
          lead("Render passes split the image into components: color, shadow, reflections, AO, depth. That lets you improve the image without re-rendering the scene."),
          list("Combined is the finished image.", "AO and Shadow help refine contact and weight.", "Cryptomatte lets you mask objects without manual outlining.", "Denoising Data is sometimes needed when you denoise in the Compositor."),
          h("Where to enable them"),
          steps("Open View Layer Properties.", "Expand Passes.", "Enable the passes you need, e.g. AO, Shadow, Cryptomatte.", "Render the scene and check that they appear in Render Layers."),
          warn("Do not enable everything “just in case”. Every pass costs memory and time. Pick the ones you will actually use."),
          exercise("Three passes", "Render the scene with Combined, AO and Shadow. Compare what each one adds.")
        ]),
        l("r-21", "Compositor: your first graph", 16, 60, "The Compositor is where the render becomes an image.", [
          lead("In the Compositor you combine passes and add effects. It is not a replacement for good lighting — it is the final polish."),
          steps("Open the Compositing workspace.", "Enable Use Nodes.", "Connect Render Layers to Composite.", "Add Glare and set the type to Bloom or Fog Glow.", "Add Color Balance and refine shadow/light.", "Compare the result with the render without the Compositor."),
          list("Glare adds controlled bloom — in moderation.", "Color Balance adjusts temperature and contrast.", "Lens Distortion simulates a lens, but it is easy to overdo.", "A Viewer node helps preview intermediate stages."),
          tip("The effect should be invisible", "The best post-production does not shout “filter”. If glow and vignette are obvious at first glance, they are probably too strong."),
          exercise("Compositor in practice", "Build the graph: Render Layers → Glare → Color Balance → Composite.", "The glow is subtle", "Shadows stay readable", "Before/after comparison")
        ]),
        l("r-22", "Color, exposure and AgX", 14, 55, "Color is a decision, not a random slider.", [
          lead("Color management decides how bright values roll off to white and dark ones to black. AgX, Filmic and Standard are different philosophies of the image."),
          list("AgX controls bright highlights well and looks natural.", "Filmic is an older, still common standard.", "Standard gives raw, contrasty colors — easy to clip highlights.", "Exposure and Look let you change the mood quickly."),
          steps("Set View Transform to AgX.", "Tune Exposure for the target frame.", "Pick a Look, e.g. gentle contrast.", "Check that blacks are not crushed and whites are not blown out.", "Save the settings for the whole series."),
          warn("Do not judge color on a bad monitor", "If you can, work on a calibrated screen. Otherwise a “neutral” frame can be far off."),
          exercise("Three color variants", "Render the same frame in AgX, Standard and with a different Look. Point out which best supports the mood.")
        ]),
        l("r-23", "Final polish and presentation", 16, 60, "The last 10% of work decides how the image is received.", [
          lead("The final is not just a higher resolution. It is a consistent frame, a sensible format and a version you can show."),
          list("PNG 8/16-bit for presentation, OpenEXR when you need the data.", "Set the frame aspect ratio before the final render.", "Gentle grain and vignette help, but cannot save bad lighting.", "Save a working version and a final one — comparison teaches the most."),
          steps("Set the target resolution and aspect ratio.", "Enable denoise and check that it does not eat detail.", "Add subtle polish in the Compositor.", "Render the final and look at it at 100%.", "Save the file with a readable version name."),
          keys([["F12", "Render"], ["Ctrl+F12", "Render animation"], ["F3", "Save Image"], ["Shift+Alt+S", "Save as"]]),
          note("Consistency wins", "A series of three frames in consistent light and color looks better than one impressive render without context."),
          exercise("Finished frame", "Deliver the final render with notes: goal, format, passes used and color decisions.", "One final file", "List of passes used", "A short description of decisions")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: composition and post-production",
      questions: [
        { q: "Why do you enable render passes?", options: ["To make the render slower", "To have separate data for image adjustments", "To change topology", "To remove the camera"], answer: 1, explain: "Passes split the image into components that can be adjusted separately." },
        { q: "What does the Glare node do in the Compositor?", options: ["Adds glow/bloom", "Models the mesh", "Creates a rig", "Writes a script"], answer: 0, explain: "Glare adds a light effect, e.g. Bloom or Fog Glow." },
        { q: "Which View Transform usually handles bright highlights best?", options: ["Standard", "AgX", "Raw", "None"], answer: 1, explain: "AgX compresses very bright values better." },
        { q: "When does OpenEXR have an advantage over PNG?", options: ["When you need more data and tonal range", "Always, because it is smaller", "Only for modeling", "Never"], answer: 0, explain: "EXR stores more data, which is useful in post-production." }
      ]
    }
  });
})();

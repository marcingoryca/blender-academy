/* FORMA — English: courses-blender.js */
window.WIZJA_LANG = "en";
(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.FD;

  c({
    id: "fundamenty",
    title: "Blender foundations",
    subtitle: "Interface, navigation and your first scenes — with no guesswork.",
    level: "Basics",
    hours: 2.5,
    accent: "#f59e4a",
    palette: ["#f59e4a", "#3b82f6"],
    motif: "ui",
    icon: "compass",
    description: "Before you start modeling, you need to feel at home in 3D. This course teaches navigation, shortcuts, working modes and an indestructible workflow from the very first file.",
    outcomes: [
      "You move around the viewport freely and arrange your workspace.",
      "You understand objects, data, modifiers and collections.",
      "You build simple scenes while keeping scale and order."
    ],
    modules: [
      {
        title: "Starting out in 3D",
        lessons: [
          l("b-01", "An interface that makes sense", 10, 35,
            "Blender only looks dense until you understand the logic of areas, modes and context.",
            [
              lead("The most common beginner mistake is fighting the interface instead of the form. A well-arranged workspace gives you calm and speed."),
              h("Four things you need to know"),
              list(
                "The 3D Viewport is your scene — you look, select and work there.",
                "The Outliner is the project hierarchy: objects, collections, visibility.",
                "Properties is the decision panel: render, world, material, modifiers, data.",
                "The Timeline/Dope Sheet appears when you start thinking in motion."
              ),
              keys([["Numpad .", "Frame the selection"], ["T / N", "Show/hide side panels"], ["Ctrl + Space", "Maximize area"], ["F3", "Search for a command"]]),
              tip("Save your own workspace", "Arrange the windows for your task and save a variant. A separate layout for modeling, shading and animation saves a lot of clicks."),
              exercise("Set up a 3D workshop", "Get Blender ready for everyday work.", "Set units to meters", "Turn on Cavity and scene statistics", "Save the workspace as “Modeling”")
            ]
          ),
          l("b-02", "Navigation and orientation in the scene", 12, 40,
            "If you cannot look at the scene properly, you model blind.",
            [
              p("Navigating in 3D is the equivalent of zoom and pan in 2D apps. It has to become a reflex."),
              h("The view camera is not the render camera"),
              p("You orbit the viewport to understand the form. The render camera is a separate object that decides what the viewer sees. Separate these two ideas right away."),
              keys([["MMB", "Orbit the view"], ["Shift + MMB", "Pan the view"], ["Scroll", "Zoom in/out"], ["1/3/7", "Front/Right/Top view"]]),
              demo("camera"),
              warn("Do not model from a single angle. Every few moves, orbit the scene — proportion errors hide most easily in a fixed view."),
              note("Gizmo and axes", "If you lose orientation, look at the axis gizmo in the corner of the viewport. X, Y, Z are not decoration — they are the map of your scene.")
            ]
          ),
          l("b-03", "Objects, data and transforms", 14, 45,
            "Understand the difference between an object and its geometry, and Blender will stop surprising you.",
            [
              p("In Blender you move the object, but you edit its data. This distinction is the foundation of the whole program."),
              h("Three transforms"),
              list(
                "G — grab (move).",
                "R — rotate.",
                "S — scale.",
                "X/Y/Z after a shortcut locks the axis. It is faster and more precise than dragging with the mouse by eye."
              ),
              steps(
                "Add a cube (Shift + A).",
                "Move it with G and lock the X axis.",
                "Rotate with R, scale with S, then check the Transform panel.",
                "Apply the scale: Ctrl + A → Scale before adding modifiers."
              ),
              tip("Apply scale is not a whim", "Unapplied scale breaks bevel, UVs, physics and modifiers. If something behaves strangely, check the scale."),
              exercise("Three cubes, three roles", "Build a simple scene: floor, column, detail. Name each object and apply its scale.")
            ]
          )
        ]
      },
      {
        title: "Order and workflow",
        lessons: [
          l("b-04", "Edit modes and selection", 16, 50,
            "Edit Mode is where the form is really created.",
            [
              lead("Object Mode manages objects. Edit Mode edits the mesh: vertices, edges and faces."),
              h("Mesh components"),
              list(
                "Vertex — a point.",
                "Edge — a line between points.",
                "Face — a surface, usually a quad.",
                "A good model reads as a flow of quads, not random triangles."
              ),
              demo("topology"),
              keys([["Tab", "Object/Edit Mode"], ["1/2/3", "Vertex/Edge/Face"], ["Alt + click", "Select a loop"], ["Ctrl + R", "Loop cut"]]),
              warn("Avoid ngons on surfaces that will bend or be subdivided. They look innocent but ruin shading and deformations."),
              exercise("Clean up the mesh", "Take the default cube and add sensible topology.", "Make 3 loop cuts", "Extrude one face", "Clean up extra vertices with Merge by Distance")
            ]
          ),
          l("b-05", "Collections, modifiers and saving", 14, 50,
            "Order in the file is a production skill, not pedantry.",
            [
              p("A scene grows faster than you think. Without names and collections, in an hour you will not find your own camera."),
              h("An indestructible workflow"),
              list(
                "Use collections: GEO, LIGHT, CAM, REF.",
                "Name objects right away.",
                "Keep modifiers live for as long as you can.",
                "Save file versions: scene_v01, scene_v02 — being able to roll back the project is a luxury."
              ),
              keys([["M", "Move to collection"], ["Ctrl + S", "Save"], ["Shift + D", "Duplicate"], ["Alt + D", "Linked duplicate"]]),
              tip("Linked duplicate", "Alt + D creates a copy that shares data. Change one mesh — all of them change. Perfect for repeating elements."),
              exercise("Tidy scene", "Build a small set of 6 objects and organize it.", "Three collections", "Names without “Cube.001”", "One modifier left unapplied")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: Blender foundations",
      questions: [
        { q: "What does the G shortcut do in Blender?", options: ["Groups objects", "Moves the selection (Grab)", "Enables smooth shading", "Generates geometry"], answer: 1, explain: "G is Grab — a move. After it you can press X, Y or Z to lock an axis." },
        { q: "Why is it worth applying scale before using modifiers?", options: ["To change the object's color", "To avoid bevel, UV and deformation errors", "To shorten render time", "To save the file"], answer: 1, explain: "Unapplied scale makes many tools and modifiers behave unevenly." },
        { q: "What is the difference between Object Mode and Edit Mode?", options: ["Object Mode is only for rendering", "In Edit Mode you edit the mesh components of an object", "Edit Mode changes the camera", "There is no difference"], answer: 1, explain: "Object Mode works on whole objects, while Edit Mode works on vertices, edges and faces." },
        { q: "Which shortcut frames the view on the selected object?", options: ["F12", "Numpad .", "Shift + A", "Ctrl + J"], answer: 1, explain: "Numpad . (Frame Selected) centers and fits the view to the selection." }
      ]
    }
  });
})();

/* FORMA — English: courses-render-2.js */
window.WIZJA_LANG = "en";
(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.FD;
  c({
    id: "swiatlo",
    title: "Light and rendering",
    subtitle: "Eevee, Cycles, HDRI and frame composition.",
    level: "Intermediate",
    hours: 4,
    accent: "#fbbf24",
    palette: ["#fbbf24", "#f97316"],
    motif: "light",
    icon: "sun",
    description: "Light creates mood and readability of form. You will set up classic lighting, get to know Eevee/Cycles and render a deliberate frame.",
    outcomes: ["You build a three-point setup.", "You choose the render engine for the task.", "You control exposure, shadow and mood."],
    modules: [{ title: "Frames and engines", lessons: [
      l("r-05", "Camera and composition", 12, 45, "Rendering is a framing decision, not just the F12 button.", [
        p("Before you turn on the lights, set the frame. Composition decides what the viewer sees and feels."),
        list("The rule of thirds and leading lines help, but they are not law.", "A long lens flattens, a wide lens dramatizes.", "Leave breathing room around the object.", "Work at the aspect ratio of the final render."),
        demo("camera"),
        keys([["Numpad 0", "Camera view"], ["Ctrl+Alt+0", "Camera to view"], ["F", "Focal length (in camera view)"]]),
        exercise("Three frames", "Frame the same object in 3 ways: hero, detail, wide context.")
      ]),
      l("r-06", "Three-point lighting", 16, 60, "The classic setup works because it is readable.", [
        lead("Key light sets direction, fill softens shadows, rim separates the silhouette from the background."),
        demo("light"),
        list("Key: the brightest, from the side.", "Fill: weaker, soft, does not kill the shadow.", "Rim/back: emphasizes the edge and form.", "The background can be almost black and the scene will still read."),
        exercise("Studio setup", "Light a single object with a three-point setup and compare it with a single light.")
      ]),
      l("r-07", "Eevee vs Cycles", 14, 50, "Choose the engine for the goal, not for fashion.", [
        p("Eevee is fast and great for lookdev/stylized work. Cycles gives more physical light and reflections at the cost of time."),
        list("Eevee: realtime, good for motion and style.", "Cycles: path tracing, better glass/caustics/GI.", "You can lookdev in Eevee and finish in Cycles.", "Samples, denoise and light bounces have a real impact on time."),
        warn("Do not crank samples endlessly if the problem is bad lighting. Fix the scene first."),
        keys([["F12", "Render"], ["Z", "Shading menu"], ["Shift+Z", "Rendered viewport"]])
      ]),
      l("r-08", "HDRI and atmosphere", 14, 55, "HDRI gives a fast, believable lighting start.", [
        p("HDRI is an environment map that lights the scene. Great for lookdev and realistic reflections."),
        steps("In the Shader Editor switch to World.", "Add an Environment Texture.", "Load the HDRI and rotate the mapping.", "Add an area light as a key if the HDRI is too flat."),
        tip("HDRI + key light", "HDRI alone is often too soft. Adding one directional light gives focus."),
        exercise("Same object, two moods", "Render the object in a warm and a cool HDRI.")
      ])
    ]}],
    quiz: { title: "Quiz: light and rendering", questions: [
      { q: "What does the key light usually do?", options: ["Only blurs the background", "Sets the main direction of light and shadow", "Changes UVs", "Replaces the material"], answer: 1, explain: "The key light is the main light source of the scene." },
      { q: "When is Eevee a good choice?", options: ["When you want fast lookdev or realtime", "When you always want physical caustics", "Never", "Only for sculpting"], answer: 0, explain: "Eevee is fast and practical for previews and stylized scenes." },
      { q: "What does HDRI do in the world?", options: ["Changes topology", "Lights the scene with an environment map", "Adds keyframes", "Removes shadows"], answer: 1, explain: "An Environment Texture emits light and reflections based on the image." },
      { q: "What should you improve first when a render looks flat?", options: ["Samples up to 5000", "Lighting composition and contrast", "Collection names", "Resolution up to 8K"], answer: 1, explain: "Flatness usually comes from lighting, not from sample count." }
    ]}
  });

  c({
    id: "geonodes",
    title: "Geometry Nodes",
    subtitle: "Procedural thinking: instances, fields and repetition.",
    level: "Advanced",
    hours: 5,
    accent: "#818cf8",
    palette: ["#818cf8", "#22d3ee"],
    motif: "geo",
    icon: "grid",
    description: "Geometry Nodes let you build systems instead of single objects. Understand data, attributes, instances and turn procedures into reusable assets.",
    outcomes: ["You create advanced Geometry Nodes setups.", "You control attributes and scatter with masks.", "You build procedural assets with parameters."],
    modules: [{ title: "Procedural basics", lessons: [
      l("r-09", "The Geometry Nodes mental model", 14, 55, "Think in systems: input, operation, output.", [
        lead("Geometry Nodes is not magic. It is a data flow: geometry comes in, nodes transform it, geometry comes out."),
        demo("topology"),
        list("Group Input supplies the geometry.", "Group Output returns the result.", "Nodes transform, filter or create data.", "Small parameter changes give many variants.")
      ]),
      l("r-10", "Instances on points", 16, 60, "Scatter is the fastest way to understand the power of nodes.", [
        steps("Add a Plane and a Geometry Nodes modifier.", "Use Distribute Points on Faces.", "Connect Instance on Points.", "Pick the instance (e.g. a small stone) and scale it randomly."),
        tip("Instances are light", "Instance on Points does not copy heavy geometry like an ordinary duplicate."),
        exercise("Scatter stones", "Create a scatter of 50–200 instances on a plane with random scale and rotation.")
      ]),
      l("r-11", "Fields, noise and control", 14, 55, "A field is a value that depends on context — e.g. position or randomness.", [
        p("Fields let you vary the result per point/instance. That is why the scene does not look copy-pasted."),
        list("Noise Texture gives organic variation.", "Color Ramp controls the range.", "Position/Normal can drive deformation.", "A Math node is the glue of logic."),
        warn("Socket names and data types matter. If something does not work, check what you are connecting.")
      ]),
      l("r-12", "Procedural asset", 16, 60, "Build something that is easy to create variants of.", [
        p("The strength of a procedure is in its parameters. One model can have 20 versions without manual modeling."),
        exercise("Procedural fence or forest", "Build a simple system with parameters: density, scale, randomness.", "At least 3 parameters in Group Input", "The result changes with a slider", "The scene is readable")
      ])
    ]}, { title: "Attributes and production", lessons: [
      l("r-17", "Attributes, or data on geometry", 16, 60, "An attribute is a value stored on a vertex, face or instance.", [
        lead("Attributes let you carry data through the whole graph: from position and normals to custom masks, colors and scales."),
        list("Types: float, integer, vector, color, boolean.", "Domains: point, edge, face, corner, spline, instance.", "Store Named Attribute saves a value under a name.", "Named Attribute reads it later in the graph.", "Capture Attribute takes a snapshot of a value at a given place."),
        h("Why name data"),
        p("A name is a contract. If you store a mask under the name “mask”, any node can use it without a tangle of connections. That matters especially as the graph grows."),
        steps("Build a simple effect on points.", "Add Store Named Attribute and name the result.", "Elsewhere read it through Named Attribute.", "Change the domain and see how the result changes."),
        tip("An attribute is not a vertex group", "A vertex group is in practice a float attribute on points. You can read and write it like any other attribute."),
        exercise("Custom mask", "Store an attribute that drives instance scale and read it elsewhere in the graph.", "The attribute has a readable name", "It works on the chosen domain", "The effect changes when the value is edited")
      ]),
      l("r-18", "Controlled scatter: masks and density", 18, 65, "Randomness without control is chaos. Control without randomness is boring.", [
        lead("A good scatter does not spread everything everywhere. It uses density masks, direction and instance variants so the scene looks deliberate."),
        list("Density in Distribute Points on Faces accepts a field.", "A vertex group or attribute can mute selected areas.", "Align Euler to Vector orients instances along the normal.", "Collection Info + Instance Index lets you mix several variants.", "Random Value adds variation in scale and rotation."),
        steps("Scatter points on a plane.", "Connect a density mask (e.g. a mask) to Density.", "Set instance rotation relative to the normal.", "Load a collection of several objects and randomize the variant.", "Check density in the viewport and in the render."),
        warn("Watch out for overlapping instances", "Too high density and large scale cause intersections. Fewer but clearer works better — or add random offset and scale."),
        tip("A mask from painting", "Paint a vertex group on the mesh and use it as a mask. It is the fastest way to “plant” vegetation only where you want it."),
        exercise("Forest with a mask", "Make a scatter with three object variants and a density mask.", "At least 3 instance variants", "The mask mutes part of the area", "Instances align to the normal", "Density is controllable")
      ]),
      l("r-19", "A procedure as an asset", 18, 70, "Build once, use in every project.", [
        lead("The greatest strength of Geometry Nodes is reuse. A well-made node group becomes a tool, not a one-off setup."),
        list("Group Input exposes parameters without opening the graph.", "A node group can be marked as an Asset and added to the library.", "Realize Instances turns instances into real geometry — use it deliberately.", "Simplified view and viewport limits save performance.", "Version assets like code."),
        steps("Select a working part of the graph and make a group (Ctrl+G).", "Enter the group (Tab) and tidy the inputs.", "Expose the most important parameters in Group Input.", "Mark the group as an Asset and add it to the library.", "Test the asset in a new file."),
        keys([["Ctrl+G", "Group selected nodes"], ["Tab", "Enter/exit a group"], ["F3", "Search for a command"], ["Ctrl+Shift+S", "Save as"]]),
        note("An asset is not a copy", "When you edit an asset, the change can affect every file that uses it. That is why versioning and readable names matter."),
        exercise("Your own asset", "Turn your scatter into a group with parameters and save it as an asset.", "At least 3 parameters in Group Input", "The group has a description and name", "The asset works in a new file")
      ])
    ]}],
    quiz: { title: "Quiz: Geometry Nodes", questions: [
      { q: "What is the main idea of Geometry Nodes?", options: ["Painting textures", "A procedural data flow of geometry", "Recording audio", "Character animation only"], answer: 1, explain: "Nodes process geometry step by step." },
      { q: "Why use instances?", options: ["They are heavier", "They let you duplicate objects efficiently", "They remove materials", "They replace the camera"], answer: 1, explain: "Instances are efficient and easy to control." },
      { q: "What does Noise add to a procedural setup?", options: ["A constant value", "Natural variation", "File saving", "UV unwrap"], answer: 1, explain: "Noise introduces controlled randomness/variation." },
      { q: "What is worth exposing in Group Input?", options: ["Parameters you want to control quickly", "All errors", "Only the file name", "Nothing"], answer: 0, explain: "Group Input gives convenient control over the setup." },
      { q: "What is an attribute in Geometry Nodes?", options: ["Data stored on geometry under a name", "A type of camera", "A PBR material", "A render modifier"], answer: 0, explain: "An attribute stores values associated with geometry elements." },
      { q: "Why use Realize Instances?", options: ["To turn instances into real geometry", "To speed up every render", "To remove attributes", "To change the render engine"], answer: 0, explain: "Realize Instances materializes instances, which is sometimes needed e.g. for further editing." }
    ]}
  });

  c({
    id: "projekt",
    title: "Project: product scene",
    subtitle: "From brief to final render.",
    level: "Advanced",
    hours: 4,
    accent: "#fb7185",
    palette: ["#fb7185", "#f59e0b"],
    motif: "pro",
    icon: "trophy",
    description: "You bring everything together in one project: model, material, light, camera and render. The goal is a finished frame, not a collection of nodes.",
    outcomes: ["You plan a scene from reference to render.", "You combine modeling, shading and lighting.", "You deliver a consistent final image."],
    modules: [{ title: "Final workflow", lessons: [
      l("r-13", "Brief and references", 12, 45, "A good render starts before Blender.", [
        p("Gather references: form, material, light, mood. One good mood board saves hours of wandering."),
        list("Define the product/subject of the scene.", "Pick 3–5 references.", "Decide the mood and frame aspect ratio.", "Decide what the hero of the frame is."),
        exercise("Mini brief", "Write a 5-sentence brief and pick a palette of 3 colors for the scene.")
      ]),
      l("r-14", "Model and material", 18, 65, "Build the hero of the scene and give it a believable surface.", [
        steps("Do a blockout.", "Refine the model with medium detail.", "Assign a PBR material.", "Check the model in studio lighting."),
        demo("material"),
        warn("Do not run off into micro-detail if the frame is wide. Detail must match the plan.")
      ]),
      l("r-15", "Lighting and composition", 16, 60, "Bring out the form and create focus.", [
        p("Set the key light, fill and rim. Then refine the background and reflections so the product is the hero."),
        demo("light"),
        list("Check the silhouette.", "Control the brightest point of the frame.", "Add a contact shadow.", "Make test renders at 540p before the final.")
      ]),
      l("r-16", "Render and final", 14, 55, "Finishing the project is a skill too.", [
        steps("Set resolution and format.", "Choose Eevee or Cycles.", "Enable denoise and sensible sampling.", "Save the final version and compare it with the reference."),
        keys([["F12", "Render"], ["Ctrl+F12", "Render animation"], ["F3", "Save Image"]]),
        exercise("Final frame", "Deliver one hero render of the scene. Evaluate: form, material, light, composition.")
      ])
    ]}],
    quiz: { title: "Quiz: final project", questions: [
      { q: "What is worth doing before modeling the scene?", options: ["Adding random lights", "Gathering references and writing a brief", "Rendering at 8K", "Applying all modifiers"], answer: 1, explain: "References and the brief give the work direction." },
      { q: "Why are test renders important?", options: ["To use up disk space", "To check light and composition quickly", "Because the final does not work", "To remove UVs"], answer: 1, explain: "Small tests save time before the final render." },
      { q: "What is the hero of a product scene?", options: ["A random object", "The product/main object", "Only the background", "The sample count"], answer: 1, explain: "Light and composition should support the main object." },
      { q: "When should you stop adding detail?", options: ["Never", "When the detail is not visible or does not support the frame", "When the file is under 1 MB", "After the first keyframe"], answer: 1, explain: "Detail must match the frame and the goal." }
    ]}
  });
})();

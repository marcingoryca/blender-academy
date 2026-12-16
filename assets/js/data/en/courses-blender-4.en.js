/* FORMA — English: courses-blender-4.js */
window.WIZJA_LANG = "en";
(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.FD;
  c({
    id: "rigging",
    title: "Rigging and characters",
    subtitle: "Armature, weights and controllers — from a simple skeleton to a moving character.",
    level: "Intermediate",
    hours: 5,
    accent: "#f472b6",
    palette: ["#f472b6", "#818cf8"],
    motif: "rig",
    icon: "user",
    description: "Rigging is the art of controlling geometry. You will build armatures, learn to weight a mesh, add IK and assemble a readable character rig.",
    outcomes: ["You build armatures and parent meshes to them.", "You control deformation through weight paint.", "You use IK, FK and controllers in practice."],
    modules: [
      { title: "Skeleton and deformation", lessons: [
        l("b-18", "Armature and your first bones", 16, 60, "A rig is a skeleton that moves the mesh for you.", [
          lead("An armature is an object made of bones. Bones do not render — they control geometry, cameras or other objects."),
          h("Two modes, two roles"),
          list("Edit Mode sets up bones: length, direction, names.", "Pose Mode moves the bones and tests deformation.", "Rest Position shows the mesh without pose influence.", "A bone has a head, tail and roll — direction matters."),
          steps("Add an Armature (Shift+A → Armature).", "In Edit Mode place bones along the form.", "Name the bones: spine, arm.L, arm.R.", "Select the mesh, then the armature and Ctrl+P → With Automatic Weights.", "Enter Pose Mode (Ctrl+Tab) and check whether the mesh follows."),
          keys([["Shift+A", "Add an object"], ["Ctrl+Tab", "Toggle Pose Mode"], ["Ctrl+P", "Parenting"], ["Ctrl+A", "Apply scale"]]),
          tip("Apply scale before rigging", "If the mesh has unapplied scale, automatic weights can fall apart. Ctrl+A → Scale before parenting."),
          warn("Do not place bones “by eye” in Object Mode. Skeleton editing happens in the armature's Edit Mode."),
          exercise("First skeleton", "Build a simple rig for a lamp, robot or tail.", "At least 3 bones", "Bones have readable names", "The mesh deforms in Pose Mode")
        ]),
        l("b-19", "Weighting and clean deformation", 18, 65, "Automatic weights are a starting point, not a verdict.", [
          lead("Weights say how strongly each bone affects a given vertex. A bad weight means a collapsed joint or rubber instead of a knee."),
          list("A Vertex Group is the list of bone influence on the mesh.", "Weight Paint paints weights directly on the model.", "A value of 1 means full influence, 0 means no influence.", "Weights add up — Normalize All tidies the distribution."),
          demo("topology"),
          h("Test with extremes"),
          p("Bend the joint to its limit and check where the mesh breaks. Only then fix the weights. Gentle poses hide problems."),
          steps("In Pose Mode, set an extreme bend.", "Find the area that collapses or tears.", "Enter Weight Paint and paint the bone influence.", "Use Normalize All so the weights add up correctly.", "Repeat the test and compare with the previous version."),
          warn("Candy wrapper effect", "Twisting around a bone's axis can squeeze the mesh like a wrapped candy. Extra support loops and better weights help, not more modifiers."),
          tip("Less, but deliberate", "Do not paint every vertex separately. First set good loops in the model, then fix only the problematic zones."),
          exercise("Weights under control", "Bend an elbow or knee by 90° and get the deformation in order.", "No collapsed joint", "No tearing vertices", "Weights normalized")
        ])
      ]},
      { title: "Control and practice", lessons: [
        l("b-20", "IK, FK and controllers", 18, 70, "FK sets angles, IK aims for a target.", [
          lead("FK (Forward Kinematics) rotates bones one by one in the hierarchy. IK (Inverse Kinematics) calculates angles so the end of the chain reaches a target."),
          list("IK works great in legs and arms.", "Chain Length limits how many bones take part in the solution.", "The Pole Target sets the bend direction of the knee or elbow.", "Controllers are separate bones or Empties that you animate the rig with."),
          steps("Build a chain of 2–3 bones.", "Add an Empty as the IK target.", "On the last bone add an Inverse Kinematics constraint.", "Set Target and Chain Count.", "Add a Pole Target so the knee does not twist the wrong way."),
          keys([["Ctrl+Tab", "Pose Mode"], ["Shift+A", "Add Empty or bone"], ["Alt+P", "Clear parent"], ["F3", "Search for a command"]]),
          tip("Control bones do not deform", "Set controllers as non-deforming. Deformation stays on the bones that actually move the mesh."),
          note("Naming is half the success", "Keep controllers in a separate collection and name them by function: foot_ik.L, hand_ik.R, root. You will come back to this in a week."),
          exercise("An arm with IK", "Build an arm with 3 bones and control it with an Empty.", "The target moves the end of the chain", "The elbow bends in one direction", "The rig can be animated without touching deform bones")
        ]),
        l("b-21", "Character rig step by step", 22, 80, "A full rig is a system, not a single bone.", [
          lead("A good character has a readable hierarchy: root, hips, spine, head, limbs and controllers. The rest is a consequence of order."),
          h("Order of work"),
          steps("Place the root at the scene origin.", "Build the chain: hips → spine → chest → neck → head.", "Add limbs and mark where the joints should be.", "Add IK in the legs and arms plus pole targets.", "Add controllers and hide the deform bones in the viewport.", "Test 3 poses: neutral, extreme and dynamic."),
          list("The root moves the whole character.", "Name deform bones consistently, with .L/.R suffixes.", "Controllers can have custom shapes (Custom Shape).", "Save a rig version before experimenting."),
          note("Do not start with the face", "Body and readable motion first. Facial animation is a separate stage — blend shapes or a separate face rig."),
          quote("A rig is good when the animator forgets they are using it.", "Workshop rule"),
          exercise("Rig step by step", "Build a simple humanoid character or robot and get it ready for animation.", "At least 10 bones", "IK in the legs or arms", "Test of three different poses", "Readable names and collections")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: rigging",
      questions: [
        { q: "What does Parent → With Automatic Weights do?", options: ["Creates materials", "Assigns bone weights to the mesh", "Renders the animation", "Sets up the camera"], answer: 1, explain: "Blender calculates initial bone influence weights for the mesh vertices." },
        { q: "What is Weight Paint for?", options: ["Painting PBR textures", "Precisely controlling bone influence", "Compositing the render", "UV unwrapping"], answer: 1, explain: "Weight Paint edits the weights assigned to vertex groups." },
        { q: "How does IK differ from FK?", options: ["IK aims for a target, FK sets angles in the hierarchy", "IK only works in Eevee", "FK is always faster", "There is no difference"], answer: 0, explain: "IK solves the chain toward a target; FK rotates bones one by one." },
        { q: "What is worth doing before parenting the mesh?", options: ["Applying the object's scale", "Deleting all materials", "Turning off the viewport", "Adding 10 modifiers"], answer: 0, explain: "Unapplied scale can distort automatic weights." }
      ]
    }
  });
})();

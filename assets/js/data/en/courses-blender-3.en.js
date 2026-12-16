/* FORMA — English: courses-blender-3.js */
window.WIZJA_LANG = "en";
(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.FD;
  c({
    id: "animacja",
    title: "Animation and motion",
    subtitle: "Keyframes, timing and camera — motion that makes sense.",
    level: "Intermediate",
    hours: 3.5,
    accent: "#a78bfa",
    palette: ["#a78bfa", "#f59e4a"],
    motif: "motion",
    icon: "play",
    description: "Animation is not just keyframes. It is timing, rhythm and camera decisions. You will learn to move objects, the camera and a simple rig.",
    outcomes: ["You set keyframes and control timing.", "You understand animation curves.", "You animate a camera and a simple object with character."],
    modules: [
      { title: "Basics of motion", lessons: [
        l("b-14", "Keyframes and the timeline", 12, 45, "Motion starts simply: what, when and where.", [
          p("A keyframe stores a value in time. Two keyframes create a change, and timing gives it meaning."),
          keys([["I", "Insert keyframe"], ["Space", "Play"], ["←/→", "Frame step"], ["Shift+←/→", "Start/end"]]),
          steps("Place the object in its starting position.", "Insert a Location keyframe.", "Go to another frame and move the object.", "Insert another keyframe and play it back."),
          tip("Blocking first", "Set the most important poses first, only then smooth the motion."),
          exercise("Bouncing ball", "Animate a simple ball bouncing 3 times.", "Visible change of pace", "Contact with the floor", "The ending is calmer than the start")
        ]),
        l("b-15", "Graph Editor and timing", 16, 55, "Curves tell the truth about motion.", [
          p("The timeline shows when. The Graph Editor shows how. That is where motion stops being wooden."),
          list("Ease-in/out gives natural acceleration.", "A linear curve looks mechanical.", "Exaggeration is often more readable than realism.", "Fewer keyframes, better decisions."),
          warn("Do not fix every keyframe separately without looking at the whole. Rhythm first, detail later."),
          exercise("Give the motion weight", "Improve the ball animation in the Graph Editor so it has weight.")
        ]),
        l("b-16", "Camera and motion composition", 14, 50, "The camera is an actor too.", [
          p("A good camera move guides the eye instead of fighting it."),
          list("Use longer focal lengths for calm, shorter ones for drama.", "Camera motion should have a reason.", "Avoid chaos: pan, zoom and orbit at once is asking for nausea.", "Give the viewer time to read the frame."),
          keys([["Ctrl+Alt+0", "Align camera to view"], ["G Z Z", "Dolly the camera"], ["Numpad 0", "Camera view"]]),
          exercise("Simple dolly", "Make a 3-second camera push-in on an object and add a slight ease-in/out.")
        ]),
        l("b-17", "Rigging in a nutshell", 16, 60, "Even a simple rig gives enormous control.", [
          p("A rig is a control skeleton. You do not need a complicated human to understand the principle."),
          steps("Add an armature (Shift+A → Armature).", "In Edit Mode place bones along the object.", "Do Parent → With Automatic Weights.", "Switch to Pose Mode and test the motion."),
          note("Small rig, big lesson", "Start with a wagging tail, a lamp or a simple robot. It teaches more than a complicated rig downloaded from the internet."),
          exercise("A nod", "Make a simple rig with 3 bones and animate a nod of the object.")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: animation",
      questions: [
        { q: "What does a keyframe store?", options: ["Only color", "A parameter value in time", "Render resolution", "The object's name"], answer: 1, explain: "A keyframe holds a value (e.g. position) for a specific frame." },
        { q: "What is the Graph Editor for?", options: ["Modeling", "Editing animation curves and timing", "UVs", "Painting textures"], answer: 1, explain: "The Graph Editor shows how values change over time." },
        { q: "What is usually done first in animation?", options: ["Facial detail", "Blocking key poses", "The final render", "Hair simulation"], answer: 1, explain: "Blocking sets the key poses and the rhythm." },
        { q: "Why does linear motion often look artificial?", options: ["Because it is too fast", "Because it lacks natural acceleration and deceleration", "Because it needs a GPU", "Because it only works in Eevee"], answer: 1, explain: "Natural motion usually has ease-in and ease-out." }
      ]
    }
  });
})();

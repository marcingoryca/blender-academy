/* ============================================================
   FORMA — English data: paths and achievements
   Loaded after data.js and before i18n.js.
   ============================================================ */
window.FORMA_DATA = window.FORMA_DATA || {};

window.FORMA_DATA.enPaths = [
  {
    id: "blender",
    label: "Track 01",
    title: "Blender 3D",
    accent: "orange",
    description:
      "From the first launch to confident modeling, sculpting, rigging and animation. A 3D workshop that gives you control over form and motion.",
    courses: ["fundamenty", "modelowanie", "sculpting", "animacja", "rigging"]
  },
  {
    id: "render",
    label: "Track 02",
    title: "Lookdev and rendering",
    accent: "blue",
    description:
      "Materials, light, camera, rendering and post-production. Learn to build scenes that look deliberate — from PBR to a finished frame.",
    courses: ["materialy", "swiatlo", "geonodes", "projekt", "kompozycja"]
  }
];

window.FORMA_DATA.enAchievements = [
  { id: "first-cube", title: "First cube", desc: "Complete your first lesson.", icon: "spark" },
  { id: "warm-up", title: "Warm-up", desc: "Complete 5 lessons.", icon: "zap" },
  { id: "half-way", title: "Halfway there", desc: "Complete 15 lessons.", icon: "target" },
  { id: "course-clear", title: "Passed", desc: "Complete any full course.", icon: "award" },
  { id: "perfect", title: "Flawless", desc: "Score 100% on a quiz.", icon: "star" },
  { id: "sculptor", title: "Sculptor", desc: "Complete 4 sculpting lessons.", icon: "brush" },
  { id: "rigger", title: "Rigger", desc: "Complete 4 rigging lessons.", icon: "user" },
  { id: "node-master", title: "Proceduralist", desc: "Complete the whole Geometry Nodes course.", icon: "grid" },
  { id: "compositor", title: "Compositor", desc: "Complete the composition and post-production course.", icon: "image" },
  { id: "streak", title: "Rhythm", desc: "Learn 3 days in a row.", icon: "flame" },
  { id: "collector", title: "Collector", desc: "Complete two courses.", icon: "layers" },
  { id: "master", title: "Scene master", desc: "Complete every lesson on the platform.", icon: "trophy" }
];

// Exercise library. Each variant is its own entry with its own history.
// "muscles" is kept for the later body-diagram feature: [primary list, secondary list].
const ex = (id, group, name, primary, secondary, note) => ({ id, group, name, primary, secondary: secondary || [], note: note || "" });

const TP = "Total Press (Panatta): https://www.panattasport.com/it/fit-evo/total-press/";
const LIBRARY = [
  // CHEST
  ex("bb-bench", "Chest", "Barbell flat bench press", ["chest-sternocostal"], ["chest-clavicular", "delt-front", "triceps"]),
  ex("pec-fly-machine", "Chest", "Plate loaded fly machine", ["chest-sternocostal"], ["chest-clavicular", "delt-front"]),
  ex("chest-press-machine", "Chest", "Machine chest press (converging)", ["chest-sternocostal"], ["chest-clavicular", "delt-front", "triceps"]),
  ex("tp-3", "Chest", "Total Press, setting 3 (parallel to floor)", ["chest-sternocostal"], ["chest-clavicular", "delt-front", "triceps"], TP),
  ex("db-incline", "Chest", "Incline dumbbell press", ["chest-clavicular"], ["chest-sternocostal", "delt-front", "triceps"]),
  ex("smith-incline", "Chest", "Smith machine incline press", ["chest-clavicular"], ["chest-sternocostal", "delt-front", "triceps"]),
  ex("tp-2", "Chest", "Total Press, setting 2 (40° incline)", ["chest-clavicular"], ["chest-sternocostal", "delt-front", "triceps"], TP),
  // SHOULDERS
  ex("db-shoulder-press", "Shoulders", "Dumbbell shoulder press", ["delt-front"], ["delt-side", "triceps"]),
  ex("smith-shoulder-press", "Shoulders", "Smith machine shoulder press", ["delt-front"], ["delt-side", "triceps"]),
  ex("tp-1", "Shoulders", "Total Press, setting 1 (upright)", ["delt-front"], ["delt-side", "triceps"], TP),
  ex("cable-lat-handle", "Shoulders", "Cable lateral raise, standard handle", ["delt-side"]),
  ex("cable-lat-wrist", "Shoulders", "Cable lateral raise, cuffed at wrist", ["delt-side"]),
  ex("cable-lat-elbow", "Shoulders", "Cable lateral raise, cuffed at elbow", ["delt-side"]),
  ex("db-lat", "Shoulders", "Dumbbell lateral raise", ["delt-side"]),
  ex("machine-lat", "Shoulders", "Machine lateral raise", ["delt-side"]),
  ex("reverse-fly", "Shoulders", "Reverse fly", ["delt-rear"], ["upper-back"]),
  // TRICEPS
  ex("dips", "Triceps", "Weighted dips", ["triceps"], ["chest-sternocostal", "delt-front"]),
  ex("french-press-machine", "Triceps", "French press machine", ["triceps"], [], "https://www.panattasport.com/it/freeweight-one/french-press-machine/"),
  ex("oh-ext", "Triceps", "Overhead extension", ["triceps"]),
  ...[["pronated", "pronated"], ["neutral", "neutral"], ["supinated", "supinated"]].flatMap(([k, g]) => [
    ex(`cable-ext-${k}-handle`, "Triceps", `Cable extension (arm to side), ${g} grip, standard handle`, ["triceps"]),
    ex(`cable-ext-${k}-cuff`, "Triceps", `Cable extension (arm to side), ${g} grip, wrist cuff`, ["triceps"]),
  ]),
  // BICEPS
  ex("db-preacher", "Biceps", "Dumbbell preacher curl", ["biceps"], ["forearm"]),
  ex("machine-preacher", "Biceps", "Machine preacher curl", ["biceps"], ["forearm"]),
  ex("cable-curl", "Biceps", "Cable curl", ["biceps"], ["forearm"]),
  ex("hammer-curl", "Biceps", "Hammer curl", ["biceps"], ["forearm"], "more brachialis"),
  ex("reverse-curl", "Biceps", "Reverse curl", ["biceps"], ["forearm"], "more brachioradialis"),
  ex("forearm-supination", "Biceps", "Forearm supination", ["forearm-extensors"]),
  // GLUTES
  ex("abduction", "Glutes", "Abduction", ["glutes"]),
  ex("hip-thrust-machine", "Glutes", "Machine hip thrust", ["glutes"], ["hamstrings"]),
  // LATS
  ex("wide-pulldown", "Lats", "Wide grip frontal plane pulldown", ["lats"], ["biceps", "upper-back"]),
  ex("pullups-frontal", "Lats", "Frontal plane pull ups (weighted)", ["lats"], ["biceps", "upper-back"]),
  ex("pulldown-sagittal", "Lats", "Sagittal plane pulldown", ["lats"], ["biceps"]),
  ex("high-row-sagittal", "Lats", "Sagittal plane high row", ["lats"], ["upper-back", "biceps"]),
  ex("row-sagittal", "Lats", "Sagittal plane row", ["lats"], ["upper-back", "biceps"]),
  ex("pullups-neutral", "Lats", "Neutral grip / sagittal plane pull ups (weighted)", ["lats"], ["biceps", "upper-back"]),
  ex("underhand-pulldown", "Lats", "Underhand lat pulldown", ["lats"], ["biceps"]),
  ex("chinups", "Lats", "Chin ups", ["lats"], ["biceps"]),
  // UPPER BACK
  ex("tbar-row", "Upper back", "T bar row", ["upper-back"], ["lats", "biceps", "delt-rear"]),
  ex("upper-back-row", "Upper back", "Upper back row (transverse plane)", ["upper-back"], ["delt-rear", "biceps"]),
  // ABS
  ex("cable-crunch", "Abs", "Cable crunches", ["abs"]),
  // QUADS
  ex("leg-press", "Quads", "Leg press", ["quads"], ["glutes"]),
  ex("quad-ext", "Quads", "Quad extension", ["quads"]),
  ex("adduction", "Quads", "Adduction", ["adductors"]),
  // HAMSTRINGS
  ex("ham-curl-seated", "Hamstrings", "Ham curl, seated", ["hamstrings"]),
  ex("ham-curl-standing", "Hamstrings", "Ham curl, standing", ["hamstrings"]),
  ex("back-ext-45", "Hamstrings", "45 degree back extension", ["ham-sm", "ham-bflh"], ["erectors"]),
  ex("smith-sldl", "Hamstrings", "Smith machine SLDL", ["hamstrings"], ["glutes"]),
  // CALVES
  ex("calf-seated", "Calves", "Seated calf raise", ["calves"]),
  ex("calf-standing", "Calves", "Standing calf raise", ["calves"]),
];
const GROUP_ORDER = ["Chest", "Shoulders", "Triceps", "Biceps", "Lats", "Upper back", "Abs", "Quads", "Hamstrings", "Glutes", "Calves"];

// ---- muscle heads / regions ----
// Older broad groups expand into their heads; then specific exercises get a more precise bias.
// These biases are approximations from general EMG and hypertrophy research and are debated. Editable in the app (Body tab).
const LEGACY = {
  triceps: ["triceps-long", "triceps-lateral", "triceps-medial"], biceps: ["biceps-long", "biceps-short"],
  quads: ["quad-rf", "quad-vl", "quad-vm", "quad-vi"], hamstrings: ["ham-sm", "ham-bflh", "ham-bfsh"],
  forearm: ["forearm-flexors"], glutes: ["glute-max"], calves: ["calf-gastroc", "calf-soleus"],
};
const BIAS = {
  "dips": [["triceps-lateral", "triceps-medial"], ["triceps-long", "chest-sternocostal", "delt-front"]],
  "french-press-machine": [["triceps-long", "triceps-lateral"], ["triceps-medial"]],
  "oh-ext": [["triceps-long"], ["triceps-lateral", "triceps-medial"]],
  "db-preacher": [["biceps-long", "biceps-short"], ["brachialis"]],
  "machine-preacher": [["biceps-long", "biceps-short"], ["brachialis"]],
  "cable-curl": [["biceps-long", "biceps-short"], ["brachialis"]],
  "hammer-curl": [["brachialis", "brachioradialis"], ["biceps-long", "biceps-short"]],
  "reverse-curl": [["brachioradialis"], ["brachialis", "forearm-extensors"]],
  "forearm-supination": [["biceps-long", "biceps-short"], ["forearm-extensors", "forearm-flexors"]],
  "abduction": [["glute-med"], ["glute-max"]],
  "hip-thrust-machine": [["glute-max"], ["glute-med"]],
  "leg-press": [["quad-vl", "quad-vm", "quad-vi"], ["quad-rf", "glute-max"]],
  "smith-sldl": [["ham-bflh", "ham-sm", "glute-max"], ["adductors"]],
  "ham-curl-seated": [["ham-sm", "ham-bflh"], ["ham-bfsh"]],
  "ham-curl-standing": [["ham-bfsh"], ["ham-sm", "ham-bflh"]],
  "calf-seated": [["calf-soleus"], ["calf-gastroc"]],
  "calf-standing": [["calf-gastroc"], ["calf-soleus"]],
};
for (const e of LIBRARY) {
  const grow = l => [...new Set(l.flatMap(m => LEGACY[m] || [m]))];
  e.primary = grow(e.primary); e.secondary = grow(e.secondary);
  const b = e.id.startsWith("cable-ext-") ? [["triceps-lateral", "triceps-medial"], ["triceps-long"]] : BIAS[e.id];
  if (b) { e.primary = b[0]; e.secondary = b[1]; }
  e.secondary = e.secondary.filter(m => !e.primary.includes(m));
}

// Exercise library. Each variant is its own entry with its own history.
// "muscles" is kept for the later body-diagram feature: [primary list, secondary list].
const ex = (id, group, name, primary, secondary, note) => ({ id, group, name, primary, secondary: secondary || [], note: note || "" });

const TP = "Total Press (Panatta): https://www.panattasport.com/it/fit-evo/total-press/";
const LIBRARY = [
  // CHEST
  ex("bb-bench", "Chest", "Barbell flat bench press", ["chest-sternocostal"], ["chest-clavicular", "delt-front", "triceps", "serratus"]),
  ex("pec-fly-machine", "Chest", "Plate loaded fly machine", ["chest-sternocostal"], ["chest-clavicular"]),
  ex("chest-press-machine", "Chest", "Machine chest press (converging)", ["chest-sternocostal"], ["chest-clavicular", "delt-front", "triceps"]),
  ex("tp-3", "Chest", "Total Press, setting 3 (parallel to floor)", ["chest-sternocostal"], ["chest-clavicular", "delt-front", "triceps"], TP),
  ex("db-incline", "Chest", "Dumbbell chest press (adjustable incline)", ["chest-clavicular"], ["chest-sternocostal", "delt-front", "triceps"]),
  ex("smith-incline", "Chest", "Smith machine chest press (adjustable incline)", ["chest-clavicular"], ["chest-sternocostal", "delt-front", "triceps"]),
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
const GROUP_ORDER = ["Chest", "Shoulders", "Triceps", "Biceps", "Vertical pulls", "Rows & upper back", "Abs", "Quads", "Hamstrings", "Glutes", "Calves", "Deadlifts", "Traps", "Forearms"];

// ---- additions ----
LIBRARY.push(
  ex("cable-fly-high-low", "Chest", "Cable chest fly, high to low", ["chest-sternocostal"], []),
  ex("cable-fly-mid", "Chest", "Cable chest fly, mid", ["chest-sternocostal"], ["chest-clavicular"]),
  ex("cable-fly-low-high", "Chest", "Cable chest fly, low to high", ["chest-clavicular"], []),
  ex("pec-deck", "Chest", "Pec deck", ["chest-sternocostal"], ["chest-clavicular"]),
  ex("db-fly", "Chest", "Dumbbell fly", ["chest-sternocostal"], ["chest-clavicular"]),
  ex("db-kickback", "Triceps", "Dumbbell kickback", ["triceps-lateral", "triceps-medial"], ["triceps-long", "delt-rear"]),
  ex("crunch", "Abs", "Crunches", ["abs-upper"], ["abs-lower", "obliques"]),
  ex("leg-raise", "Abs", "Leg raises", ["abs-lower"], ["abs-upper"]),
  ex("russian-twist", "Abs", "Russian twists", ["obliques"], ["abs-upper", "abs-lower"]),
  Object.assign(ex("bulgarian", "Quads", "Bulgarian split squat", ["quad-vl", "quad-vm", "quad-vi", "glute-max"], ["quad-rf", "adductors", "glute-med", "ham-sm"]), { uniDefault: true }),
  ex("bb-sldl", "Hamstrings", "Barbell SLDL", ["ham-sm", "ham-bflh"], ["glute-max", "erectors", "adductors"]),
  ex("bb-rdl", "Hamstrings", "Barbell RDL", ["glute-max", "ham-sm", "ham-bflh"], ["erectors", "adductors"]),
  ex("deadlift", "Deadlifts", "Deadlift", ["glute-max", "ham-sm", "ham-bflh", "erectors"], ["quad-vl", "quad-vm", "quad-vi", "quad-rf", "adductors", "lats", "traps-upper", "traps-mid", "forearm-flexors"]),
  ex("sumo-deadlift", "Deadlifts", "Sumo deadlift", ["glute-max", "adductors", "quad-vl", "quad-vm", "quad-vi"], ["ham-sm", "ham-bflh", "erectors", "quad-rf", "lats", "traps-upper", "traps-mid", "forearm-flexors"]),
  ex("tibialis-raise", "Calves", "Tibialis raise", ["tibialis"]),
  ex("kelso-shrug", "Rows & upper back", "Kelso shrug", ["traps-mid", "rhomboids"], ["traps-lower", "delt-rear", "infra-teres-minor"], "Chest supported on a 30-45 degree incline bench, arms hanging, squeeze the shoulder blades together"),
  ex("keenan-flap", "Vertical pulls", "Keenan flap", ["lats"], ["teres-major"], "Lats isolation"),
);
LIBRARY.push(
  ex("pushup", "Chest", "Push-ups", ["chest-sternocostal"], ["chest-clavicular", "delt-front", "triceps", "serratus"]),
  ex("decline-press", "Chest", "Decline bench press", ["chest-sternocostal"], ["delt-front", "triceps"]),
  ex("cgbp", "Triceps", "Close-grip bench press", ["triceps-lateral", "triceps-medial", "chest-sternocostal"], ["triceps-long", "delt-front", "chest-clavicular"]),
  ex("db-pullover", "Chest", "Dumbbell pullover", ["chest-sternocostal", "lats"], ["triceps-long", "teres-major", "serratus"]),
  ex("landmine-press", "Shoulders", "Landmine press", ["delt-front", "chest-clavicular"], ["triceps", "chest-sternocostal", "serratus"]),
  ex("y-raise", "Shoulders", "Y-raise", ["traps-lower", "delt-rear"], ["delt-side", "traps-mid", "infra-teres-minor"]),
  ex("face-pull", "Shoulders", "Face pull", ["delt-rear", "traps-mid"], ["infra-teres-minor", "rhomboids", "delt-side", "traps-lower"]),
  ex("front-raise", "Shoulders", "Front raise", ["delt-front"], ["chest-clavicular", "delt-side"]),
  ex("arnold-press", "Shoulders", "Arnold press", ["delt-front", "delt-side"], ["triceps", "chest-clavicular"]),
  ex("upright-row", "Shoulders", "Upright row", ["delt-side", "traps-upper"], ["delt-front", "traps-mid", "biceps-long", "biceps-short"]),
  ex("jm-press", "Triceps", "JM press", ["triceps-lateral", "triceps-medial"], ["triceps-long", "chest-sternocostal", "delt-front"]),
  ex("skullcrusher", "Triceps", "Skull crushers", ["triceps-long", "triceps-lateral"], ["triceps-medial"]),
  ex("incline-curl", "Biceps", "Incline dumbbell curl", ["biceps-long"], ["biceps-short", "brachialis"]),
  ex("spider-curl", "Biceps", "Spider curl", ["biceps-long", "biceps-short"], ["brachialis"]),
  ex("wrist-curl", "Forearms", "Wrist curl", ["wrist-flexor-radial", "wrist-flexor-ulnar"], ["pronator-teres"]),
  ex("reverse-wrist-curl", "Forearms", "Reverse wrist curl", ["ext-carpi-radialis", "ext-digitorum", "ext-carpi-ulnaris"], ["brachioradialis"]),
  ex("pendlay", "Rows & upper back", "Pendlay row", ["lats", "rhomboids", "traps-mid"], ["teres-major", "traps-lower", "delt-rear", "erectors", "biceps-long", "biceps-short"]),
  ex("bent-over-row", "Rows & upper back", "Bent-over row", ["lats", "rhomboids", "traps-mid"], ["teres-major", "traps-lower", "delt-rear", "erectors", "biceps-long", "biceps-short", "wrist-flexor-radial", "wrist-flexor-ulnar"]),
  ex("seal-row", "Rows & upper back", "Seal row", ["lats", "rhomboids", "traps-mid"], ["teres-major", "traps-lower", "delt-rear", "biceps-long", "biceps-short"]),
  Object.assign(ex("meadows", "Rows & upper back", "Meadows row", ["lats", "teres-major"], ["rhomboids", "traps-mid", "delt-rear", "erectors", "biceps-long", "biceps-short"]), { uniDefault: true }),
  Object.assign(ex("cable-row-uni", "Rows & upper back", "Single-arm cable row", ["lats"], ["rhomboids", "traps-mid", "teres-major", "delt-rear", "biceps-long", "biceps-short"]), { uniDefault: true }),
  ex("straight-arm", "Vertical pulls", "Lat pullover (cable, straight bar)", ["lats"], ["teres-major", "triceps-long"]),
  ex("lat-pullover-machine", "Vertical pulls", "Lat pullover (machine)", ["lats"], ["teres-major", "triceps-long"]),
  ex("good-morning", "Hamstrings", "Good morning", ["erectors", "glute-max", "ham-sm", "ham-bflh"], ["adductors"]),
  ex("shrug", "Traps", "Shrugs", ["traps-upper"], ["traps-mid", "wrist-flexor-radial", "wrist-flexor-ulnar"]),
  ex("back-squat", "Quads", "Barbell back squat", ["quad-vl", "quad-vm", "quad-vi", "quad-rf", "glute-max"], ["adductors", "ham-sm", "ham-bflh", "erectors"]),
  ex("front-squat", "Quads", "Front squat", ["quad-vl", "quad-vm", "quad-vi", "quad-rf"], ["glute-max", "adductors", "erectors"]),
  ex("hack-squat", "Quads", "Hack squat", ["quad-vl", "quad-vm", "quad-vi"], ["quad-rf", "glute-max", "adductors"]),
  ex("pendulum-squat", "Quads", "Pendulum squat", ["quad-vl", "quad-vm", "quad-vi", "quad-rf"], ["glute-max"]),
  Object.assign(ex("lunge", "Quads", "Walking lunges", ["quad-vl", "quad-vm", "quad-vi", "glute-max"], ["quad-rf", "adductors", "glute-med", "ham-sm"]), { uniDefault: true }),
  Object.assign(ex("step-up", "Quads", "Step-ups", ["quad-vl", "quad-vm", "quad-vi", "glute-max"], ["quad-rf", "glute-med", "adductors"]), { uniDefault: true }),
  ex("sissy-squat", "Quads", "Sissy squat", ["quad-rf", "quad-vl", "quad-vm", "quad-vi"], []),
  ex("lying-curl", "Hamstrings", "Lying leg curl", ["ham-sm", "ham-bflh", "ham-bfsh"], ["calf-gastroc"]),
  ex("nordic", "Hamstrings", "Nordic curl", ["ham-sm", "ham-bflh", "ham-bfsh"], ["calf-gastroc", "glute-max"]),
  ex("bb-hip-thrust", "Glutes", "Barbell hip thrust", ["glute-max"], ["glute-med", "ham-sm", "ham-bflh"]),
  Object.assign(ex("glute-kickback", "Glutes", "Cable glute kickback", ["glute-max"], ["ham-sm", "ham-bflh"]), { uniDefault: true }),
  ex("pull-through", "Glutes", "Cable pull-through", ["glute-max", "ham-sm", "ham-bflh"], ["erectors", "adductors"]),
  ex("lp-calf", "Calves", "Leg press calf raise", ["calf-gastroc"], ["calf-soleus"]),
  ex("donkey-calf", "Calves", "Donkey calf raise", ["calf-gastroc"], ["calf-soleus"]),
  ex("ab-wheel", "Abs", "Ab wheel rollout", ["abs-upper", "abs-lower"], ["obliques", "lats", "erectors", "delt-front", "triceps-long"]),
  ex("plank", "Abs", "Plank", ["abs-upper", "abs-lower"], ["obliques", "delt-front", "glute-max"]),
  Object.assign(ex("copenhagen", "Abs", "Copenhagen plank", ["adductors", "obliques"], ["abs-lower"]), { uniDefault: true }),
  Object.assign(ex("side-plank", "Abs", "Side plank", ["obliques"], ["glute-med", "abs-upper", "abs-lower"]), { uniDefault: true }),
  Object.assign(ex("pallof", "Abs", "Pallof press", ["obliques"], ["abs-upper", "abs-lower", "delt-front"]), { uniDefault: true }),
  Object.assign(ex("woodchopper", "Abs", "Cable woodchopper", ["obliques"], ["abs-upper", "abs-lower", "delt-front", "delt-side"]), { uniDefault: true }),
  Object.assign(ex("side-bend", "Abs", "Side bends", ["obliques"], ["erectors"]), { uniDefault: true }),
);
// Exercises with an adjustable bench angle: muscle credit follows the chosen angle (degrees).
const ANGLE_OPTIONS = [0, 15, 30, 45, 60], ANGLE_DEFAULT = 30;
const CHEST_PRESS_TRI = ["triceps-long", "triceps-lateral", "triceps-medial"];
function chestAngle(a) {
  if (a <= 15) return [["chest-sternocostal"], ["chest-clavicular", "delt-front", ...CHEST_PRESS_TRI]];
  if (a <= 35) return [["chest-clavicular", "chest-sternocostal"], ["delt-front", ...CHEST_PRESS_TRI]];
  if (a <= 50) return [["chest-clavicular"], ["chest-sternocostal", "delt-front", ...CHEST_PRESS_TRI]];
  return [["chest-clavicular", "delt-front"], ["chest-sternocostal", ...CHEST_PRESS_TRI]];
}
const ANGLE_RULES = { "db-incline": chestAngle, "smith-incline": chestAngle };
// Vertical pulls (pulldowns, then pull-ups) are grouped together; rows are separate.
const GROUP_OVERRIDE = {
  "wide-pulldown": "Vertical pulls", "pulldown-sagittal": "Vertical pulls", "underhand-pulldown": "Vertical pulls",
  "pullups-frontal": "Vertical pulls", "pullups-neutral": "Vertical pulls", "chinups": "Vertical pulls",
  "high-row-sagittal": "Rows & upper back", "row-sagittal": "Rows & upper back", "tbar-row": "Rows & upper back", "upper-back-row": "Rows & upper back",
};
const GROUP_RANK = ["wide-pulldown", "pulldown-sagittal", "underhand-pulldown", "pullups-frontal", "pullups-neutral", "chinups", "high-row-sagittal", "row-sagittal", "tbar-row", "upper-back-row"];
LIBRARY.forEach(e => { if (GROUP_OVERRIDE[e.id]) e.group = GROUP_OVERRIDE[e.id]; });
const ranked = LIBRARY.filter(e => GROUP_RANK.includes(e.id)).sort((a, b) => GROUP_RANK.indexOf(a.id) - GROUP_RANK.indexOf(b.id));
{ let k = 0; for (let i = 0; i < LIBRARY.length; i++) if (GROUP_RANK.includes(LIBRARY[i].id)) LIBRARY[i] = ranked[k++]; }

// ---- muscle heads / regions ----
// Older broad groups expand into their heads; then specific exercises get a more precise bias.
// These biases are approximations from general EMG and hypertrophy research and are debated. Editable in the app (Body tab).
const LEGACY = {
  triceps: ["triceps-long", "triceps-lateral", "triceps-medial"], biceps: ["biceps-long", "biceps-short"],
  quads: ["quad-rf", "quad-vl", "quad-vm", "quad-vi"], hamstrings: ["ham-sm", "ham-bflh", "ham-bfsh"],
  glutes: ["glute-max"], calves: ["calf-gastroc", "calf-soleus"],
  "upper-back": ["rhomboids", "traps-mid"], abs: ["abs-upper", "abs-lower"],
  forearm: ["wrist-flexor-radial", "wrist-flexor-ulnar"], "forearm-flexors": ["wrist-flexor-radial", "wrist-flexor-ulnar"],
  "forearm-extensors": ["ext-carpi-radialis", "ext-digitorum", "ext-carpi-ulnaris"],
};
const BIAS = {
  "reverse-fly": [["delt-rear"], ["rhomboids", "traps-mid", "infra-teres-minor"]],
  "wide-pulldown": [["lats"], ["biceps-long", "biceps-short", "teres-major", "traps-lower"]],
  "pulldown-sagittal": [["lats"], ["biceps-long", "biceps-short", "teres-major", "traps-lower"]],
  "underhand-pulldown": [["lats"], ["biceps-long", "biceps-short", "teres-major", "traps-lower"]],
  "pullups-frontal": [["lats"], ["biceps-long", "biceps-short", "teres-major", "traps-lower"]],
  "pullups-neutral": [["lats"], ["biceps-long", "biceps-short", "teres-major", "traps-lower"]],
  "chinups": [["lats"], ["biceps-long", "biceps-short", "teres-major", "traps-lower"]],
  "high-row-sagittal": [["lats"], ["teres-major", "rhomboids", "traps-mid", "delt-rear", "biceps-long", "biceps-short"]],
  "row-sagittal": [["lats"], ["teres-major", "rhomboids", "traps-mid", "delt-rear", "biceps-long", "biceps-short"]],
  "tbar-row": [["rhomboids", "traps-mid", "lats"], ["traps-upper", "traps-lower", "teres-major", "delt-rear", "biceps-long", "biceps-short", "erectors"]],
  "upper-back-row": [["rhomboids", "traps-mid", "delt-rear"], ["infra-teres-minor", "traps-upper", "traps-lower", "lats", "biceps-long", "biceps-short"]],
  "cable-crunch": [["abs-upper", "abs-lower"], ["obliques"]],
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
  if (b) { e.primary = grow(b[0]); e.secondary = grow(b[1]); }
  e.secondary = e.secondary.filter(m => !e.primary.includes(m));
}

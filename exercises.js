// Exercise library. Each variant is its own entry with its own history.
// "muscles" is kept for the later body-diagram feature: [primary list, secondary list].
const ex = (id, group, name, primary, secondary, note) => ({ id, group, name, primary, secondary: secondary || [], note: note || "" });

const TP = "Total Press (Panatta): https://www.panattasport.com/it/fit-evo/total-press/";
const LIBRARY = [
  // CHEST
  ex("bb-bench", "Chest", "Barbell flat bench press", ["chest-sternocostal"], ["chest-clavicular", "delt-front", "triceps"]),
  ex("pec-fly-machine", "Chest", "Plate loaded fly machine", ["chest-sternocostal"], ["chest-clavicular", "delt-front"], "https://www.diamondfitnesspro.com/en/products/dap-incline-peck-fly/"),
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
  ex("forearm-supination", "Biceps", "Forearm supination", ["forearm"]),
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
  ex("smith-sldl", "Hamstrings", "Smith machine SLDL", ["hamstrings"], ["glutes"]),
  // CALVES
  ex("calf-seated", "Calves", "Seated calf raise", ["calves"]),
  ex("calf-standing", "Calves", "Standing calf raise", ["calves"]),
];
const GROUP_ORDER = ["Chest", "Shoulders", "Triceps", "Biceps", "Lats", "Upper back", "Abs", "Quads", "Hamstrings", "Glutes", "Calves"];

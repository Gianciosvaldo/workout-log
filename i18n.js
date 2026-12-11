// Italian translation. English text in the app is translated at display time by exact match (plus a few patterns),
// so stored data stays language independent. Exercise and muscle names below are my translations; review them.
const IT = {
  // navigation and workout
  "Workout": "Allenamento", "Body": "Corpo", "Progress": "Progressi", "History": "Storico", "Settings": "Impostazioni",
  "No workout in progress.": "Nessun allenamento in corso.",
  "Date and time (change it to log a past workout)": "Data e ora (cambiala per registrare un allenamento passato)",
  "Start workout": "Inizia allenamento", "Date and time of this workout": "Data e ora di questo allenamento",
  "Changing this moves the whole workout. To log a different day, tap Finish workout first, then Start workout.": "Cambiarla sposta l'intero allenamento. Per registrare un altro giorno, tocca prima Termina allenamento, poi Inizia allenamento.",
  "+ Add exercise": "+ Aggiungi esercizio", "Discard": "Scarta", "Finish workout": "Termina allenamento",
  "Session notes (general thoughts)": "Note sulla sessione (considerazioni generali)", "Session notes": "Note sulla sessione",
  "How did the session go?": "Com'è andata la sessione?", "Swap": "Cambia", "Both sides": "Entrambi i lati", "One side": "Un lato",
  "Bench incline": "Inclinazione panca", "Flat": "Piana", "No previous sets": "Nessuna serie precedente", "+ Add set": "+ Aggiungi serie",
  "Notes": "Note", "Notes for this exercise (setup, how it felt…)": "Note per questo esercizio (regolazioni, sensazioni…)",
  "reps": "rip", "Search exercises": "Cerca esercizi", "Close": "Chiudi", "+ New exercise": "+ Nuovo esercizio", "No match.": "Nessun risultato.", "Other": "Altro",
  // progress
  "Finish a workout to see progress here.": "Termina un allenamento per vedere i progressi qui.", "Progressing": "In progresso", "Not enough data": "Dati insufficienti",
  "Based on estimated 1RM of your best set each session (weight × (1 + (reps + RIR) / 30)). Rep ranges above about 10 make this less accurate.": "Basato sull'1RM stimato della tua serie migliore di ogni sessione (peso × (1 + (rip + RIR) / 30)). Sopra circa 10 ripetizioni la stima è meno accurata.",
  "Date": "Data", "Best set": "Serie migliore", "Est. 1RM": "1RM stimato", "Sets": "Serie", "Need 2+ sessions for a chart": "Servono almeno 2 sessioni per il grafico",
  // history
  "No finished workouts yet.": "Nessun allenamento completato.", "Delete": "Elimina", "Edit": "Modifica",
  // settings
  "Language": "Lingua", "Unit": "Unità", "Stall after N sessions without a new best": "Stallo dopo N sessioni senza un nuovo record",
  "Body diagram: recovery window (hours)": "Schema corporeo: finestra di recupero (ore)", "Credit for secondary muscles (0 to 1)": "Credito per i muscoli secondari (da 0 a 1)",
  "Backup": "Backup", "Your data lives only in this browser. Clearing Safari data or deleting the app erases it. Export a backup regularly.": "I tuoi dati sono salvati solo in questo browser. Cancellare i dati di Safari o eliminare l'app li cancella. Esporta un backup regolarmente.",
  "Export backup": "Esporta backup", "Export CSV": "Esporta CSV", "Restore from backup": "Ripristina da backup",
  // body
  "rested": "riposato", "some": "un po'", "heavy": "molto", "FRONT": "DAVANTI", "BACK": "DIETRO",
  "Edit muscles for an exercise": "Modifica i muscoli di un esercizio",
  "Which muscles each exercise credits is my approximation from general research and is debated. You can change it per exercise.": "I muscoli accreditati a ogni esercizio sono un'approssimazione basata sulla ricerca generale e sono discutibili. Puoi cambiarli per ogni esercizio.",
  "Muscle": "Muscolo", "Last trained": "Ultimo allenamento", "Weighted sets in window": "Serie ponderate nella finestra", "never": "mai",
  "none": "nessuno", "primary": "primario", "secondary": "secondario", "Save": "Salva", "Reset to default": "Ripristina predefinito", "Cancel": "Annulla",
  // alerts, confirms, prompts
  "Could not save! Storage may be full or blocked. Export a backup now.": "Impossibile salvare! Lo spazio potrebbe essere pieno o bloccato. Esporta subito un backup.",
  "Pick a date and time that is not in the future.": "Scegli una data e un'ora non future.", "Finish or discard the workout in progress first.": "Prima termina o scarta l'allenamento in corso.",
  "Discard this workout?": "Scartare questo allenamento?", "Remove this exercise and its sets?": "Rimuovere questo esercizio e le sue serie?",
  "New exercise name": "Nome del nuovo esercizio", "Delete this workout permanently?": "Eliminare definitivamente questo allenamento?",
  "Replace ALL current data with this backup?": "Sostituire TUTTI i dati attuali con questo backup?", "That file is not a valid backup.": "Questo file non è un backup valido.",
  "Muscle group (e.g. Chest, Lats, Quads)": "Gruppo muscolare (es. Petto, Dorsali, Quadricipiti)",
  "Move this whole workout to the new date?": "Spostare l'intero allenamento alla nuova data?",
  "To log a different day instead, press Cancel, tap Finish workout, then Start workout.": "Per registrare invece un altro giorno, premi Annulla, tocca Termina allenamento, poi Inizia allenamento.",
  // groups
  "Chest": "Petto", "Shoulders": "Spalle", "Triceps": "Tricipiti", "Biceps": "Bicipiti", "Vertical pulls": "Trazioni verticali", "Rows & upper back": "Rematori e parte alta della schiena", "Abs": "Addominali",
  "Quads": "Quadricipiti", "Hamstrings": "Femorali", "Glutes": "Glutei", "Calves": "Polpacci", "Deadlifts": "Stacchi", "Traps": "Trapezi",
  // muscles
  "Chest, upper (clavicular)": "Petto alto (clavicolare)", "Chest, mid/lower (sternocostal)": "Petto medio/basso (sternocostale)", "Front delts": "Deltoidi anteriori", "Side delts": "Deltoidi laterali", "Rear delts": "Deltoidi posteriori",
  "Triceps, long head": "Tricipite, capo lungo", "Triceps, lateral head": "Tricipite, capo laterale", "Triceps, medial head": "Tricipite, capo mediale",
  "Biceps, long head": "Bicipite, capo lungo", "Biceps, short head": "Bicipite, capo breve", "Brachialis": "Brachiale", "Brachioradialis": "Brachioradiale", "Pronator teres": "Pronatore rotondo",
  "Wrist flexors, radial (FCR)": "Flessori del polso, radiale (FCR)", "Wrist/finger flexors, ulnar (FCU)": "Flessori polso/dita, ulnare (FCU)",
  "Wrist extensors, radial (ECRL/ECRB)": "Estensori del polso, radiali (ECRL/ECRB)", "Finger extensors (digitorum)": "Estensore comune delle dita", "Wrist extensor, ulnar (ECU)": "Estensore ulnare del carpo (ECU)",
  "Lats": "Gran dorsale", "Traps, upper": "Trapezio superiore", "Traps, mid": "Trapezio medio", "Traps, lower": "Trapezio inferiore", "Rhomboids": "Romboidi", "Teres major": "Grande rotondo",
  "Infraspinatus / teres minor": "Infraspinato / piccolo rotondo", "Erectors (lower back)": "Erettori spinali (lombari)", "Abs, upper": "Addominali alti", "Abs, lower": "Addominali bassi", "Obliques": "Obliqui", "Serratus anterior": "Dentato anteriore",
  "Quads, rectus femoris": "Quadricipiti, retto femorale", "Quads, vastus lateralis": "Quadricipiti, vasto laterale", "Quads, vastus medialis": "Quadricipiti, vasto mediale", "Quads, vastus intermedius": "Quadricipiti, vasto intermedio",
  "Adductors": "Adduttori", "Hamstrings, semitendinosus/membranosus": "Femorali, semitendinoso/semimembranoso", "Hamstrings, biceps femoris long head": "Femorali, bicipite femorale capo lungo",
  "Hamstrings, biceps femoris short head": "Femorali, bicipite femorale capo breve", "Glute max": "Grande gluteo", "Glute med/min": "Medio/piccolo gluteo",
  "Calves, gastrocnemius": "Polpacci, gastrocnemio", "Calves, soleus": "Polpacci, soleo", "Tibialis anterior": "Tibiale anteriore",
  // additions
  "Push-ups": "Piegamenti (push-up)",
  "Decline bench press": "Panca declinata",
  "Close-grip bench press": "Panca presa stretta",
  "Dumbbell pullover": "Pullover con manubrio",
  "Landmine press": "Landmine press",
  "Y-raise": "Alzate a Y",
  "Face pull": "Face pull",
  "Front raise": "Alzate frontali",
  "Arnold press": "Arnold press",
  "Upright row": "Tirate al mento",
  "JM press": "JM press",
  "Skull crushers": "Skull crusher",
  "Incline dumbbell curl": "Curl su panca inclinata con manubri",
  "Spider curl": "Spider curl",
  "Wrist curl": "Curl per i polsi",
  "Reverse wrist curl": "Curl inverso per i polsi",
  "Pendlay row": "Rematore Pendlay",
  "Seal row": "Seal row",
  "Meadows row": "Meadows row",
  "Single-arm cable row": "Rematore ai cavi a un braccio",
  "Lat pullover (cable, straight bar)": "Pullover per i dorsali (cavo, barra dritta)", "Lat pullover (machine)": "Pullover per i dorsali (macchina)", "Bent-over row": "Rematore con bilanciere (busto flesso)",
  "Good morning": "Good morning",
  "Shrugs": "Scrollate di spalle",
  "Kelso shrug": "Kelso shrug",
  "Keenan flap": "Keenan flap",
  "Barbell back squat": "Squat con bilanciere",
  "Front squat": "Squat frontale",
  "Hack squat": "Hack squat",
  "Pendulum squat": "Pendulum squat",
  "Walking lunges": "Affondi camminati",
  "Step-ups": "Step-up",
  "Sissy squat": "Sissy squat",
  "Lying leg curl": "Leg curl da sdraiato",
  "Nordic curl": "Nordic curl",
  "Barbell hip thrust": "Hip thrust con bilanciere",
  "Cable glute kickback": "Kickback per i glutei ai cavi",
  "Cable pull-through": "Pull-through ai cavi",
  "Leg press calf raise": "Calf raise alla leg press",
  "Donkey calf raise": "Donkey calf raise",
  "Ab wheel rollout": "Ab wheel (ruota addominale)",
  "Plank": "Plank",
  "Copenhagen plank": "Plank di Copenaghen",
  "Side plank": "Plank laterale",
  "Pallof press": "Pallof press",
  "Cable woodchopper": "Woodchopper ai cavi",
  "Side bends": "Flessioni laterali",
  "Forearms": "Avambracci",
  "Primary": "Primari",
  "Secondary": "Secondari",
  "No muscles assigned": "Nessun muscolo assegnato",
  // exercises
  "Barbell flat bench press": "Panca piana con bilanciere", "Plate loaded fly machine": "Pectoral machine a dischi", "Machine chest press (converging)": "Chest press machine (convergente)",
  "Total Press, setting 3 (parallel to floor)": "Total Press, posizione 3 (parallela al pavimento)", "Dumbbell chest press (adjustable incline)": "Panca con manubri (inclinazione regolabile)",
  "Smith machine chest press (adjustable incline)": "Panca al multipower (inclinazione regolabile)", "Total Press, setting 2 (40° incline)": "Total Press, posizione 2 (inclinazione 40°)",
  "Pec deck": "Pec deck", "Dumbbell fly": "Croci con manubri",
  "Cable chest fly, high to low": "Croci ai cavi, dall'alto verso il basso", "Cable chest fly, mid": "Croci ai cavi, a metà altezza", "Cable chest fly, low to high": "Croci ai cavi, dal basso verso l'alto",
  "Dumbbell shoulder press": "Lento avanti con manubri", "Smith machine shoulder press": "Lento avanti al multipower", "Total Press, setting 1 (upright)": "Total Press, posizione 1 (verticale)",
  "Cable lateral raise, standard handle": "Alzate laterali ai cavi, maniglia standard", "Cable lateral raise, cuffed at wrist": "Alzate laterali ai cavi, cavigliera al polso",
  "Cable lateral raise, cuffed at elbow": "Alzate laterali ai cavi, cavigliera al gomito", "Dumbbell lateral raise": "Alzate laterali con manubri", "Machine lateral raise": "Alzate laterali alla macchina", "Reverse fly": "Croci inverse",
  "Weighted dips": "Dip zavorrati", "French press machine": "French press alla macchina", "Overhead extension": "Estensioni sopra la testa", "Dumbbell kickback": "Kickback con manubrio",
  "Cable extension (arm to side), pronated grip, standard handle": "Estensioni ai cavi (braccio lungo il fianco), presa prona, maniglia standard",
  "Cable extension (arm to side), pronated grip, wrist cuff": "Estensioni ai cavi (braccio lungo il fianco), presa prona, cavigliera al polso",
  "Cable extension (arm to side), neutral grip, standard handle": "Estensioni ai cavi (braccio lungo il fianco), presa neutra, maniglia standard",
  "Cable extension (arm to side), neutral grip, wrist cuff": "Estensioni ai cavi (braccio lungo il fianco), presa neutra, cavigliera al polso",
  "Cable extension (arm to side), supinated grip, standard handle": "Estensioni ai cavi (braccio lungo il fianco), presa supina, maniglia standard",
  "Cable extension (arm to side), supinated grip, wrist cuff": "Estensioni ai cavi (braccio lungo il fianco), presa supina, cavigliera al polso",
  "Dumbbell preacher curl": "Curl alla panca Scott con manubrio", "Machine preacher curl": "Curl alla macchina Scott", "Cable curl": "Curl ai cavi", "Hammer curl": "Curl a martello", "Reverse curl": "Curl inverso", "Forearm supination": "Supinazione dell'avambraccio",
  "Abduction": "Abduzioni", "Machine hip thrust": "Hip thrust alla macchina",
  "Wide grip frontal plane pulldown": "Lat machine presa larga (piano frontale)", "Frontal plane pull ups (weighted)": "Trazioni sul piano frontale (zavorrate)", "Sagittal plane pulldown": "Lat machine sul piano sagittale",
  "Underhand lat pulldown": "Lat machine presa supina", "Neutral grip / sagittal plane pull ups (weighted)": "Trazioni presa neutra / piano sagittale (zavorrate)", "Chin ups": "Trazioni presa supina",
  "Sagittal plane high row": "Pulley alto sul piano sagittale", "Sagittal plane row": "Rematore sul piano sagittale", "T bar row": "Rematore con T-bar", "Upper back row (transverse plane)": "Rematore per la parte alta della schiena (piano trasversale)",
  "Cable crunches": "Crunch ai cavi", "Crunches": "Crunch", "Leg raises": "Sollevamenti gambe", "Russian twists": "Russian twist",
  "Leg press": "Leg press", "Quad extension": "Leg extension", "Adduction": "Adduzioni", "Bulgarian split squat": "Affondo bulgaro",
  "Ham curl, seated": "Leg curl da seduto", "Ham curl, standing": "Leg curl in piedi", "Smith machine SLDL": "Stacco a gambe tese al multipower", "45 degree back extension": "Estensioni lombari a 45°",
  "Barbell SLDL": "Stacco a gambe tese con bilanciere", "Barbell RDL": "Stacco rumeno con bilanciere",
  "Seated calf raise": "Calf raise da seduto", "Standing calf raise": "Calf raise in piedi", "Tibialis raise": "Sollevamenti tibiale", "Deadlift": "Stacco da terra", "Sumo deadlift": "Stacco sumo",
};
const IT_RULES = [
  [/^Last workout: (.*), (\d+) exercises\.$/, (m, d, n) => `Ultimo allenamento: ${d}, ${n} ${n === "1" ? "esercizio" : "esercizi"}.`],
  [/^Last \((.*)\): (.*)$/, (m, d, r) => `Ultimo (${d}): ${r}`],
  [/^Stalled \((\d+) sessions\)$/, (m, n) => `In stallo (${n} sessioni)`],
  [/^est\. 1RM (\d+)$/, (m, n) => `1RM stim. ${n}`],
  [/^App version: (.*)$/, (m, v) => `Versione app: ${v}`],
  [/^(\d+) h ago$/, (m, n) => `${n} h fa`], [/^(\d+) d ago$/, (m, n) => `${n} g fa`],
  [/^Each set adds to its muscles \(secondary muscles count ([\d.]+)\) and fades to white over (\d+) hours\. White means not trained in that window, so ready again\. These credits are estimates\.$/,
    (m, a, b) => `Ogni serie si somma ai suoi muscoli (i muscoli secondari contano ${a}) e sfuma verso il bianco in ${b} ore. Bianco significa non allenato in quella finestra, quindi di nuovo pronto. Questi crediti sono stime.`],
  [/^(.*) · one side at a time$/, (m, g) => `${trText(g)} · un lato alla volta`],
  [/^(.*?) \(one side\)( \d+°)?$/, (m, n, a) => `${trText(n)} (un lato)${a || ""}`],
  [/^(.*) (\d+°)$/, (m, n, a) => IT[n] ? `${IT[n]} ${a}` : m],
];
function trText(s) {
  if (IT[s]) return IT[s];
  for (const [re, f] of IT_RULES) { const m = s.match(re); if (m) return f(...m); }
  return s;
}
function T(s) { return typeof state !== "undefined" && state.lang === "it" ? trText(s) : s; }
function translateNode(n) {
  if (n.nodeType === 3) {
    if (n.parentNode && n.parentNode.nodeName === "TEXTAREA") return;
    const core = n.nodeValue.trim(); if (!core) return;
    const t = trText(core); if (t !== core) n.nodeValue = n.nodeValue.replace(core, t);
  } else if (n.nodeType === 1) {
    if (n.nodeName === "TEXTAREA" || n.nodeName === "SCRIPT") { if (n.placeholder) n.placeholder = trText(n.placeholder); return; }
    if (n.placeholder) n.placeholder = trText(n.placeholder);
    n.childNodes.forEach(translateNode);
  }
}
new MutationObserver(muts => {
  if (typeof state === "undefined" || state.lang !== "it") return;
  muts.forEach(m => m.addedNodes.forEach(translateNode));
}).observe(document.documentElement, { childList: true, subtree: true });
// community (Social tab)
Object.assign(IT, {
  "Social": "Social", "Join the community?": "Vuoi unirti alla community?",
  "See when others hit a PR, compare lifts and keep a logging streak. You can also join later from the Social tab.": "Vedi quando gli altri fanno un record, confronta i carichi e mantieni una serie di giorni di allenamento. Puoi unirti anche più tardi dalla scheda Social.",
  "Your name": "Il tuo nome", "Add photo (optional)": "Aggiungi foto (facoltativa)", "Change photo": "Cambia foto", "Remove photo": "Rimuovi foto",
  "Anyone with the app link can see your name, photo, best lifts, PRs and streak. Your full workout history stays on this phone.": "Chiunque abbia il link dell'app può vedere il tuo nome, la foto, i tuoi migliori carichi, i record e la serie di giorni. Lo storico completo degli allenamenti resta su questo telefono.",
  "Not now": "Non ora", "Join": "Unisciti", "Save": "Salva", "Saving…": "Salvataggio…", "Loading…": "Caricamento…",
  "Could not connect. Check your internet and try again.": "Connessione non riuscita. Controlla internet e riprova.", "Could not read that photo.": "Impossibile leggere la foto.",
  "The community isn't set up yet.": "La community non è ancora configurata.",
  "Join to see others' PRs, compare lifts and show your streak.": "Unisciti per vedere i record degli altri, confrontare i carichi e mostrare la tua serie di giorni.",
  "Compare": "Confronta", "Recent PRs": "Record recenti", "Logging streak": "Serie di giorni", "days": "giorni",
  "Log on consecutive days to start a streak": "Registra allenamenti in giorni consecutivi per iniziare una serie",
  "No PRs yet. Finish a workout with a new best and it shows up here.": "Ancora nessun record. Termina un allenamento con un nuovo record e apparirà qui.",
  "No lifts shared yet.": "Nessun carico condiviso.", "Ranked by estimated 1RM. Numbers are self-reported and not adjusted for bodyweight.": "Classifica per 1RM stimato. I numeri sono inseriti dagli utenti e non tengono conto del peso corporeo.",
  "Leave community": "Lascia la community",
  "Leave the community? Your name, photo, shared lifts and PRs are deleted from the server. Your workouts on this phone are not touched.": "Lasciare la community? Nome, foto, carichi condivisi e record vengono cancellati dal server. Gli allenamenti su questo telefono restano.",
  "est. 1RM": "1RM stim.", "Members": "Membri", "you": "tu", "lifts shared": "carichi condivisi", "lift shared": "carico condiviso",
  "Only people who logged this exercise appear here.": "Qui compare solo chi ha registrato questo esercizio.",
});
IT_RULES.push([/^(\d+) min ago$/, (m, n) => `${n} min fa`]);
// stress-test fixes (backup reminder, edit/cancel, unit conversion, restore, bodyweight progress)
Object.assign(IT, {
  "Something went wrong showing this page. Your data has not been changed.": "Si è verificato un errore nel mostrare questa pagina. I tuoi dati non sono stati modificati.",
  "Back up your data": "Fai un backup dei tuoi dati",
  "You have never exported a backup. If Safari data is cleared, your workouts are lost.": "Non hai mai esportato un backup. Se i dati di Safari vengono cancellati, perdi i tuoi allenamenti.",
  "Editing a past workout. Changes save as you type. Cancel edit puts it back as it was.": "Stai modificando un allenamento passato. Le modifiche si salvano mentre scrivi. Annulla modifica lo riporta com'era.",
  "Undo your changes to this workout?": "Annullare le modifiche a questo allenamento?", "Cancel edit": "Annulla modifica",
  "Nothing was logged. Delete this empty workout?": "Non hai registrato nulla. Eliminare questo allenamento vuoto?",
  "Convert all logged weights to the new unit?": "Convertire tutti i pesi registrati nella nuova unità?",
  "OK converts them (100 kg becomes 220.5 lb). Cancel keeps the numbers as they are and only changes the label.": "OK li converte (100 kg diventano 220,5 lb). Annulla lascia i numeri come sono e cambia solo l'etichetta.",
  "Go back to the data you had before the last restore?": "Tornare ai dati che avevi prima dell'ultimo ripristino?", "Undo last restore": "Annulla ultimo ripristino",
  "No backup exported yet.": "Nessun backup esportato.", "workouts in the backup.": "allenamenti nel backup.",
  "Your current data is kept so you can undo this in Settings.": "I dati attuali vengono conservati, così puoi annullare da Impostazioni.",
  "Bodyweight: scored by reps + RIR of your best set.": "Corpo libero: valutato con ripetizioni + RIR della serie migliore.", "Reps + RIR": "Rip + RIR", "Save changes": "Salva modifiche",
});
IT_RULES.push(
  [/^Last backup: (.*?)\. (\d+) workouts since then are only on this phone\.$/, (m, d, n) => `Ultimo backup: ${d}. ${n} allenamenti da allora sono solo su questo telefono.`],
  [/^Last backup: (.*)$/, (m, d) => `Ultimo backup: ${d}`],
  [/^est\. 1RM (\d+)$/, (m, n) => `1RM stim. ${n}`], [/^reps (\d+)$/, (m, n) => `rip ${n}`]);
// report items 12-17: warm-ups, typo checks, swap, custom exercises
Object.assign(IT, {
  "Tap a set number to mark it as a warm-up (W). Warm-ups don't count toward progress.": "Tocca il numero di una serie per segnarla come riscaldamento (W). Il riscaldamento non conta nei progressi.",
  "Move the sets you already logged to the new exercise?": "Spostare le serie già registrate sul nuovo esercizio?",
  "OK moves them. Cancel adds the new exercise below and keeps these sets here.": "OK le sposta. Annulla aggiunge il nuovo esercizio sotto e lascia qui queste serie.",
  "set": "serie", "These look like typos:": "Questi valori sembrano errori di battitura:", "Save anyway? Cancel to go back and fix them.": "Salvare comunque? Annulla per tornare indietro e correggerli.",
  "warm-up": "riscaldamento", "Exercise name": "Nome esercizio", "Edit exercise": "Modifica esercizio", "New exercise": "Nuovo esercizio", "Group": "Gruppo",
  "New group…": "Nuovo gruppo…", "Enter a name.": "Inserisci un nome.", "New group name": "Nome del nuovo gruppo",
  "Choose which muscles this exercise works so it shows on the Body diagram. You can skip this and do it later from the Body tab.": "Scegli quali muscoli lavora questo esercizio, così appare nello schema corporeo. Puoi saltare e farlo più tardi dalla scheda Corpo.",
  "Your exercises": "I tuoi esercizi", "removed from the list": "rimosso dall'elenco", "Restore": "Ripristina", "Delete this exercise?": "Eliminare questo esercizio?",
  "This exercise is in your history, so it will be removed from the exercise list but kept in past workouts.": "Questo esercizio è nel tuo storico: verrà tolto dall'elenco ma resterà negli allenamenti passati.",
});
IT["Only people who logged this exercise and used the app in the last 60 days appear here."] = "Qui compare solo chi ha registrato questo esercizio e ha usato l'app negli ultimi 60 giorni.";
// new features: rest timer, bodyweight, timed holds, templates, weekly volume
Object.assign(IT, {
  "Rest": "Recupero", "Rest over": "Recupero finito", "Optional features": "Funzioni facoltative",
  "Rest timer (starts when you tap + Add set)": "Timer di recupero (parte quando tocchi + Aggiungi serie)", "Rest time (seconds)": "Tempo di recupero (secondi)",
  "Track bodyweight (counted in pull-ups, chin-ups, dips and push-ups)": "Registra il peso corporeo (conteggiato in trazioni, dip e piegamenti)",
  "Optional. Used for pull-ups, dips and push-ups.": "Facoltativo. Usato per trazioni, dip e piegamenti.", "Bodyweight": "Peso corporeo",
  "Timed hold: scored by your longest hold.": "Tenuta a tempo: valutata con la tenuta più lunga.", "Seconds": "Secondi", "sec": "sec",
  "Timed hold (log seconds instead of reps)": "Tenuta a tempo (registra secondi invece di ripetizioni)",
  "Start from a template": "Inizia da un modello", "Delete this template?": "Eliminare questo modello?",
  "Template name (e.g. Push day)": "Nome del modello (es. Giorno spinta)", "Save exercises as a template": "Salva gli esercizi come modello",
  "Saved. It appears on the Workout screen when no workout is running.": "Salvato. Compare nella schermata Allenamento quando non c'è un allenamento in corso.",
  "Weekly volume (last 7 days)": "Volume settimanale (ultimi 7 giorni)",
});
IT_RULES.push(
  [/^Last: ([\d.,]+) (kg|lb)\. Leave empty to reuse it\.$/, (m, v, u) => `Ultimo: ${v} ${u}. Lascia vuoto per riusarlo.`],
  [/^Bodyweight \((kg|lb)\)$/, (m, u) => `Peso corporeo (${u})`], [/^Latest: (.*)$/, (m, v) => `Ultimo: ${v}`],
  [/^Includes (\d+)% of your bodyweight \(the share this exercise usually moves\)\.$/, (m, n) => `Include il ${n}% del tuo peso corporeo (la quota che questo esercizio sposta di solito).`],
  [/^Hard sets per muscle\. Many programs aim for about 10 to 20 a week \(shaded band\)\. Secondary muscles count ([\d.]+)\.$/, (m, a) => `Serie allenanti per muscolo. Molti programmi puntano a circa 10-20 a settimana (fascia evidenziata). I muscoli secondari contano ${a}.`],
  [/^Rest (\d+:\d\d)$/, (m, t) => `Recupero ${t}`], [/^Rest over (\+\d+:\d\d)$/, (m, t) => `Recupero finito ${t}`]);
// workout library
Object.assign(IT, {
  "My workouts": "I miei allenamenti", "+ New workout": "+ Nuovo allenamento", "New workout": "Nuovo allenamento", "Edit workout": "Modifica allenamento",
  "Build workouts you repeat (e.g. Push day) and start them with one tap. Exercises, order and sets × reps targets are filled in for you.": "Crea gli allenamenti che ripeti (es. Giorno spinta) e avviali con un tocco. Esercizi, ordine e obiettivi serie × ripetizioni vengono inseriti per te.",
  "Workout name (e.g. Push day)": "Nome allenamento (es. Giorno spinta)", "No exercises yet. Add them in the order you do them.": "Nessun esercizio. Aggiungili nell'ordine in cui li fai.",
  "Sets and reps are optional targets. Starting the workout creates that many set rows.": "Serie e ripetizioni sono obiettivi facoltativi. Avviando l'allenamento si crea quel numero di righe.",
  "Delete this workout plan? Logged workouts are not affected.": "Eliminare questo allenamento? Gli allenamenti registrati non cambiano.",
  "Give the workout a name.": "Dai un nome all'allenamento.", "Add at least one exercise.": "Aggiungi almeno un esercizio.", "Target": "Obiettivo", "Reps": "Ripetizioni", "one side": "un lato",
});
IT_RULES.push([/^▶ (.*)$/, (m, n) => `▶ ${n}`]);
// home-screen tip
Object.assign(IT, {
  "Nice first workout!": "Primo allenamento fatto!", "Add to home screen": "Aggiungi alla schermata Home",
  "Enjoying the app? Add it to your home screen so it opens in one tap like a normal app, full screen and without typing the link.": "Ti piace l'app? Aggiungila alla schermata Home: si apre con un tocco come una normale app, a schermo intero e senza digitare il link.",
  "Open this page in Safari.": "Apri questa pagina in Safari.",
  "Tap the Share button (the square with an arrow, at the bottom or top of the screen).": "Tocca il pulsante Condividi (il quadrato con la freccia, in basso o in alto).",
  "Scroll down and tap \"Add to Home Screen\", then \"Add\".": "Scorri e tocca \"Aggiungi alla schermata Home\", poi \"Aggiungi\".",
  "Open this page in Chrome.": "Apri questa pagina in Chrome.", "Tap the ⋮ menu at the top right.": "Tocca il menu ⋮ in alto a destra.",
  "Tap \"Install app\" or \"Add to Home screen\", then confirm.": "Tocca \"Installa app\" o \"Aggiungi a schermata Home\", poi conferma.",
  "On iPhone the home-screen app keeps its own copy of your data. To move what you logged here: Settings → Export backup now, then open the new icon and use Settings → Restore from backup.": "Su iPhone l'app nella schermata Home ha una copia separata dei dati. Per portare ciò che hai registrato qui: Impostazioni → Esporta backup ora, poi apri la nuova icona e usa Impostazioni → Ripristina da backup.",
  "Don't show again": "Non mostrare più", "How to add the app to your home screen": "Come aggiungere l'app alla schermata Home",
});
// transfer code
Object.assign(IT, {
  "Already used the app in Safari or on another phone?": "Hai già usato l'app in Safari o su un altro telefono?", "Bring my workouts and profile over": "Porta qui allenamenti e profilo",
  "Your profile was moved to another app with a transfer code. It's active there now.": "Il tuo profilo è stato spostato in un'altra app con un codice di trasferimento. Ora è attivo lì.",
  "I didn't paste it: use my profile here again": "Non l'ho incollato: usa di nuovo il profilo qui",
  "It's already in use in the other app, so it can't come back here. Copy a transfer code from that app instead.": "È già in uso nell'altra app, quindi non può tornare qui. Copia invece un codice di trasferimento da quell'app.",
  "Already have a profile? Paste a transfer code": "Hai già un profilo? Incolla un codice di trasferimento",
  "Bring your data along": "Porta con te i dati",
  "On iPhone the home-screen app starts empty (it has its own storage). Before opening it: tap Copy transfer code below. Then open the new icon, go to Settings → Paste transfer code.": "Su iPhone l'app nella schermata Home parte vuota (ha una memoria separata). Prima di aprirla tocca Copia codice di trasferimento qui sotto. Poi apri la nuova icona e vai in Impostazioni → Incolla codice di trasferimento.",
  "Copy transfer code": "Copia codice di trasferimento", "Paste transfer code": "Incolla codice di trasferimento",
  "Move to the home-screen app or a new phone": "Passa all'app nella schermata Home o a un nuovo telefono",
  "Copies your workouts, settings, plans and community profile. Paste it in the other app (iPhone keeps Safari and the home-screen app separate).": "Copia allenamenti, impostazioni, piani e profilo della community. Incollalo nell'altra app (su iPhone Safari e l'app nella schermata Home sono separati).",
  "Used the app in Safari before?": "Hai già usato l'app in Safari?",
  "This home-screen app has its own storage. In Safari open the app, go to Settings → Copy transfer code, then come back here.": "Quest'app nella schermata Home ha una memoria separata. In Safari apri l'app, vai in Impostazioni → Copia codice di trasferimento, poi torna qui.",
  "I'm new": "Sono nuovo", "Transfer code copied": "Codice di trasferimento copiato", "Copy this transfer code": "Copia questo codice di trasferimento",
  "Now open the other app (e.g. the home-screen icon), go to Settings → Paste transfer code.": "Ora apri l'altra app (es. l'icona nella schermata Home) e vai in Impostazioni → Incolla codice di trasferimento.",
  "Select all the text below and copy it, then open the other app and go to Settings → Paste transfer code.": "Seleziona tutto il testo qui sotto e copialo, poi apri l'altra app e vai in Impostazioni → Incolla codice di trasferimento.",
  "Your community profile moves with it and stops working here.": "Il profilo della community si sposta con il codice e qui smette di funzionare.",
  "Your workouts stay here too, so nothing is lost if you don't paste it.": "Gli allenamenti restano anche qui, quindi non perdi nulla se non lo incolli.",
  "Paste the transfer code here": "Incolla qui il codice di trasferimento",
  "That doesn't look like a transfer code. Copy it again from the other app.": "Non sembra un codice di trasferimento. Copialo di nuovo dall'altra app.",
  "Add the workouts from the transfer code?": "Aggiungere gli allenamenti dal codice di trasferimento?", "new workouts": "nuovi allenamenti", "already here are kept": "già presenti vengono mantenuti",
  "Done. Your workouts are here.": "Fatto. I tuoi allenamenti sono qui.", "Your community profile is active in this app now.": "Il tuo profilo della community ora è attivo in questa app.",
  "Get it from the other app: Settings → Copy transfer code. Workouts already in this app are kept.": "Prendilo dall'altra app: Impostazioni → Copia codice di trasferimento. Gli allenamenti già in questa app vengono mantenuti.",
  "Paste": "Incolla", "Import": "Importa", "Tap and hold in the box, then Paste.": "Tieni premuto nel riquadro, poi Incolla.",
});

Object.assign(IT, {
  "Your transfer code": "Il tuo codice di trasferimento",
  "Copy this code, then open the other app and go to Settings → Paste transfer code.": "Copia questo codice, poi apri l'altra app e vai in Impostazioni → Incolla codice di trasferimento.",
  "Copy": "Copia", "Share…": "Condividi…",
  "Copied. Now open the other app (e.g. the home-screen icon), go to Settings → Paste transfer code.": "Copiato. Ora apri l'altra app (es. l'icona nella schermata Home) e vai in Impostazioni → Incolla codice di trasferimento.",
  "Copying didn't work here. Use Share → Copy, or hold on the text, Select All, Copy.": "La copia non ha funzionato qui. Usa Condividi → Copia, oppure tieni premuto sul testo, Seleziona tutto, Copia.",
});

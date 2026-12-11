// Community: shared profiles, PR feed, per-exercise rankings and logging streaks, stored in Supabase.
// Only this is shared: name, optional small photo, best estimated 1RM per library exercise, PR events, streak.
// Full workout history never leaves the phone.
"use strict";
const SB_URL = "https://scarswcrtvcuyjegsjnb.supabase.co";   // Supabase Project URL
const SB_KEY = "sb_publishable_JqAuoCx62U5H57aNsjyBTw_RxQkIIrN";   // publishable key: public by design, safe in this repo
const CKEY = "workoutlog.community";
const LB = 2.20462;

const Community = (() => {
  let auth = null; try { auth = JSON.parse(localStorage.getItem(CKEY)); } catch (e) {}
  const saveAuth = () => localStorage.setItem(CKEY, JSON.stringify(auth));
  const enabled = () => !!(SB_URL && SB_KEY);
  const joined = () => !!(auth && auth.joined);

  async function token() {
    if (!auth || !auth.refresh) return null;
    if (auth.access && auth.exp > Date.now() + 60e3) return auth.access;
    const r = await fetch(SB_URL + "/auth/v1/token?grant_type=refresh_token", { method: "POST", headers: { apikey: SB_KEY, "Content-Type": "application/json" }, body: JSON.stringify({ refresh_token: auth.refresh }) });
    if (!r.ok) throw new Error("Sign-in expired");
    setSession(await r.json()); return auth.access;
  }
  function setSession(d) {
    auth = Object.assign(auth || {}, { access: d.access_token, refresh: d.refresh_token, exp: Date.now() + (d.expires_in || 3600) * 1000, uid: d.user ? d.user.id : auth && auth.uid });
    saveAuth();
  }
  async function signUp() {
    const r = await fetch(SB_URL + "/auth/v1/signup", { method: "POST", headers: { apikey: SB_KEY, "Content-Type": "application/json" }, body: JSON.stringify({}) });
    if (!r.ok) throw new Error("Could not create an account (" + r.status + ")");
    setSession(await r.json());
  }
  async function api(path, opts = {}) {
    const headers = { apikey: SB_KEY, "Content-Type": "application/json" };
    const t = await token().catch(() => null);
    if (t) headers.Authorization = "Bearer " + t; else if (SB_KEY.startsWith("eyJ")) headers.Authorization = "Bearer " + SB_KEY;
    const r = await fetch(SB_URL + "/rest/v1/" + path, Object.assign({}, opts, { headers: Object.assign(headers, opts.headers || {}) }));
    if (!r.ok) throw new Error((await r.text().catch(() => "")) || "Error " + r.status);
    return r.status === 204 ? null : r.json().catch(() => null);
  }

  // ---- local stats ----
  const toKg = v => state.unit === "lb" ? v / LB : v;
  const fromKg = v => state.unit === "lb" ? v * LB : v;
  const libIds = () => new Set(LIBRARY.map(x => x.id));
  const exKey = (id, uni) => id + (uni ? ":uni" : "");
  // Only sets the server accepts (and that are plausible) are shared: positive weight, 1-100 whole-ish reps, under 2000 kg.
  // One bad value would otherwise make the whole upload fail.
  const shareable = x => { const w = num(x.w), r = num(x.r), v = e1rm(x); return w != null && r != null && v != null && w > 0 && toKg(w) < 1000 && r >= 1 && r <= 100 && v > 0 && toKg(v) < 2000; };
  function exLabel(key) { const [id, u] = key.split(":"); const n = exById(id).name; return u ? n + " (one side)" : n; }
  function allBests() {
    const out = {}, lib = libIds();
    state.sessions.filter(s => s.done).forEach(s => s.entries.forEach(e => {
      if (!lib.has(e.ex) || isTimed(e.ex)) return;
      expand(e).filter(shareable).forEach(x => {
        const k = exKey(e.ex, e.uni), v = e1rm(x);
        if (!out[k] || v > out[k].e1) out[k] = { e1: v, w: num(x.w), r: num(x.r) };
      });
    }));
    return out;
  }
  const dayKey = ts => { const d = new Date(ts); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; };
  function streakInfo() {
    const days = new Set(state.sessions.filter(s => s.done).map(s => dayKey(s.date)));
    if (!days.size) return { streak: 0, last: null };
    const last = [...days].sort().pop();
    let n = 0; const d = new Date(last + "T12:00:00");
    while (days.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
    return { streak: n, last };
  }
  // A streak only counts if the last log was today or yesterday (viewer's clock).
  function liveStreak(p) {
    if (!p || !p.last_log || !p.streak) return 0;
    const y = new Date(); y.setDate(y.getDate() - 1);
    return p.last_log >= dayKey(y) ? p.streak : 0;
  }

  // ---- sync ----
  async function sync(newPrs) {
    if (!enabled() || !joined()) return;
    const st = streakInfo();
    await api("profiles?id=eq." + auth.uid, { method: "PATCH", body: JSON.stringify({ streak: st.streak, last_log: st.last, updated_at: new Date().toISOString() }) });
    const b = allBests();
    const rows = Object.entries(b).map(([k, v]) => ({ exercise: k, e1rm: +toKg(v.e1).toFixed(1), weight: +toKg(v.w).toFixed(1), reps: Math.round(v.r), unit: "kg", updated_at: new Date().toISOString() }))
      .filter(x => x.reps >= 1 && x.reps <= 100 && x.e1rm < 2000);
    // Bests and PR posts are sent independently, so a failure in one doesn't block the other.
    const jobs = [];
    if (rows.length) jobs.push(api("bests?on_conflict=user_id,exercise", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify(rows) }));
    if (newPrs && newPrs.length) jobs.push(api("events", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify(newPrs) }));
    const res = await Promise.allSettled(jobs), bad = res.find(r => r.status === "rejected");
    if (bad) throw bad.reason;
  }
  // Called when a workout is finished: a PR is a new best e1RM on an exercise you had logged before.
  function onFinish(s) {
    if (!enabled() || !joined()) return;
    const lib = libIds(), prs = [];
    const share = !s.prShared && s.date > Date.now() - 7 * 864e5; s.prShared = true; save();
    s.entries.forEach(e => {
      if (!lib.has(e.ex) || isTimed(e.ex)) return;
      if (!share) return;
      const prev = historyFor(e.ex, s.id, e.uni).map(x => ({ e1: Math.max(-Infinity, ...x.sets.filter(shareable).map(e1rm)) })).filter(x => isFinite(x.e1)); if (!prev.length) return;
      const before = Math.max(...prev.map(x => x.e1));
      const sets = expand(e).filter(shareable); if (!sets.length) return;
      let best = sets[0]; for (const x of sets) if (e1rm(x) > e1rm(best)) best = x;
      if (e1rm(best) > before + 1e-9) prs.push({ exercise: exKey(e.ex, e.uni), e1rm: +toKg(e1rm(best)).toFixed(1), weight: +toKg(num(best.w)).toFixed(1), reps: Math.round(num(best.r)), unit: "kg" });
    });
    sync(prs).catch(() => {});
  }

  // ---- photo: crop to a 96px square JPEG ----
  function readPhoto(file) {
    return new Promise((res, rej) => {
      const img = new Image(); img.onload = () => {
        const c = document.createElement("canvas"); c.width = c.height = 96;
        const m = Math.min(img.width, img.height);
        c.getContext("2d").drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, 96, 96);
        URL.revokeObjectURL(img.src); res(c.toDataURL("image/jpeg", 0.8));
      };
      img.onerror = rej; img.src = URL.createObjectURL(file);
    });
  }
  const okAvatar = a => typeof a === "string" && a.startsWith("data:image/jpeg;base64,");
  function avatar(p, size = 36) {
    const st = `width:${size}px;height:${size}px;border-radius:50%;flex:none;object-fit:cover;background:#262d37`;
    if (p && okAvatar(p.avatar)) return h("img", { src: p.avatar, style: st, alt: "" });
    return h("div", { style: st + `;display:flex;align-items:center;justify-content:center;font-weight:600;color:var(--dim);font-size:${Math.round(size / 2.4)}px` }, ((p && p.name) || "?").trim().charAt(0).toUpperCase());
  }
  function nameLine(p) {
    const n = liveStreak(p);
    return h("span", {}, (p && p.name) || "?", n >= 2 ? h("span", { style: "margin-left:6px;color:var(--warn)" }, "🔥" + n) : null);
  }

  // ---- profile form (first open + edit) ----
  function profileForm(existing, onDone, onSkip) {
    let photo = existing ? existing.avatar : null;
    const name = h("input", { type: "text", maxlength: 30, placeholder: "Your name", value: existing ? existing.name : "" });
    const prev = h("div", {}); const showPrev = () => prev.replaceChildren(avatar({ name: name.value, avatar: photo }, 64));
    name.addEventListener("input", showPrev); showPrev();
    const file = h("input", { type: "file", accept: "image/*", style: "display:none" });
    file.addEventListener("change", async () => { try { photo = await readPhoto(file.files[0]); showPrev(); } catch (e) { alert(T("Could not read that photo.")); } });
    const msg = h("div", { class: "dim" });
    const go = h("button", { class: "primary grow", onclick: async () => {
      const n = name.value.trim(); if (!n) { name.focus(); return; }
      go.disabled = true; msg.textContent = T("Saving…");
      try {
        if (!auth || !auth.refresh) await signUp();
        await api("profiles?on_conflict=id", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify({ id: auth.uid, name: n, avatar: photo || null }) });
        auth.joined = true; auth.asked = true; saveAuth();
        await sync().catch(() => {});
        onDone();
      } catch (e) { go.disabled = false; msg.textContent = T("Could not connect. Check your internet and try again.") + " (" + String(e.message).slice(0, 120) + ")"; }
    } }, existing ? "Save" : "Join");
    return h("div", { class: "card" },
      h("div", { class: "row", style: "align-items:center;gap:12px" }, prev, h("div", { class: "grow" }, name)),
      h("div", { style: "height:8px" }),
      h("div", { class: "row" }, h("button", { class: "grow", onclick: () => file.click() }, photo ? "Change photo" : "Add photo (optional)"),
        photo ? h("button", { onclick: () => { photo = null; showPrev(); } }, "Remove photo") : null),
      file,
      h("p", { class: "dim" }, "Anyone with the app link can see your name, photo, best lifts, PRs and streak. Your full workout history stays on this phone."),
      h("div", { class: "row" }, onSkip ? h("button", { class: "grow", onclick: onSkip }, "Not now") : null, go), msg);
  }

  // Shown once, the first time the app opens.
  function maybeWelcome() {
    if (!enabled() || (auth && auth.asked)) return false;
    const ov = h("div", { style: "position:fixed;inset:0;background:var(--bg);z-index:50;overflow:auto;padding:max(20px,env(safe-area-inset-top)) 16px 40px" });
    const close = () => { auth = Object.assign(auth || {}, { asked: true }); saveAuth(); ov.remove(); render(); };
    ov.append(h("h1", {}, "Join the community?"),
      h("p", {}, "See when others hit a PR, compare lifts and keep a logging streak. You can also join later from the Social tab."),
      h("div", { class: "card" }, h("p", { style: "margin-top:0" }, "Already used the app in Safari or on another phone?"),
        h("button", { onclick: () => { ov.remove(); auth = Object.assign(auth || {}, { asked: true }); saveAuth(); render(); transferPaste(); } }, "Bring my workouts and profile over")),
      profileForm(null, () => { ov.remove(); tab = "social"; render(); }, close));
    document.body.append(ov); return true;
  }

  // ---- Social tab ----
  const ago = ts => { const m = (Date.now() - new Date(ts)) / 6e4; return m < 60 ? Math.max(1, Math.round(m)) + " min ago" : m < 1440 ? Math.round(m / 60) + " h ago" : Math.round(m / 1440) + " d ago"; };
  const fmtW = kg => { const v = fromKg(kg); return (Math.round(v * 10) / 10) + " " + state.unit; };
  let compareEx = null, editing = false;
  // People who haven't opened the app in 60 days (including old profiles left behind after a phone change) are left out of lists.
  const activeSince = () => encodeURIComponent(new Date(Date.now() - 60 * 864e5).toISOString());

  function view(app) {
    app.append(h("h1", {}, "Social"));
    if (!enabled()) { app.append(h("div", { class: "card" }, h("p", { class: "dim" }, "The community isn't set up yet."))); return; }
    if (!joined()) {
      if (auth && auth.moved) app.append(h("div", { class: "card" }, h("p", { style: "margin-top:0" }, "Your profile was moved to another app with a transfer code. It's active there now."),
        auth.prev ? h("button", { class: "small", onclick: async () => {
          const p = auth.prev; auth = Object.assign({}, p, { access: null, exp: 0 }); saveAuth();
          try { await token(); render(); } catch (e) { auth = { asked: true, moved: true }; saveAuth(); alert(T("It's already in use in the other app, so it can't come back here. Copy a transfer code from that app instead.")); render(); }
        } }, "I didn't paste it: use my profile here again") : null));
      app.append(h("p", {}, "Join to see others' PRs, compare lifts and show your streak."), profileForm(null, render),
        h("button", { onclick: transferPaste }, "Already have a profile? Paste a transfer code")); return;
    }
    const me = h("div", {}), feed = h("div", { class: "card" }, h("div", { class: "dim" }, "Loading…")), cmp = h("div", { class: "card" }, h("div", { class: "dim" }, "Loading…"));
    const mem = h("div", { class: "card" }, h("div", { class: "dim" }, "Loading…"));
    app.append(me, h("h2", {}, "Members"), mem, h("h2", {}, "Compare"), cmp, h("h2", {}, "Recent PRs"), feed);

    Promise.all([api("profiles?select=id,name,avatar,streak,last_log&updated_at=gte." + activeSince() + "&order=updated_at.desc&limit=200"), api("bests?select=user_id&limit=5000")]).then(([ps, bs]) => {
      const n = {}; (bs || []).forEach(x => n[x.user_id] = (n[x.user_id] || 0) + 1);
      mem.replaceChildren(...(ps || []).sort((a, b) => liveStreak(b) - liveStreak(a) || (n[b.id] || 0) - (n[a.id] || 0)).map(p => h("div", { class: "row", style: "align-items:center;gap:10px;padding:6px 0" }, avatar(p, 30),
        h("div", { class: "grow" }, nameLine(p), p.id === auth.uid ? h("span", { class: "dim" }, " (" + T("you") + ")") : null),
        h("div", { class: "dim" }, (n[p.id] || 0) + " " + T((n[p.id] || 0) === 1 ? "lift shared" : "lifts shared")))));
    }).catch(() => mem.replaceChildren(h("div", { class: "dim" }, T("Could not connect. Check your internet and try again."))));

    api("profiles?id=eq." + auth.uid + "&select=*").then(r => {
      const p = r && r[0];
      if (!p) { auth.joined = false; saveAuth(); render(); return; }
      if (editing) { me.replaceChildren(profileForm(p, () => { editing = false; render(); }, () => { editing = false; render(); })); return; }
      me.replaceChildren(h("div", { class: "card row", style: "align-items:center;gap:12px" }, avatar(p, 48), h("div", { class: "grow" }, h("div", { style: "font-weight:600" }, nameLine(p)),
        h("div", { class: "dim" }, liveStreak(p) >= 2 ? T("Logging streak") + ": " + liveStreak(p) + " " + T("days") : T("Log on consecutive days to start a streak"))),
        h("button", { onclick: () => { editing = true; render(); } }, "Edit")));
    }).catch(e => me.replaceChildren(h("div", { class: "card dim" }, T("Could not connect. Check your internet and try again."))));

    api("events?select=*,profiles(name,avatar,streak,last_log)&order=created_at.desc&limit=50").then(r => {
      feed.replaceChildren();
      if (!r || !r.length) { feed.append(h("div", { class: "dim" }, "No PRs yet. Finish a workout with a new best and it shows up here.")); return; }
      r.forEach(ev => feed.append(h("div", { class: "row", style: "align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid var(--line)" }, avatar(ev.profiles),
        h("div", { class: "grow" }, h("div", {}, nameLine(ev.profiles), " · ", exLabel(ev.exercise)),
          h("div", { class: "dim" }, `${fmtW(ev.weight)} × ${ev.reps} · ${T("est. 1RM")} ${fmtW(ev.e1rm)} · ${T(ago(ev.created_at))}`)))));
    }).catch(() => feed.replaceChildren(h("div", { class: "dim" }, T("Could not connect. Check your internet and try again."))));

    api("bests?select=exercise&limit=5000").then(async r => {
      const keys = [...new Set((r || []).map(x => x.exercise))].filter(k => LIBRARY.some(x => x.id === k.split(":")[0])).sort((a, b) => exLabel(a).localeCompare(exLabel(b)));
      cmp.replaceChildren();
      if (!keys.length) { cmp.append(h("div", { class: "dim" }, "No lifts shared yet.")); return; }
      const mine = Object.keys(allBests());
      if (!compareEx || !keys.includes(compareEx)) compareEx = keys.find(k => mine.includes(k)) || keys[0];
      const list = h("div", {});
      const sel = h("select", { onchange: ev => { compareEx = ev.target.value; drawRank(); } }, keys.map(k => h("option", { value: k, selected: k === compareEx }, exLabel(k))));
      cmp.append(sel, h("div", { style: "height:8px" }), list, h("div", { class: "dim", style: "margin-top:6px" }, "Only people who logged this exercise and used the app in the last 60 days appear here."), h("div", { class: "dim", style: "margin-top:6px" }, "Ranked by estimated 1RM. Numbers are self-reported and not adjusted for bodyweight."));
      async function drawRank() {
        list.replaceChildren(h("div", { class: "dim" }, "Loading…"));
        try {
          const rows = await api("bests?exercise=eq." + encodeURIComponent(compareEx) + "&select=*,profiles!inner(name,avatar,streak,last_log,updated_at)&profiles.updated_at=gte." + activeSince() + "&order=e1rm.desc&limit=100");
          list.replaceChildren(...rows.map((x, i) => h("div", { class: "row", style: "align-items:center;gap:10px;padding:6px;border-radius:10px;border:1px solid " + (x.user_id === auth.uid ? "var(--acc)" : "transparent") },
            h("div", { style: "width:22px;text-align:right;color:var(--dim)" }, String(i + 1)), avatar(x.profiles, 30),
            h("div", { class: "grow" }, nameLine(x.profiles), h("div", { class: "dim" }, `${T("Best set")}: ${fmtW(x.weight)} × ${x.reps}`)),
            h("div", { style: "font-weight:600" }, fmtW(x.e1rm)))));
        } catch (e) { list.replaceChildren(h("div", { class: "dim" }, T("Could not connect. Check your internet and try again."))); }
      }
      drawRank();
    }).catch(() => cmp.replaceChildren(h("div", { class: "dim" }, T("Could not connect. Check your internet and try again."))));

    app.append(h("div", { style: "height:8px" }),
      h("button", { onclick: async () => {
        if (!confirm(T("Leave the community? Your name, photo, shared lifts and PRs are deleted from the server. Your workouts on this phone are not touched."))) return;
        try { await api("profiles?id=eq." + auth.uid, { method: "DELETE" }); auth.joined = false; saveAuth(); render(); }
        catch (e) { alert(T("Could not connect. Check your internet and try again.")); }
      } }, "Leave community"));
  }

  // ---- moving the profile between apps (Safari <-> home-screen app, or to a new phone) ----
  // The sign-in can only live in one place: once copied out, this copy stops using it.
  const exportAuth = () => joined() && auth.refresh ? { refresh: auth.refresh, access: auth.access, exp: auth.exp, uid: auth.uid } : null;
  function markMoved() { if (joined()) { auth = { asked: true, moved: true, prev: auth }; saveAuth(); } }
  async function adoptAuth(a) {
    if (!a || !a.refresh || !a.uid) return;
    if (joined() && auth.uid !== a.uid) { try { await api("profiles?id=eq." + auth.uid, { method: "DELETE" }); } catch (e) {} } // remove the duplicate profile made here
    auth = { asked: true, joined: true, refresh: a.refresh, access: a.access, exp: a.exp, uid: a.uid }; saveAuth();
    sync().catch(() => {});
  }
  return { enabled, joined, view, onFinish, sync, maybeWelcome, exportAuth, adoptAuth, markMoved };
})();

// Variables used by Scriptable.
// icon-color: deep-blue; icon-glyph: calendar-alt;
//
// Widget « Subwise » pour l'app gratuite Scriptable (iPhone / iPad).
// Tailles : petit, moyen, grand, et écran verrouillé (rectangulaire / en ligne).
//
// 1. Remplacez les deux valeurs ci-dessous.
// 2. Lancez le script une fois dans Scriptable (bouton ▶) pour voir l'aperçu.
// 3. Ajoutez un widget Scriptable sur l'écran d'accueil et choisissez ce script.

const GIST_ID = "COLLEZ_ICI_L_IDENTIFIANT_DU_GIST";        // Réglages de l'app > « À copier dans les widgets »
const APP_URL = "https://nateuh7072.github.io/abonnements/"; // ouvert quand on touche le widget

// ---------------------------------------------------------------------------
const FILE = "abonnements.json";
const CYCLE_MONTHS = { monthly: 1, quarterly: 3, yearly: 12 };
const COLORS = { c1: "#3446c9", c2: "#d0482f", c3: "#13896f", c4: "#b0791a", c5: "#8a3fb8", c6: "#2a7fb8" };
const COLORS_DARK = { c1: "#8d9bff", c2: "#ff8a70", c3: "#4fd1ad", c4: "#e8b552", c5: "#c890f0", c6: "#6cbdf0" };
const BG = Color.dynamic(new Color("#ffffff"), new Color("#1a1f2b"));
const INK = Color.dynamic(new Color("#18202e"), new Color("#e8ebf2"));
const MUTED = Color.dynamic(new Color("#5d6677"), new Color("#9aa3b5"));
const ACCENT = Color.dynamic(new Color("#3446c9"), new Color("#8d9bff"));
const subColor = (s) => Color.dynamic(new Color(COLORS[s.color] || COLORS.c1), new Color(COLORS_DARK[s.color] || COLORS_DARK.c1));

let CURRENCY = "EUR"; // remplacé par la devise choisie dans les Réglages de l'app
const eur = (n) => { try { return n.toLocaleString("fr-FR", { style: "currency", currency: CURRENCY }); } catch (e) { return n.toFixed(2) + " " + CURRENCY; } };
let RATES = null; // taux de change enregistrés par l'app (base USD)
const curOf = (s) => s.currency || CURRENCY;
const money = (n, cur) => { const c = cur || CURRENCY; try { return n.toLocaleString("fr-FR", { style: "currency", currency: c }); } catch (e) { return n.toFixed(2) + " " + c; } };
const price = (s) => money(s.price, curOf(s));
const conv = (s, amt) => { const c = curOf(s); if (c === CURRENCY) return amt; const a = RATES && RATES[c], b = RATES && RATES[CURRENCY]; return a && b ? amt * b / a : 0; };
const MONTHS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const MONTHS_LONG = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const short = (d) => `${d.getDate()} ${MONTHS[d.getMonth()]}`;

const parse = (s) => { if (!s) return null; const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const today = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
function addMonthsClamped(start, k) {
  const y = start.getFullYear(), m = start.getMonth() + k;
  const last = new Date(y, m + 1, 0).getDate();
  return new Date(y, m, Math.min(start.getDate(), last));
}
function occurrences(sub, from, to) {
  const start = parse(sub.start); if (!start) return [];
  const end = parse(sub.end);
  const limit = end && end < to ? end : to;
  const out = [];
  for (let k = 0; k < 5000; k++) {
    const d = sub.cycle === "weekly"
      ? new Date(start.getFullYear(), start.getMonth(), start.getDate() + 7 * k)
      : addMonthsClamped(start, k * (CYCLE_MONTHS[sub.cycle] || 1));
    if (d > limit) break;
    if (d >= from) out.push(d);
  }
  return out;
}
const isActive = (s) => { const e = parse(s.end); return !e || e >= today(); };
const monthlyEq = (s) => s.cycle === "weekly" ? s.price * 52 / 12 : s.price / (CYCLE_MONTHS[s.cycle] || 1);

// --- données : GitHub, avec copie locale si hors ligne ---
async function loadSubs() {
  const fm = FileManager.local();
  const cache = fm.joinPath(fm.documentsDirectory(), "abonnements-cache.json");
  try {
    const req = new Request("https://api.github.com/gists/" + GIST_ID);
    req.headers = { Accept: "application/vnd.github+json" };
    const g = await req.loadJSON();
    const f = g.files && g.files[FILE];
    if (!f) throw new Error(g.message || "Fichier introuvable");
    const data = JSON.parse(f.content);
    fm.writeString(cache, JSON.stringify(data));
    if (data.settings && data.settings.currency) CURRENCY = data.settings.currency;
    RATES = (data.rates && data.rates.rates) || null;
    return { subs: data.subs || [], offline: false };
  } catch (e) {
    if (fm.fileExists(cache)) { const c = JSON.parse(fm.readString(cache)); if (c.settings && c.settings.currency) CURRENCY = c.settings.currency; RATES = (c.rates && c.rates.rates) || null; return { subs: c.subs || [], offline: true }; }
    return { subs: null, error: String(e.message || e) };
  }
}

function upcoming(subs, n) {
  const t = today(), horizon = new Date(t.getFullYear(), t.getMonth() + 13, t.getDate());
  const list = [];
  for (const s of subs) for (const d of occurrences(s, t, horizon).slice(0, n)) list.push({ d, s });
  return list.sort((a, b) => a.d - b.d).slice(0, n);
}
function monthTotal(subs) {
  const t = today(), first = new Date(t.getFullYear(), t.getMonth(), 1), last = new Date(t.getFullYear(), t.getMonth() + 1, 0);
  let total = 0, left = 0;
  for (const s of subs) for (const d of occurrences(s, first, last)) { total += conv(s, s.price); if (d >= t) left += conv(s, s.price); }
  return { total, left };
}
const whenLabel = (d) => {
  const days = Math.round((d - today()) / 86400000);
  return days === 0 ? "aujourd’hui" : days === 1 ? "demain" : `dans ${days} j`;
};

// --- dessin ---
function text(stack, str, size, color, weight = "regular", lines = 1) {
  const t = stack.addText(str);
  t.font = weight === "bold" ? Font.boldRoundedSystemFont(size) : weight === "medium" ? Font.mediumSystemFont(size) : Font.systemFont(size);
  t.textColor = color; t.lineLimit = lines; t.minimumScaleFactor = 0.7;
  return t;
}
function payRow(stack, p, size = 12) {
  const row = stack.addStack(); row.centerAlignContent(); row.spacing = 6;
  const dot = row.addStack(); dot.size = new Size(8, 8); dot.cornerRadius = 4; dot.backgroundColor = subColor(p.s);
  const name = text(row, p.s.name, size, INK, "medium");
  row.addSpacer();
  text(row, `${short(p.d)} · ${price(p.s)}`, size - 1, MUTED);
  return row;
}

async function build() {
  const w = new ListWidget();
  w.url = APP_URL;
  w.refreshAfterDate = new Date(Date.now() + 60 * 60 * 1000);
  const fam = config.widgetFamily || "medium";
  const { subs, offline, error } = await loadSubs();

  if (!subs) {
    if (!fam.startsWith("accessory")) w.backgroundColor = BG;
    text(w, "Subwise", 13, INK, "bold");
    text(w, GIST_ID.startsWith("COLLEZ") ? "Collez l’identifiant du Gist dans le script." : "Données injoignables : " + error, 11, MUTED, "regular", 4);
    return w;
  }
  const active = subs.filter(isActive);
  const perMonth = active.reduce((a, s) => a + conv(s, monthlyEq(s)), 0);
  const mt = monthTotal(subs);
  const next = upcoming(active, 6);

  if (fam === "accessoryInline") {
    text(w, next[0] ? `${next[0].s.name} ${price(next[0].s)} · ${whenLabel(next[0].d)}` : `${eur(perMonth)} / mois`, 12, INK);
    return w;
  }
  if (fam === "accessoryCircular") {
    w.addAccessoryWidgetBackground = true;
    text(w, next[0] ? String(next[0].d.getDate()) : "–", 20, INK, "bold").centerAlignText();
    text(w, next[0] ? MONTHS[next[0].d.getMonth()] : "", 10, INK).centerAlignText();
    return w;
  }
  if (fam === "accessoryRectangular") {
    text(w, "Prochain prélèvement", 11, INK, "medium");
    if (next[0]) {
      text(w, `${next[0].s.name} · ${price(next[0].s)}`, 14, INK, "bold");
      text(w, `${short(next[0].d)} (${whenLabel(next[0].d)})`, 11, INK);
    } else text(w, "Aucun", 14, INK, "bold");
    return w;
  }

  w.backgroundColor = BG;
  w.setPadding(14, 14, 14, 14);
  const head = w.addStack(); head.centerAlignContent();
  text(head, fam === "small" ? MONTHS_LONG[today().getMonth()] : `Subwise · ${MONTHS_LONG[today().getMonth()]}`, 12, ACCENT, "bold");
  head.addSpacer();
  if (offline) text(head, "hors ligne", 9, MUTED);
  w.addSpacer(6);

  if (fam === "small") {
    text(w, eur(mt.total), 24, INK, "bold");
    text(w, `ce mois · reste ${eur(mt.left)}`, 10, MUTED);
    w.addSpacer();
    if (next[0]) {
      text(w, "Prochain", 10, MUTED);
      text(w, next[0].s.name, 13, INK, "medium");
      text(w, `${short(next[0].d)} · ${price(next[0].s)}`, 11, MUTED);
    }
    return w;
  }

  const top = w.addStack(); top.spacing = 16;
  const a = top.addStack(); a.layoutVertically();
  text(a, eur(mt.total), 22, INK, "bold"); text(a, "ce mois-ci", 10, MUTED);
  const b = top.addStack(); b.layoutVertically();
  text(b, eur(perMonth), 22, INK, "bold"); text(b, "par mois en moyenne", 10, MUTED);
  if (fam !== "medium") {
    const c = top.addStack(); c.layoutVertically();
    text(c, eur(perMonth * 12), 22, INK, "bold"); text(c, "par an", 10, MUTED);
  }
  w.addSpacer(10);
  const rows = fam === "medium" ? 3 : 6;
  if (!next.length) text(w, "Aucun prélèvement à venir.", 12, MUTED);
  for (const p of next.slice(0, rows)) { payRow(w, p, fam === "medium" ? 12 : 13); w.addSpacer(fam === "medium" ? 4 : 7); }
  if (fam !== "medium") {
    w.addSpacer();
    const paid = subs.map((s) => ({ s, total: occurrences(s, new Date(1900, 0, 1), today()).length * conv(s, s.price) })).sort((x, y) => y.total - x.total);
    text(w, `Dépensé au total : ${eur(paid.reduce((t, x) => t + x.total, 0))}`, 11, MUTED, "medium");
  }
  return w;
}

const widget = await build();
if (config.runsInWidget || config.runsInAccessoryWidget) Script.setWidget(widget);
else await widget.presentMedium();
Script.complete();

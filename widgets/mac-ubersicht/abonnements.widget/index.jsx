// Widget de bureau « Subwise » pour Übersicht (macOS, gratuit).
// Remplacez l'identifiant ci-dessous, enregistrez : le widget se met à jour tout seul.

const GIST_ID = "COLLEZ_ICI_L_IDENTIFIANT_DU_GIST";

// Position sur le bureau : changez top / right (ou left / bottom).
export const className = `
  top: 40px;
  right: 40px;
  width: 300px;
  font-family: -apple-system, "SF Pro Text", sans-serif;
  color: #18202e;
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 18px;
  padding: 16px 18px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.18);
  @media (prefers-color-scheme: dark) {
    color: #e8ebf2;
    background: rgba(26, 31, 43, 0.82);
  }
  .head { font-size: 12px; font-weight: 700; color: #3446c9; text-transform: capitalize; }
  .big { display: flex; gap: 18px; margin: 6px 0 12px; }
  .big b { display: block; font-size: 22px; font-variant-numeric: tabular-nums; }
  .big span, .muted { font-size: 11px; opacity: 0.65; }
  .row { display: flex; align-items: center; gap: 8px; font-size: 12.5px; padding: 4px 0; }
  .row i { width: 8px; height: 8px; border-radius: 50%; flex: none; }
  .row .n { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
  .row .w { opacity: 0.65; font-variant-numeric: tabular-nums; }
`;

export const refreshFrequency = 30 * 60 * 1000; // toutes les 30 minutes
export const command = `curl -s -H "Accept: application/vnd.github+json" https://api.github.com/gists/${GIST_ID}`;

const COLORS = { c1: "#3446c9", c2: "#d0482f", c3: "#13896f", c4: "#b0791a", c5: "#8a3fb8", c6: "#2a7fb8" };
const CYCLE_MONTHS = { monthly: 1, quarterly: 3, yearly: 12 };
let RATES = null; // taux de change enregistrés par l'app (base USD)
const curOf = (s) => s.currency || CURRENCY;
const money = (n, cur) => { const c = cur || CURRENCY; try { return n.toLocaleString("fr-FR", { style: "currency", currency: c }); } catch (e) { return n.toFixed(2) + " " + c; } };
const price = (s) => money(s.price, curOf(s));
const conv = (s, amt) => { const c = curOf(s); if (c === CURRENCY) return amt; const a = RATES && RATES[c], b = RATES && RATES[CURRENCY]; return a && b ? amt * b / a : 0; };
const MONTHS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
let CURRENCY = "EUR";
const eur = (n) => { try { return n.toLocaleString("fr-FR", { style: "currency", currency: CURRENCY }); } catch (e) { return n.toFixed(2) + " " + CURRENCY; } };
const parse = (s) => { if (!s) return null; const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const today = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
const addMonthsClamped = (start, k) => {
  const y = start.getFullYear(), m = start.getMonth() + k;
  return new Date(y, m, Math.min(start.getDate(), new Date(y, m + 1, 0).getDate()));
};
function occurrences(sub, from, to) {
  const start = parse(sub.start); if (!start) return [];
  const end = parse(sub.end); const limit = end && end < to ? end : to; const out = [];
  for (let k = 0; k < 5000; k++) {
    const d = sub.cycle === "weekly" ? new Date(start.getFullYear(), start.getMonth(), start.getDate() + 7 * k)
      : addMonthsClamped(start, k * (CYCLE_MONTHS[sub.cycle] || 1));
    if (d > limit) break; if (d >= from) out.push(d);
  }
  return out;
}
const isActive = (s) => { const e = parse(s.end); return !e || e >= today(); };
const monthlyEq = (s) => s.cycle === "weekly" ? s.price * 52 / 12 : s.price / (CYCLE_MONTHS[s.cycle] || 1);

let last = null; // garde les dernières données si on est hors ligne

export const render = ({ output }) => {
  let subs = null;
  try { const d = JSON.parse(JSON.parse(output).files["abonnements.json"].content); subs = d.subs; last = subs; if (d.settings && d.settings.currency) CURRENCY = d.settings.currency; RATES = (d.rates && d.rates.rates) || RATES; } catch (e) { subs = last; }
  if (!subs) return <div><div className="head">Subwise</div><div className="muted">Données injoignables. Vérifiez GIST_ID et la connexion.</div></div>;

  const t = today();
  const first = new Date(t.getFullYear(), t.getMonth(), 1), lastDay = new Date(t.getFullYear(), t.getMonth() + 1, 0);
  let month = 0; for (const s of subs) month += occurrences(s, first, lastDay).length * conv(s, s.price);
  const active = subs.filter(isActive);
  const perMonth = active.reduce((a, s) => a + conv(s, monthlyEq(s)), 0);
  const horizon = new Date(t.getFullYear() + 1, t.getMonth(), t.getDate());
  const next = active.flatMap((s) => occurrences(s, t, horizon).slice(0, 5).map((d) => ({ d, s }))).sort((a, b) => a.d - b.d).slice(0, 5);
  const monthName = t.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });

  return (
    <div>
      <div className="head">Subwise · {monthName}</div>
      <div className="big">
        <div><b>{eur(month)}</b><span>ce mois-ci</span></div>
        <div><b>{eur(perMonth)}</b><span>par mois en moyenne</span></div>
      </div>
      {next.length === 0 && <div className="muted">Aucun prélèvement à venir.</div>}
      {next.map((p, i) => (
        <div className="row" key={i}>
          <i style={{ background: COLORS[p.s.color] || COLORS.c1 }} />
          <span className="n">{p.s.name}</span>
          <span className="w">{p.d.getDate()} {MONTHS[p.d.getMonth()]} · {price(p.s)}</span>
        </div>
      ))}
    </div>
  );
};

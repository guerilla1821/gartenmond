// Gartenmond: täglicher Job (GitHub Actions)
// 1. Hält das kostenlose Supabase-Projekt wach (eine Abfrage pro Tag verhindert die Pausierung).
// 2. Rechnet den Gießplan wie die App (core.js) und schickt eine Push-Nachricht an alle Handys,
//    wenn heute etwas gegossen werden muss.
import fs from "node:fs";
import vm from "node:vm";

const here = new URL("../", import.meta.url);
globalThis.window = globalThis;
for (const f of ["config.js", "core.js"]) vm.runInThisContext(fs.readFileSync(new URL(f, here), "utf8"), { filename: f });
const cfg = globalThis.GARTENMOND_CONFIG, GM = globalThis.GM;

const SECRET = (process.env.SUPABASE_SECRET_KEY || "").trim();
const VAPID_PRIVATE = (process.env.VAPID_PRIVATE_KEY || "").trim();
const TEST = process.env.TEST === "true";
const headers = k => k.startsWith("sb_") ? { apikey: k } : { apikey: k, Authorization: `Bearer ${k}` };

async function rest(path, key, init = {}) {
  const r = await fetch(`${cfg.url}/rest/v1/${path}`, { ...init, headers: { ...headers(key), Accept: "application/json", ...(init.headers || {}) } });
  if (!r.ok) throw new Error(`${path.split("?")[0]}: HTTP ${r.status} ${await r.text()}`);
  return r.status === 204 ? null : r.json();
}

// 1) Wachhalten (funktioniert auch ohne geheimen Schlüssel)
try { await rest("zones?select=id&limit=1", SECRET || cfg.key); console.log("Supabase ist wach."); }
catch (e) { console.log("Supabase-Abfrage fehlgeschlagen:", e.message); }

if (!SECRET) { console.log("Kein SUPABASE_SECRET_KEY hinterlegt: nur Wachhalten, keine Nachrichten."); process.exit(0); }
if (!VAPID_PRIVATE || !cfg.vapidPublicKey) { console.log("Kein VAPID_PRIVATE_KEY hinterlegt: keine Nachrichten."); process.exit(0); }

// 2) Gießplan berechnen
const since = new Date(Date.now() - 60 * 864e5).toISOString();
const [zones, plantings, water, subs] = await Promise.all([
  rest("zones?select=*", SECRET),
  rest("plantings?select=*", SECRET),
  rest(`watering?select=*&at=gte.${encodeURIComponent(since)}`, SECRET),
  rest("push_subs?select=*", SECRET),
]);
let wx = null;
try { const r = await fetch(GM.weatherURL); wx = GM.normWx(await r.json()); }
catch (e) { console.log("Wetter nicht erreichbar, rechne ohne:", e.message); }

const plan = GM.watering({
  zones: zones.map(GM.fromRow.zone),
  plantings: plantings.map(GM.fromRow.planting),
  log: water.map(GM.fromRow.log),
  wx,
});
const due = plan.filter(r => r.state === "due");
for (const r of plan) console.log(`${r.zone.name}: ${r.state}${r.dueIn != null ? ` (in ${r.dueIn} Tagen)` : ""}`);

let msg = null;
if (due.length) {
  const names = due.map(r => r.zone.name + (r.fert ? " (mit Dünger)" : ""));
  msg = { title: due.length === 1 ? "Heute gießen" : `Heute ${due.length} Bereiche gießen`, body: names.join(", "), tag: "giessen", url: "./#giessen" };
} else if (TEST) {
  msg = { title: "Gartenmond", body: "Testnachricht: Die Gieß-Erinnerung ist eingerichtet. Heute muss nichts gegossen werden.", tag: "test", url: "./#giessen" };
}
if (!msg) { console.log("Heute ist nichts fällig, keine Nachricht."); process.exit(0); }
if (!subs.length) { console.log("Kein Handy hat Benachrichtigungen eingeschaltet."); process.exit(0); }

// 3) Senden
const { default: webpush } = await import("web-push");
webpush.setVapidDetails(cfg.site || "https://guerilla1821.github.io/gartenmond/", cfg.vapidPublicKey, VAPID_PRIVATE);
let ok = 0;
for (const s of subs) {
  try { await webpush.sendNotification(s.sub, JSON.stringify(msg), { TTL: 6 * 3600, urgency: "normal" }); ok++; }
  catch (e) {
    if (e.statusCode === 404 || e.statusCode === 410) {
      await rest(`push_subs?endpoint=eq.${encodeURIComponent(s.endpoint)}`, SECRET, { method: "DELETE" }).catch(() => {});
      console.log("Abgelaufenes Abo entfernt.");
    } else console.log("Senden fehlgeschlagen:", e.statusCode || "", e.body || e.message);
  }
}
console.log(`Nachricht „${msg.title}: ${msg.body}“ an ${ok} von ${subs.length} Geräten geschickt.`);

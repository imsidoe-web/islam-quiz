/* NurSpark: haalt hadith op bij de officiële API van Sunnah.com.
   De sleutel (SUNNAH_API_KEY) staat alleen in de Vercel-instellingen en nooit in de app.
   Alleen de hadith uit onze eigen lijst, maximaal 20 per keer, en een dag tot een week in de cache
   (Sunnah.com vraagt: zelf cachen en minstens één keer per maand vernieuwen). */
"use strict";

/* Alleen de hadith die in Maktabah staan (nummering van Sunnah.com). Niets anders gaat door deze functie. */
const TOEGESTAAN = new Set([
  "bukhari:1", "bukhari:8", "bukhari:135", "bukhari:159", "bukhari:528", "bukhari:1469", "bukhari:5971",
  "muslim:223", "muslim:227a", "muslim:668", "muslim:233a", "muslim:2999"
]);

function platTekst(b) {
  return String(b || "").replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")
    .replace(/\s+/g, " ").trim();
}

module.exports = async function (req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  if (req.method !== "GET") { res.status(405).json({ error: "alleen GET" }); return; }
  const key = process.env.SUNNAH_API_KEY;
  if (!key) { res.status(503).json({ error: "geen sleutel" }); return; }

  const refs = String(req.query.refs || "").split(",").map(function (x) { return x.trim().toLowerCase(); }).filter(Boolean);
  if (!refs.length || refs.length > 20) { res.status(400).json({ error: "1 tot 20 verwijzingen" }); return; }
  for (let i = 0; i < refs.length; i++) {
    if (!TOEGESTAAN.has(refs[i])) { res.status(400).json({ error: "verwijzing niet toegestaan", ref: refs[i] }); return; }
  }

  const ac = new AbortController(); const t = setTimeout(function () { ac.abort(); }, 8000);
  try {
    const r = await fetch("https://api.sunnah.com/v1/hadiths/refs?refs=" + encodeURIComponent(refs.join(",")), {
      headers: { "X-API-Key": key, "Accept": "application/json" }, signal: ac.signal
    });
    if (!r.ok) { res.status(502).json({ error: "bron gaf " + r.status }); return; }
    const j = await r.json();
    const data = (j.data || []).map(function (h) {
      const ar = (h.hadith || []).filter(function (x) { return x.lang === "ar"; })[0] || {};
      return { collection: h.collection, hadithNumber: h.hadithNumber, bookNumber: h.bookNumber, text: platTekst(ar.body) };
    });
    res.setHeader("Cache-Control", "public, s-maxage=604800, stale-while-revalidate=86400");
    res.status(200).json({ count: data.length, missing: j.missing || [], data: data });
  } catch (e) {
    res.status(502).json({ error: "bron niet bereikbaar" });
  } finally { clearTimeout(t); }
};

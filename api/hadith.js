/* NurSpark: haalt hadith op bij de officiële API van Sunnah.com.
   De sleutel (SUNNAH_API_KEY) staat alleen in de Vercel-instellingen en nooit in de app.
   Alleen Bukhari en Muslim, alleen toegestane nummers, maximaal 20 per keer, en een dag tot een week in de cache
   (Sunnah.com vraagt: zelf cachen en minstens één keer per maand vernieuwen). */
"use strict";

const TOEGESTAAN = {
  bukhari: [[1, 1], [8, 8], [135, 135], [159, 159], [528, 528], [1469, 1469], [5971, 5971]],
  muslim: [[220, 235], [660, 670], [1905, 1910], [2546, 2551], [2997, 3001]]
};

function mag(col, nr) {
  const n = parseInt(nr, 10);
  if (!(n > 0)) return false;
  return (TOEGESTAAN[col] || []).some(function (r) { return n >= r[0] && n <= r[1]; });
}

module.exports = async function (req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  if (req.method !== "GET") { res.status(405).json({ error: "alleen GET" }); return; }
  const key = process.env.SUNNAH_API_KEY;
  if (!key) { res.status(503).json({ error: "geen sleutel" }); return; }

  const refs = String(req.query.refs || "").split(",").map(function (x) { return x.trim().toLowerCase(); }).filter(Boolean);
  if (!refs.length || refs.length > 20) { res.status(400).json({ error: "1 tot 20 verwijzingen" }); return; }
  for (let i = 0; i < refs.length; i++) {
    const m = /^(bukhari|muslim):([0-9]{1,5}[a-z]?)$/.exec(refs[i]);
    if (!m || !mag(m[1], m[2])) { res.status(400).json({ error: "verwijzing niet toegestaan", ref: refs[i] }); return; }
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
      return { collection: h.collection, hadithNumber: h.hadithNumber, bookNumber: h.bookNumber, chapterId: h.chapterId, ar: { body: ar.body || "", chapterTitle: ar.chapterTitle || "" } };
    });
    res.setHeader("Cache-Control", "public, s-maxage=604800, stale-while-revalidate=86400");
    res.status(200).json({ count: data.length, missing: j.missing || [], data: data });
  } catch (e) {
    res.status(502).json({ error: "bron niet bereikbaar" });
  } finally { clearTimeout(t); }
};

// Peru round 2 + Dutch (Netherlands/Flanders) posts research, 2026-11-30 (see
// seo-research.md, "Peru round 2 and Dutch posts"). Run:
//   node docs/seo-blog-peru-nl-research.mjs pe   (Peru industries not yet on /es-pe/blog)
//   node docs/seo-blog-peru-nl-research.mjs nl   (Dutch industries, gl=nl)
//   node docs/seo-blog-peru-nl-research.mjs be   (same Dutch seeds, gl=be)
// Same rank-weighted scoring as seo-blog-peru-research.mjs: Google and YouTube
// autocomplete with hl/gl (ie/oe=utf-8) and DuckDuckGo with kl. Writes blog-kw-<market>.json.
import fs from "node:fs";

const markets = {
  pe: {
    hl: "es-419", gl: "pe", kl: "pe-es",
    clusters: {
      inmobiliaria: ["ia para inmobiliarias", "chatbot para inmobiliarias", "whatsapp para inmobiliarias", "crm inmobiliario", "crm inmobiliario gratis", "asistente virtual inmobiliaria", "ia para agentes inmobiliarios", "chatbot inmobiliario", "ia para corredores inmobiliarios", "como captar clientes inmobiliaria", "venta de departamentos whatsapp", "ia para bienes raices"],
      educacion: ["chatbot para colegios", "whatsapp para colegios", "chatbot para academias", "ia para colegios", "chatbot para institutos", "matrícula por whatsapp", "chatbot para academia preuniversitaria", "como captar alumnos", "como conseguir alumnos para mi academia", "ia para academias", "chatbot para universidades", "admisión por whatsapp"],
      belleza: ["chatbot para salones de belleza", "ia para salón de belleza", "chatbot para barbería", "ia para barbería", "chatbot para spa", "citas por whatsapp", "sistema de citas para barberia", "agenda para salon de belleza", "chatbot para clínica estética", "ia para spa"],
      veterinaria: ["chatbot para veterinarias", "ia para veterinarias", "whatsapp para veterinarias", "sistema para veterinarias", "software veterinario", "citas veterinaria whatsapp", "marketing para veterinarias"],
      gimnasio: ["chatbot para gimnasios", "ia para gimnasios", "whatsapp para gimnasios", "sistema para gimnasios", "software para gimnasios", "como captar clientes gimnasio", "marketing para gimnasios"],
      talleres: ["chatbot para talleres mecánicos", "ia para talleres", "sistema para taller mecanico", "software taller mecanico", "whatsapp taller mecanico", "chatbot para concesionarios", "ia para concesionarios", "venta de autos whatsapp"],
      ferreteria: ["chatbot para ferreterías", "ia para ferreterias", "sistema para ferreteria", "whatsapp para ferreteria", "chatbot para distribuidoras", "ventas mayoristas whatsapp", "pedidos mayoristas whatsapp"],
      salud: ["chatbot para dentistas", "ia para odontologos", "chatbot para consultorio", "ia para psicologos", "chatbot para psicologos", "chatbot para nutricionistas", "chatbot para laboratorio clinico", "chatbot para opticas", "chatbot para boticas", "ia para farmacias"],
      legal: ["chatbot para abogados", "ia para abogados", "ia para estudio de abogados", "chatbot para contadores", "ia para contadores", "ia para estudio contable"],
      seguros: ["chatbot para seguros", "ia para corredores de seguros", "ia para aseguradoras", "chatbot para financieras", "chatbot para cooperativas", "ia para cobranzas", "cobranza por whatsapp"],
      eventos: ["chatbot para eventos", "ia para wedding planner", "chatbot para fotografos", "ia para fotografos", "chatbot para catering", "ia para pastelerias", "pedidos de tortas por whatsapp"],
    },
  },
  nl: {
    hl: "nl", gl: "nl", kl: "nl-nl",
    clusters: {
      gratis: ["whatsapp chatbot", "whatsapp chatbot gratis", "whatsapp bot", "whatsapp bot maken", "ai whatsapp", "ai chatbot whatsapp", "whatsapp ai bot", "chatbot maken gratis", "whatsapp automatisch antwoord", "whatsapp business automatisch antwoord", "whatsapp zakelijk", "whatsapp business kosten", "whatsapp business api", "whatsapp business api kosten", "ai klantenservice", "ai assistent whatsapp"],
      kapper: ["kapsalon whatsapp", "kapper afspraak whatsapp", "salon software", "kapsalon software", "afspraak systeem kapper", "schoonheidssalon software", "nagelstudio afspraken", "barbershop afspraak", "ai voor kapsalon", "online afspraken systeem gratis"],
      vakman: ["installateur whatsapp", "loodgieter whatsapp", "offerte via whatsapp", "zzp whatsapp", "ai voor zzp", "ai voor installateurs", "ai voor aannemers", "klantcontact zzp", "software voor installateurs", "software voor aannemers", "werkbon app"],
      makelaar: ["makelaar whatsapp", "ai makelaar", "ai voor makelaars", "chatbot makelaar", "crm makelaar", "makelaarssoftware", "bezichtiging plannen", "huurwoning whatsapp"],
      garage: ["garage whatsapp", "autobedrijf whatsapp", "ai autobedrijf", "garage software", "apk afspraak", "chatbot autobedrijf", "autobedrijf software", "occasion verkopen whatsapp"],
      horeca: ["restaurant whatsapp", "bestellen via whatsapp", "ai horeca", "chatbot restaurant", "reserveren via whatsapp", "horeca software", "ai voor restaurants", "afhaal bestellen whatsapp"],
      webshop: ["webshop whatsapp", "klantenservice webshop", "whatsapp klantenservice", "chatbot webshop", "ai klantenservice webshop", "whatsapp voor webshop", "verkopen via whatsapp", "whatsapp catalogus"],
      zorg: ["fysiotherapie whatsapp", "tandarts whatsapp", "ai fysiotherapie", "huisarts whatsapp", "chatbot zorg", "praktijk whatsapp", "ai voor tandartsen", "dierenarts whatsapp", "ai assistent praktijk"],
      sport: ["sportschool whatsapp", "ai sportschool", "personal trainer whatsapp", "yoga studio software", "sportschool software"],
      onderwijs: ["rijschool whatsapp", "rijschool software", "ai rijschool", "bijles whatsapp", "taalschool whatsapp"],
      hotel: ["hotel whatsapp", "ai hotel", "vakantiepark whatsapp", "b&b whatsapp", "camping whatsapp", "chatbot hotel"],
    },
  },
};
markets.be = { ...markets.nl, gl: "be", kl: "be-nl" };

const market = process.argv[2] ?? "pe";
const { hl, gl, kl, clusters } = markets[market];
const sources = {
  google: (q) => `https://suggestqueries.google.com/complete/search?client=firefox&hl=${hl}&gl=${gl}&ie=utf-8&oe=utf-8&q=${encodeURIComponent(q)}`,
  youtube: (q) => `https://suggestqueries.google.com/complete/search?client=firefox&ds=yt&hl=${hl}&gl=${gl}&ie=utf-8&oe=utf-8&q=${encodeURIComponent(q)}`,
  ddg: (q) => `https://duckduckgo.com/ac/?q=${encodeURIComponent(q)}&kl=${kl}&type=list`,
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function suggestions(url) {
  for (let a = 0; a < 3; a++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
      const data = JSON.parse(await res.text());
      return Array.isArray(data[1]) ? data[1] : (Array.isArray(data) ? data.map((d) => d.phrase ?? d).filter((x) => typeof x === "string") : []);
    } catch { await sleep(500); }
  }
  return [];
}
const tasks = [];
for (const [cluster, seeds] of Object.entries(clusters)) for (const q of seeds) for (const [name, url] of Object.entries(sources)) tasks.push({ cluster, q, name, url: url(q) });
const scores = new Map();
async function worker() {
  while (tasks.length) {
    const { cluster, name, url } = tasks.shift();
    (await suggestions(url)).forEach((phrase, rank) => {
      const key = phrase.toLowerCase().trim();
      const e = scores.get(key) ?? { score: 0, sources: new Set(), clusters: new Set() };
      e.score += 10 - Math.min(rank, 9); e.sources.add(name); e.clusters.add(cluster); scores.set(key, e);
    });
    await sleep(80);
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
const rows = [...scores].map(([phrase, e]) => ({ phrase, score: e.score, sources: e.sources.size, cluster: [...e.clusters].join("+") })).sort((a, b) => b.score - a.score);
fs.writeFileSync(`blog-kw-${market}.json`, JSON.stringify(rows, null, 1));
const byCluster = {};
for (const r of rows) for (const c of r.cluster.split("+")) (byCluster[c] ??= []).push(r);
const ranked = Object.entries(byCluster).map(([c, list]) => [c, list, list.reduce((s, r) => s + r.score, 0)]).sort((a, b) => b[2] - a[2]);
for (const [c, list, total] of ranked) {
  console.log(`\n## ${c}  (cluster total ${total}, ${list.length} phrases)`);
  for (const r of list.slice(0, 14)) console.log(`${String(r.score).padStart(4)}  ${r.sources}/3  ${r.phrase}`);
}

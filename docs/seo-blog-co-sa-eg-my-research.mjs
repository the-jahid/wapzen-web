// Colombia, Saudi Arabia, Egypt and Malaysia round 2 research, 2026-12-02 (see
// seo-research.md, "Colombia, Saudi, Egypt and Malaysia round 2"). Each market had one
// post; this picks two new industries for each. Run:
//   node docs/seo-blog-co-sa-eg-my-research.mjs co|sa|eg|my
// Same rank-weighted scoring as seo-blog-peru-nl-research.mjs: Google and YouTube
// autocomplete with hl/gl (ie/oe=utf-8) and DuckDuckGo with kl. Writes blog-kw-<market>.json.
import fs from "node:fs";

const arabic = {
  عيادات: ["بوت واتساب للعيادات", "شات بوت للعيادات", "نظام حجز مواعيد عيادة", "حجز مواعيد واتساب", "برنامج عيادات", "رد آلي للعيادات", "سكرتيرة ذكاء اصطناعي", "ذكاء اصطناعي للعيادات"],
  تجميل: ["بوت واتساب صالون", "حجز صالون تجميل", "برنامج صالون نسائي", "نظام حجز صالون", "برنامج مشغل نسائي", "حجز مواعيد صالون واتساب", "ذكاء اصطناعي صالون", "عيادة تجميل واتساب"],
  مطاعم: ["طلبات واتساب مطعم", "بوت واتساب مطعم", "نظام طلبات واتساب", "استقبال الطلبات واتساب", "منيو واتساب", "بوت طلبات", "ذكاء اصطناعي للمطاعم", "مطبخ سحابي واتساب"],
  متاجر: ["بوت واتساب متجر", "رد آلي متجر الكتروني", "خدمة عملاء واتساب متجر", "بوت سلة واتساب", "زد واتساب", "بوت واتساب للمتاجر", "ذكاء اصطناعي خدمة العملاء", "خدمة عملاء بالذكاء الاصطناعي"],
  تعليم: ["بوت واتساب مدرسة", "بوت واتساب مركز تدريب", "تسجيل الطلاب واتساب", "بوت واتساب للمدارس", "ذكاء اصطناعي للمدارس", "سنتر دروس خصوصية واتساب", "معهد لغات واتساب", "دورات تدريبية واتساب"],
  سياحة: ["بوت واتساب شركة سياحة", "حجز رحلات واتساب", "ذكاء اصطناعي للسياحة", "بوت واتساب فندق", "شركة عمرة واتساب", "حجز فنادق واتساب", "مكتب سفريات واتساب"],
  سيارات: ["بوت واتساب معرض سيارات", "ذكاء اصطناعي معرض سيارات", "مركز صيانة سيارات واتساب", "حجز صيانة سيارة", "تأجير سيارات واتساب", "برنامج معرض سيارات"],
  رياضة: ["بوت واتساب نادي رياضي", "برنامج نادي رياضي", "اشتراك جيم واتساب", "ذكاء اصطناعي جيم"],
  خدمات: ["بوت واتساب شركة مقاولات", "شركة تنظيف واتساب", "شركة نقل عفش واتساب", "صيانة مكيفات واتساب", "شركة مكافحة حشرات واتساب", "خدمات منزلية واتساب"],
  عام: ["بوت واتساب", "بوت واتساب مجاني", "شات بوت واتساب", "رد آلي واتساب", "رد تلقائي واتساب بزنس", "ذكاء اصطناعي واتساب", "واتساب بزنس رد آلي", "وكيل ذكاء اصطناعي واتساب"],
};

const markets = {
  co: {
    hl: "es-419", gl: "co", kl: "co-es",
    clusters: {
      belleza: ["chatbot para salones de belleza", "ia para salón de belleza", "chatbot para barbería", "agenda para barberia", "citas por whatsapp", "software para peluquerias", "sistema de citas para salon de belleza", "chatbot para centro estetico", "ia para spa", "agendamiento por whatsapp"],
      salud: ["chatbot para ips", "chatbot para consultorio", "ia para odontologos", "chatbot para clinica estetica", "agendamiento de citas whatsapp", "chatbot para psicologos", "software para consultorios", "ia para medicos", "chatbot para opticas", "chatbot para laboratorio clinico"],
      inmobiliaria: ["ia para inmobiliarias", "chatbot para inmobiliarias", "crm inmobiliario", "whatsapp para inmobiliarias", "ia para agentes inmobiliarios", "asistente virtual inmobiliaria", "arriendos whatsapp"],
      restaurantes: ["chatbot para restaurantes", "pedidos por whatsapp", "domicilios por whatsapp", "ia para restaurantes", "menu por whatsapp", "sistema de pedidos whatsapp", "chatbot para domicilios"],
      educacion: ["chatbot para colegios", "chatbot para institutos", "ia para colegios", "chatbot para universidades", "matriculas por whatsapp", "como conseguir estudiantes", "chatbot para academias"],
      gimnasio: ["chatbot para gimnasios", "software para gimnasios", "ia para gimnasios", "whatsapp para gimnasios"],
      talleres: ["chatbot para talleres", "software taller mecanico", "chatbot para concesionarios", "ia para concesionarios", "venta de motos whatsapp", "chatbot para venta de carros"],
      turismo: ["chatbot para hoteles", "chatbot para agencias de viajes", "ia para agencias de viajes", "ia para hoteles", "reservas por whatsapp"],
      legal: ["chatbot para abogados", "ia para abogados", "ia para contadores", "chatbot para contadores"],
      finanzas: ["chatbot para cobranza", "cobranza por whatsapp", "ia para cobranzas", "chatbot para cooperativas", "chatbot para seguros", "ia para aseguradoras"],
      veterinaria: ["chatbot para veterinarias", "ia para veterinarias", "software veterinario"],
    },
  },
  sa: { hl: "ar", gl: "sa", kl: "xa-ar", clusters: arabic },
  eg: { hl: "ar", gl: "eg", kl: "xa-ar", clusters: arabic },
  my: {
    hl: "ms", gl: "my", kl: "my-ms",
    clusters: {
      kedai_makan: ["whatsapp order makanan", "sistem order whatsapp", "bot whatsapp restoran", "order makanan online whatsapp", "menu whatsapp", "chatbot restoran", "ai untuk restoran", "sistem tempahan restoran"],
      kecantikan: ["sistem booking salon", "whatsapp booking salon", "chatbot salon", "booking appointment whatsapp", "sistem temujanji", "ai untuk salon", "spa booking whatsapp"],
      klinik: ["chatbot klinik", "whatsapp klinik", "sistem temujanji klinik", "klinik gigi whatsapp", "ai untuk klinik", "booking klinik whatsapp"],
      hartanah: ["ai untuk ejen hartanah", "chatbot hartanah", "ejen hartanah whatsapp", "crm hartanah", "property agent whatsapp", "ai property agent malaysia"],
      pendidikan: ["chatbot tadika", "whatsapp tadika", "pusat tuisyen whatsapp", "chatbot pusat tuisyen", "sistem pendaftaran tadika", "ai untuk pendidikan", "tuition centre whatsapp"],
      online_shop: ["chatbot online shop", "bot whatsapp jualan", "auto reply whatsapp online shop", "ai untuk peniaga online", "whatsapp business untuk peniaga", "cara jual di whatsapp", "admin online ai"],
      pelancongan: ["chatbot homestay", "homestay whatsapp", "booking homestay whatsapp", "agensi umrah whatsapp", "chatbot agensi pelancongan", "chatbot hotel"],
      kereta: ["chatbot kereta", "jual kereta whatsapp", "bengkel kereta whatsapp", "servis kereta booking", "kereta sewa whatsapp", "car rental whatsapp"],
      perkhidmatan: ["servis aircond whatsapp", "cuci rumah whatsapp", "kontraktor whatsapp", "pest control whatsapp", "lori sewa whatsapp"],
      gim: ["gym whatsapp", "chatbot gym", "sistem membership gym"],
      umum: ["bot whatsapp", "chatbot whatsapp percuma", "ai whatsapp", "auto reply whatsapp", "bot ai whatsapp", "ai chatbot malaysia", "whatsapp ai agent"],
    },
  },
};

const market = process.argv[2] ?? "co";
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
  for (const r of list.slice(0, 12)) console.log(`${String(r.score).padStart(4)}  ${r.sources}/3  ${r.phrase}`);
}

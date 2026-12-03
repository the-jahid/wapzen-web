import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import { blogPost } from "@/lib/blogPosts";
import { Comparison } from "@/components/marketing/MarketingPage";
import { ChatExample } from "@/components/marketing/IndustryBlocks";
import { InlineCta, Note } from "@/components/blog/BlogPost";
import { QaPost } from "@/components/blog/QaPost";

// Searches (Google, YouTube and DuckDuckGo autocomplete, hl=ms gl=my, 2026-12-02, see
// docs/seo-research.md, "Colombia, Saudi, Egypt and Malaysia round 2", and
// docs/seo-blog-co-sa-eg-my-research.mjs my): "menu whatsapp" (30, 3/3), "menu whatsapp business"
// (17), "contoh format order whatsapp makanan" (10), "cara pesan makanan di whatsapp" (10), "ai
// untuk restoran" (10). DOSM Economic Census 2023: 136,453 F&B services establishments in 2022
// (via The Star). Meta's Malaysia rates (1 Oct 2026): RM 0.0564 service/utility, RM 0.3467
// marketing, from respond.io and ChatMaxima as in /blog/whatsapp-business-api-pricing-malaysia.
// Copy rules (user, 2026-12-02): "percuma sepenuhnya", no Meta API and no Meta API key, "selamat"
// explained by how it connects; never "tanpa had"/"selamanya"; no limits, no ban wording.
// Second pass (2026-12-03): the strongest owner-side phrases are "contoh format order" (20) and
// "contoh format order whatsapp" (17-19, Google + DDG), then "bot auto order whatsapp" (19, Google +
// YouTube), "whatsapp order system" (20), "whatsapp order management system" (19), "format order
// whatsapp", "cara membuat format order whatsapp", "contoh format order makanan online", "sistem pre
// order makanan" and "menu whatsapp business" (17). So the title leads with the order format and "bot
// auto order", the format answer has three formats (delivery, pre-order, katering), and a new question
// covers the WhatsApp Business menu/catalogue. Google page 1 (English): Infobip, tyntec, AiSensy,
// ChatMaxima, all paid platforms; no Malay page with a format plus a free AI agent.
const href = "/ms/blog/order-makanan-whatsapp-restoran";
const post = blogPost(href);
const voiceAccess = `https://wa.me/8801701750469?text=${encodeURIComponent("Hai, saya mahu aktifkan ejen suara Wapzen untuk restoran saya di Malaysia.")}`;

export const metadata: Metadata = pageMetadata({ title: post.title, description: post.description, path: href, locale: "ms", article: { publishedTime: post.published, modifiedTime: post.updated } });

const format = `*ORDER [NAMA KEDAI]*
Nama:
No. telefon:
Pesanan (menu x kuantiti):
1.
2.
Nota (kurang pedas / tiada sayur):
Ambil sendiri atau delivery:
Alamat (kalau delivery):
Masa ambil / hantar:
Bayaran (tunai / DuitNow QR / transfer):`;

const formatPreOrder = `*PRE-ORDER [NAMA KEDAI]*
Tutup order: Khamis 10 malam
Ambil / hantar: Sabtu 11 pagi - 2 petang
Nama:
No. telefon:
Pesanan (menu x kuantiti):
Ambil sendiri atau delivery (alamat):
Bayaran penuh / deposit (DuitNow QR / transfer):`;

const formatKatering = `*TEMPAHAN KATERING [NAMA KEDAI]*
Nama:
No. telefon:
Tarikh dan masa majlis:
Jumlah pax:
Pakej / menu pilihan:
Lokasi majlis:
Perlu khemah / meja / pinggan? (ya / tidak):
Nota (halal, alahan, kurang pedas):`;

const answers = [
  ["“Menu hari ni apa?”", "Ya", "Hantar gambar menu hari ini dari Images & Files"],
  ["“Nasi lemak ayam berapa?”", "Ya", "Dari senarai menu dan harga anda"],
  ["“Boleh hantar ke Seksyen 7?”", "Ya", "Dari kawasan dan caj penghantaran anda"],
  ["“Nak order 3 nasi ayam, tapau”", "Ya", "Ambil order, ulang dan simpan bila pelanggan setuju"],
  ["“Ada DuitNow QR?”", "Ya", "Dari cara bayaran yang anda tulis"],
  ["“Dah bayar, ni resit”", "Tidak", "Tidak menyemak bayaran: staf yang semak"],
  ["“Order saya tak sampai lagi”", "Tidak", "Terus serahkan kepada staf"],
];

const costs = [
  ["Untuk bermula", "Langganan platform, selalunya bulanan, dan kelulusan Meta", "Percuma sepenuhnya, tanpa kad kredit"],
  ["Kunci API Meta dan nombor disahkan", "Perlu", "Tidak perlu"],
  ["Balasan kepada pelanggan di Malaysia", "1,000 pertama sebulan percuma setiap nombor, kemudian RM 0.0564 setiap mesej", "Tiada caj: tidak guna API Meta"],
  ["Promosi kepada semua pelanggan", "RM 0.3467 setiap mesej, dengan templat diluluskan", "Tidak hantar mesej pukal"],
  ["AI yang membalas", "Selalunya pelan tambahan atau kredit", "Termasuk, percuma"],
];

const prompt = `Anda pembantu maya Restoran Selera Kampung Demo di Shah Alam, Selangor.
Dalam mesej pertama, beritahu bahawa anda pembantu maya restoran.
Balas pendek dan mesra, dua atau tiga ayat, satu soalan pada satu masa. Balas dalam Bahasa Melayu, atau English kalau pelanggan menulis dalam English.
Guna hanya maklumat yang kami beri: menu dan harga, menu hari ini, kawasan dan caj penghantaran, waktu buka dan cara bayaran. Kalau tiada maklumat, beritahu dan tawarkan staf untuk membalas.
Bila pelanggan minta menu, hantar gambar menu. Bila tanya menu hari ini, hantar gambar menu hari ini.
Untuk ambil order, tanya ikut urutan, hanya yang belum ada: menu dan kuantiti, nota (pedas, tiada sayur), ambil sendiri atau delivery, alamat kalau delivery, masa, dan cara bayaran.
Sebelum simpan order, ulang order penuh dengan jumlah termasuk caj penghantaran, dan minta pelanggan balas "ya".
Jangan sahkan bayaran: beritahu staf akan semak. Jangan janji masa penghantaran selain 45 hingga 60 minit.
Kalau ada aduan, order katering lebih 30 pax, atau pelanggan minta bercakap dengan orang, panggil staf.
Waktu buka: setiap hari 7 pagi hingga 10 malam, kecuali Isnin. Delivery dalam 5 km: RM 5.`;

const turns = [
  { from: "patient" as const, text: "Assalamualaikum, menu hari ni apa? Boleh hantar ke Seksyen 7?" },
  { from: "agent" as const, text: "Waalaikumsalam! Saya pembantu maya Selera Kampung Demo. Ini menu hari ini. Ya, Seksyen 7 dalam kawasan kami, caj penghantaran RM 5. Nak order apa?" },
  { from: "patient" as const, text: "Nasi lemak ayam goreng 2, satu kurang pedas. Teh o ais 2" },
  { from: "agent" as const, text: "Baik. Boleh bagi alamat penuh di Seksyen 7? Dan nak bayar tunai atau DuitNow QR?" },
  { from: "patient" as const, text: "No 12, Jalan Plumbum 7/2. DuitNow" },
  { from: "agent" as const, text: "Order anda: 2 nasi lemak ayam goreng (satu kurang pedas) RM 24, 2 teh o ais RM 7, delivery RM 5. Jumlah RM 36, bayar DuitNow QR, ke No 12, Jalan Plumbum 7/2. Betul? Balas ya." },
];

const sources = [
  { label: "The Star: 136,453 premis perkhidmatan makanan dan minuman beroperasi pada 2022 (DOSM)", href: "https://www.thestar.com.my/business/business-news/2024/08/05/136453-fb-services-premises-with-rm99bil-gross-output-value-operating-in-2022---dosm" },
  { label: "Meta for Developers: harga WhatsApp Business Platform", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
  { label: "Pusat Bantuan WhatsApp: cara memautkan peranti (bahasa Inggeris)", href: "https://faq.whatsapp.com/1317564962315842" },
  { label: "WhatsApp Business: aplikasi percuma untuk perniagaan (bahasa Inggeris)", href: "https://business.whatsapp.com/products/business-app" },
  { label: "Sidley: perubahan penting undang-undang perlindungan data Malaysia (Ogos 2024)", href: "https://www.sidley.com/en/insights/newsupdates/2024/08/important-changes-to-malaysias-data-protection-laws" },
];

const questions = [
  {
    id: "percuma",
    q: "Ada bot auto order WhatsApp percuma untuk restoran dan kedai makan?",
    answer: "Ada. Wapzen meletakkan ejen AI pada nombor WhatsApp restoran anda: ia hantar menu, jawab harga dan caj penghantaran, ambil order dengan alamat dan cara bayaran, ulang untuk pengesahan dan hantar order ke WhatsApp dapur. Percuma sepenuhnya, tanpa kad kredit, tanpa WhatsApp Business API Meta dan tanpa kunci API Meta.",
    body: <>
      <p>DOSM mengira 136,453 premis perkhidmatan makanan dan minuman di Malaysia pada 2022, dan kebanyakan kedai makan kecil menerima order tapau dan delivery melalui WhatsApp. Waktu tengah hari, dua puluh chat masuk serentak, dan orang yang pegang telefon juga yang bungkus makanan. Pelanggan yang tunggu terlalu lama order di kedai sebelah.</p>
      <p>Ejen AI membalas semua chat itu serentak dengan menu dan harga anda. Anda masih guna WhatsApp di telefon seperti biasa.</p>
    </>,
  },
  {
    id: "format",
    q: "Apa contoh format order WhatsApp untuk makanan?",
    answer: "Format yang baik minta nama, nombor telefon, menu dan kuantiti, nota masakan, ambil sendiri atau delivery, alamat, masa dan cara bayaran. Di bawah ada tiga format untuk disalin: order harian dan delivery, pre-order, dan tempahan katering. Dengan ejen AI, pelanggan tidak perlu isi format: ejen tanya satu demi satu dan susun order untuk anda.",
    body: <>
      <p>Salin dan tukar nama kedai. Tanda * menjadikan tajuk tebal di WhatsApp.</p>
      <h3>1. Format order makanan dan delivery</h3>
      <pre>{format}</pre>
      <h3>2. Format pre-order makanan</h3>
      <p>Untuk kuih raya, frozen food atau menu hujung minggu yang dimasak ikut tempahan:</p>
      <pre>{formatPreOrder}</pre>
      <h3>3. Format tempahan katering</h3>
      <pre>{formatKatering}</pre>
      <p><strong>Cara membuat format order WhatsApp:</strong> dalam WhatsApp Business, simpan format sebagai balasan pantas (Quick replies) dengan pintasan seperti /order, supaya anda boleh hantar dalam satu ketikan.</p>
      <p>Masalah format: separuh pelanggan tak isi semua. Ejen AI tanya hanya apa yang tiada, contohnya “alamat penuh di Seksyen 7?”, sampai order lengkap.</p>
    </>,
  },
  {
    id: "katalog",
    q: "Menu atau katalog WhatsApp Business cukup untuk terima order?",
    answer: "Cukup untuk bermula: aplikasi WhatsApp Business percuma ada katalog, mesej sapaan, mesej tiada di tempat, balasan pantas dan label. Tetapi ia tidak membaca order yang ditulis dengan ayat, tidak tanya alamat yang tiada, tidak kira jumlah dan tidak beritahu dapur: masih perlu orang membalas setiap chat. Wapzen letak ejen AI pada nombor yang sama, percuma.",
    body: <>
      <ul>
        <li><strong>Katalog:</strong> tunjuk menu dan harga, tetapi pelanggan tetap tulis “nak 2 nasi lemak, hantar Seksyen 7” dan tunggu balasan.</li>
        <li><strong>Mesej sapaan dan mesej tiada di tempat:</strong> teks yang sama untuk semua, apa pun soalan pelanggan.</li>
        <li><strong>Dengan ejen AI:</strong> ejen faham mesej itu, tanya alamat dan bayaran, ulang jumlah dan hantar order ke dapur.</li>
      </ul>
      <p>Anda tidak perlu pilih satu: Wapzen berfungsi pada nombor WhatsApp Business anda (atau nombor biasa), dan katalog serta label anda kekal di telefon. Tidak perlu WhatsApp Business API atau kunci API Meta.</p>
    </>,
  },
  {
    id: "jawab",
    q: "Apa yang ejen AI jawab di WhatsApp restoran?",
    answer: "Soalan yang berulang setiap hari: menu hari ini, harga, kawasan dan caj penghantaran, waktu buka, cara bayaran dan katering. Ia hantar gambar menu, faham nota suara dan ambil order. Ia tidak menyemak bayaran atau tahu di mana rider: kes itu diserahkan kepada staf.",
    body: <>
      <p>Begini ejen berbual, dalam contoh restoran rekaan:</p>
      <ChatExample
        business="Selera Kampung Demo"
        labels={{ subtitle: "WhatsApp · ejen AI", agent: "Ejen: ", patient: "Pelanggan: " }}
        turns={turns}
        caption="Perbualan contoh untuk restoran rekaan di Shah Alam. Menu, harga dan caj penghantaran datang daripada maklumat yang dimuat naik oleh restoran."
        points={[
          { title: "Hantar menu hari ini", body: "Gambar menu ada dalam Images & Files dengan nota “hantar bila pelanggan tanya menu hari ini”." },
          { title: "Tahu kawasan delivery", body: "Senarai kawasan dan caj ada dalam maklumat ejen." },
          { title: "Satu soalan pada satu masa", body: "Tanya alamat dan bayaran ikut urutan, seperti juruwang anda." },
          { title: "Ulang sebelum simpan", body: "Order disimpan hanya selepas pelanggan balas ya." },
        ]}
      />
      <Comparison caption="Apa yang ejen AI WhatsApp jawab di restoran" columns={["Jawab?", "Bagaimana"]} rows={answers} />
    </>,
  },
  {
    id: "order",
    q: "Bagaimana order sampai ke dapur?",
    answer: "Melalui alat Take Order. Ejen tanya menu, nota, alamat dan bayaran, ulang order dengan jumlah, dan simpan bila pelanggan setuju. Order masuk ke halaman Orders dan terus dihantar ke nombor WhatsApp yang anda pilih, contohnya telefon dapur atau kaunter, berserta gambar yang pelanggan hantar.",
    body: <>
      <ul>
        <li><strong>Anda tentukan apa yang ditanya</strong> dalam arahan Take Order: alamat, masa ambil, bilangan pax.</li>
        <li><strong>Notifikasi WhatsApp ke dapur</strong> dengan nama, nombor pelanggan dan butiran order.</li>
        <li><strong>Rekod order:</strong> semua order hari ini dalam halaman Orders, boleh dieksport ke CSV.</li>
      </ul>
      <Note>Take Order simpan dan hantar order; ia tidak masuk ke sistem POS anda. Kalau POS anda ada API, sambungkannya dengan alat API.</Note>
    </>,
  },
  {
    id: "menu",
    q: "Boleh ejen hantar menu dan gambar makanan?",
    answer: "Boleh. Dalam Images & Files anda muat naik menu, gambar makanan atau menu hari ini, setiap satu dengan nota bila perlu dihantar. Dengan pilihan Multiple, sehingga 50 gambar di bawah satu nota dihantar bersama sebagai album WhatsApp. Menu hari ini boleh ditukar setiap pagi dalam seminit.",
    body: <>
      <ul>
        <li><strong>Menu penuh</strong> sebagai album: “hantar gambar ini bila pelanggan minta menu”.</li>
        <li><strong>Laman web anda.</strong> Kalau ada, kad Web Search membolehkan ejen membaca laman web anda.</li>
        <li><strong>Nota suara.</strong> Ramai pelanggan order guna voice note: ejen tukar kepada teks dan membalas.</li>
      </ul>
    </>,
  },
  {
    id: "grabfood",
    q: "Adakah ia ganti GrabFood atau foodpanda?",
    answer: "Tidak, ia melengkapkan. Aplikasi delivery membawa pelanggan baharu dan mengenakan komisen setiap order. Pelanggan tetap anda sudah mesej anda di WhatsApp: di situ setiap order milik anda, tanpa komisen. Ejen AI menjadikan saluran itu sepantas aplikasi, pada bila-bila masa.",
    body: <>
      <p>Letakkan kad dengan pautan WhatsApp dan kod QR dalam setiap bungkusan untuk order seterusnya. Buat pautan dan QR secara percuma dengan <Link href="/tools/whatsapp-link-generator">penjana pautan</Link> dan <Link href="/tools/whatsapp-qr-code-generator">penjana kod QR</Link> (bahasa Inggeris).</p>
      <InlineCta title="Restoran anda balas setiap order serta-merta" body="Percuma sepenuhnya: tanpa kad kredit, tanpa API Meta dan tanpa kunci API, pada nombor sedia ada." label="Mula percuma" />
    </>,
  },
  {
    id: "staf",
    q: "Bila ejen serahkan perbualan kepada staf?",
    answer: "Bila arahan anda kata begitu: aduan, order katering besar, resit bayaran, atau pelanggan minta bercakap dengan orang. Human Intervention hantar notifikasi WhatsApp kepada anda dengan nama, nombor dan sebab, dan boleh matikan AI untuk chat itu supaya anda sambung sendiri.",
    body: <>
      <ul>
        <li><strong>Peraturan tetap</strong> dalam kotak Agent Rules: contohnya jangan beri diskaun, jangan janji masa penghantaran.</li>
        <li><strong>Susulan pelanggan</strong> yang tanya harga tapi tak order: dalam halaman Follow-ups, AI menulis mesej pendek dalam chat yang sama, paling banyak satu bagi setiap mesej pelanggan.</li>
      </ul>
    </>,
  },
  {
    id: "kos",
    q: "Berapa kos WhatsApp order system untuk restoran di Malaysia?",
    answer: "Dengan WhatsApp Business API rasmi, anda bayar langganan platform, ditambah caj Meta: RM 0.0564 setiap balasan selepas 1,000 pertama percuma sebulan setiap nombor, dan RM 0.3467 setiap mesej promosi. Wapzen tidak guna API Meta: percuma sepenuhnya, tanpa langganan, tanpa caj setiap mesej dan tanpa kunci API Meta.",
    body: <>
      <Comparison caption="Terima order di WhatsApp di Malaysia: API rasmi berbanding Wapzen" columns={["WhatsApp Business API rasmi", "Wapzen"]} rows={costs} />
      <h3>Contoh dengan nombor</h3>
      <p>Restoran yang terima 60 chat sehari, dengan purata 6 balasan, menghantar <strong>10,800 balasan sebulan</strong>. Tolak 1,000 percuma: 9,800 × RM 0.0564 = <strong>RM 552.72 sebulan untuk Meta sahaja</strong>, sebelum platform dan AI. Dengan Wapzen: RM 0, kerana nombor anda dipautkan sebagai peranti, sama seperti WhatsApp Web.</p>
      <Note>Kadar Meta dari senarai 1 Oktober 2026, dan Meta menyemaknya setiap suku tahun. Butiran lanjut dalam <Link href="/blog/whatsapp-business-api-pricing-malaysia">panduan harga WhatsApp Business API Malaysia</Link> (bahasa Inggeris).</Note>
    </>,
  },
  {
    id: "panggilan",
    q: "Boleh ejen jawab panggilan WhatsApp?",
    answer: "Boleh. Ejen suara Wapzen menjawab panggilan WhatsApp ke nombor restoran dengan maklumat yang sama: menu, harga, kawasan delivery dan waktu buka. Ia hanya untuk panggilan WhatsApp, bukan talian biasa, dan tidak memindahkan panggilan kepada staf; setiap panggilan disimpan dengan transkripnya.",
    body: <>
      <InlineCta href={voiceAccess} title="Jawab juga pelanggan yang suka telefon" body="Mesej kami di WhatsApp dan kami aktifkan ejen suara pada nombor anda." label="Mesej kami di WhatsApp" />
    </>,
  },
  {
    id: "selamat",
    q: "Selamatkah memautkan WhatsApp restoran kepada Wapzen?",
    answer: "Ya. Wapzen dipautkan sebagai peranti, sama seperti WhatsApp Web: ia tidak minta kata laluan, tidak memindahkan nombor anda, dan anda terus guna WhatsApp di telefon. Anda boleh nyahpaut bila-bila masa di Peranti dipautkan. Ejen hanya membalas dengan maklumat yang anda beri, dan anda boleh matikan AI untuk mana-mana chat.",
    body: <>
      <ul>
        <li><strong>Nombor anda kekal milik anda:</strong> WhatsApp biasa atau WhatsApp Business, tanpa dipindah ke API.</li>
        <li><strong>Setiap pelanggan, chatnya sendiri.</strong> Ejen hanya ingat perbualan dengan orang itu.</li>
        <li><strong>PDPA.</strong> Nama, telefon dan alamat ialah data peribadi di bawah Akta Perlindungan Data Peribadi 2010: guna untuk order sahaja. Pangkalan data utama Wapzen di Singapura, pelayan di Singapura dan Jerman, dan penyedia AI mungkin memproses mesej di Amerika Syarikat. Butiran dalam <Link href="/privacy">dasar privasi</Link> (bahasa Inggeris).</li>
        <li>Wapzen produk bebas: bukan milik Meta atau WhatsApp.</li>
      </ul>
    </>,
  },
  {
    id: "mula",
    q: "Bagaimana mula terima order makanan di WhatsApp dengan AI?",
    answer: "Daftar percuma, pautkan nombor dengan kod 8 aksara dari telefon atau kod QR dari komputer, tampal arahan anda, muat naik menu, harga dan kawasan delivery, aktifkan Take Order dengan nombor dapur, dan uji dari nombor lain. Hanya beberapa minit.",
    body: <>
      <ol>
        <li><strong>Daftar percuma.</strong> Tanpa kad kredit, tanpa API Meta dan tanpa kunci API.</li>
        <li><strong>Sediakan arahan dulu.</strong> Ejen mula membalas sebaik nombor dipautkan, jadi ubah contoh di bawah dahulu.</li>
        <li><strong>Pautkan nombor.</strong> Dalam New chat agent tulis nombor anda dan dapatkan kod 8 aksara. Di WhatsApp: Peranti dipautkan › Pautkan peranti › Pautkan dengan nombor telefon. Di komputer, anda juga boleh imbas kod QR.</li>
        <li><strong>Muat naik maklumat:</strong> menu dan harga, kawasan dan caj penghantaran, waktu buka, cara bayaran. Gambar menu dalam Images & Files.</li>
        <li><strong>Aktifkan Take Order</strong> dengan arahan order dan nombor dapur untuk notifikasi.</li>
        <li><strong>Uji</strong> dari nombor lain: order makanan, tukar alamat dan hantar voice note.</li>
      </ol>
      <p>Arahan ini untuk restoran rekaan. Tukar kepada maklumat restoran anda:</p>
      <pre>{prompt}</pre>
    </>,
  },
];

export default function OrderMakananMsPage() {
  return <QaPost
    href={href}
    heading={<>Order makanan di WhatsApp: contoh format dan bot auto order.<br /><span>Ejen AI percuma yang ambil setiap order restoran anda.</span></>}
    lead="Menu hari ni apa, boleh hantar ke sini, ada DuitNow? Soalan sama masuk setiap hari di WhatsApp kedai makan. Panduan ini menjawab satu demi satu soalan restoran, kedai makan dan cloud kitchen di Malaysia sebelum meletakkan ejen AI pada nombor mereka: tiga contoh format order, sama ada katalog WhatsApp Business cukup, apa yang ejen jawab, bagaimana order sampai ke dapur, kos dan cara mula percuma."
    verdict={{
      title: "Jawapan ringkas",
      body: <>Ya, restoran di Malaysia boleh terima order makanan di WhatsApp dengan AI menggunakan <strong>Wapzen</strong>: ia hantar menu, jawab harga dan caj penghantaran, ambil order dengan alamat dan bayaran, dan hantar ke WhatsApp dapur. <strong>Percuma sepenuhnya</strong>, pada nombor sedia ada, tanpa API Meta dan tanpa kunci API Meta.</>,
    }}
    facts={[["Harga", "Percuma sepenuhnya"], ["API Meta", "Tidak perlu"], ["Kunci API", "Tidak perlu"], ["Waktu", "24 jam"]]}
    indexTitle="12 soalan dalam panduan ini"
    answerLabel="Jawapan ringkas"
    questions={questions}
    sources={sources}
    related={["/ms/blog/chatbot-klinik-whatsapp", "/ms/blog/cara-buat-auto-reply-whatsapp"]}
    cta={{ heading: <>Setiap order dibalas serta-merta.<br /><span>Mula percuma hari ini.</span></>, body: "Cipta ejen AI anda, muat naik menu dan kawasan delivery, dan pautkan nombor dalam beberapa minit. Tanpa kad kredit, tanpa API Meta dan tanpa kunci API." }}
  />;
}

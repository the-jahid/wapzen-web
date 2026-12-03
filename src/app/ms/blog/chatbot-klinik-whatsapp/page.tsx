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
// docs/seo-blog-co-sa-eg-my-research.mjs my): klinik cluster 215 ("chatbot klinik", "whatsapp
// klinik", "ai untuk klinik", "sistem temujanji klinik kesihatan", "sistem temujanji klinik
// pergigian", "ai chatbot klinik") plus "appointment booking whatsapp" (20, 2/3). PDPA 2010:
// physical or mental health is "sensitive personal data", which needs explicit consent; 2024
// amendments (DPO, breach notice from 1 Jun 2025) as in /ms/blog/cara-buat-auto-reply-whatsapp.
// Meta's Malaysia rates (1 Oct 2026): RM 0.0564 service/utility. Wapzen has no calendar: the
// agent takes the request and the clinic confirms. Copy rules (user, 2026-12-02): "percuma
// sepenuhnya", no Meta API and no Meta API key, "selamat" explained by how it connects; no limits,
// no ban wording.
// Second pass (2026-12-03): most clinic searches are patients ("appointment klinik gigi" 19,
// "appointment klinik" 18, "booking klinik kesihatan" 19, mostly government clinics/MySejahtera).
// Owner-side phrases: "sistem temujanji klinik" (8), "sistem temujanji klinik pergigian" (9),
// "whatsapp klinik" (10) and "appointment booking whatsapp" (20). So the title leads with "Sistem
// Temujanji Klinik di WhatsApp", the booking answer says "appointment booking", and a new question
// covers clinic management systems (honest: it does not replace one). Google page 1 (English):
// LamaniChat, Lamanify, LokChat (from RM199/month), Whautomate, Zoho Bookings, SleekFlow, AiSensy.
const href = "/ms/blog/chatbot-klinik-whatsapp";
const post = blogPost(href);
const voiceAccess = `https://wa.me/8801701750469?text=${encodeURIComponent("Hai, saya mahu aktifkan ejen suara Wapzen untuk klinik saya di Malaysia.")}`;

export const metadata: Metadata = pageMetadata({ title: post.title, description: post.description, path: href, locale: "ms", article: { publishedTime: post.published, modifiedTime: post.updated } });

const answers = [
  ["“Klinik buka pukul berapa hari Ahad?”", "Ya", "Dari waktu operasi anda"],
  ["“Scaling berapa harga?”", "Ya", "Dari senarai harga anda"],
  ["“Klinik ni panel syarikat saya tak?”", "Ya", "Dari senarai panel dan insurans anda"],
  ["“Nak buat temujanji Sabtu pagi”", "Ya", "Ambil permintaan, klinik sahkan masa"],
  ["“Doktor perempuan ada tak?”", "Ya", "Dari jadual doktor anda"],
  ["“Anak demam 39, nak bagi ubat apa?”", "Tidak", "Tidak beri nasihat ubat: arahkan ke doktor atau kecemasan"],
  ["“Boleh bagi MC?”", "Tidak", "MC hanya selepas pemeriksaan doktor"],
];

const steps = [
  ["Nama", "“Boleh saya dapatkan nama pesakit?”"],
  ["Rawatan", "“Untuk rawatan apa: konsultasi, scaling, tampalan, vaksin?”"],
  ["Hari dan masa", "“Hari dan masa mana yang sesuai?”"],
  ["Pengesahan", "Ulang permintaan dan minta “ya”; klinik sahkan masa dalam chat yang sama"],
];

const costs = [
  ["Untuk bermula", "Langganan platform atau sistem temujanji, dan kelulusan Meta", "Percuma sepenuhnya, tanpa kad kredit"],
  ["Kunci API Meta dan nombor disahkan", "Perlu", "Tidak perlu"],
  ["Balasan kepada pesakit di Malaysia", "1,000 pertama sebulan percuma setiap nombor, kemudian RM 0.0564 setiap mesej", "Tiada caj: tidak guna API Meta"],
  ["Peringatan temujanji (templat)", "RM 0.0564 setiap mesej", "Susulan dalam chat yang sama, percuma"],
  ["AI yang membalas", "Selalunya pelan tambahan atau kredit", "Termasuk, percuma"],
];

const prompt = `Anda pembantu maya Klinik Pergigian Senyum Demo di Bangi, Selangor.
Dalam mesej pertama, beritahu bahawa anda pembantu maya klinik, bukan doktor.
Balas pendek dan sopan, satu soalan pada satu masa. Balas dalam Bahasa Melayu, atau English atau Mandarin kalau pesakit menulis dalam bahasa itu.
Guna hanya maklumat yang kami beri: rawatan dan harga anggaran, waktu operasi, jadual doktor, alamat, panel dan insurans. Harga akhir selepas pemeriksaan doktor.
Jangan beri diagnosis, nasihat ubat atau dos, dan jangan komen gambar gigi atau X-ray. Kalau pesakit terangkan simptom, katakan doktor akan periksa semasa temujanji.
Kalau pesakit sebut bengkak muka yang teruk, susah bernafas atau pendarahan yang tidak berhenti, nasihatkan pergi ke jabatan kecemasan terdekat atau hubungi 999, dan panggil staf.
Untuk temujanji, tanya ikut urutan, hanya yang belum ada: nama pesakit, rawatan, hari dan masa yang sesuai. Ulang permintaan dan minta pesakit balas "ya". Beritahu bahawa staf klinik akan sahkan masa dalam chat ini.
Jangan minta nombor kad pengenalan, sejarah perubatan atau gambar.
Waktu operasi: Isnin hingga Sabtu 9 pagi hingga 6 petang, Ahad tutup. Scaling dan polishing dari RM 120.`;

const turns = [
  { from: "patient" as const, text: "Hi, scaling berapa ya? Sabtu ni ada slot pagi?" },
  { from: "agent" as const, text: "Hai! Saya pembantu maya Klinik Pergigian Senyum Demo. Scaling dan polishing bermula RM 120, harga akhir selepas pemeriksaan. Sabtu kami buka 9 pagi hingga 6 petang. Boleh saya dapatkan nama pesakit?" },
  { from: "patient" as const, text: "Aina. Gusi saya selalu berdarah bila gosok gigi" },
  { from: "agent" as const, text: "Terima kasih, Aina. Doktor akan periksa gusi semasa temujanji. Pukul berapa Sabtu pagi yang sesuai?" },
  { from: "patient" as const, text: "10 pagi" },
  { from: "agent" as const, text: "Permintaan anda: scaling dan polishing untuk Aina, Sabtu ini pukul 10 pagi, dari RM 120. Betul? Balas ya, dan staf klinik akan sahkan slot di sini." },
];

const sources = [
  { label: "Sidley: perubahan penting undang-undang perlindungan data Malaysia (Ogos 2024)", href: "https://www.sidley.com/en/insights/newsupdates/2024/08/important-changes-to-malaysias-data-protection-laws" },
  { label: "Rajah & Tann Asia: tarikh kuat kuasa Akta Perlindungan Data Peribadi (Pindaan) 2024", href: "https://www.rajahtannasia.com/?p=161886" },
  { label: "Meta for Developers: harga WhatsApp Business Platform", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
  { label: "WhatsApp: dasar pemesejan perniagaan (bahasa Inggeris)", href: "https://whatsappbusiness.com/policy/" },
  { label: "Pusat Bantuan WhatsApp: cara memautkan peranti (bahasa Inggeris)", href: "https://faq.whatsapp.com/1317564962315842" },
];

const questions = [
  {
    id: "percuma",
    q: "Ada chatbot WhatsApp percuma untuk klinik dan klinik pergigian di Malaysia?",
    answer: "Ada. Wapzen meletakkan ejen AI pada nombor WhatsApp klinik anda: ia jawab waktu operasi, harga rawatan, jadual doktor, panel dan lokasi, ambil permintaan temujanji dan hantar kepada staf. Percuma sepenuhnya, tanpa kad kredit, tanpa WhatsApp Business API Meta dan tanpa kunci API Meta.",
    body: <>
      <p>Klinik am dan klinik pergigian di Malaysia menerima soalan yang sama setiap hari di WhatsApp: buka pukul berapa, berapa harga, panel syarikat saya tak, ada slot Sabtu? Kaunter sibuk dengan pesakit yang di depan mata, dan mesej selepas waktu klinik hanya dibalas esok pagi. Pesakit yang tidak dibalas cuba klinik lain.</p>
      <p>Ejen AI membalas setiap mesej dalam beberapa saat, siang dan malam, dengan maklumat klinik anda sahaja, dan serahkan perkara perubatan kepada doktor.</p>
    </>,
  },
  {
    id: "jawab",
    q: "Apa yang chatbot klinik jawab, dan apa yang tidak?",
    answer: "Ia jawab soalan pentadbiran: waktu operasi, harga anggaran, jadual doktor, panel dan insurans, lokasi dan cara buat temujanji. Ia tidak beri diagnosis, nasihat ubat atau MC, dan tidak baca keputusan ujian atau X-ray: soalan itu diserahkan kepada doktor, dan kecemasan diarahkan ke 999.",
    body: <>
      <p>Begini ejen berbual, dalam contoh klinik rekaan:</p>
      <ChatExample
        business="Klinik Pergigian Senyum Demo"
        labels={{ subtitle: "WhatsApp · ejen AI", agent: "Ejen: ", patient: "Pesakit: " }}
        turns={turns}
        caption="Perbualan contoh untuk klinik rekaan di Bangi. Harga dan waktu operasi datang daripada maklumat yang dimuat naik oleh klinik."
        points={[
          { title: "Harga dengan jujur", body: "Beri harga bermula dan katakan harga akhir selepas pemeriksaan." },
          { title: "Tidak komen simptom", body: "Pesakit sebut gusi berdarah; ejen kata doktor akan periksa." },
          { title: "Tahu tarikh hari ini", body: "Ejen tahu tarikh dan masa Malaysia, jadi faham “Sabtu ni”." },
          { title: "Klinik sahkan slot", body: "Ejen tidak nampak jadual temujanji, jadi staf yang sahkan." },
        ]}
      />
      <Comparison caption="Apa yang chatbot WhatsApp jawab di klinik" columns={["Jawab?", "Bagaimana"]} rows={answers} />
    </>,
  },
  {
    id: "temujanji",
    q: "Boleh ia jadi sistem temujanji klinik (appointment booking) di WhatsApp?",
    answer: "Ia jadi kaunter temujanji di WhatsApp: ambil permintaan temujanji lengkap: nama, rawatan, hari dan masa, dan ulang untuk pengesahan. Dengan alat Take Order, permintaan disimpan dalam halaman Orders dan dihantar ke WhatsApp kaunter. Wapzen tiada kalendar sendiri, jadi staf sahkan slot; kalau sistem klinik anda ada API, alat API boleh semak dan tempah slot terus.",
    body: <>
      <Comparison caption="Empat langkah permintaan temujanji di WhatsApp" columns={["Apa yang ejen tanya"]} rows={steps} />
      <ul>
        <li><strong>Staf sahkan dengan satu mesej:</strong> “Aina, slot Sabtu 10 pagi disahkan.” Matikan AI untuk pesakit itu kalau mahu sambung sendiri.</li>
        <li><strong>Sistem klinik sedia ada</strong> kekal sebagai rekod rasmi. Ejen hanya kaunter WhatsApp anda.</li>
      </ul>
      <Note>Take Order direka untuk order produk. Uji dengan dua atau tiga temujanji percubaan sebelum bergantung padanya.</Note>
    </>,
  },
  {
    id: "sistem-klinik",
    q: "Adakah ia ganti sistem pengurusan klinik (clinic management system)?",
    answer: "Tidak. Sistem pengurusan klinik menyimpan rekod pesakit, giliran, bil dan tuntutan panel. Chatbot WhatsApp ialah kaunter pertama: ia balas soalan, ambil permintaan temujanji dan serahkan kepada staf. Kedua-duanya berfungsi bersama. Kalau sistem klinik anda ada API, alat API boleh semak slot dan tempah terus.",
    body: <>
      <Comparison caption="Sistem pengurusan klinik berbanding chatbot WhatsApp" columns={["Sistem pengurusan klinik", "Chatbot WhatsApp (Wapzen)"]} rows={[
        ["Rekod dan sejarah pesakit", "Ya", "Tidak: jangan kumpul di WhatsApp"],
        ["Giliran, bil dan tuntutan panel", "Ya", "Tidak"],
        ["Balas “buka pukul berapa?” dan “berapa harga?”", "Tidak", "Ya, dalam beberapa saat, 24 jam"],
        ["Permintaan temujanji", "Staf masukkan", "Ejen ambil dan hantar kepada staf"],
        ["Kos", "Ikut sistem", "Percuma sepenuhnya"],
      ]} />
      <p>Klinik tanpa sistem temujanji boleh mula dengan halaman Orders: semua permintaan temujanji di satu tempat, boleh dieksport ke CSV.</p>
    </>,
  },
  {
    id: "bahasa",
    q: "Boleh ia balas dalam Bahasa Melayu, English dan Mandarin?",
    answer: "Boleh. Ejen membalas dalam bahasa pesakit: Bahasa Melayu, English, Mandarin, Tamil dan lain-lain. Ia juga faham nota suara dan menjawab dalam teks, yang membantu pesakit warga emas yang tidak suka menaip.",
    body: <>
      <ul>
        <li><strong>Tulis dalam arahan:</strong> “Balas dalam bahasa pesakit.”</li>
        <li><strong>Hantar dokumen anda:</strong> senarai harga, peta lokasi atau panduan sebelum rawatan, dari Images & Files.</li>
      </ul>
      <InlineCta title="Klinik anda balas pesakit walaupun selepas waktu operasi" body="Percuma sepenuhnya: tanpa kad kredit, tanpa API Meta dan tanpa kunci API, pada nombor sedia ada." label="Mula percuma" />
    </>,
  },
  {
    id: "susulan",
    q: "Boleh ia ingatkan pesakit atau susul yang tak jadi buat temujanji?",
    answer: "Boleh, dalam chat yang sama. Dalam halaman Follow-ups, anda tulis dengan perkataan sendiri siapa yang perlu disusul, contohnya pesakit yang tanya harga tapi tak buat temujanji, atau yang perlu datang semula untuk rawatan kedua. AI menulis mesej pendek dengan konteks; anda semak draf atau biarkan ia dihantar sendiri.",
    body: <>
      <ul>
        <li><strong>Dengan konteks:</strong> “Hai Aina, masih mahu slot scaling minggu ini? Sabtu 10 pagi masih kosong.”</li>
        <li><strong>Dengan hormat:</strong> paling banyak satu susulan bagi setiap mesej pesakit, tidak kepada yang minta berhenti, dan tidak kepada nombor baharu.</li>
      </ul>
    </>,
  },
  {
    id: "staf",
    q: "Bila ejen serahkan perbualan kepada staf atau doktor?",
    answer: "Bila arahan anda kata begitu: soalan perubatan, keputusan ujian, aduan, kecemasan, atau pesakit minta bercakap dengan orang. Human Intervention hantar notifikasi WhatsApp kepada staf dengan nama, nombor dan sebab, dan boleh matikan AI untuk pesakit itu sahaja.",
    body: <>
      <ul>
        <li><strong>Peraturan tetap</strong> dalam kotak Agent Rules: “jangan beri diagnosis”, “jangan sebut nama ubat”, “jangan beri diskaun”.</li>
        <li><strong>Chat ditanda</strong> dalam halaman Conversations sehingga staf menguruskannya.</li>
      </ul>
    </>,
  },
  {
    id: "pdpa",
    q: "Apa kata PDPA tentang chatbot klinik?",
    answer: "Di bawah Akta Perlindungan Data Peribadi 2010, maklumat kesihatan fizikal atau mental ialah data peribadi sensitif, yang perlu persetujuan nyata. Pindaan 2024 menambah kewajipan melantik pegawai perlindungan data dan memaklumkan kebocoran data sejak 1 Jun 2025. Cara praktikal: gunakan ejen untuk kaunter sahaja, tanpa kumpul simptom atau sejarah perubatan.",
    body: <>
      <p>Ini maklumat am, bukan nasihat undang-undang:</p>
      <ul>
        <li><strong>Kumpul paling sedikit.</strong> Nama, rawatan dan masa sudah cukup untuk temujanji. Tiada nombor kad pengenalan atau gambar.</li>
        <li><strong>Telus.</strong> Ejen memperkenalkan diri sebagai pembantu maya, bukan doktor, dan sentiasa beri cara bercakap dengan staf.</li>
        <li><strong>Dasar WhatsApp</strong> tidak membenarkan ia digunakan untuk meminta maklumat kesihatan di mana undang-undang mewajibkan sistem yang patuh.</li>
        <li><strong>Lokasi data.</strong> Pangkalan data utama Wapzen di Singapura, pelayan di Singapura dan Jerman, dan penyedia AI mungkin memproses mesej di Amerika Syarikat. Butiran dalam <Link href="/privacy">dasar privasi</Link> (bahasa Inggeris).</li>
      </ul>
    </>,
  },
  {
    id: "kos",
    q: "Berapa kos chatbot WhatsApp untuk klinik di Malaysia?",
    answer: "Dengan WhatsApp Business API rasmi, anda bayar langganan platform ditambah caj Meta: RM 0.0564 setiap balasan selepas 1,000 pertama percuma sebulan setiap nombor, dan harga yang sama untuk setiap peringatan templat. Wapzen tidak guna API Meta: percuma sepenuhnya, tanpa langganan, tanpa caj setiap mesej dan tanpa kunci API Meta.",
    body: <>
      <Comparison caption="Balas pesakit di WhatsApp di Malaysia: API rasmi berbanding Wapzen" columns={["WhatsApp Business API rasmi", "Wapzen"]} rows={costs} />
      <p>Klinik yang terima 40 chat sehari dengan purata 6 balasan menghantar 7,200 balasan sebulan: tolak 1,000 percuma, 6,200 × RM 0.0564 = <strong>RM 349.68 sebulan untuk Meta sahaja</strong>. Dengan Wapzen: RM 0.</p>
      <Note>Kadar Meta dari senarai 1 Oktober 2026, dan Meta menyemaknya setiap suku tahun.</Note>
    </>,
  },
  {
    id: "selamat",
    q: "Selamatkah memautkan WhatsApp klinik kepada Wapzen? Boleh ia jawab panggilan?",
    answer: "Ya, selamat. Wapzen dipautkan sebagai peranti, sama seperti WhatsApp Web: tiada kata laluan, nombor tidak dipindah, dan anda boleh nyahpaut bila-bila masa di Peranti dipautkan. Ejen suara Wapzen juga menjawab panggilan WhatsApp ke nombor klinik dengan maklumat yang sama, hanya untuk panggilan WhatsApp dan tanpa pindah kepada staf.",
    body: <>
      <ul>
        <li><strong>Nombor klinik kekal milik anda:</strong> WhatsApp biasa atau WhatsApp Business, tanpa dipindah ke API.</li>
        <li><strong>Setiap pesakit, chatnya sendiri.</strong> Ejen hanya ingat perbualan dengan orang itu.</li>
        <li><strong>Anda kawal AI:</strong> matikan untuk mana-mana chat, bila-bila masa.</li>
        <li>Wapzen produk bebas: bukan milik Meta atau WhatsApp.</li>
      </ul>
      <InlineCta href={voiceAccess} title="Jawab juga pesakit yang suka telefon" body="Mesej kami di WhatsApp dan kami aktifkan ejen suara pada nombor klinik." label="Mesej kami di WhatsApp" />
    </>,
  },
  {
    id: "mula",
    q: "Bagaimana mula guna chatbot WhatsApp di klinik saya?",
    answer: "Daftar percuma, pautkan nombor klinik dengan kod 8 aksara dari telefon atau kod QR dari komputer, tampal arahan, muat naik waktu operasi, harga, jadual doktor dan panel, aktifkan Take Order dengan nombor kaunter dan Human Intervention, dan uji dari nombor lain.",
    body: <>
      <ol>
        <li><strong>Daftar percuma.</strong> Tanpa kad kredit, tanpa API Meta dan tanpa kunci API.</li>
        <li><strong>Sediakan arahan dulu.</strong> Ejen mula membalas sebaik nombor dipautkan, jadi ubah contoh di bawah dahulu.</li>
        <li><strong>Pautkan nombor.</strong> Dalam New chat agent tulis nombor anda dan dapatkan kod 8 aksara. Di WhatsApp: Peranti dipautkan › Pautkan peranti › Pautkan dengan nombor telefon.</li>
        <li><strong>Muat naik maklumat:</strong> rawatan dan harga anggaran, waktu operasi, jadual doktor, panel dan insurans, alamat. Dalam teks, PDF atau Word.</li>
        <li><strong>Aktifkan Take Order</strong> dengan nombor kaunter, dan <strong>Human Intervention</strong> untuk soalan perubatan dan aduan.</li>
        <li><strong>Uji</strong> dari nombor lain: minta slot, tanya harga dan tanya soalan perubatan untuk lihat ia diserahkan.</li>
      </ol>
      <p>Arahan ini untuk klinik rekaan. Tukar kepada maklumat klinik anda:</p>
      <pre>{prompt}</pre>
    </>,
  },
];

export default function ChatbotKlinikMsPage() {
  return <QaPost
    href={href}
    heading={<>Sistem temujanji klinik di WhatsApp.<br /><span>Chatbot AI percuma yang balas pesakit dan ambil appointment 24 jam.</span></>}
    lead="Buka pukul berapa, berapa harga scaling, panel syarikat saya tak, ada slot Sabtu? Panduan ini menjawab satu demi satu soalan klinik am dan klinik pergigian di Malaysia sebelum meletakkan ejen AI pada nombor WhatsApp mereka: apa yang ia jawab dan tidak, bagaimana ambil temujanji, sama ada ia ganti sistem pengurusan klinik, apa kata PDPA, kos dan cara mula percuma."
    verdict={{
      title: "Jawapan ringkas",
      body: <>Ya, klinik di Malaysia boleh guna chatbot WhatsApp dengan AI menggunakan <strong>Wapzen</strong>: ia jawab waktu operasi, harga, jadual doktor dan panel, ambil permintaan temujanji untuk disahkan staf, dan serahkan soalan perubatan kepada doktor. <strong>Percuma sepenuhnya</strong>, pada nombor klinik sedia ada, tanpa API Meta dan tanpa kunci API Meta.</>,
    }}
    facts={[["Harga", "Percuma sepenuhnya"], ["API Meta", "Tidak perlu"], ["Kunci API", "Tidak perlu"], ["Waktu", "24 jam"]]}
    indexTitle="11 soalan dalam panduan ini"
    answerLabel="Jawapan ringkas"
    questions={questions}
    sources={sources}
    related={["/ms/blog/order-makanan-whatsapp-restoran", "/ms/blog/cara-buat-auto-reply-whatsapp"]}
    cta={{ heading: <>Setiap pesakit dibalas serta-merta.<br /><span>Mula percuma hari ini.</span></>, body: "Cipta ejen AI anda, muat naik maklumat klinik, dan pautkan nombor dalam beberapa minit. Tanpa kad kredit, tanpa API Meta dan tanpa kunci API." }}
  />;
}

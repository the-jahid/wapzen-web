import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import { blogPost } from "@/lib/blogPosts";
import { Comparison } from "@/components/marketing/MarketingPage";
import { ChatExample } from "@/components/marketing/IndustryBlocks";
import { InlineCta, Note } from "@/components/blog/BlogPost";
import { QaPost } from "@/components/blog/QaPost";

// Zoekwoorden (autocomplete van Google, YouTube en DuckDuckGo met gl=nl en gl=be, 2026-11-30,
// zie docs/seo-research.md, "Peru round 2 and Dutch posts", en docs/seo-blog-peru-nl-research.mjs
// nl|be): "ai klantenservice" (30, 3/3 in NL en BE), "whatsapp klantenservice" (19 NL, 18 BE),
// "klantenservice webshop" (16/17), "verkopen via whatsapp" (20), "whatsapp catalogus" (20),
// "whatsapp business automatisch antwoord" (25). Cijfers: Thuiswinkel Markt Monitor 2025 via
// Betaalvereniging, Newcom via NOS (juli 2025), bedenktijd via Rijksoverheid en ACM.
// Meta-tarieven in euro (lijst van 1 oktober 2026): Nederland €0.0414 service/utility en €0.1323
// marketing; België valt onder "Rest of Western Europe", €0.0142 (Zernio in dollars: 0.05 / 0.1597
// / 0.0171). Elk kwartaal controleren (1 jan/apr/jul/okt).
// Tekst: "gratis" / "volledig gratis" (regel van de gebruiker, 2026-11-18), nooit "onbeperkt" of
// "voor altijd"; geen limieten of blokkeringsrisico. Wapzen is geen officieel Meta-product, stuurt
// geen campagnes en schrijft geen nieuwe nummers aan. Er staat geen verwerkersovereenkomst op de
// privacypagina: dat staat er eerlijk in. De spraakagent werkt; de CTA opent WhatsApp.
// Nederlands is niet door een moedertaalspreker nagelezen; WhatsApp-menunamen niet op een telefoon gecontroleerd.
const href = "/nl/blog/ai-klantenservice-whatsapp-webshop";
const post = blogPost(href);
const voiceAccess = `https://wa.me/8801701750469?text=${encodeURIComponent("Hallo, ik wil de spraakagent van Wapzen aanzetten voor mijn webshop.")}`;

export const metadata: Metadata = pageMetadata({ title: post.title, description: post.description, path: href, locale: "nl", article: { publishedTime: post.published, modifiedTime: post.updated } });

const answers = [
  ["“Wat zijn de verzendkosten naar België?”", "Ja", "Met jouw verzendtabel"],
  ["“Als ik vandaag bestel, heb ik het dan morgen?”", "Ja", "Met je besteltijden; de agent kent de datum en het uur"],
  ["“Valt deze broek klein? Ik ben 1,82 m.”", "Ja", "Met je maattabel en productinformatie"],
  ["“Kan ik betalen met iDEAL of Bancontact?”", "Ja", "Met de betaalmethoden die jij opgeeft"],
  ["“Hoe stuur ik iets retour?”", "Ja", "Met je retourbeleid, en stuurt het retourformulier"],
  ["“Waar blijft mijn pakket? Bestelling 10482”", "Deels", "Alleen via een API-koppeling met je winkelsysteem; anders gaat het naar jou"],
  ["“Het product is kapot aangekomen” + foto", "Deels", "Bekijkt de foto, noteert de bestelling en waarschuwt jou"],
  ["“Ik wil mijn geld terug, nu!”", "Nee", "Geeft het gesprek direct aan een mens"],
];

const costs = [
  ["Om te beginnen", "Een betaald platform en goedkeuring door Meta", "Gratis, zonder creditcard"],
  ["Antwoord aan een klant met een Nederlands nummer", "1.000 gratis per maand per nummer, daarna €0,0414 per bericht", "Niet van toepassing: geen Meta-API"],
  ["Antwoord aan een klant met een Belgisch nummer", "Daarna €0,0142 per bericht", "Niet van toepassing"],
  ["Marketingbericht naar een Nederlands nummer", "€0,1323 per bericht", "Stuurt geen campagnes"],
  ["Groen vinkje en goedgekeurde templates", "Ja", "Nee"],
];

const fit = [
  ["Kleine of middelgrote webshop die veel dezelfde vragen krijgt", "Ja", "Beantwoordt ze direct, ook ’s avonds en in het weekend"],
  ["Webshop met klanten in Nederland, België en Duitsland", "Ja", "Antwoordt in de taal van de klant"],
  ["Shop die via WhatsApp verkoopt zonder kassa-integratie", "Ja", "Noteert bestellingen na bevestiging door de klant"],
  ["Klantenserviceteam met tien medewerkers en een gedeelde inbox", "Nee", "Wapzen heeft geen gedeelde inbox met toewijzingen"],
  ["Shop die nieuwsbrieven en campagnes via WhatsApp wil sturen", "Nee", "Daarvoor is de officiële API met opt-in nodig"],
];

const prompt = `Je bent de virtuele assistent van Webshop Demo, een webshop in duurzame kleding uit Utrecht.
Zeg in je eerste bericht dat je een virtuele assistent (AI) bent.
Antwoord in de taal van de klant: Nederlands, Frans, Duits of Engels. Houd berichten kort, twee of drie zinnen, en stel één vraag tegelijk.
Gebruik alleen de informatie die we je gaven: producten, maten, prijzen, verzendkosten per land, levertijden, betaalmethoden en het retourbeleid. Weet je iets niet, zeg dat en bied aan dat een collega antwoordt.
Verzin nooit prijzen, kortingscodes, voorraad of levertijden. Beloof nooit een terugbetaling of een vervangend product.
Bestellingen voor vandaag 16:00 worden dezelfde dag verzonden, op werkdagen.
Vraagt iemand waar een pakket blijft, vraag dan het bestelnummer en de naam, en zeg dat een collega het nakijkt.
Bij een kapot of verkeerd product, een klacht, een terugbetaling of een boze klant: haal direct een mens erbij.
Vraag nooit om betaalgegevens, wachtwoorden of een volledig IBAN in deze chat.
Klantenservice is bereikbaar op werkdagen van 9:00 tot 17:30.`;

const turns = [
  { from: "patient" as const, text: "Hoi! Valt de linnen blouse in maat M normaal? En is hij er nog in zand?" },
  { from: "agent" as const, text: "Hoi! Ik ben de virtuele assistent (AI) van Webshop Demo. De linnen blouse valt normaal: M past bij borstomvang 92–96 cm. In zand is hij er in M. Zal ik de maattabel sturen?" },
  { from: "patient" as const, text: "Ja graag. Als ik nu bestel, heb ik hem zaterdag?" },
  { from: "agent" as const, text: "Hier is de maattabel. Het is donderdag 21:40, dus je bestelling gaat morgen, vrijdag, de deur uit. Met PostNL heb je hem meestal zaterdag in huis." },
  { from: "patient" as const, text: "Top. En als hij niet past?" },
  { from: "agent" as const, text: "Dan heb je 30 dagen om hem gratis te retourneren via het retourlabel in je pakket. Het geld staat binnen 14 dagen na je retourmelding op je rekening." },
];

const sources = [
  { label: "Betaalvereniging: Thuiswinkel Markt Monitor 2025, Nederlanders gaven €35,7 miljard online uit (maart 2026)", href: "https://www.betaalvereniging.nl/en/news/more-online-product-purchases-less-spending-on-travel-and-events-in-2025/" },
  { label: "NOS: WhatsApp blijft met 13,7 miljoen gebruikers het grootst, volgens Newcom (juli 2025)", href: "https://nos.nl/l/2575477" },
  { label: "Rijksoverheid: kopen op afstand, wat is belangrijk om te weten?", href: "https://www.rijksoverheid.nl/onderwerpen/bescherming-van-consumenten/vraag-en-antwoord/kopen-op-afstand-wat-is-belangrijk-om-te-weten" },
  { label: "ACM: bedenktijd, wanneer niet en wanneer wel", href: "https://www.acm.nl/nl/onderwerpen/verkoop-aan-consumenten/verkopen-aan-consumenten/bedenktijd-wanneer-niet-wanneer-wel" },
  { label: "Europese Commissie: veiligere en transparantere AI vanaf 2 augustus 2026", href: "https://commission.europa.eu/news-and-media/news/safer-and-more-transparent-ai-2026-08-02_nl" },
  { label: "Meta: prijzen van het WhatsApp Business Platform", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
  { label: "Zernio: WhatsApp-tarieven per land, lijst van 1 oktober 2026", href: "https://zernio.com/whatsapp-api-pricing" },
];

const questions = [
  {
    id: "wat",
    q: "Wat is AI-klantenservice via WhatsApp, en werkt het voor een kleine webshop?",
    answer: "Het is een AI-agent die de WhatsApp-berichten van je klanten beantwoordt met de informatie van je webshop: verzendkosten, levertijden, maten, betalen en retourneren, dag en nacht. Met Wapzen werkt dat op het nummer dat je al gebruikt, zonder WhatsApp Business API, en het is gratis, zonder creditcard.",
    body: <>
      <p>Nederlanders gaven in 2025 <strong>€35,7 miljard</strong> online uit, aan 347 miljoen aankopen, volgens de Thuiswinkel Markt Monitor. En WhatsApp is met <strong>13,7 miljoen gebruikers</strong> het grootste platform van Nederland, volgens Newcom. Steeds meer klanten stellen hun vraag dus liever in een appje dan in een mail of via een contactformulier.</p>
      <p>Het probleem: die vragen komen ’s avonds, op zondag en tijdens de drukte rond Black Friday en Sinterklaas. Wie dan pas de volgende ochtend antwoordt, verliest de klant aan een shop die direct reageert.</p>
      <p>Een AI-agent vangt dat op. Met <strong>Wapzen</strong> koppel je je WhatsApp-nummer, geef je de agent je verzendtabel, maattabel en retourbeleid, en hij antwoordt voor je. <strong>Het is gratis en zonder creditcard</strong>, en de AI zit er al in.</p>
    </>,
  },
  {
    id: "vragen",
    q: "Welke klantvragen beantwoordt een AI-agent voor een webshop?",
    answer: "De vragen die je klantenservice elke dag opnieuw krijgt: verzendkosten per land, levertijd, maten en pasvorm, voorraad volgens jouw informatie, betaalmethoden, retourneren en ruilen, openingstijden van je afhaalpunt. Klachten, terugbetalingen en boze klanten geeft hij door aan een mens.",
    body: <>
      <p>Zo praat de agent, in het voorbeeld van een verzonnen webshop:</p>
      <ChatExample
        business="Webshop Demo"
        labels={{ subtitle: "WhatsApp · AI-agent", agent: "Agent: ", patient: "Klant: " }}
        turns={turns}
        caption="Voorbeeldgesprek van een fictieve webshop, op een donderdagavond om 21:40. Maten, levertijden en het retourbeleid komen uit de informatie die de webshop uploadt."
        points={[
          { title: "Antwoordt ’s avonds", body: "De klant kreeg om 21:40 de maat, de kleur en de levertijd, terwijl de klantenservice dicht was." },
          { title: "Kent de datum", body: "De agent weet welke dag en welk uur het is in de tijdzone van je nummer, dus rekent de levertijd goed uit." },
          { title: "Stuurt bestanden", body: "De maattabel stond in Images & Files, met de notitie wanneer hij verstuurd moet worden." },
          { title: "Volgt je beleid", body: "De retourtermijn en terugbetaling komen uit jouw tekst, niet uit de fantasie van de AI." },
        ]}
      />
      <Comparison caption="Wat een AI-agent op WhatsApp beantwoordt voor een webshop" columns={["Beantwoordt hij?", "Hoe"]} rows={answers} />
    </>,
  },
  {
    id: "talen",
    q: "Antwoordt de agent ook in het Frans, Duits en Engels?",
    answer: "Ja. De agent antwoordt in de taal waarin de klant schrijft, als je dat in de instructies zet. Je informatie mag in het Nederlands zijn: de agent gebruikt die om in het Frans, Duits of Engels te antwoorden. Handig voor Belgische shops met Franstalige klanten en voor shops die naar Duitsland verzenden.",
    body: <>
      <ul>
        <li><strong>Eén regel in de instructies:</strong> “Antwoord in de taal van de klant”.</li>
        <li><strong>Test elke taal</strong> voordat je live gaat, het liefst met iemand die die taal spreekt.</li>
        <li><strong>Spraakberichten ook.</strong> De agent zet spraakberichten om in tekst en antwoordt met tekst.</li>
      </ul>
    </>,
  },
  {
    id: "bestelling",
    q: "Kan de agent zien waar een bestelling is?",
    answer: "Alleen als je hem koppelt aan je winkelsysteem. Met een API-tool kan de agent tijdens het gesprek de status van een bestelling opvragen, als je platform een API heeft, zoals Shopify, WooCommerce en Lightspeed. Dat vraagt iemand met technische kennis. Zonder koppeling vraagt de agent het bestelnummer en geeft hij het gesprek aan jou.",
    body: <>
      <ol>
        <li><strong>Zonder koppeling:</strong> de agent vraagt bestelnummer en naam, en Human Intervention stuurt jou een WhatsApp-melding met de naam, het nummer van de klant, de reden en het laatste bericht.</li>
        <li><strong>Met een API-tool:</strong> je beschrijft in het dashboard welke URL de agent aanroept en met welke gegevens. Test het met een paar echte bestelnummers.</li>
        <li><strong>Track-and-trace-link:</strong> staat de link in de bevestigingsmail, laat de agent dan uitleggen waar die te vinden is.</li>
      </ol>
    </>,
  },
  {
    id: "retour",
    q: "Hoe gaat de agent om met retouren en de bedenktijd?",
    answer: "Hij legt jouw retourbeleid uit en stuurt het retourformulier. Online kopers in Nederland en België hebben volgens de wet minstens 14 dagen bedenktijd na ontvangst, daarna nog 14 dagen om het product terug te sturen, en de webshop betaalt binnen 14 dagen na de melding terug. Beloof je meer, dan geldt jouw termijn. De terugbetaling zelf doe jij.",
    body: <>
      <ul>
        <li><strong>Schrijf je beleid volledig uit:</strong> termijn, wie de verzendkosten betaalt, uitzonderingen zoals maatwerk of hygiëneproducten.</li>
        <li><strong>Upload het retourformulier</strong> in Images & Files, met de notitie “stuur dit als iemand wil retourneren”.</li>
        <li><strong>Geen beloftes:</strong> zet in de instructies dat de agent nooit een terugbetaling toezegt. Hij noteert de melding en jij handelt die af.</li>
      </ul>
      <Note>Dit is algemene informatie, geen juridisch advies. De exacte regels voor bedenktijd en uitzonderingen staan bij de Rijksoverheid en de ACM, in de bronnen onderaan.</Note>
    </>,
  },
  {
    id: "verkopen",
    q: "Kan de agent ook bestellingen opnemen in WhatsApp?",
    answer: "Ja. Met de tool Take Order verzamelt de agent het product, de maat, het aantal, de naam en het adres, herhaalt hij de samenvatting en slaat hij de bestelling pas op als de klant bevestigt. De bestelling staat in de pagina Orders van je dashboard en kan direct naar een WhatsApp-nummer naar keuze gaan. Betalen gaat via jouw eigen betaallink.",
    body: <>
      <ul>
        <li><strong>Handig voor kleine shops</strong> die veel via Instagram en WhatsApp verkopen, of voor klanten die liever even appen dan zelf afrekenen.</li>
        <li><strong>Melding per bestelling</strong> op het WhatsApp-nummer dat je kiest, bijvoorbeeld dat van je inpaktafel.</li>
        <li><strong>Geen betaalcontrole:</strong> de agent stuurt de betaallink of de betaalinstructies die je opgeeft, maar ziet niet of er betaald is.</li>
      </ul>
      <InlineCta title="Je webshop antwoordt dag en nacht op WhatsApp" body="Gratis: geen creditcard, geen Meta-API en op het nummer dat je al hebt." label="Gratis starten" />
    </>,
  },
  {
    id: "fotos",
    q: "Kan de agent foto’s versturen en lezen, en je website gebruiken?",
    answer: "Ja. In Images & Files upload je productfoto’s, de maattabel, het retourformulier of je prijslijst, elk met een notitie wanneer de agent het stuurt. De agent leest ook de foto’s die klanten sturen, zoals een beschadigd product of een screenshot, en zet spraakberichten om in tekst. Met Web Search leest hij de pagina’s van je webshop.",
    body: <>
      <ul>
        <li><strong>Je webshop als bron.</strong> Zet in de kaart Web Search het adres van je shop. Stel testvragen en controleer of de agent hetzelfde zegt als je site.</li>
        <li><strong>Kennisbank</strong> voor wat niet op de site staat: interne levertijden, uitzonderingen, veelgestelde vragen. In tekst, PDF of Word.</li>
        <li><strong>Houd het actueel.</strong> Verandert een prijs of een verzendtarief, pas dan je site of je bestand aan: de agent antwoordt met wat je hem gaf.</li>
      </ul>
    </>,
  },
  {
    id: "mens",
    q: "Wanneer neemt een mens het gesprek over?",
    answer: "Wanneer jouw instructies dat zeggen: een klacht, een kapot product, een terugbetaling, een boze klant of een vraag die de agent niet kan beantwoorden. Human Intervention stuurt je een WhatsApp-melding en kan de AI voor die klant uitzetten, zodat jij verdergaat. In de pagina Conversations zet je de AI ook zelf uit per contact.",
    body: <>
      <ul>
        <li><strong>Rood gemarkeerd:</strong> een gesprek dat een mens nodig heeft, krijgt in Conversations een rode markering tot je het oppakt.</li>
        <li><strong>Vaste regels:</strong> in het vak Agent Rules schrijf je wat de agent nooit mag doen, zoals korting geven of een terugbetaling beloven.</li>
        <li><strong>Gewoon je eigen telefoon:</strong> je antwoordt vanuit WhatsApp op je telefoon of vanuit het dashboard. Daarna zet je de AI weer aan.</li>
      </ul>
    </>,
  },
  {
    id: "opvolgen",
    q: "Kan de agent klanten opvolgen die niet hebben besteld?",
    answer: "Ja, in gesprekken die al bestaan en over wat er besproken is. Op de pagina Follow-ups schrijf je in gewone woorden wie je opvolgt, wanneer en wat je zegt, bijvoorbeeld een klant die naar een maat vroeg en niet bestelde. De AI schrijft per gesprek een kort bericht. Je bekijkt eerst concepten, of zet automatisch versturen aan.",
    body: <>
      <ul>
        <li><strong>Over dat ene product,</strong> niet een standaardtekst voor iedereen.</li>
        <li><strong>Hoe vaak:</strong> elke 6, 12, 24 of 48 uur, of je eigen interval.</li>
        <li><strong>Met respect:</strong> hooguit één opvolging per bericht van de klant; groepen, gesloten gesprekken en gesprekken met de AI uit worden overgeslagen, en wie vraagt om te stoppen krijgt niets meer.</li>
        <li><strong>Geen reclame zonder toestemming.</strong> Een opvolging over de vraag van de klant is iets anders dan een aanbieding. Voor nieuwsbrieven en acties via WhatsApp heb je toestemming nodig, en daarvoor is de officiële API bedoeld.</li>
      </ul>
    </>,
  },
  {
    id: "kosten",
    q: "Wat kost de WhatsApp Business API voor een webshop in Nederland en België?",
    answer: "Met de officiële API rekent Meta per bericht: €0,0414 per antwoord aan een Nederlands nummer en €0,0142 aan een Belgisch nummer, na de eerste 1.000 gratis per maand per nummer, plus het abonnement van een platform. Marketingberichten kosten €0,1323 naar Nederland. Wapzen gebruikt de officiële API niet: geen Meta-kosten per bericht, en het is gratis.",
    body: <>
      <Comparison caption="Klantenservice via WhatsApp: officiële API tegenover Wapzen" columns={["Officiële WhatsApp Business API", "Wapzen"]} rows={costs} />
      <h3>Een rekenvoorbeeld</h3>
      <p>Een webshop krijgt 60 WhatsApp-gesprekken per dag, met gemiddeld 6 antwoorden, vooral van Nederlandse klanten. Dat zijn <strong>10.800 antwoorden per maand</strong>:</p>
      <ul>
        <li>Min de 1.000 gratis: 9.800 antwoorden.</li>
        <li>9.800 × €0,0414 = <strong>€405,72 per maand alleen aan Meta</strong>, vóór het abonnement van het platform en de AI.</li>
        <li><strong>Met Wapzen:</strong> €0 aan Meta, omdat je nummer als gekoppeld apparaat werkt, net als WhatsApp Web.</li>
      </ul>
      <Note>Meta-tarieven uit de lijst van 1 oktober 2026; Meta past ze elk kwartaal aan. Het tarief hangt af van het land van het nummer van de klant. Heb je een groen vinkje, goedgekeurde templates of campagnes nodig, dan is de officiële API de juiste weg.</Note>
    </>,
  },
  {
    id: "regels",
    q: "Welke regels gelden voor een AI-agent op WhatsApp (AVG en AI-verordening)?",
    answer: "Twee vooral. Sinds 2 augustus 2026 verplicht artikel 50 van de Europese AI-verordening je om duidelijk te maken dat klanten met een AI praten: laat de agent dat in zijn eerste bericht zeggen. En de AVG geldt voor de persoonsgegevens in de gesprekken: vertel in je privacyverklaring dat een AI-assistent je WhatsApp beantwoordt en waar de gegevens worden verwerkt.",
    body: <>
      <p>Dit is algemene informatie, geen juridisch advies:</p>
      <ul>
        <li><strong>Zeg dat het AI is.</strong> De voorbeeldinstructies hieronder laten de agent zich voorstellen als virtuele assistent (AI). Wapzen voegt die melding niet zelf toe.</li>
        <li><strong>Waar de gegevens staan.</strong> De hoofddatabase van Wapzen staat in Singapore, de servers in Singapore en Duitsland, en AI-aanbieders kunnen berichten verwerken in de Verenigde Staten. Details in het <Link href="/privacy">privacybeleid</Link>, in het Engels.</li>
        <li><strong>Verwerkersovereenkomst.</strong> Op de privacypagina staat er geen. Heb je er voor jouw situatie een nodig, vraag er dan naar voordat je klantgegevens laat verwerken.</li>
        <li><strong>Vraag niet te veel.</strong> Laat de agent geen betaalgegevens, wachtwoorden of volledige IBAN’s vragen.</li>
      </ul>
    </>,
  },
  {
    id: "starten",
    q: "Wat doet Wapzen niet, en hoe zet ik het aan?",
    answer: "Wapzen heeft geen gedeelde inbox met toewijzingen, stuurt geen campagnes, schrijft geen nieuwe nummers aan, controleert geen betalingen en is geen officieel Meta-product. Aanzetten: gratis account maken, je nummer koppelen met een koppelcode op je telefoon of een QR-code op je computer, instructies plakken, je informatie uploaden en testen vanaf een ander nummer.",
    body: <>
      <Comparison caption="Voor welke webshops een AI-agent op WhatsApp zoals Wapzen geschikt is" columns={["Geschikt?", "Waarom"]} rows={fit} />
      <ol>
        <li><strong>Maak een gratis account.</strong> Geen creditcard en geen API-sleutel.</li>
        <li><strong>Zet je instructies klaar.</strong> De agent begint te antwoorden zodra je nummer gekoppeld is, dus pas het voorbeeld hieronder eerst aan.</li>
        <li><strong>Koppel je nummer.</strong> In New chat agent vul je je nummer in en krijg je een code van 8 tekens. In WhatsApp: Gekoppelde apparaten → Apparaat koppelen → koppelen met telefoonnummer. Op een computer kun je ook de QR-code scannen. Je blijft WhatsApp gewoon op je telefoon gebruiken.</li>
        <li><strong>Upload je informatie:</strong> verzendtabel, maattabel, retourbeleid en veelgestelde vragen, in tekst, PDF of Word, en zet Web Search aan voor je shop.</li>
        <li><strong>Stel Human Intervention in</strong> met je eigen nummer en wanneer je gewaarschuwd wilt worden.</li>
        <li><strong>Test</strong> vanaf een ander nummer: vraag naar een product dat je niet hebt, stuur een foto van een kapot product en vraag om je geld terug.</li>
      </ol>
      <p>Het dashboard is in het Engels; de agent antwoordt in de taal van de klant. Deze instructies zijn van een verzonnen webshop. Pas ze aan voor jouw shop:</p>
      <pre>{prompt}</pre>
      <InlineCta href={voiceAccess} title="Ook WhatsApp-oproepen beantwoorden?" body="Wapzen heeft een AI-spraakagent die WhatsApp-oproepen beantwoordt met dezelfde informatie. Alleen WhatsApp-oproepen, één taal per spraakagent. Stuur ons een bericht en we zetten hem aan." label="Stuur ons een bericht" />
    </>,
  },
];

export default function AiKlantenserviceWebshopNlPage() {
  return <QaPost
    href={href}
    heading={<>AI-klantenservice via WhatsApp voor je webshop.<br /><span>Dag en nacht antwoord, gratis.</span></>}
    lead="Je klanten appen over verzendkosten, maten, levertijden en retouren, het liefst ’s avonds en in het weekend. Hier beantwoorden we, één voor één, de vragen van webshops in Nederland en Vlaanderen voordat ze een AI-agent op hun WhatsApp zetten: wat hij beantwoordt, wanneer een mens het overneemt, wat het kost, welke regels gelden en hoe je gratis begint."
    verdict={{
      title: "Het korte antwoord",
      body: <>Ja, een webshop in Nederland of België kan zijn WhatsApp-klantenservice met AI doen via <strong>Wapzen</strong>: de agent beantwoordt vragen over verzending, maten, betalen en retouren in de taal van de klant, stuurt maattabellen en formulieren, neemt bestellingen op en waarschuwt jou bij klachten. <strong>Het is gratis en zonder creditcard</strong>, op het nummer dat je al gebruikt, zonder Meta-API en zonder kosten per bericht.</>,
    }}
    facts={[["Prijs", "Gratis"], ["Creditcard", "Niet nodig"], ["Bereikbaar", "24 uur per dag"], ["Meta-API", "Niet nodig"]]}
    indexTitle="De 12 vragen in deze gids"
    answerLabel="Antwoord"
    questions={questions}
    sources={sources}
    related={["/nl/blog/whatsapp-chatbot-hotel", "/blog/whatsapp-ai-sales-agent"]}
    cta={{ heading: <>Geen klantvraag meer die blijft liggen.<br /><span>Start vandaag gratis.</span></>, body: "Maak je AI-agent, upload je verzend- en retourinformatie en koppel je nummer in een paar minuten. Geen creditcard en geen Meta-API." }}
  />;
}

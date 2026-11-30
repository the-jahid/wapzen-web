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
// nl|be): "chatbot hotel" (30, 3/3 in NL en BE), "hotel whatsapp" (28, 3/3), "ai hotel" (29,
// deels ruis), "camping whatsapp" (19), "b&b whatsapp" (10). Cijfers: CBS, gasten in
// logiesaccommodaties 2025 (17 april 2026, voorlopig). Geen commissiepercentage van Booking.com
// of andere platforms: geen geverifieerd cijfer gevonden. Meta-tarieven in euro (lijst van
// 1 oktober 2026): NL €0.0414, België ("Rest of Western Europe") €0.0142, Duitsland €0.0456.
// Elk kwartaal controleren (1 jan/apr/jul/okt).
// Tekst: "gratis" / "volledig gratis" (regel van de gebruiker, 2026-11-18), nooit "onbeperkt" of
// "voor altijd"; geen limieten of blokkeringsrisico. Geen officieel Meta-product, geen
// beschikbaarheid zonder API-koppeling, geen campagnes. Take Order voor boekingsaanvragen is niet
// getest: de tekst zegt dat je het moet testen. De spraakagent werkt; de CTA opent WhatsApp.
// Nederlands is niet door een moedertaalspreker nagelezen.
const href = "/nl/blog/whatsapp-chatbot-hotel";
const post = blogPost(href);
const voiceAccess = `https://wa.me/8801701750469?text=${encodeURIComponent("Hallo, ik wil de spraakagent van Wapzen aanzetten voor mijn hotel, B&B of camping.")}`;

export const metadata: Metadata = pageMetadata({ title: post.title, description: post.description, path: href, locale: "nl", article: { publishedTime: post.published, modifiedTime: post.updated } });

const guests = [
  ["Gasten in Nederlandse hotels, campings en huisjesterreinen", "52,2 miljoen", "bijna 2% meer dan in 2024"],
  ["Waarvan uit het buitenland", "22,3 miljoen", "5% meer"],
  ["Buitenlandse hotelgasten", "16,2 miljoen", "ongeveer 760.000 meer"],
  ["Duitse hotelgasten", "3,43 miljoen", "verreweg de grootste groep"],
  ["Britse hotelgasten", "1,83 miljoen", ""],
  ["Belgische hotelgasten", "1,72 miljoen", ""],
  ["Gasten op campings", "5,6 miljoen", "9% meer, de sterkste groei"],
];

const answers = [
  ["“Hoe laat kunnen we inchecken?”", "Ja", "Met je huisregels"],
  ["“Is er parkeergelegenheid of een laadpaal?”", "Ja", "Met de informatie die jij opgeeft"],
  ["“Mag onze hond mee?”", "Ja", "Met je huisdierenbeleid en de toeslag"],
  ["“Kunnen we ontbijt bijboeken?”", "Ja", "Met je prijzen en tijden"],
  ["“Hebben jullie nog een kamer van 12 tot 14 juni?”", "Deels", "Noteert de aanvraag; ziet beschikbaarheid alleen via een API-koppeling"],
  ["“Stuur de route even”", "Ja", "Stuurt de route of plattegrond uit Images & Files"],
  ["“We willen annuleren en ons geld terug”", "Nee", "Legt je annuleringsvoorwaarden uit en waarschuwt jou"],
  ["“Er is een lek in onze badkamer”", "Nee", "Waarschuwt direct een mens"],
];

const costs = [
  ["Om te beginnen", "Een betaald platform en goedkeuring door Meta", "Gratis, zonder creditcard"],
  ["Antwoord aan een gast met een Nederlands nummer", "1.000 gratis per maand per nummer, daarna €0,0414 per bericht", "Niet van toepassing: geen Meta-API"],
  ["Antwoord aan een gast met een Duits nummer", "Daarna €0,0456 per bericht", "Niet van toepassing"],
  ["Antwoord aan een gast met een Belgisch nummer", "Daarna €0,0142 per bericht", "Niet van toepassing"],
  ["WhatsApp-oproepen beantwoorden", "Apart spraakplatform", "AI-spraakagent inbegrepen"],
  ["Groen vinkje en goedgekeurde templates", "Ja", "Nee"],
];

const fit = [
  ["Hotel, B&B of pension met directe boekingen via WhatsApp", "Ja", "Beantwoordt de vaste vragen en noteert boekingsaanvragen"],
  ["Camping of vakantiepark met veel Duitse en Belgische gasten", "Ja", "Antwoordt in de taal van de gast"],
  ["Eigenaar die zelf ook ontbijt maakt of de receptie doet", "Ja", "De agent antwoordt terwijl jij met gasten bezig bent"],
  ["Hotel dat een boekingsmachine met online betaling zoekt", "Nee", "Dat is een boekingssysteem; de agent vult het aan"],
  ["Keten die een groen vinkje of goedgekeurde templates eist", "Nee", "Die bestaan alleen in de officiële Meta-API"],
];

const prompt = `Je bent de virtuele assistent van B&B Demo, een bed & breakfast met vijf kamers aan de rand van Giethoorn.
Zeg in je eerste bericht dat je een virtuele assistent (AI) bent.
Antwoord in de taal van de gast: Nederlands, Duits, Engels of Frans. Houd berichten kort, twee of drie zinnen, en stel één vraag tegelijk.
Gebruik alleen de informatie die we je gaven: kamers, prijzen per seizoen, ontbijt, inchecken en uitchecken, parkeren, huisdieren, bootverhuur en annuleringsvoorwaarden. Weet je iets niet, zeg dat en bied aan dat de eigenaar antwoordt.
Bevestig nooit dat een kamer vrij is en verzin nooit prijzen of kortingen. Zeg dat de eigenaar de beschikbaarheid controleert en bevestigt in deze chat.
Voor een boekingsaanvraag: vraag de data, het aantal gasten, de kamer als ze een voorkeur hebben en de naam. Herhaal de aanvraag en vraag de gast om te bevestigen.
Vraag nooit om creditcardgegevens of paspoortnummers in deze chat.
Bij een klacht, een annulering met terugbetaling, schade, een lek of iets dringends tijdens het verblijf: haal direct een mens erbij. Bij een noodgeval zeg je de gast 112 te bellen.
De eigenaar is bereikbaar van 8:00 tot 21:00.`;

const turns = [
  { from: "patient" as const, text: "Hallo! Habt ihr vom 12. bis 14. Juni ein Doppelzimmer frei? Wir sind zu zweit mit Hund." },
  { from: "agent" as const, text: "Hallo! Ich bin die virtuelle Assistentin (KI) von B&B Demo. Ein Doppelzimmer kostet im Juni 135 € pro Nacht inklusive Frühstück, und Hunde sind im Gartenzimmer willkommen (15 € pro Nacht). Die Verfügbarkeit prüft die Inhaberin. Auf welchen Namen darf ich die Anfrage notieren?" },
  { from: "patient" as const, text: "Auf Jana Becker. Kann man bei euch auch ein Boot mieten?" },
  { from: "agent" as const, text: "Ja, ein Flüsterboot kostet 95 € pro Tag und lässt sich bei uns reservieren. Ich notiere: Gartenzimmer vom 12. bis 14. Juni, 2 Personen mit Hund, Jana Becker. Stimmt das so?" },
  { from: "patient" as const, text: "Ja, genau!" },
  { from: "agent" as const, text: "Danke! Die Inhaberin prüft die Verfügbarkeit und bestätigt Ihnen morgen ab 8 Uhr hier im Chat." },
];

const sources = [
  { label: "CBS: minder binnenlandse maar meer buitenlandse gasten in logiesaccommodaties (17 april 2026)", href: "https://www.cbs.nl/nl-nl/nieuws/2026/16/minder-binnenlandse-maar-meer-buitenlandse-gasten-in-logiesaccommodaties" },
  { label: "NOS: WhatsApp blijft met 13,7 miljoen gebruikers het grootst, volgens Newcom (juli 2025)", href: "https://nos.nl/l/2575477" },
  { label: "Europese Commissie: veiligere en transparantere AI vanaf 2 augustus 2026", href: "https://commission.europa.eu/news-and-media/news/safer-and-more-transparent-ai-2026-08-02_nl" },
  { label: "Vlaamse overheid: Europese AI Act, nieuwe transparantieregels voor AI vanaf 2 augustus 2026", href: "https://www.vlaanderen.be/digitaal-vlaanderen/nieuws/europese-ai-act-nieuwe-transparantieregels-voor-ai-vanaf-2-augustus-2026" },
  { label: "Meta: prijzen van het WhatsApp Business Platform", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
  { label: "Zernio: WhatsApp-tarieven per land, lijst van 1 oktober 2026", href: "https://zernio.com/whatsapp-api-pricing" },
];

const questions = [
  {
    id: "bestaat",
    q: "Bestaat er een gratis WhatsApp-chatbot voor hotels, B&B’s en campings?",
    answer: "Ja. Wapzen zet een AI-agent op het WhatsApp-nummer van je hotel, B&B, camping of vakantiepark. Hij beantwoordt vragen over kamers, prijzen, inchecken, parkeren, huisdieren en ontbijt in de taal van de gast, dag en nacht, en noteert boekingsaanvragen die jij bevestigt. Het is gratis, zonder creditcard en zonder WhatsApp Business API.",
    body: <>
      <p>In 2025 verbleven er <strong>52,2 miljoen gasten</strong> in Nederlandse hotels, op campings en op huisjesterreinen, volgens het CBS. De groei kwam van buitenlandse gasten: <strong>22,3 miljoen</strong>, 5% meer dan een jaar eerder.</p>
      <Comparison caption="Gasten in Nederlandse logiesaccommodaties in 2025 (CBS, voorlopige cijfers)" columns={["Aantal", "Toelichting"]} rows={guests} />
      <p>Die gasten appen. WhatsApp is met 13,7 miljoen gebruikers het grootste platform van Nederland, en in Duitsland en België is het niet anders. Ze sturen hun vraag ’s avonds vanaf de bank, en appen vaak meerdere accommodaties tegelijk. Wie als eerste een duidelijk antwoord geeft, krijgt de boeking.</p>
      <p>Met <strong>Wapzen</strong> koppel je je nummer, geef je de agent je huisregels en prijzen, en hij antwoordt voor je. <strong>Het is gratis</strong>, de AI zit er al in.</p>
    </>,
  },
  {
    id: "vragen",
    q: "Welke gastvragen beantwoordt een WhatsApp-chatbot voor een hotel?",
    answer: "De vragen die de receptie tientallen keren per dag krijgt: in- en uitchecktijden, prijzen per kamer en seizoen, ontbijt, parkeren en laadpalen, huisdieren, bagage bewaren, route en wifi. Hij noteert boekingsaanvragen, maar bevestigt geen kamer zonder koppeling met je boekingssysteem, en geeft klachten en dringende zaken direct door.",
    body: <>
      <p>Zo praat de agent, in het voorbeeld van een verzonnen B&B met een Duitse gast:</p>
      <ChatExample
        business="B&B Demo"
        labels={{ subtitle: "WhatsApp · AI-agent", agent: "Agent: ", patient: "Gast: " }}
        turns={turns}
        caption="Voorbeeldgesprek van een fictieve B&B, op een zondagavond om 22:15. De gast schrijft in het Duits en krijgt antwoord in het Duits; prijzen en regels komen uit de informatie die de B&B uploadt."
        points={[
          { title: "In de taal van de gast", body: "De informatie van de B&B staat in het Nederlands; de agent antwoordt in het Duits." },
          { title: "Bevestigt geen kamer", body: "De instructies verbieden dat. De eigenaar controleert en bevestigt de volgende ochtend." },
          { title: "Aanvraag compleet", body: "Data, gasten, hond, kamer en naam staan in de chat, klaar voor de eigenaar." },
          { title: "Verkoopt erbij", body: "De bootverhuur stond in de informatie, dus de agent noemt de prijs meteen." },
        ]}
      />
      <Comparison caption="Wat een AI-agent op WhatsApp beantwoordt voor een hotel, B&B of camping" columns={["Beantwoordt hij?", "Hoe"]} rows={answers} />
    </>,
  },
  {
    id: "talen",
    q: "Antwoordt de chatbot in het Duits, Engels en Frans?",
    answer: "Ja. De agent antwoordt in de taal waarin de gast schrijft, als je dat in de instructies zet. Je informatie mag in het Nederlands zijn. Dat telt: Duitsers zijn verreweg de grootste groep buitenlandse hotelgasten in Nederland (3,43 miljoen in 2025), gevolgd door Britten en Belgen. Ook spraakberichten worden begrepen.",
    body: <>
      <ul>
        <li><strong>Eén regel in de instructies:</strong> “Antwoord in de taal van de gast”.</li>
        <li><strong>Test elke taal,</strong> zeker plaatsnamen, kamertypes en lokale woorden zoals “fluisterboot”.</li>
        <li><strong>Vlaamse accommodaties</strong> krijgen Franstalige én Nederlandstalige gasten: zet beide talen in de instructies.</li>
      </ul>
    </>,
  },
  {
    id: "boeken",
    q: "Kan de chatbot boekingen aannemen?",
    answer: "Hij kan een boekingsaanvraag compleet maken: data, aantal gasten, kamer of plaats, naam, en die laten bevestigen door de gast. Met de tool Take Order wordt de aanvraag opgeslagen in de pagina Orders en naar je eigen WhatsApp gestuurd. De beschikbaarheid en de bevestiging doe jij, tenzij je je boekingssysteem koppelt via een API-tool.",
    body: <>
      <ol>
        <li><strong>Vaste prijzen:</strong> de agent noemt ze uit je prijslijst per seizoen.</li>
        <li><strong>Aanvraag:</strong> met Take Order herhaalt de agent de gegevens en slaat hij ze op zodra de gast bevestigt.</li>
        <li><strong>Melding:</strong> elke nieuwe aanvraag komt binnen op het WhatsApp-nummer dat je kiest.</li>
        <li><strong>Koppeling:</strong> heeft je boekingssysteem of channel manager een API, dan kan iemand met technische kennis een API-tool instellen zodat de agent de beschikbaarheid opvraagt.</li>
      </ol>
      <Note>Take Order is gemaakt voor productbestellingen. Test het met een paar proefboekingen voordat je erop rekent, en zet in de instructies dat een boeking pas vaststaat als jij die bevestigt.</Note>
    </>,
  },
  {
    id: "direct",
    q: "Helpt een WhatsApp-chatbot aan meer directe boekingen?",
    answer: "Ja, omdat directe boekingen draaien op snel antwoorden. Boekingsplatforms geven zichtbaarheid en rekenen commissie per boeking. Een boeking die via je eigen WhatsApp rondkomt, betaalt die commissie niet, maar vraagt wel dat iemand altijd antwoordt. Een AI-agent vult die uren op, zonder de platforms te vervangen.",
    body: <>
      <ul>
        <li><strong>Zet je WhatsApp waar gasten zoeken:</strong> op je website, je Google-bedrijfsprofiel, Instagram en in je e-mailhandtekening. Maak de link en QR-code gratis met de <Link href="/tools/whatsapp-link-generator">linkgenerator</Link> en de <Link href="/tools/whatsapp-qr-code-generator">QR-generator</Link>, in het Engels.</li>
        <li><strong>Help gasten die al geboekt hebben.</strong> Hoe kom ik er, waar parkeer ik, hoe laat is het ontbijt: de agent beantwoordt het, jij hebt tijd voor de gasten in huis.</li>
        <li><strong>Lees je contracten.</strong> Elk platform heeft regels over hoe je gasten benadert die via dat platform boekten. Houd je daaraan.</li>
      </ul>
      <InlineCta title="Je accommodatie antwoordt dag en nacht op WhatsApp" body="Gratis: geen creditcard, geen Meta-API en op het nummer dat je al hebt." label="Gratis starten" />
    </>,
  },
  {
    id: "camping",
    q: "Werkt het ook voor campings en vakantieparken?",
    answer: "Ja, en daar zijn de vragen nog voorspelbaarder: aankomst- en vertrektijden, de slagboom, stroomaansluiting en ampère, honden, sanitair, zwembadtijden, de winkel en het restaurant, en wat er in de buurt te doen is. Kampeerterreinen groeiden in 2025 het sterkst, met 9% meer gasten, volgens het CBS.",
    body: <>
      <ul>
        <li><strong>Plattegrond en huisregels</strong> in Images & Files, met de notitie “stuur dit bij aankomstvragen”.</li>
        <li><strong>Seizoensinformatie</strong> in de kennisbank: openingstijden van het zwembad, de animatie, de bakker.</li>
        <li><strong>Groepsapps:</strong> de AI staat in groepen standaard uit. Zet je hem aan voor een groep, dan antwoordt hij alleen als iemand je nummer tagt of op je bericht reageert.</li>
      </ul>
    </>,
  },
  {
    id: "verblijf",
    q: "Wat doet de agent tijdens het verblijf, en wanneer neemt een mens het over?",
    answer: "Tijdens het verblijf beantwoordt hij de praktische vragen: wifi, ontbijttijden, uitchecken, restaurants in de buurt. Bij een klacht, schade, een lek of iets dringends haalt Human Intervention jou erbij met een WhatsApp-melding, en kan de AI voor die gast uit. Bij een noodgeval verwijst de agent naar 112.",
    body: <>
      <ul>
        <li><strong>De melding</strong> bevat de naam van de gast, het nummer met een directe link, de reden en het laatste bericht.</li>
        <li><strong>Rood gemarkeerd</strong> in de pagina Conversations tot je het gesprek oppakt. Je zet de AI per contact ook zelf uit en weer aan.</li>
        <li><strong>Vaste regels</strong> in het vak Agent Rules: bijvoorbeeld nooit korting geven en nooit een late check-out toezeggen.</li>
        <li><strong>Foto’s en spraakberichten:</strong> een gast stuurt een foto van de kapotte douche of een spraakbericht; de agent begrijpt het en geeft het door.</li>
      </ul>
    </>,
  },
  {
    id: "opvolgen",
    q: "Kan de chatbot gasten opvolgen die nog niet geboekt hebben?",
    answer: "Ja, in gesprekken die al bestaan. Op de pagina Follow-ups schrijf je in gewone woorden wie je opvolgt en wat je zegt, bijvoorbeeld een gast die naar een prijs vroeg en niet boekte. De AI schrijft per gesprek een kort bericht over precies die data en die kamer. Je bekijkt concepten eerst, of laat ze automatisch versturen.",
    body: <>
      <ul>
        <li><strong>Hooguit één opvolging</strong> per bericht van de gast; groepen, gesloten gesprekken en gesprekken met de AI uit worden overgeslagen.</li>
        <li><strong>Wie vraagt om te stoppen,</strong> krijgt niets meer.</li>
        <li><strong>Geen campagnes:</strong> Wapzen schrijft geen nieuwe nummers aan en stuurt geen nieuwsbrieven. Voor aanbiedingen aan je hele gastenlijst heb je toestemming en de officiële API nodig.</li>
      </ul>
    </>,
  },
  {
    id: "kosten",
    q: "Wat kost de WhatsApp Business API voor een hotel of camping?",
    answer: "Met de officiële API betaal je Meta per bericht, afhankelijk van het land van de gast: €0,0414 per antwoord aan een Nederlands nummer, €0,0456 aan een Duits en €0,0142 aan een Belgisch nummer, na de eerste 1.000 gratis per maand per nummer, plus het abonnement van een platform. Wapzen gebruikt de officiële API niet: geen Meta-kosten, en het is gratis.",
    body: <>
      <Comparison caption="Gasten antwoorden via WhatsApp: officiële API tegenover Wapzen" columns={["Officiële WhatsApp Business API", "Wapzen"]} rows={costs} />
      <h3>Een rekenvoorbeeld</h3>
      <p>Een hotel krijgt in het hoogseizoen 40 WhatsApp-gesprekken per dag, met gemiddeld 8 antwoorden, de helft van Nederlandse en de helft van Duitse gasten. Dat zijn <strong>9.600 antwoorden per maand</strong>:</p>
      <ul>
        <li>Min de 1.000 gratis: 8.600 antwoorden, 4.300 per land.</li>
        <li>4.300 × €0,0414 + 4.300 × €0,0456 = <strong>€374,10 per maand alleen aan Meta</strong>, vóór het platform en de AI.</li>
        <li><strong>Met Wapzen:</strong> €0 aan Meta, omdat je nummer als gekoppeld apparaat werkt, net als WhatsApp Web.</li>
      </ul>
      <Note>Meta-tarieven uit de lijst van 1 oktober 2026; Meta past ze elk kwartaal aan. België valt in Meta’s groep “Rest of Western Europe”. Heb je een groen vinkje of goedgekeurde templates nodig, dan is de officiële API de juiste weg.</Note>
    </>,
  },
  {
    id: "bellen",
    q: "Beantwoordt Wapzen ook WhatsApp-oproepen?",
    answer: "Ja. Wapzen heeft een AI-spraakagent die WhatsApp-oproepen naar je nummer beantwoordt met dezelfde informatie als de chat, in een gesproken gesprek. Hij werkt alleen met WhatsApp-oproepen, niet met je vaste nummer, elke spraakagent spreekt één taal en hij verbindt niet door naar een mens. Van elk gesprek wordt een transcript bewaard.",
    body: <>
      <p>Handig voor gasten die onderweg even bellen: hoe laat kunnen we nog inchecken, waar is de ingang. De agent antwoordt met een pauze van een à twee seconden voor elke zin, en jij leest het transcript achteraf.</p>
      <InlineCta href={voiceAccess} title="Ook gasten die liever bellen" body="Stuur ons een bericht via WhatsApp en we zetten de spraakagent aan op je nummer." label="Stuur ons een bericht" />
    </>,
  },
  {
    id: "regels",
    q: "Welke regels gelden, en wat doet Wapzen niet?",
    answer: "Sinds 2 augustus 2026 moet je volgens artikel 50 van de Europese AI-verordening duidelijk maken dat gasten met een AI praten, en de AVG geldt voor hun gegevens. Wapzen ziet geen beschikbaarheid zonder API-koppeling, neemt geen betalingen aan, stuurt geen campagnes, verbindt geen oproepen door en is geen officieel Meta-product.",
    body: <>
      <p>Dit is algemene informatie, geen juridisch advies:</p>
      <ul>
        <li><strong>Zeg dat het AI is.</strong> De voorbeeldinstructies laten de agent zich voorstellen als virtuele assistent (AI). Wapzen voegt die melding niet zelf toe.</li>
        <li><strong>Gegevens van gasten.</strong> Vraag geen paspoortnummers of creditcardgegevens via de chat. De hoofddatabase van Wapzen staat in Singapore, de servers in Singapore en Duitsland, en AI-aanbieders kunnen berichten verwerken in de Verenigde Staten. Details in het <Link href="/privacy">privacybeleid</Link>, in het Engels. Een verwerkersovereenkomst staat daar niet: vraag ernaar als je die nodig hebt.</li>
        <li><strong>Gekoppeld apparaat:</strong> Wapzen werkt zoals WhatsApp Web, op je privé- of WhatsApp Business-nummer. Je blijft WhatsApp op je telefoon gebruiken.</li>
      </ul>
      <Comparison caption="Voor welke accommodaties een AI-agent op WhatsApp zoals Wapzen geschikt is" columns={["Geschikt?", "Waarom"]} rows={fit} />
    </>,
  },
  {
    id: "starten",
    q: "Hoe zet ik een WhatsApp-chatbot aan voor mijn hotel, B&B of camping?",
    answer: "Maak een gratis account, koppel je nummer met een koppelcode op je telefoon of een QR-code op je computer, plak je instructies, upload je prijzen, huisregels en annuleringsvoorwaarden, en stel Human Intervention in met je eigen nummer. Test daarna vanaf een ander nummer in elke taal die je aanbiedt.",
    body: <>
      <ol>
        <li><strong>Maak een gratis account.</strong> Geen creditcard en geen API-sleutel.</li>
        <li><strong>Zet je instructies klaar.</strong> De agent begint te antwoorden zodra je nummer gekoppeld is, dus pas het voorbeeld hieronder eerst aan.</li>
        <li><strong>Koppel je nummer.</strong> In New chat agent vul je je nummer in en krijg je een code van 8 tekens. In WhatsApp: Gekoppelde apparaten → Apparaat koppelen → koppelen met telefoonnummer. Op een computer kun je ook de QR-code scannen.</li>
        <li><strong>Upload je informatie:</strong> kamers of plaatsen, prijzen per seizoen, huisregels, annuleringsvoorwaarden en veelgestelde vragen, in tekst, PDF of Word. Route, plattegrond en foto’s gaan in Images & Files. Zet Web Search aan voor je website.</li>
        <li><strong>Stel Human Intervention in</strong> en de melding van Take Order voor boekingsaanvragen.</li>
        <li><strong>Test</strong> in het Duits, Engels en Nederlands: vraag naar een volgeboekte datum, een annulering en een korting.</li>
      </ol>
      <p>Het dashboard is in het Engels; de agent antwoordt in de taal van de gast. Deze instructies zijn van een verzonnen B&B. Pas ze aan voor jouw accommodatie:</p>
      <pre>{prompt}</pre>
    </>,
  },
];

export default function WhatsappChatbotHotelNlPage() {
  return <QaPost
    href={href}
    heading={<>WhatsApp-chatbot voor hotels, B&B’s en campings.<br /><span>Gasten dag en nacht antwoord, gratis.</span></>}
    lead="Gasten appen over inchecken, parkeren, de hond en of er nog plek is, vaak ’s avonds en vaak in het Duits. Hier beantwoorden we, één voor één, de vragen van hotels, B&B’s, campings en vakantieparken in Nederland en Vlaanderen voordat ze een AI-agent op hun WhatsApp zetten: wat hij beantwoordt, in welke talen, wat hij niet doet en hoe je gratis begint."
    verdict={{
      title: "Het korte antwoord",
      body: <>Ja, een hotel, B&B of camping kan zijn WhatsApp met AI laten beantwoorden via <strong>Wapzen</strong>: de agent beantwoordt de vaste vragen van gasten in hun eigen taal, stuurt route en huisregels, noteert boekingsaanvragen die jij bevestigt, volgt gasten op en waarschuwt je bij klachten of dringende zaken. <strong>Het is gratis en zonder creditcard</strong>, op het nummer dat je al gebruikt, zonder Meta-API en zonder kosten per bericht.</>,
    }}
    facts={[["Prijs", "Gratis"], ["Creditcard", "Niet nodig"], ["Talen", "Die van de gast"], ["Meta-API", "Niet nodig"]]}
    indexTitle="De 12 vragen in deze gids"
    answerLabel="Antwoord"
    questions={questions}
    sources={sources}
    related={["/nl/blog/ai-klantenservice-whatsapp-webshop", "/blog/ai-chatbot-for-hotels"]}
    cta={{ heading: <>Elke gast meteen antwoord.<br /><span>Start vandaag gratis.</span></>, body: "Maak je AI-agent, upload je prijzen en huisregels en koppel je nummer in een paar minuten. Geen creditcard en geen Meta-API." }}
  />;
}

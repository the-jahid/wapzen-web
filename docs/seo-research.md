# Landing page SEO research

Last researched September 29, 2026 (first pass September 27; free/pricing pass the same day). Scope: English-language searches that match what Wapzen actually does: WhatsApp AI chat, AI voice calls (inbound and outbound), knowledge bases, API tools, and outbound campaigns.

## Method

[`seo-keyword-research.mjs`](seo-keyword-research.mjs) queried 298 phrases (74 feature seeds, A–Z expansions of 8 core seeds, and "how to / can / best / what is / is" question forms) against five autocomplete sources: Google US, Google India, Google UK, Bing and YouTube. That produced 3,726 unique suggestions.

Autocomplete gives no search volumes. Each suggestion is scored by its position (the top suggestion scores 10, the tenth scores 1), with direct seeds weighted 1 and expansions 0.6, and scores add up across sources and seeds. **Sources** is how many of the five engines suggested the phrase. A high score on 4–5 sources is the best available proxy for real demand. Scores rank phrases against each other and are not monthly searches. Confirm volumes with Keyword Planner or Search Console before building dedicated pages.

A SERP check (Sept 29) found that every ranking WhatsApp *voice* agent page (Telnyx, Synthflow, respond.io, Autocalls, Chakra) is built on Meta's WhatsApp Business Calling API. QR-linked chatbots exist (Chat Data, BuildShip), but QR-linked AI *calling* is rare. "No Business API" plus "auto-answer WhatsApp calls" is Wapzen's clearest differentiator in search.

## Results

| Phrase | Score | Sources | Where it is targeted |
| --- | --- | --- | --- |
| whatsapp ai agent free | 324 | 5/5 | Home title/description ("Free WhatsApp AI …"), hero, FAQ "Is Wapzen free?" |
| whatsapp chatbot free | 250 | 5/5 | `/free-whatsapp-chatbot` |
| ai calling agent india | 246 | 5/5 | Not targeted (English/global page; Hindi and Bengali named in the language FAQ) |
| whatsapp chatbot for business | 240 | 5/5 | Title, JSON-LD keywords, FAQ |
| whatsapp auto reply message | 229 | 5/5 | Hero copy, auto-reply use case, FAQ |
| whatsapp chatbot pricing | 203 | 4/5 | `/pricing` |
| whatsapp auto reply bot | 189 | 5/5 | Use case, FAQ, keywords |
| ai calling agent for real estate | 183 | 5/5 | Industries section: Real estate |
| how to auto answer whatsapp call | 165 | 3/5 | FAQ "Can AI auto-answer my WhatsApp calls?", feature card 02 |
| ai voice agent builder | 145 | 4/5 | Supporting copy (no-code builder) |
| whatsapp ai chatbot | 138 | 5/5 | Title, H1, feature cards, FAQ |
| what is ai calling | 137 | 3/5 | FAQ "What is an AI calling agent?" |
| whatsapp auto reply personal account | 134 | 4/5 | FAQ "Can I use WhatsApp auto-reply on a personal account?", use case |
| whatsapp ai agent | 123 | 5/5 | Description, hero eyebrow, FAQ, use cases |
| ai voice agent for customer service | 122 | 4/5 | Use case "AI customer service on WhatsApp" |
| whatsapp ai voice agent | 115 | 4/5 | Feature card 02, voice agent card, footer |
| ai calling agent | 97 | 5/5 | Title, H1, industries heading, FAQ |
| whatsapp chatbot builder | 92 | 5/5 | Workflow section, keywords |
| whatsapp chatbot for real estate | 70 | 5/5 | Industries: Real estate |
| whatsapp ai sales agent | 65 | 4/5 | Use case "AI sales agent for leads" |
| whatsapp ai calling | 61 | 3/5 | Hero, keywords |
| whatsapp chatbot without api | 50 | 4/5 | FAQ "Can I build a WhatsApp chatbot without the Business API?", hero |
| whatsapp ai receptionist / ai receptionist | 50 | 4–5/5 | Use case, clinics industry, FAQ |
| chatgpt on whatsapp / claude whatsapp | 47–50 | 5/5 | FAQ "Does Wapzen use ChatGPT or Claude?" |
| whatsapp chatbot for ecommerce / restaurants / dental clinic | 30–47 | 3–4/5 | Industries section |
| whatsapp ai caller | 31 | 4/5 | Keyword only |

Other clusters seen: `n8n whatsapp ai agent` (people self-building; a "no n8n needed" comparison post could target it), `interakt / aisensy / wati alternative` (commercial comparison intent; needs honest comparison pages, not landing copy), and `whatsapp auto reply message sample / setting` (how-to intent; a good fit for a free tool or blog post).

## Free and pricing cluster (Sept 29, second harvest)

Wapzen is free right now: there is no billing code, no per-user limits, and the AI keys are the platform's, so users never bring their own. A second run of the script (235 queries seeded with free, price, cost and trial phrasing) produced 1,320 phrases. The strongest:

| Phrase | Score | Sources | Page |
| --- | --- | --- | --- |
| how to make whatsapp chatbot for free | 766 | 5/5 | `/free-whatsapp-chatbot` (H2 is this exact question, with 5 steps) |
| is whatsapp chatbot free | 575 | 3/5 | `/pricing` FAQ, `/free-whatsapp-chatbot` FAQ |
| create whatsapp chatbot free | 398 | 5/5 | `/free-whatsapp-chatbot` |
| free whatsapp chatbot builder | 279 | 5/5 | `/free-whatsapp-chatbot` title |
| free ai phone agent | 277 | 4/5 | `/free-ai-calling-agent` |
| free ai calling agent | 261 | 5/5 | `/free-ai-calling-agent` title and H1 |
| cost of whatsapp chatbot | 234 | 3/5 | `/pricing` "What a WhatsApp chatbot costs" section |
| free ai calling assistant | 189 | 4/5 | `/free-ai-calling-agent` |
| free ai voice agent | 168 | 4/5 | `/free-ai-calling-agent` title |
| how to make ai calling agent for free | 124 | 4/5 | `/free-ai-calling-agent` (H2 is this exact question) |
| whatsapp chatbot is free or paid | 116 | 3/5 | `/pricing` FAQ |
| free ai chatbot for whatsapp business | 107 | 3/5 | `/free-whatsapp-chatbot` |
| free whatsapp ai agent | 102 | 5/5 | Home |
| whatsapp chatbot free trial | 84 | 3/5 | `/pricing` FAQ (no trial needed) |
| whatsapp chatbot pricing per month / price in india | 72 | 3/5 | `/pricing` |
| ai calling agent price in india / cost | 63–67 | 3–4/5 | `/pricing` FAQ |

Each page owns a distinct intent so they don't compete: home targets the product ("free WhatsApp AI agent"), `/free-whatsapp-chatbot` the chat how-to, `/free-ai-calling-agent` the voice how-to, and `/pricing` cost questions. The calling page states plainly that calls are WhatsApp calls, not regular phone lines. That keeps free-phone-agent searchers from being misled and supports the "no phone line, no per-minute fees" angle.

## Solution pages (Sept 29, third harvest)

A third run (189 queries) checked the remaining clusters. Each page below owns one intent and is registered in `src/lib/marketingPages.ts`, which feeds the sitemap, the footer's SOLUTIONS column, and each page's two "keep exploring" links (`related` prop).

| Page | Strongest phrases (score) | Notes |
| --- | --- | --- |
| `/whatsapp-auto-reply` | whatsapp auto reply message 293, …sample 232, …setting 210, …bot 189, …personal account 164 | WhatsApp Business setup steps, 10 copyable samples, away message vs AI comparison |
| `/ai-calling-agent-india` | ai voice calling agent india 242, ai calling agent india 131, …with indian number 72, …price in india 58 | Languages match the agent language list; COD confirmation use case |
| `/ai-calling-agent-for-real-estate` | …for real estate india 88, real estate ai agent 50, whatsapp chatbot for real estate 50 | Copyable agent script; leads can arrive via the API (`POST /v1/outbound-campaigns/{id}/leads`) |
| `/ai-receptionist` | ai receptionist for small business 171, what is ai receptionist 45, …cost 40, auto answer whatsapp call 49–54 | Also carries the auto-answer questions (mostly consumer phone-setting intent, too weak for a page of its own) |
| `/whatsapp-business-api-alternative` | whatsapp business api free 89, what is… 87, is it free 65, pricing 59, unofficial whatsapp api 50 | States plainly that Wapzen is not an official Meta product and that the API suits broadcasts at scale |
| `/whatsapp-ai-customer-service` | ai voice agent for customer service 122, ai customer service agent 50, whatsapp ai customer service 40 | "whatsapp customer service number" (people looking for WhatsApp's own support) is deliberately not targeted |

The home page's use-case and industry cards link to the matching pages ("Learn more"), which passes internal link weight from the strongest page.

Candidates not built yet: a ChatGPT/Claude-for-WhatsApp page (search intent is mostly consumer), an n8n comparison (`n8n whatsapp ai agent`, builder intent), and country pages (UK, Australia and Canada show up strongly in "ai receptionist" suggestions).

## USA, Brazil, Spain and Italy (Sept 29, fourth harvest)

Localized autocomplete: Google and YouTube with local `hl`/`gl` and `ie=utf-8&oe=utf-8` (without it, accents come back mangled). Bing's osjson ignores `mkt`/`setlang`/`cc` and returns a global mix, so it was only used for the US. Scores are lower than the English runs because there are fewer sources, and A–Z expansions return little in these languages.

| Market | Strongest phrases | Pages |
| --- | --- | --- |
| USA | ai answering service for small business 168, …for business 152, …free 114, …for restaurants 106, ai receptionist for law firm 59, whatsapp in usa 30, spanish chatbot 20 | `/ai-answering-service`, `/whatsapp-for-business-usa` |
| Brazil | chatbot whatsapp com ia 45, atendimento whatsapp com ia 31, resposta automática whatsapp business 30, ia para whatsapp business 29, ligação com ia 26, secretária virtual ia 20, sdr ia 20 | `/pt-br/chatbot-whatsapp-com-ia`, `/pt-br/ligacao-com-ia`, `/pt-br/resposta-automatica-whatsapp` |
| Spain | chatbot whatsapp gratis 46, chatbot whatsapp con ia 31, llamadas con ia 31, respuesta automática whatsapp business 30, recepcionista ia 20, chatbot para inmobiliarias 20 | `/es/chatbot-whatsapp-gratis`, `/es/llamadas-con-ia`, `/es/respuesta-automatica-whatsapp` |
| Italy | chatbot whatsapp gratis 40, assistente virtuale ai 28, ai whatsapp business 26, centralino ai 20, agente vocale ai 20, risposta automatica whatsapp 20, …solo per alcuni contatti 17 | `/it/chatbot-whatsapp-gratis`, `/it/centralino-ai`, `/it/risposta-automatica-whatsapp` |

How the translations are wired:
- Translated pages live under `src/app/pt-br`, `src/app/es` and `src/app/it`. Each folder's layout passes its locale to `PublicShell`, which translates the nav and footer and wraps the page in `<div lang>`, because `<html lang>` stays "en" from the root layout.
- UI strings live in `src/lib/locales.ts`. Every translated page sets `locale` on `MarketingPage`, `Samples` and `pageMetadata`.
- hreflang: each translated entry in `src/lib/marketingPages.ts` names its English page in `alternateOf`. `hreflangLinks()` builds the cluster (English plus translations, with English as x-default) for page metadata and the sitemap's `xhtml:link` alternates. Clusters: chatbot (/free-whatsapp-chatbot), calling (/free-ai-calling-agent), auto reply (/whatsapp-auto-reply). They were verified reciprocal on all 12 pages.
- hreflang values are `pt-BR`, `es` and `it`. `es` is language-level on purpose: the copy is written for Spain (móvil, ordenador, tú, €), but no other Spanish page exists, so it should also serve Latin America and US Spanish speakers.
- The footer's bottom row links each language's entry page (`localeHome`). SOLUTIONS lists only the current language's pages.
- The US pages are English, live in `(marketing)`, and have no hreflang. Most US "answering service" searchers want their phone line answered, so both pages say plainly that Wapzen answers WhatsApp, not landlines.

Not localized: the dashboard, the Clerk sign-up modal, the /tools pages, and the OG image (English text).

## Blog topics (Oct 27, fifth harvest)

[`seo-blog-topic-research.mjs`](seo-blog-topic-research.mjs) scores ten candidate blog clusters (8–12 seeds each, same five sources and rank weighting, no A–Z expansion) so they can be compared before writing. Shared phrases such as "what is whatsapp chatbot" show up in several clusters, so judge a cluster by its own phrases, not the printed total.

| Cluster | Strongest phrases (score, sources) | Post |
| --- | --- | --- |
| What a chatbot is | what is whatsapp chatbot 170 (4/5), how whatsapp chatbot works 102, how does whatsapp chatbot work 99, whatsapp chatbot examples 45 | `/blog/what-is-a-whatsapp-chatbot` (hub: links to every post) |
| API pricing | whatsapp business api pricing 104 (5/5), …pricing india 94 (5/5), …cost 56, …cost per message 51, …charges 47 | `/blog/whatsapp-business-api-pricing` |
| ChatGPT on WhatsApp | chatgpt whatsapp number 99 (5/5), how to use / add chatgpt on whatsapp 50, chatgpt whatsapp number 2026 46 | `/blog/chatgpt-on-whatsapp` |
| n8n | n8n whatsapp chatbot 96 (5/5), n8n whatsapp bot 80, whatsapp ai agent n8n workflow 51, n8n whatsapp ai agent 48 | `/blog/n8n-whatsapp-ai-agent` |
| App vs API | whatsapp business vs whatsapp business api 83 (5/5), difference between… 63, whatsapp business app vs api 47 | `/blog/whatsapp-business-app-vs-api` |
| Bans | how to avoid whatsapp ban 50 (5/5), whatsapp business account banned 47, …solution 46, whatsapp temporarily banned 38 | Not built. Strong trust topic for linked-device users |
| Industries | whatsapp ordering system 50 (5/5), whatsapp appointment booking 50 (5/5), whatsapp ordering system free 36 | Built Oct 28 (see below): `/blog/whatsapp-food-ordering-system`, `/blog/whatsapp-appointment-booking` |
| Prompts | ai agent system prompt 41, chatbot prompt examples 40, ai voice agent prompt generator 39, customer service chatbot prompt 30 | Not built. A copyable prompt-template post converts well |
| Leads | ai sdr 50, speed to lead 48, ai lead qualification 40 | Not built. Generic SaaS terms, crowded |
| Auto answer | auto answer whatsapp call iphone 51, whatsapp voicemail 50 | Skipped: phone-setting consumer intent; `/ai-receptionist` carries it |

Blog strategy these posts follow:
- **Funnel coverage.** Explainers catch the high-volume questions (what is, pricing, ChatGPT); comparisons and guides convert. Every explainer ends at a free setup, and its `InlineCta` (in `components/blog/BlogPost.tsx`) sits right after the section that makes the case, not only at the bottom.
- **Hub and spokes.** The "what is" post links to every other post, and each new post links back to it and to one sibling. A new post should add a link from the hub.
- **Facts age.** Meta changes rates on 1 January, April, July, and October. Recheck the pricing post's table and worked examples then. The ChatGPT post's region status is still moving (EU case open, Brazil case open). The 1 October 2026 change (service replies charged after 1,000 a month per number) made older "service conversations are free" copy wrong; `/pricing` and `/whatsapp-business-api-alternative` were corrected the same day.

## Blog posts and a tool (Oct 28, sixth harvest)

Search Console's first day (Oct 27) showed impressions on comparison posts, `/free-whatsapp-chatbot`, the calling pages and `/tools`, and the first clicks on the chatbot-without-API guide and the QR code generator. Free tools and specific how-to posts get picked up quickly, so this round adds more of both.

[`seo-blog-tool-research.mjs`](seo-blog-tool-research.mjs) scores 12 blog clusters and 8 free-tool clusters, with the same five sources and rank weighting. A SERP check then ruled out candidates whose results are held by large vendors.

| Cluster | Strongest phrases (score, sources) | Page |
| --- | --- | --- |
| Calling API | whatsapp business calling api 98 (5/5), …pricing 75, whatsapp business calling 45 (5/5), whatsapp calling api pricing 40 | `/blog/whatsapp-business-calling-api` |
| Meta's AI agent | whatsapp business ai agent 96 (5/5), meta ai whatsapp business 56 (5/5), meta business ai 50 (5/5), …ai agent turn off 48 | `/blog/whatsapp-business-ai-agent` |
| Food ordering | whatsapp food ordering system 105 (5/5), whatsapp ordering system free 76, whatsapp food ordering 71, how to take orders on whatsapp business 50 (5/5) | `/blog/whatsapp-food-ordering-system` |
| Booking | whatsapp appointment booking free 70, …bot 59, …system 51, whatsapp booking system / bot 50 (5/5), whatsapp appointment reminder 40 | `/blog/whatsapp-appointment-booking` |
| Greeting messages | whatsapp business greeting message example 76, …greeting message 68 (5/5), …welcome message example 56, …greeting message not working 54 | `/blog/whatsapp-business-greeting-message` |
| Text formatter (tool) | whatsapp text formatting 112 (5/5), …tricks 88 (5/5), whatsapp text formatter 74, whatsapp bold text 50 (5/5), whatsapp fancy text 47 (5/5), whatsapp font generator 40 | `/tools/whatsapp-text-formatter` |
| Marketing | whatsapp marketing strategy 109, whatsapp broadcast list 80 (5/5), whatsapp marketing tips 76 (5/5) | Not built: broadcasts need the API, and the SERP is crowded |
| Pricing calculator (tool) | whatsapp api pricing calculator 93, whatsapp message cost calculator 84 | Not built: respond.io, SleekFlow, Kommo and AiSensy own the SERP |
| Prompt generator (tool) | ai voice agent prompt generator 103, chatbot prompt generator 55, system prompt generator 50 (5/5) | Not built yet; a strong fit (users write agent prompts) for a later round |
| Widget (tool) | whatsapp chat widget for website free 60, add whatsapp to website 54 (5/5), whatsapp floating button 49 (5/5) | Not built yet |

Notes on these pages:
- **The formatter's SERP** is held by small vendor tool pages (whapi.cloud, flowgent, whautomate), the same tier as wapzen.io. The page covers the formatting cluster with the tool and the fancy-text cluster with Unicode fonts, and says plainly that Unicode letters are bad for screen readers.
- **The ordering and booking posts describe the product as it is:** chat agents don't see the customer's number (so the agent asks for one), aren't told today's date (so the availability API should return it), and get the first 3,000 characters of a tool's response. If any of that changes in the server, update both posts.
- **Meta Business Agent is moving fast.** The app's paid tiers weren't published, and the turn-off steps come from a third-party guide. Recheck both, and the Calling API's permission limits and country list, when Meta's quarterly changes land.

## Italian blog (Oct 28, seventh harvest)

[`seo-blog-it-research.mjs`](seo-blog-it-research.mjs) scores 11 Italian clusters against Google and YouTube (`hl=it&gl=it`, `ie/oe=utf-8`) and DuckDuckGo (`kl=it-it`). Bing is left out because it ignores the market. With three sources the scores run lower than in the English runs, so compare Italian clusters with each other, not with the English tables.

| Cluster | Strongest phrases (score, sources) | Post |
| --- | --- | --- |
| Costs | whatsapp business costo 30 (3/3), …costo italia 25, costo whatsapp business api 25, quanto costa whatsapp business api 20, whatsapp business è a pagamento 20 | `/it/blog/whatsapp-business-costo` (hreflang: API pricing post) |
| App vs normal | come usare whatsapp business 42, differenza tra whatsapp e whatsapp business 30 (3/3), whatsapp business vs whatsapp 30 (3/3), …a cosa serve 25, …o normale 20 | `/it/blog/differenza-whatsapp-whatsapp-business` (no English twin) |
| Chatbot | chatbot whatsapp business 56 (3/3), bot whatsapp 30 (3/3), chatbot whatsapp business gratis 29 (3/3), come creare un bot su whatsapp 20 | `/it/blog/chatbot-whatsapp-business` (hreflang: what-is post) |
| Automatic messages | messaggi automatici whatsapp business 39, programmare messaggi… 31, messaggio di benvenuto… 29, risposte rapide… 20, esempio messaggio di benvenuto… 19 | `/it/blog/messaggi-automatici-whatsapp-business` (hreflang: greeting post) |
| ChatGPT / Meta AI | chatgpt whatsapp numero 37, chatgpt whatsapp 30 (3/3), intelligenza artificiale whatsapp 30, meta ai whatsapp 30, come togliere meta ai da whatsapp 30 (3/3) | `/it/blog/chatgpt-whatsapp` (hreflang: ChatGPT post) |
| Competitors | spoki whatsapp 39 (3/3), spoki 30, callbell 30, wati whatsapp 30, spoki prezzi 28 | Not built. A Spoki/Callbell comparison is the next Italian candidate; check their price pages first |
| Bans | whatsapp bannato 30 (3/3), account whatsapp bloccato 29 (3/3), …per spam 20 | Not built |
| Broadcast | lista broadcast whatsapp 30 (3/3), …come funziona 27 (3/3), whatsapp marketing 30 | Not built: broadcasts need the API |

How the Italian blog is wired:
- Posts live in `src/app/it/blog/<slug>` and are registered in `src/lib/blogPosts.ts` with `locale: "it"`, plus `alternateOf` when an English post covers the same topic. `hreflangLinks()` now also reads blog posts and each language's blog index. The English twins list the Italian page automatically, and `/blog` and `/it/blog` are alternates.
- The fixed post text (byline, dates, FAQ heading, sources note, "keep reading", tags) comes from `ui.blog` in `src/lib/locales.ts`. A language gets a blog link in the nav and footer only when it has `ui.blog`. `/blog` shows English posts only (`postsIn("en")`). `/it/blog` is a plain grid, because five posts are too few for the bento.
- Facts that age:
  - Meta's EUR card for Italy changes every quarter. From 1 October 2026 it is €0.0658 for marketing and €0.0248 for utility, authentication and service. Two reprints agree; Meta's page wasn't readable as a table.
  - The ChatGPT timeline is still moving: Meta has appealed, and the EU case is open.
  - Italian outlets disagree on whether the +39 exemption kept ChatGPT working from January to July. The post says what the July coverage reported.

## Mexico and Brazil blogs (Oct 28, eighth harvest)

[`seo-blog-latam-research.mjs`](seo-blog-latam-research.mjs) `mx|br` scores 11 clusters per market. It uses Google and YouTube (`hl=es-419&gl=mx` or `hl=pt-BR&gl=br`, `ie/oe=utf-8`) and DuckDuckGo (`kl=mx-es`, `kl=br-pt`). The SERP check used DuckDuckGo's HTML results by region, but they rate-limit after about two queries, so the rest used web search. Topics whose results are held by big brands were dropped. That ruled out Brazil's "como vender pelo whatsapp", where Stone, SumUp, Mercado Pago and PagBank rank.

| Market | Cluster | Strongest phrases (score, sources) | Post |
| --- | --- | --- | --- |
| Mexico | Chatbot | chatbot para whatsapp business 34 (3/3), chatbot whatsapp business gratis 31, bot de whatsapp 30, chatbot con ia para whatsapp 30 | `/es-mx/blog/chatbot-para-whatsapp-business` (SERP: sendpulse, respond.io, kommo; no big sites) |
| Mexico | Selling | cómo vender por whatsapp business 44 (3/3), cómo vender por whatsapp 41, catálogo… 30, pedidos por whatsapp 30, tienda en whatsapp 30 | `/es-mx/blog/como-vender-por-whatsapp` |
| Mexico | Bookings | agendar citas por whatsapp 39 (3/3), …business 37, agenda whatsapp business 30, recordatorio de citas por whatsapp gratis 28 | `/es-mx/blog/agendar-citas-por-whatsapp` (SERP: small booking apps) |
| Mexico | Cost | whatsapp business es gratis 30 (3/3), …tiene costo 30, whatsapp business api costos 30, cuánto cuesta… 26 | `/es-mx/blog/whatsapp-business-precio` |
| Mexico | Messages | mensaje de bienvenida / de ausencia / respuestas rápidas / mensajes automáticos whatsapp business 30 each (3/3) | `/es-mx/blog/mensajes-automaticos-whatsapp-business` |
| Mexico | Not built | chatgpt en whatsapp gratis 30 (it doesn't work in Mexico since 15 Jan 2026), alternativas a manychat 30, leadsales precios 30, conmutador virtual 30 (a phone PBX, not ours) | |
| Brazil | Greeting | mensagem de saudação whatsapp business 47 (3/3), mensagem automática / de ausência… 30, respostas rápidas 29 | `/pt-br/blog/mensagem-de-saudacao-whatsapp-business` |
| Brazil | Is it paid | whatsapp business é pago ou gratuito 36 (3/3), …é pago 33, …pago 30, preço mensagem whatsapp api oficial 29 | `/pt-br/blog/whatsapp-business-e-pago` |
| Brazil | Bot | como criar um robô no whatsapp 30 (3/3), como fazer chatbot… 30, bot whatsapp 30, robô para whatsapp gratuito 29 | `/pt-br/blog/como-criar-robo-whatsapp` |
| Brazil | Scheduling | agendamento pelo whatsapp 30 (3/3), agenda whatsapp 30, agenda whatsapp business 26 | `/pt-br/blog/agendamento-pelo-whatsapp` (SERP: SleekFlow, WATI, AgendaPro) |
| Brazil | App vs normal | diferença entre whatsapp e whatsapp business 30, …ou normal 30, como usar… no pc 24, …em dois celulares 22 | `/pt-br/blog/diferenca-whatsapp-e-whatsapp-business` |
| Brazil | Not built | api whatsapp não oficial / z-api / evolution api 30 each (honesty risk: Wapzen is a linked device too), whatsapp banido 30, botconversa preço 27, disparo em massa 30 (broadcasts) | |

How these blogs are wired:
- Mexico is a new locale, `es-MX`, at `/es-mx`, with only a blog. Its footer lists Spain's Spanish pages through `locales["es-MX"].fallback` and `solutionsFor()`. Spain's label became "Español (España)".
- Brazil's blog is `/pt-br/blog`, beside the existing pt-BR marketing pages.
- `components/blog/LocaleBlogIndex.tsx` renders every non-English blog index (/it, /pt-br, /es-mx). The sitemap lists one index per locale that has `ui.blog`.
- hreflang clusters now span up to four languages, e.g. /blog/whatsapp-business-greeting-message ↔ it, es-MX and pt-BR.
- Mexican Spanish copy uses celular, lada, CLABE/SPEI, OXXO, 911 and "Configuración" for the iPhone settings tab. Brazil uses Pix, boleto, LGPD, SAMU 192 and "Ferramentas comerciais".
- Official-API provider lists name only vendors known to be official BSPs. Mexico: Kommo, ManyChat, Botmaker, Treble, WATI. Brazil: Blip, Zenvia, Umbler Talk. Leadsales, BotConversa and Digisac were left out because it is unclear whether they use the official API.

Facts that age:
- Meta's Mexico card from 1 Oct 2026 is published in USD and MXN. Marketing is US$0.0397 / MXN 0.7298, up from US$0.0305. Utility, authentication and service are US$0.0085 / MXN 0.1565.
- Brazil's BRL card: marketing R$ 0,3217; utility, authentication and service R$ 0,035.
- Brazil's paid "transmissão comercial" in the Business app costs R$ 0,3217 per delivered message. The free allowance isn't published. The common broadcast list (256 contacts, saved numbers only) is still free.
- Meta One launched 15 Sep 2026. Business plans: Essencial R$ 59, Avançado R$ 199, Expert R$ 599, Máximo R$ 1.999. These come from Meta's announcement.
- ChatGPT on WhatsApp: off in Mexico. In Brazil it is unclear (CADE dispute, Meta charges AI providers per message), so no Brazilian ChatGPT post was written.

## Industry blogs (Oct 30, ninth harvest)

[`seo-blog-industry-research.mjs`](seo-blog-industry-research.mjs) scores one cluster per industry (12–13 seeds each, same five sources and rank weighting as the English runs). Generic phrases such as "what is whatsapp chatbot" turn up in every cluster; judge each cluster by its own phrases. The SERPs are held by chatbot vendors' blogs (Gallabox, AiSensy, WATI, BotPenguin, QuickReply, Pabbly), the same tier as wapzen.io, plus freelancer listings.

| Cluster | Strongest phrases (score, sources) | Post |
| --- | --- | --- |
| Real estate | whatsapp chatbot for real estate 72 (5/5), whatsapp automation for real estate 71, ai chatbot for real estate 50 (5/5), real estate whatsapp marketing 40, real estate lead follow up system 39, …greeting message / …follow up schedule 24, …follow up scripts 21 | `/blog/whatsapp-chatbot-for-real-estate` (the how-to; `/ai-calling-agent-for-real-estate` stays the product page) |
| Clinics | ai receptionist for medical office 59, whatsapp chatbot for hospital 57, ai receptionist for dental office 55, …dental clinics 48, …clinics / whatsapp ai receptionist 40, whatsapp automation for clinics 37, ai front desk for medical office 24 | `/blog/whatsapp-ai-receptionist-for-clinics` |
| Ecommerce | whatsapp chatbot for ecommerce 71, whatsapp automation for ecommerce 67, whatsapp order status 55, woocommerce whatsapp order notification 47 (5/5), whatsapp order tracking 46, whatsapp abandoned cart shopify 40, abandoned cart whatsapp message 38, …template 34 | `/blog/whatsapp-chatbot-for-ecommerce` |
| Education | whatsapp chatbot for education 63, whatsapp for schools / for education 40, ai chatbot for school 39, whatsapp message for tuition classes 30, …sample 24, whatsapp chatbot for college 30, ai chatbot for school helpdesk 27 | `/blog/whatsapp-chatbot-for-education` |

What these posts commit to (keep them in step with the server):
- **"AI receptionist for medical office" is mostly phone-line intent.** The clinics post says plainly that Wapzen answers WhatsApp chats and calls, not a landline, and compares the two.
- **Wapzen can't start a chat by message.** Shipping notifications, cart reminders, fee reminders and announcements need Business API templates (or Channels and Communities for schools). The posts say so and quote Meta's categories: cart reminders are marketing even when requested, order and shipping updates are utility, and recalls that invite a new booking can be marketing.
- **Product limits the posts state:** the chat agent reads 1:1 text only (no voice notes, photos or groups) and has no per-chat takeover; the voice agent isn't told the lead's name or details; adding a lead dials at once; no redial; agents know today's date (since 2026-10-29); tool responses are cut at 3,000 characters.
- **Facts that age:** the HBR lead-response figures (2011 study), Baymard's 70.22% (50 studies, page updated 22 Sep 2025), and Meta's rates from the 1 Oct 2026 card, which the pricing post also uses.
- The same day, the English, Mexican and Brazilian booking posts were corrected: they said agents don't know today's date, which stopped being true on 2026-10-29.

## Playbook blogs (Oct 30, tenth harvest)

[`seo-blog-playbook-research.mjs`](seo-blog-playbook-research.mjs) scores five how-to clusters, with the same sources and weighting. The SERPs are vendor docs and blogs (Chatlayer, Kommunicate, Landbot, BotPenguin, Gallabox, WATI, Hyperleap), plus SaySimple, Rasayel and Qualimero for away messages. WhatsApp's own Help Center ranks for the away-message setup.

| Cluster | Strongest phrases (score, sources) | Post |
| --- | --- | --- |
| Handoff | whatsapp live chat support 44 (5/5), chatbot human handoff / chatbot to human handoff / live agent handoff / human takeover in chatbot / whatsapp live chat agent 30 | `/blog/whatsapp-chatbot-human-handoff` (the weakest cluster, but it's a trust topic) |
| Prompts | how to write a system prompt / ai agent instructions 50 (5/5), ai agent system prompt 48 (5/5), chatbot / system / ai agent prompt examples and ai receptionist prompt 40, ai agent instructions template 35 | `/blog/ai-agent-system-prompt-examples` |
| Knowledge base | chatbot knowledge base / ai knowledge base / rag chatbot / train ai on your own data 50 (5/5), knowledge base for chatbot / …examples / …best practices 40, faq chatbot 34 | `/blog/chatbot-knowledge-base` |
| Leads | whatsapp zoho crm integration 57, whatsapp crm integration / hubspot integration / lead qualification process / whatsapp lead generation 50 (5/5), whatsapp to google sheets 46 (5/5), lead qualification questions / bant questions 40 | `/blog/whatsapp-lead-qualification` |
| Away message | whatsapp business away message not working 105 (5/5), whatsapp away message example 73, whatsapp business away message 65 (5/5), whatsapp ai auto reply 50 (5/5), …not showing 42, whatsapp holiday message 40 | `/blog/whatsapp-away-message` (the strongest cluster this round) |

What these posts commit to (keep them in step with the server):
- **Handoff:** there is no per-chat pause. Closing a thread is bookkeeping, and pausing the agent stops it in every chat. A reply from the dashboard's Conversation tab joins the agent's history; a reply from the phone doesn't. `transfer_call` can't bridge a call. If a per-chat takeover ships, rewrite the post's "tools" table and Wapzen section.
- **Knowledge base:** the retrieval numbers come from `whatsapplogin/manager.go`: top 4 passages, 3,000 characters with titles, the query built from the message plus the last 4 messages. Chunks default to 2,000/400 characters. Files over 300,000 characters are refused, and there are no URL sources and no in-place edits.
- **Leads:** an `api_request` tool POSTs one flat JSON object of its parameters, so the post routes CRMs through a webhook automation. Don't name Zapier/Make action labels that weren't checked.
- **Away message:** setup and the internet-connection requirement come from WhatsApp's Help Center (the page renders client-side, so fetch tools see no text). Wapzen has no reply schedule. The title promises 30 examples.
- The same day, the hub's setup step stopped saying "pick a GPT or Claude model": chat agents have been locked to Claude Sonnet 4.6 since 2026-10-29. Other pages still say it (see the memory note on the model lock).

## European blogs (Oct 30, eleventh harvest)

One post per big European market, for businesses ready to buy. [`seo-blog-europe-research.mjs`](seo-blog-europe-research.mjs) takes a market (`uk|de|fr|es|nl`) and scores six buyer-intent clusters (prices, providers, GDPR, chatbots, AI phone answering, industries) against Google and YouTube (`hl/gl`, `ie/oe=utf-8`) and DuckDuckGo (`kl=`). Compare scores within a market, not across markets.

| Market | Strongest phrases (score, sources) | Post |
| --- | --- | --- |
| UK | ai receptionist for small business uk 45, ai receptionist uk 30 (3/3), ai phone answering service 27, virtual receptionist uk 20 | `/blog/ai-receptionist-uk` (English, no twin) |
| Germany | whatsapp business api kosten 37, …kostenpflichtig 36, whatsapp business kosten 30 (3/3), …api anbieter 20 | `/de/blog/whatsapp-business-api-kosten` (hreflang: API pricing post) |
| France | chatbot whatsapp business 55 (3/3), chatbot whatsapp gratuit 46 (3/3), bot whatsapp 30 (3/3), créer un chatbot whatsapp 18–24 | `/fr/blog/chatbot-whatsapp-business` (hreflang: what-is post) |
| Spain | recepcionista virtual 30 (3/3), agente de voz ia 30 (3/3), asistente telefónico ia 20, centralita virtual ia 20, secretaria virtual ia 19 | `/es/blog/recepcionista-virtual-ia` (no twin) |
| Netherlands | whatsapp business kosten 30 (3/3), whatsapp business api kosten 28, whatsapp zakelijk kosten 24, moet je betalen voor whatsapp business 10 | `/nl/blog/whatsapp-zakelijk-kosten` (hreflang: API pricing post) |

Not built, and why:
- **DE "ki telefonassistent"** (handwerk 48 3/3, arztpraxis 38, kosten 27): the biggest German buyer cluster, but searchers want their landline answered and Wapzen answers WhatsApp only. FR "agent vocal ia" / "standard téléphonique ia" has the same mismatch.
- **"whatsapp business dsgvo konform"** (42, 41, 34) and UK "is whatsapp gdpr compliant" (25, 20): strong, but an honest post needs Wapzen's own GDPR position (DPA/AVV, data location, AI subprocessors), which isn't documented. The pricing posts carry a short neutral GDPR note instead.
- **Spain chatbot cluster** (chatbot whatsapp business 55): `/es/chatbot-whatsapp-gratis` already targets it.

Wiring: de, fr and nl are new locales with a blog only (`fallback: "en"` puts the English solution pages in their footer; `LocaleBlogIndex` keeps English pages out of the index). Spain (`es`) gained `ui.blog` and `/es/blog`.

Facts that age (recheck each quarter, 1 Jan/Apr/Jul/Oct):
- Meta rates from 1 October 2026 (two reprints each): Germany €0.1131 marketing / €0.0456 utility, authentication and service; Netherlands €0.1323 / €0.0414; France €0.0712 / €0.0248; Spain €0.0585 / €0.0166; UK £0.0458 / £0.0159. Service is free for the first 1,000 a month per number.
- Providers, from their own pages on 30 Oct 2026: 360dialog €49/€99/€500 per number a month; Superchat Free €0, Basic €89, Professional €149, Advanced €299 a month (net, 12-month minimum); hellomateo on request (12-month minimum); Trengo Boost €299 (yearly) or €349 (monthly) for 10 users, Pro €499/€599; Landbot Professional WA €160 a month (yearly), 500 AI chats, then €0.10; Kanal €89, Scale with AI €149; IONOS AI Receptionist £9/£19/£29 + VAT; Moneypenny AI from £25; Connect Communications from £14.99 + VAT; Recepcionista.com €99/€199/€299 + IVA, €0.18 a minute extra. Secretaria.es (from €69) and Fonvirtual (from €150) come from Minute Call's comparison, not their own pages.
- UK National Living Wage £12.71 from April 2026 (GOV.UK). EU AI Act Article 50 (tell people they're talking to an AI) applies from 2 August 2026, untouched by the Digital Omnibus.
- Copy rule: chat agents have hidden reply caps, so these posts say "free to start" and "message us for high volume", and never list Wapzen at €0 a month as if it had no limits.

## European WhatsApp AI agent pages (Oct 31, twelfth harvest)

Goal: be found by ChatGPT and Claude in Italy, Germany and the rest of Europe for WhatsApp automation, chat and voice, without disturbing what already ranks. Everything here is additive: no existing URL, title, description or body text changed.

**What the research says about ChatGPT** (mostly vendor studies, so read the numbers as direction, not fact):

- [Peec AI](https://peec.ai/blog/chatgpt-searches-in-english-even-when-you-don-t), 10M+ searches: ChatGPT starts in the user's language, then adds English searches. 43% of fan-out queries for non-English prompts ran in English, and nearly 78% of those sessions added English research. So a country needs an English page as well as a native one. This is probably why the English India page travels.
- [Ahrefs](https://ahrefs.com/blog/why-chatgpt-cites-pages/), 1.4M prompts: titles matching the fan-out query are cited more (0.656 similarity for cited titles against 0.484 for non-cited), and natural-language URL slugs are cited more (89.78% against 81.11%). Hence plain slugs and titles that repeat the phrase.
- Third-party "best X" lists correlate with being recommended (r = +0.64 in one study of 95 brands). We can't write those ourselves.
- **Don't publish a "best X" list that ranks Wapzen first.** Sites doing this lost 29-49% of visibility in January and May 2026, sometimes across the whole domain ([Lily Ray](https://lilyraynyc.substack.com/p/why-calling-yourself-the-best-could)). Google hasn't confirmed an update aimed at it, but the risk lands on the pages that already rank. Use one-to-one comparisons that say where the rival wins. `/blog/wati-alternatives` is the old pattern: leave it alone, don't copy it.
- [OpenAI's crawler docs](https://developers.openai.com/api/docs/bots): OAI-SearchBot decides search inclusion, GPTBot doesn't. Both are allowed in `robots.ts`. The docs don't mention Bing; that ChatGPT draws on Bing is widely reported, not confirmed there.

**Demand** ([`seo-europe-ai-research.mjs`](seo-europe-ai-research.mjs), Google, YouTube and DuckDuckGo with hl/gl). "WhatsApp + agent" is the strongest phrase in every market, which is why it's the hub in each language. Compare scores within a market, not across markets.

| Market | Strongest phrases (score, 3/3 sources unless noted) | Page |
| --- | --- | --- |
| Germany | whatsapp business automatische antwort 39, whatsapp ki agent 35, whatsapp ki chatbot 34, whatsapp chatbot erstellen 30, ki voice agent 30, ki anrufe 30, whatsapp automatisierung 29, superchat alternative 20 (2/3), superchat kosten 20 (2/3) | `/de/whatsapp-ki-agent` and three more, `/de/blog/superchat-alternative` |
| Italy | chatbot ai whatsapp 30, centralino ai 30, agente ai whatsapp 29, chatbot ai whatsapp gratis 29 (2/3), spoki prezzi 28 (2/3), agente vocale ai 20 (2/3) | `/it/agente-ai-whatsapp`, `/it/blog/spoki-prezzi-alternative` |
| France | agent ia whatsapp 38, réponse automatique whatsapp business 38 (2/3), agent vocal ia 30, automatisation whatsapp 30, démarchage téléphonique ia 30 | `/fr/agent-ia-whatsapp` |
| Spain | agente de voz ia 40, agente ia whatsapp 39, agente ia whatsapp business 32, automatización whatsapp 30 | `/es/agente-ia-whatsapp` |
| Netherlands | whatsapp ai chatbot 51, whatsapp ai agent 50, ai voice agent 30, ai receptionist 30 | `/nl/whatsapp-ai-agent` |
| UK | whatsapp ai agent free 47, whatsapp automation 39, ai agent for whatsapp 39, best whatsapp automation tool 30, ai receptionist uk 30 | `/whatsapp-ai-agent-uk` |

**What was built:** a hub (`/whatsapp-ai-agent-europe`), six English country pages, five native agent pages paired to them by hreflang (new clusters, so existing heads didn't change), three more German pages twinned to `/free-whatsapp-chatbot`, `/free-ai-calling-agent` and `/whatsapp-auto-reply`, two comparisons, and `/de`, `/fr`, `/nl` and `/es` blogs holding the four posts restored from 9f3869c. Only the hub is in the English footer: the country pages carry `footer: false`, so the footers of the ranking pages grow by one link plus three languages.

**Doorway check:** each country page has its own Meta rates, vendors, sectors and calling law. Word 5-gram overlap between English country pages peaked at 30%, nearly all of it shared product facts. Keep it that way: a new country needs real local facts, or it isn't worth a page.

**Other changes:** `Content-Language` headers on translated paths, because the root `<html lang="en">` can't change per route and Bing is reported to weigh that signal above hreflang. `public/llms.txt` was only appended to. IndexNow: run `node docs/indexnow-submit.mjs` after a deploy.

**Bing, 31 Oct 2026:** scripted queries for `site:wapzen.io`, the brand and the exact home title returned no wapzen.io result in the US, India or Italy. Scripted results can differ from what people see, so check in Bing Webmaster Tools. No `msvalidate.01` tag is live. Brave's `site:` query returned none either.

**Facts that age** (recheck each quarter, 1 Jan/Apr/Jul/Oct, then bump `updated` on the page and in the registry):

- Meta from 1 October 2026, marketing / utility, authentication and paid service: DE €0.1131 / €0.0456; IT €0.0658 / €0.0248; FR €0.0712 / €0.0248; ES €0.0585 / €0.0166; NL €0.1323 / €0.0414; UK £0.0458 / £0.0159. The "5,000 replies" examples are 4,000 × the second rate: €182.40, €99.20, €99.20, €66.40, €165.60, £63.60.
- Vendors, own pages, 31 Oct 2026: Superchat Free, €89, €149, €299 net, 12-month minimum, 1 AI agent from Professional, 3 on Advanced, extra €49, EU servers, Frankfurt. Lime Connect (formerly Userlike) Free, Pro from €87 yearly or €105 monthly, 3 seats minimum, AI add-on from €99, official API via its FAQ. Spoki Free, Service/Marketing/Sales from €39/€79/€119 excl. VAT with 900 conversations (the same page also quotes lower entry prices), AI from prepaid credits, AI voice €0.030/min in and out, Meta Business Partner. Callbell €14/€18 per agent, bot builder add-on €59, ChatGPT on Enterprise, campaigns €0.02 per contact. Trengo Boost €299 yearly or €349 monthly, Pro €499 or €599, AI surcharge €0.25-0.30 per conversation, phone AI agent. Landbot Professional WA €160 yearly, 500 AI chats then €0.10. respond.io $79/$159/$279 yearly-billed ($99/$199/$349 monthly), AI from Growth. Wati $39/$79/$199 annual, Astra AI add-on.
- From the 30 Oct check, not rechecked: Kanal €89 and Scale €149, 360dialog €49/€99/€500, Recepcionista.com €99/€199/€299. Chatarmin's and ManyChat's pricing pages couldn't be read, so they aren't compared.
- Law, from the statute or regulator: § 7, § 7a (five years), § 20 UWG (€300,000 and €50,000); AI Act Art. 50(1) and 99(4), up to €15M or 3%, the lower for SMEs; Spain's Ley 11/2022 art. 66.1 a) and b); the ACM's telemarketing page, which also covers sole traders, VOFs and maatschappen; the Registro pubblico delle opposizioni and the Garante. The ICO's call guide says it's under review for the Data (Use and Access) Act, so no UK fine figure is quoted.
- France rests on agreeing secondary sources (Club des Juristes, Blog du Modérateur, Selectra) because economie.gouv.fr refused the fetcher. Check the exceptions in article L223-1 before relying on them. Spain's "atención personal directa" comes from Consumo Responde's summary of Ley 10/2025, not the law's text.
- Article 50(1) binds **providers**. Wapzen doesn't add an AI notice itself: the pages tell businesses to write it into the greeting.

**Unknown:** we can't see ChatGPT's own answers from here. Measure by asking it the page FAQs in each language, and check Search Console and Bing Webmaster Tools after 4-6 weeks. Off-site mentions are the part these pages can't supply: comparison sites, review sites and Reddit.

## Latin America buyer posts (Nov 1, thirteenth harvest)

Asked which businesses would pay for a product like Wapzen, then five posts to rank in Google and ChatGPT in Latin America. `docs/seo-blog-latam-verticals-research.mjs br|mx|co|cl` scored 11 verticals. Cluster totals include generic chatbot phrases, so the table counts only phrases that name the vertical plus a chatbot, AI or WhatsApp word. Autocomplete is nearly identical across mx, co and cl, so it can't separate those markets.

| Vertical | Brazil | Spanish markets | Proof that buyers pay |
| --- | --- | --- | --- |
| Delivery, restaurants | 334 (chatbot para delivery 30, 3/3) | 171-185 | iFood bought Anota AI in 2022; 3,000 to 70,000 registered restaurants by April 2025 (Bloomberg Línea) |
| Real estate | 197 (ia para corretor de imóveis 25) | 187-197 (ia para inmobiliarias 30, 3/3) | Lastro US$15M Series A, 1,000+ brokerages, 2M+ people mostly on WhatsApp (Prosus); Morada.ai R$ 17M, about 200 developers |
| Lawyers | 133 | 107-140 | Not checked; OAB limits on advertising make it harder |
| Insurance | 68 | 77-97 | Not checked |
| Aesthetics | 54 | 20 | Vendor pages only |
| Dental | 0 | 23-73 | Dentalink (Santiago), AgendaPro US$35M Series B |
| Cars | 114 | 0 | Vendor claims; dropped for no Spanish demand |
| COD stores | 0 | 10 | Lucid Bot US$44 a month, Dropi's AI confirmation, Releasit, EasySell: the clearest public price list of any vertical |

The five, one buyer per market: `/pt-br/blog/chatbot-para-delivery-whatsapp` (Brazil), `/pt-br/blog/ia-para-imobiliaria-whatsapp` (Brazil), `/es-mx/blog/ia-para-inmobiliarias-whatsapp` (Mexico), `/es-co/blog/chatbot-whatsapp-contraentrega` (Colombia), `/es-cl/blog/chatbot-whatsapp-clinica-dental` (Chile). Colombia and Chile were chosen on proof of payment and thin competition, not on autocomplete demand, so expect those two to be slower. Colombia and Chile got their own blog-only locales, because `/es-mx` in the URL and `es-MX` in the markup would tell search engines and assistants the wrong country.

The 62-80% figure ("WhatsApp users in Latin America who talk to companies") traces only to one vendor blog with no named study, so no post uses it. The 82% Sebrae figure is the sourced replacement: WhatsApp is the main communication and sales channel for 82% of MEIs and small businesses (Pulso dos Pequenos Negócios, 12th edition, Feb-Mar 2026, about 8,200 respondents).

Facts that age: iFood fees (third party, June 2025); Colombia US$0.0125 marketing and US$0.0008 utility, Chile US$0.0889 and US$0.0200 (Zernio citing Meta's 1 Oct 2026 card, recheck each quarter); Lucid Bot US$44; Colombia's refund period after Ley 2439 and Sentencia C-192/26 (the post states no number because the ruling's operative part couldn't be read); **Chile's Ley 21.719: recheck after 30 November 2026. The post says 1 December 2026 unless the bill the Senate passed on 28 October, moving it to 15 October 2027, is published first.**

## What the landing page now targets

- **Title:** `Free WhatsApp AI Chatbot & AI Calling Agent for Business | Wapzen` (65 chars; Google may cut the brand, and the keywords come first).
- **Description:** leads with "Free WhatsApp AI agent for business" and names auto-reply, answering and making WhatsApp calls, and "No code, no Business API". The hero checks read "Free to use · No credit card · No Business API", and the CTAs say "Start free".
- **H1:** "WhatsApp AI chatbot. AI calling agents, too." The hero eyebrow reads "No-code WhatsApp AI agent for business".
- **Use cases:** "AI auto-reply on any number" replaces the generic industry card and targets personal-account auto-reply.
- **Industries section (`#industries`):** real estate, clinics and dental, e-commerce, restaurants, education, and travel and local services, all with honest wording. Anything beyond answering questions says it needs a connected API tool.
- **FAQ (16 questions, starting with "Is Wapzen free?"; one array feeds both the visible FAQ and the FAQPage JSON-LD):** adds auto-answering WhatsApp calls, what an AI calling agent is, a chatbot without the Business API, auto-reply on a personal account, and ChatGPT or Claude.
- **Structured data:** `SoftwareApplication` carries `isAccessibleForFree` and `offers` ($0, from `freeOffer` in `src/lib/marketingPages.ts`). Update it together with `/pricing` if paid plans arrive.
- **New pages** in `src/app/(marketing)/`, registered in `src/lib/marketingPages.ts` (which feeds the sitemap, the footer and the cross-links): `/pricing`, `/free-whatsapp-chatbot`, `/free-ai-calling-agent`. Each has WebPage, BreadcrumbList and FAQPage JSON-LD via `MarketingPage`.
- **Social previews:** all public subpages now use `pageMetadata()` (`src/lib/pageMetadata.ts`). Setting `openGraph` or `twitter` on a page replaces the root object, which had silently dropped the OG image and large Twitter card on every `/tools` page.
- **`public/llms.txt`:** mirrors the above, including a Pricing section, and lists every public page.

## Gaps (business decisions, not copy)

1. **Free is a current fact, not a promise.** Copy says "currently free" / "free right now", and the pricing FAQ says any future paid plans will be listed on `/pricing`. It never says "free forever" or "unlimited". If pricing changes, update `/pricing`, `freeOffer`, the home FAQ, the hero checks, and `llms.txt` together.
2. **India demand is large** (`ai calling agent india`, `… price in india`, `… hindi`). A dedicated India or Hindi page is the next content candidate if that market matters.
3. **Comparison intent** (`wati alternative`, `whatsapp business api alternative`) needs separate, factual comparison pages.

## Guardrails

- Keep claims matched to real features. Do not claim "free forever", "unlimited", paid prices, reviews, customer counts, native CRM or Shopify integrations, or guaranteed availability. Booking, order lookup and CRM actions only work through configured API tools.
- Do not claim what Meta's own apps can or cannot do beyond the stable fact that personal WhatsApp has no built-in auto-reply.
- [FAQ rich results are limited to government and health sites](https://developers.google.com/search/blog/2023/08/howto-faq-changes). The FAQ JSON-LD is for answer engines and entity clarity, not for stars or dropdowns in results.
- Google ignores the meta keywords tag. `siteConfig.keywords` feeds only the descriptive schema `keywords` field.

## WhatsApp QR code page (Oct 31)

Goal: make `/tools/whatsapp-qr-code-generator` the best page on the topic. Search Console had it at 41.5 for "whatsapp qr code logo" and 55.0 for "whatsapp qr generator", on 668 words. It's now about 4,000 words.

[`seo-qr-research.mjs`](seo-qr-research.mjs) scores 8 clusters with the same five sources and rank weighting as the other harvests:

| Phrase | Score | Sources | Section |
| --- | --- | --- | --- |
| qr code for whatsapp business | 204 | 5/5 | WhatsApp Business |
| whatsapp qr code generator with logo free | 203 | 4/5 | Title, H1, logo |
| whatsapp business qr code generator | 159 | 5/5 | WhatsApp Business |
| does whatsapp have qr code | 138 | 3/5 | Which code you need |
| whatsapp qr code generator with logo | 131 | 4/5 | Title, H1, logo |
| whatsapp qr code not working | 122 | 5/5 | Fix a code |
| whatsapp business qr code | 100 | 5/5 | WhatsApp Business |
| qr code generator with whatsapp logo | 92 | 4/5 | Logo: Meta's brand rules |
| add logo to qr code | 71 | 5/5 | Logo |
| whatsapp group qr code | 70 | 5/5 | Which code you need, FAQ |
| qr code minimum size for print | 59 | 4/5 | Print sizes |
| does whatsapp qr code expire | 57 | 3/5 | FAQ |

"does whatsapp have qr code" and "whatsapp qr code not working" weren't in the original brief. Both got sections because the scores justified them.

**Competitor check (5 pages reading 150 to 1,100 words):** all mention logos, but only one gives a number and none mentions error correction or the quiet zone. PNG and SVG are listed, never explained. None shows finished example codes, and none covers real troubleshooting or Meta's brand rules.

**Scan tests (Oct 31).** The generator's real builder, patched only to vary logo share, margin and error correction, rendered through sharp, then read by jsQR, ZXing (zxing-wasm) and ZBar (@undecaf/zbar-wasm). The harness lived in a session scratchpad and isn't in the repo. Rerun it before changing the numbers on the page.

- Matrix: 8 phone numbers × 3 message lengths × 2 dot styles × 4 copies (clean, blur, 11° tilt, skew) = 192 images per row. A pass means all three decoders read it.
- Logo width, level H: 15–24% 99.5%, 30% 99%, 35% 67%, 40% 32%, 45% 3%, 50% 0%. Level M: 15–20% 100%, 24% 64%, 30% 33%.
- Above 30% the result follows the message, not the logo size: at 35%, every no-message and short-message image passed and every long-message image failed.
- Logo style at 24% (2,688 images): solid shapes and the chat icon 99.5%, thin line art 79%, white line art on a solid circle 47%. jsQR and ZXing read everything; the whole drop is ZBar. The solid-circle fix was a guess and it made things worse.
- 48 images per check: #25D366 on white, jsQR 24; #075E54 on white, jsQR 48. Inverted: jsQR 48, ZXing 48, ZBar 0. No quiet zone on a dark flyer: ZXing 0, jsQR 7, ZBar 32.
- These are software decoders, not phones. The page says so.

**Example images** are served by `app/tools/whatsapp-qr-code-generator/examples/[file]/route.ts`, built from `components/free-tools/qrExamples.ts` by the generator itself, so they can't drift from its output. Each passing example read 63 of 63 times across 7 sizes and 3 copies; the 35% and 45% failure demos read 0 of 63. Examples use solid marks because the first line-art versions failed ZBar. Any new example has to be decoded the same way before the page's "all three decoders" line stays true.

**Not confirmed from a primary source:** the WhatsApp Business app's menu path comes from recent third-party guides, because the WhatsApp Help pages didn't load for the fetcher. Check it on a real phone, and check the live sample in the app. The link format for the Business app is left out of the page for the same reason.

**Internal links:** all 37 blog posts link here from the body text (22 English, 15 translated), with 17 anchor variations. Translated anchors are local-language and say the tool is in English. `updated` was left alone on those posts: only a link was added, and that date tells readers when the facts were checked.

## After deployment

1. Set `NEXT_PUBLIC_SITE_URL` to the production origin (default `https://wapzen.io`). Keep staging private or noindexed.
2. Add `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION`, then rebuild.
3. In Search Console: verify ownership, submit `/sitemap.xml`, and request indexing of `/` after this change.
4. Check the deployed canonical, robots file, social image and structured data with URL Inspection and the Schema.org Validator.
5. After 4–6 weeks, compare non-branded queries in Search Console against the table above, and re-run the script to spot new phrasing.

Google references: [title links](https://developers.google.com/search/docs/appearance/title-link), [supported meta tags](https://developers.google.com/search/docs/crawling-indexing/special-tags), [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [organization data](https://developers.google.com/search/docs/appearance/structured-data/organization).

## Voice agent posts (2026-11-01)

The user asked for 5 SEO posts to find voice-agent customers in Brazil, Mexico, Germany, the UAE and India, targeting ChatGPT most, all about a free WhatsApp voice agent. Harvest: `node docs/seo-blog-voice-research.mjs br|mx|de|ae|in` (Google + YouTube + DuckDuckGo autocomplete, rank-weighted). The ae/in runs were stopped by the user, so those two posts use the English free-calling phrases from the September research ("free ai phone agent" 277, "free ai calling agent" 261) plus the "ai telecaller" angle from the brief.

| Market | Top phrases (score, sources/3) | Post |
|---|---|---|
| BR | agente de voz ia (40, 3), ia que faz ligação (40, 2), ligação com ia (30, 3), ura com ia (30, 3), quanto custa um agente de ia (30, 3), secretaria virtual ia (28, 3), agente de voz ia gratis (21, 1), robo de cobrança (20, 2) | /pt-br/blog/agente-de-voz-ia-whatsapp-gratis |
| MX | agente de voz ia (40, 3), call center con ia (39, 3), agente de ia gratis (37, 3), llamadas con ia (30, 3), bot de llamadas (30, 3), ia para prospectar clientes (30, 3), desactivar llamadas whatsapp business (28, 3), agente de voz ia gratis (26, 1) | /es-mx/blog/agente-de-voz-ia-whatsapp-gratis |
| DE | ki telefonassistent kostenlos (81, 3), ki telefonassistent arztpraxis (38, 2), ki telefonassistent (30, 3), ki anrufe (30, 3), ki rezeptionist (30, 3), whatsapp ki agent (30, 3), ki telefonassistent handwerk (28, 3), ki telefonassistent kosten (27, 2), ki telefonassistent dsgvo (25, 2) | /de/blog/ki-telefonassistent-whatsapp-kostenlos |
| AE | not harvested | /blog/ai-voice-agent-whatsapp-uae |
| IN | not harvested | /blog/ai-voice-agent-whatsapp-india |

Facts that decided the shape:
- **Voice is in early access** (dashboard VoiceUpdateNote): every post's CTA opens WhatsApp with a prefilled, per-market early-access message instead of sign-up (`BlogPost` `action`, `InlineCta` `href`).
- **UAE:** WhatsApp voice/video calls are still restricted on UAE networks (Khaleej Times, May 2026; TDRA approval pending). The user chose to keep the UAE, scoped to callers abroad, saying plainly that local calls are blocked, that a UAE number is untested, and that licensing is for the business's adviser.
- **Germany:** "KI Telefonassistent" searchers usually want their landline answered; the post opens by saying Wapzen answers WhatsApp calls only. § 7 Abs. 2 Nr. 2 UWG (automatic calling machine) may need express consent even B2B for AI calls. Prices: IONOS 39/69/99 € incl. VAT (30/100/all calls), fonio Solo 99 € / Team 299 € / Scale 539 € net on annual billing.
- **India:** /ai-calling-agent-india already ranks for "ai calling agent india", so the post takes the telecalling-team angle. Bolna lists ₹5.52/min pay-as-you-go (6¢), ~₹4.15 with larger top-ups. TRAI 140 (promo) / 1600 (service) series since Feb 2025. DPDP Rules: consent managers Nov 2026, most obligations 13 May 2027.
- **Brazil:** Panorama Mobile Time/Opinion Box Jan 2025 (n=2,099): 77% of WhatsApp users make more voice calls on the app than with carrier minutes; 60% call daily or almost.
- **Mexico:** Asociación de Internet MX 2024 study: 101.9 million internet users, 88% send messages via messaging apps. Senate passed a phone-harassment reform on 8 Oct 2026, pending the Chamber of Deputies: recheck.

## Healthcare industry page (2026-11-02)

The user asked for a page shaped like vapi.ai/industries/healthcare (hero with use-case tags, outcome stats, one section per use case with three cards, trust and compliance, integrations, FAQ, closing CTA), about WhatsApp chat, saying voice is also available. Harvest: `node docs/seo-healthcare-research.mjs` (same five sources and scoring as the industry blogs), six clusters.

| Cluster | Top phrases (score, sources/5) | Where on the page |
|---|---|---|
| AI agent | ai agent for healthcare (116, 5), ai voice agent for healthcare (85, 4), ai agents in healthcare examples (51, 4), ai chatbot for healthcare (50, 5), medical chatbot (50, 5) | FAQ 1, FAQ heading, description |
| Receptionist | ai receptionist for medical office (86, 4), ai front desk for medical office (69, 3), ai receptionist for medical practice (65, 4), ai receptionist for dental office (64, 4) | Not targeted: /ai-receptionist already covers it; linked from the voice section |
| WhatsApp | whatsapp automation for clinics (80, 4), whatsapp business for doctors (68, 4), whatsapp chatbot for healthcare (57, 3), whatsapp chatbot for hospital (57, 3), whatsapp for healthcare (40, 4) | Title, setup H2, comparison H2 |
| Trust | is whatsapp hipaa compliant 2026 (54, 4), whatsapp hipaa compliant (40, 4), ai hipaa compliant (40, 4), whatsapp patient information (30, 3) | HIPAA H2 and FAQ |
| Scheduling | whatsapp appointment booking (50, 5), patient appointment reminders (40, 4), patient no show (35, 4), patient appointment reminder template (33, 4) | Appointments and reminders H2s, reminder sample; links /blog/whatsapp-appointment-booking |
| Specialties | ai receptionist for dental clinics (55, 4), whatsapp for pharmacy (30, 3); the rest is lab-report phone numbers | Practice pills only. Pharmacies left out: WhatsApp's commerce policy restricts drugs |

Page: `/industries/healthcare` (`app/(marketing)/industries/healthcare`, blocks in `components/marketing/IndustryBlocks.tsx`). Facts that decided the shape:
- **HIPAA:** Meta Terms for WhatsApp Business Platform §4.2 say Meta is not a Business Associate and the platform is not HIPAA compliant. The WhatsApp Business Messaging Policy (§3, updated 23 Sep 2026) says not to use WhatsApp for telemedicine or to send or request health information where regulations require compliant systems; §1 requires opt-in. So the page is front-desk work only, says Wapzen signs no BAA, and keeps symptoms out of the sample prompt.
- **Stats are research, not results:** WhatsApp 3B+ monthly users (Meta Q1 2025, TechCrunch), 23% average no-show rate over 105 studies (Dantas 2018), text reminders RR 1.14 vs none (Cochrane CD007458, 2013, SMS not WhatsApp). The page says so under the strip.
- **Product claims follow whiskey-bailey-server:** knowledge base files, date in the number's time zone, API request tool to public HTTPS only (SSRF guard), dashboard replies, Bulk Messages with `{{column}}` placeholders, 30 s default gap, pause/cancel. No EHR integrations claimed.
- **Voice:** the user said to say voice is also available. The live dashboard still shows "Voice agents are coming in our next update", so the page keeps voice to one short section and one FAQ.

## Saudi Arabia, Egypt, Indonesia and Peru posts (2026-11-03)

The user asked for one post each for Saudi Arabia, Egypt, Indonesia and Peru (5 in total), on healthcare, dental clinics, real estate, education, or a topic the blog had missed; ranking in ChatGPT matters most, voice is described as working and "everything is free now". Harvest: `node docs/seo-blog-mena-asia-research.mjs sa|eg|id|pe` (Google + YouTube with hl/gl, DuckDuckGo with kl; Egypt has no DuckDuckGo region, so it shares Saudi Arabia's `xa-ar`). Arabic autocomplete barely differs between gl=sa and gl=eg, so it can't choose between the two markets.

| Market | Top phrases (score, sources/3) | Post |
|---|---|---|
| Saudi Arabia | شات بوت واتساب مجاني (37, 2), برنامج عيادة اسنان (30, 3), برنامج عيادة اسنان مجاني (27, 3), الرد على المكالمات بالذكاء الاصطناعي (20, 2), بوت واتساب للعيادات (10, 1) | `/ar-sa/blog/whatsapp-bot-dental-clinic` |
| Egypt | شات بوت واتساب مجاني (38, 2), crm عقاري (10, 1), برنامج مكتب عقاري (10, 1); education and clinic seeds were weaker | `/ar-eg/blog/whatsapp-chatbot-real-estate` |
| Indonesia | chatbot whatsapp gratis (56, 3), ai untuk sekolah (30, 3), chatbot kampus (20, 2), spmb sekolah swasta (20, 2), ai untuk agen properti (18, 2) | `/id/blog/chatbot-whatsapp-sekolah-gratis` |
| Indonesia (missed topic) | admin travel umroh (20, 2), aplikasi travel umroh (20, 2); no other post covers Umrah agencies | `/id/blog/chatbot-whatsapp-travel-umroh` |
| Peru | ia para inmobiliarias (30, 3), crm inmobiliario (30, 3), agente de voz ia (30, 3), chatbot para clínicas (20, 2), ia para clinicas (20, 2), chatbot whatsapp para clínicas (16, 1) | `/es-pe/blog/chatbot-whatsapp-para-clinicas` |

Real estate went to Egypt and clinics to Peru so the four requested verticals each got one market; Peru real estate is the strongest unbuilt cluster here. Facts that age (recheck each quarter): Meta's 1 Oct 2026 card via Zernio, in USD: Saudi Arabia marketing 0.0576 / utility-service 0.0107 / calls 0.0127 a minute; Egypt 0.0644 / 0.0036 / 0.0127; Indonesia 0.0411 / 0.0250 / 0.0242; Peru 0.0703 / 0.0300 / 0.0121. Law facts: Saudi PDPL in force 14 Sep 2023, grace period ended 14 Sep 2024; Egypt Law 151/2020 executive regulations issued 1 Nov 2025, full enforcement 31 Oct 2026 (Clyde & Co), Art. 17 consent + opt-out for direct electronic marketing; Indonesia UU 27/2022 Pasal 25 (parental consent for children's data); Peru DS 016-2024-JUS in force 30 Mar 2025. WhatsApp calls inside Egypt: no dated source says they work on every network, so that post asks readers to test. New locales `ar-SA`, `ar-EG` (right to left, `dir` in lib/locales.ts), `id` and `es-PE` are blog-only.

## India posts (2026-11-04)

The user asked for three posts for India that market Wapzen as a free AI WhatsApp chatbot, say voice is working, say setup takes one minute with no Meta API key, don't repeat anything already on the site, and rank in Google and above all ChatGPT. Read as one anchor post plus two researched topics. Harvest: `node docs/seo-blog-india-research.mjs` (generic clusters) and `node docs/seo-blog-india-research.mjs verticals` (demand per vertical), Google + YouTube with hl=en-IN, gl=in, and DuckDuckGo with in-en.

| Post | Top phrases (score, sources/3) | Why |
|---|---|---|
| `/blog/free-whatsapp-ai-chatbot-india` | chatbot for whatsapp free (35, 1), whatsapp automation free (30, 3), how to make whatsapp chatbot for free (28, 2), whatsapp business automation free (24, 3), whatsapp chatbot india (20, 2), whatsapp automation india (20, 2), whatsapp api without meta (20, 2), whatsapp chatbot without api (20, 2), whatsapp chatbot kaise banaye (20, 2), whatsapp auto reply kaise kare (20, 2) | No post targets chat in India. /free-whatsapp-chatbot and /blog/free-whatsapp-ai-agent are worldwide; this one owns rupees, Hinglish and Indian competitors |
| `/blog/whatsapp-chatbot-real-estate-india` | Vertical total 854. ai chatbot for real estate (30, 3), whatsapp marketing for real estate (30, 3), real estate crm india (30, 3), real estate lead generation (30, 3), 99acres leads (19, 2), magicbricks leads (18, 2), ai in real estate india (18, 2) | Strongest vertical. /ai-calling-agent-for-real-estate covers calls only |
| `/blog/whatsapp-chatbot-coaching-institute-india` | Vertical total 635. coaching institute management software (26, 3), whatsapp message for tuition classes (20, 2), how to get students for coaching classes (20, 2), coaching institute marketing strategy (20, 2), fee reminder message (19, 2) | Second vertical that fits, and specific to India |

Passed over: retail (586), whose phrases are billing software ("kirana store software"); insurance (485) and CA firms (452), which are software or compliance searches and carry confidentiality risk; salon (423); travel (400), whose lead phrase "ai for travel agents" is strong but alone; "best whatsapp api provider in india" (35), because a self-ranked list isn't honest for a product that isn't an API provider, so the anchor's cost table and "which should I choose" question cover that intent instead.

Facts that age (recheck each quarter): Meta's India rates ₹0.8631 marketing, ₹0.115 utility and service, 18% GST; AiSensy ₹1.09 and ₹0.145, AI add-on ₹1,350 for 1,000 messages, Basic ₹1,500 (from AiSensy's comparison pages, because its pricing page's plan cards don't scrape); Interakt Growth $55, AI $74.99 with 100 messages then $0.011; WATI Growth $39 billed annually, 2,000 AI credits, 7-day trial. WATI's page moved from 250 credits on or before 2026-11-04, and older posts still say 250. DPDP: Rules notified 14 Nov 2025, children's data duties about May 2027. MahaRERA order 8 April 2025. CCPA coaching guidelines 13 Nov 2024; the Ministry of Education's January 2024 guidelines are a model for states.

Product limits the posts state, from whiskey-bailey-server: replies are text only (`sock.sendMessage(jid, { text })`), groups, broadcasts and channels are skipped, scanned PDFs have no text layer, 1 chat agent per account, 100 AI replies per agent per hour, the AI is off for one customer only through the conversation's switch, and nothing adds a language or a don't-guess instruction, so the sample prompts carry both. No direct portal integration, no calendar and no payment check. Voice is described as working at the user's request, while the dashboard still shows VoiceUpdateNote, so each voice CTA opens WhatsApp with a prefilled message.

"1,000 businesses already use Wapzen" is the user's figure (2026-11-04), not checked against the database. The user asked for no mention of bans in these posts, so they make no claim either way about a number's safety; they still say Wapzen isn't Meta's official platform. Don't add "no ban risk": WhatsApp has logged out customers' numbers and sends restriction notices (whiskey activity logs), and /blog/whatsapp-chatbot-without-business-api says no unofficial tool can promise zero risk.

## Spain buyer posts (2026-11-04)

The user asked for three Spain posts for the industries that use WhatsApp most and would pay, strong SEO above all for ChatGPT, saying voice works, Wapzen is always free with no Meta API key, no ban notes, no mention of the hourly limit. `docs/seo-blog-spain-research.mjs` scored 20 verticals with Google, YouTube and DuckDuckGo (gl=es, kl=es-es).

| Vertical | Total | Clean phrases |
|---|---|---|
| Inmobiliarias | 530 | ia para inmobiliarias 30 (3/3), crm inmobiliario 30 (3/3), crm inmobiliario gratis 27, captar clientes inmobiliaria 20, whatsapp business inmobiliaria 16 |
| Restaurantes | 433 | ia para restaurantes 30 (3/3), chatbot restaurante 20, whatsapp restaurante 20, software reservas restaurante 20 |
| Gimnasios | 375 | software gimnasio 30, marketing para gimnasios 30 |
| Estética | 364 | como captar clientes para clinica de estetica 20, the rest 10 or under |
| Dental | 360 | marketing clinica dental 30 (3/3), software clinica dental 20, chatbot clinica dental 10, whatsapp clinica dental 10 |
| Talleres | 356 | software taller mecanico 20, marketing taller mecanico 20 |
| Abogados | 300 | ia para abogados 30 (3/3), whatsapp business para abogados 20 |
| Hoteles y turismo | 219 | ia para hoteles 30 (3/3), whatsapp para hoteles 20, chatbot whatsapp hotel 10 |

Ecommerce (686), academias (525) and ópticas (512) totals are mostly noise (English, other brands, other countries).

Chosen on demand plus proof of payment, not demand alone. Inmobiliarias: top clean demand; agencies pay portals (Idealista about €1,000 a month, an unsourced newsletter estimate). Dental: 43,672 dentists (INE 2025), over 23,000 clinics (2022), reception overload, high ticket; no Spain post yet. Hoteles: the lowest demand of the three, picked for fit and payment: 96.8M tourists (INE 2025), foreign guests at all hours, CEHAT says "comisiones muy elevadas" with over 900 Spanish companies in its Booking claim. If it lags, expect that; restaurants are the next candidate.

Copy decisions: "siempre gratis" and "sin clave de API de Meta" at the user's request. **The user also asked for "unlimited" and chose to keep HOURLY_REPLY_LIMIT = 100 (2026-11-04), so the posts say "conversaciones ilimitadas" (chats and contacts have no cap) and "sin límite mensual" for replies, never "respuestas ilimitadas".** If the cap goes, that wording can be used. No ban or restriction notes and no WhatsApp terms in sources; the posts still say Wapzen isn't an official Meta product. Voice is described as working; its CTAs open WhatsApp because the dashboard still shows VoiceUpdateNote. Voice has one language per agent (agents.language).

Facts to recheck each quarter: Meta Spain €0.0585 marketing, €0.0166 utility/service/authentication, 1,000 free service messages per number, US$0.0129 per minute for business-initiated calls (1 Oct 2026 list, via Zernio and Meta). Callbell €14 per agent, €20 WhatsApp account, €59 bot builder, €0.02 per campaign contact. Smoobu €29 + 0.9% or €35. Mobilia from €49. Aurora Inbox US$99 to 179. IAB Spain 2026 (via PPC Land): WhatsApp 94% monthly reach, 97% daily among its users. Booking commission has no verified figure, so the 15% in the hotel post is labelled a supposition. Klinikare no-show figures are a vendor statement and labelled so. No AEPD ruling on clinic reminders or WhatsApp calls was found; the posts say so where it matters. The two older /es posts still say "gratis para empezar", usage limit and paid plan, which conflicts with "siempre gratis": left alone under the additive rule and flagged to the user.

## Search Console posts (2026-11-05)

Picked from Search Console queries with no matching English page, scored with the usual autocomplete method. Cluster totals: WhatsApp Business cost 2,185, QR 1,789, AI reply 1,411, Calling API pricing 1,100, WATI vs AiSensy about 300 (but 45 impressions at 28.4, the largest comparison query). Not built: WATI vs Interakt (391; 12 at 21.3), AiSensy pricing (895), Interakt pricing (772). Copy per user: everything free, voice agent working, no limits, no ban wording; never "unlimited" or "no cap" for replies while HOURLY_REPLY_LIMIT exists. Calling rates are third-party reprints of Meta's cards.

## Brazil and Mexico gap posts (2026-11-06)

The user asked for one post each for Brazil and Mexico on a topic with a better chance of ranking, after checking what wapzen.io already has, and for each post to say how Wapzen helps a business grow and to be strong for ChatGPT. `docs/seo-blog-brmx-gap-research.mjs br|mx` scored 21 clusters per market (Google and YouTube with hl/gl, DuckDuckGo with kl), skipping the topics already on both blogs. Search Console wasn't available this run, so demand comes from autocomplete only. Competition was read through web search, which is US-based, so treat it as a guide.

| Market | Cluster total | Clean phrases | Who ranks | Decision |
|---|---|---|---|---|
| Brazil | AI agent 1,318 | ia para responder whatsapp 40 (3/3), ia para atendimento whatsapp 37 (3/3), como colocar ia no whatsapp 30 (3/3), atendente virtual whatsapp 30 (3/3), agente de ia whatsapp 29 (3/3), agente de ia whatsapp business 26 (3/3) | Vendor blogs: Digisac, CloudHumans, Aurora Inbox, GPT Maker | **Built:** `/pt-br/blog/ia-para-responder-whatsapp` |
| Brazil | Unofficial API 992 | api whatsapp não oficial, z-api, evolution api, n8n whatsapp, all 30 (3/3) | Developer audience | Not built; covered as one row of the comparison |
| Brazil | Bulk sending 860 | disparo em massa whatsapp, disparador whatsapp, enviar mensagem em massa whatsapp, all 30 (3/3) | Not checked | Not built: promoting bulk sending from a linked device conflicts with leaving out ban wording |
| Mexico | Free 835 | chatbot gratis para whatsapp business 34 (3/3), chatbot con ia para whatsapp gratis 31 (3/3), chatbot whatsapp gratis 30 (3/3), bot de whatsapp gratis 30 (3/3), mejor chatbot para whatsapp gratis 25, agente de ia para whatsapp gratis 25 | Thin or vendor pages: messengerbot.app, WATI's Mexico page, ycloud, dealism, Aurora Inbox | **Built:** `/es-mx/blog/chatbot-gratis-whatsapp` |
| Mexico | AI agent 1,031 | agente de ia whatsapp 29 (3/3), ia para responder whatsapp 29 (3/3), asistente virtual whatsapp 28 (3/3) | Mexican press on Meta's launch: El Universal, Expansión, Xataka, Digital Trends | Not built: harder to win |
| Mexico | Sales 911 | crm whatsapp 30 (3/3), crm para whatsapp gratis 30 (3/3), cobranza por whatsapp 30 (3/3) | Not checked | Not built: Wapzen isn't a CRM and the agent doesn't see bulk reminders |
| Mexico | Comparisons 861 | alternativas a manychat 30 (3/3), manychat precios 30 (3/3) | English listicles and vendor pages | Next candidate for Mexico |

The Mexico post overlaps a little with `/es-mx/blog/chatbot-para-whatsapp-business`, which explains what a bot is. The new post compares free plans and links to the older one. Watch both in Search Console for cannibalization.

Copy follows the 2026-11-05 rules above: everything free right now, voice working with a WhatsApp CTA, "conversas/conversaciones ilimitadas" and no reply-count claim, no ban wording, still says Wapzen isn't an official Meta product. Both posts disclose that Wapzen is our product and avoid a ranking. Growth sections use only sourced figures plus a labelled example the reader recalculates.

Facts to recheck each quarter: Brazil Meta card R$ 0,3217 marketing, R$ 0,035 utility/service, 1,000 free service messages; Mexico MXN 0.7298 and MXN 0.1565; Meta One from R$ 59 and MXN 229 (Mexico figure via Xataka México); BotConversa Starter R$ 189, Pro + API Oficial R$ 199 on the annual plan with up to 5,000 AI interactions, read on its homepage 2026-11-06; ManyChat Free 25 contacts without WhatsApp, Pro US$39 or US$29 annual (manychat.com refuses automated reads, via Kanal 2026-11-04 and Hyperleap 2026-10-26); SendPulse free 3 bots, 500 subscribers, 10,000 messages, WhatsApp on Pro from US$12; Landbot free 100 chats on web, WhatsApp from €160; Kommo Base US$25 and Advanced US$35 per user, 6-month minimum, 14-day trial; WATI Growth US$39 annual, 2,000 credits, 7-day trial; Leadsales Profesional MXN 3,239.88 monthly, Lead Agent Starter MXN 2,119.32. Sebrae 82% and AIMX 91% are from their 2026 studies, read through Agência Sebrae and SDP Noticias. Brazil's CADE dispute had no final decision that we could find on 2026-11-06. The Opinion Box 2026 consumer figures were left out: reports swap the 77% and 79% and the original report couldn't be read. Government sites (planalto.gov.br, diputados.gob.mx) refuse this machine, so CDC art. 30 and LFPC arts. 7 and 17 were confirmed through search excerpts of their text.

## Italy buyer posts (2026-11-06)

The user asked for two Italy posts for the industries that use WhatsApp most, built to rank on ChatGPT and Google, saying the voice agent works, chat is free and unlimited, and there is no hidden limit. `docs/seo-blog-it-verticals-research.mjs` scored 22 verticals with Google, YouTube and DuckDuckGo (gl=it, kl=it-it).

| Vertical | Total | Clean phrases |
|---|---|---|
| Hotel, B&B, case vacanza | 631 | chatbot hotel 30 (3/3), whatsapp hotel 20, intelligenza artificiale per hotel 14, ia per hotel 10, whatsapp b&b 10, software casa vacanza 10 |
| Estetica + parrucchieri | 327 + 254 | gestionale centro estetico 30 (3/3), marketing centro estetico 30 (3/3), gestionale parrucchieri 20, software parrucchieri 20, app prenotazioni centro estetico 19, gestionale centro estetico gratis 18, gestionale parrucchieri gratis 18, ia per parrucchieri 10 |
| Immobiliare | 332 | gestionale immobiliare 30, crm immobiliare 20, intelligenza artificiale immobiliare 20 |
| Dentisti | 327 | gestionale studio dentistico 30, software studio dentistico 20, ia per dentisti 10 |
| Ristoranti + pizzerie | 206 + 189 | gestionale prenotazioni ristorante 20, gestionale pizzeria 20, prenotazioni ristorante whatsapp 16, alternativa thefork 10 |

Ecommerce (552), medici (374), palestre (372) and farmacie (286) totals are mostly noise (English, Spanish or Portuguese phrases, other brands).

**Which industry uses WhatsApp most:** no official ranking by volume exists for Italy, and the posts say so. The closest evidence is the WhatsApp Marketing Report Italia 2026 (Le Gallucci, reported by Inside Marketing and BitMAT). Its experience index across 50 brands in seven macro-sectors puts beauty, health and optics first (69.3) and tourism and hospitality second (69.2), against an average of 60.9. The survey of 150 companies is exploratory and non-probabilistic, and the index measures quality, not adoption. TheirStack lists about 32k Italian restaurants using WhatsApp, a database count, not used in the copy. Restaurants are the next candidate: largest count, weaker demand.

**Picked:** hotels and salons, the top two on both the report and clean search demand. Competitors found: BuddyChat, Chat4Hotel, Spoki, Callbell for hotels; Estetia, Welny, CutApp, Koibox, Treatwell, Fresha for salons. Results for these searches are mostly vendor pages, with no independent comparison, so a sourced "what free means" table is the post's main quotable asset.

**"No hidden limit":** the server keeps HOURLY_REPLY_LIMIT = 100, GROUP_HOURLY_REPLY_LIMIT = 50 and MAX_CHAT_AGENTS_PER_USER = 1, so the claim is only true because both posts state these limits. Remove those lines only if the limits go. Copy says "conversazioni illimitate" and "nessun limite mensile", never "risposte illimitate".

**Prices and facts to recheck (next quarter, 1 Jan 2027):** Meta EUR rates for Italy (marketing €0.0658; utility and service €0.0248, service free for the first 1,000 a month per number; from the /it/blog/whatsapp-business-costo reprints), calling $0.0121/min (Zernio), Callbell €14 + €20 + €59, Spoki Service €39/€49 (its FAQ on the same page says lower figures), Smoobu €29 + 0.9% or €35, BuddyChat 500 messages + €9 per unit (search excerpt only, the site refuses this machine), Chat4Hotel 60-day trial, Estetia Free and Pro €89.90, Welny €99/€79, Treatwell 25% (Quotidiano.net 15 Jun 2026, Biutify 2 Aug 2026), Fresha €19.95/€13.95 (Biutify 14 Aug 2026, a competitor's guide; Fresha's own page shows the visitor's currency).

**Law to recheck:** Consiglio di Stato 9101/2025 (read through Diritto.it, not the judgment) and any Interior Ministry circular on live remote identification; CIN fines (Informazione Fiscale); AI Act art. 50(1) from 2 Aug 2026, untouched by the Omnibus (Ropes & Gray); Garante 2013 guidelines and the 2025 WhatsApp group fine (Cybersecurity360). No independent Italian no-show data exists, so the salon post gives no percentage.


## Brazil free chatbot and salon posts (2026-11-06)

The user asked for two more Brazil posts, researched online and built to rank on Google and ChatGPT. `docs/seo-blog-br-free-salon-research.mjs` scored both clusters with Google, YouTube and DuckDuckGo (gl=br, kl=br-pt), after a rerun of `seo-blog-brmx-gap-research.mjs br`. Search Console wasn't read: Chrome was disconnected.

| Cluster | Total | Clean phrases | Who ranks | Decision |
|---|---|---|---|---|
| Free or best chatbot | 1,147 | chatbot gratuito para whatsapp business 57 (3/3), chatbot para whatsapp business 49 (3/3), chatbot gratis para whatsapp 45, melhor chatbot para whatsapp business 42, robô de atendimento whatsapp grátis 39 (3/3), melhor chatbot para whatsapp 39 (3/3), quanto custa um chatbot para whatsapp 27, criar chatbot whatsapp grátis 26 | Vendor blogs (AiSensy, WATI, JivoChat, respond.io, Wix), TecMundo; thin on prices in reais | **Built:** `/pt-br/blog/chatbot-gratuito-para-whatsapp-business` |
| Alternatives | 411 | alternativa ao botconversa 20, botconversa preço 19, umbler talk preço 20, digisac preço 20, kommo preços 20 | Off-topic or vendor pages | Answered inside the free post rather than as a third post |
| Barbershop | 607 | ia para barbearia 30 (3/3), sistema para barbearia 30 (3/3), app para barbearia 30 (3/3), sistema para barbearia grátis 29, agente de ia para barbearia 28 | Vendor pages: Aurora Inbox, SocialHub, Belasis | **Built:** `/pt-br/blog/ia-para-barbearia-e-salao-de-beleza`, with salons |
| Salon | 999 | sistema para salão de beleza 30 (3/3), sistema para salão de beleza grátis 29, agente de ia para salão de beleza 28, app para salão de beleza 28 | Vendor pages: ChatSac, SleekFlow, Koalendar | Same post |
| Lawyers | 463 | chatbot para advogados 30 (3/3), ia para advogados 30 (3/3, mostly legal research tools) | Digisac, SleekFlow, Advbox, Migalhas | Next candidate; needs OAB Recomendação 001/2024 read first |
| Insurance brokers | 467 | ia para corretora de seguros 30 (3/3), ia para corretor de seguros 20 | Segura and Bradesco press, Aurora Inbox | Not built: press holds it and quotes need data Wapzen can't reach |
| Unofficial API, bulk sending | 992, 862 | api whatsapp não oficial 30, disparo em massa whatsapp 30 | Not checked | Not built: can't be written honestly while leaving out ban wording |

**Overlap to watch in Search Console:** the free post with `/pt-br/chatbot-whatsapp-com-ia` (product page, also targets "chatbot whatsapp grátis") and `/pt-br/blog/como-criar-robo-whatsapp`. The post compares options and links to both.

**Limits:** the first draft stated HOURLY_REPLY_LIMIT = 100, GROUP_HOURLY_REPLY_LIMIT = 50 and one chat agent per account. The user asked to remove them on 2026-11-06, so neither post mentions them and the free post's table lists what is free instead. The limits still exist on the server, so copy says "conversas ilimitadas" and "sem limite mensal", never "respostas ilimitadas" or "sem limites". No ban wording, and still says Wapzen isn't an official Meta product.

**Product facts newer than the 2026-11-06 post above:** voice notes and photos are on by default, and the agent sends uploaded images and documents (Images & Files, 20 per agent, 10 MB each). Sending a real file to a real phone is unproven. Uploaded files sit in a Seoul database, which the posts state and /privacy doesn't.

**Prices and facts to recheck (next quarter, 1 Jan 2027):** Meta BRL rates (marketing R$ 0,3217; utility and service R$ 0,035, service free for the first 1,000 a month per number) and Meta One (Essencial from R$ 59). Read on the vendor's page on 2026-11-06: BotConversa (Starter R$ 189, Pro + API R$ 199, annual-plan prices, up to 5,000 AI interactions, no trial, 7/30-day money back), SendPulse (Pro from US$ 12, US$ 9.60 annual; the page doesn't make the subscriber tier clear), Typebot (free 200 chats, WhatsApp only on Pro US$ 89), Kommo (US$ 20 and US$ 30 per user for new customers from 1 Sep 2026, 14-day trial, up to 3 AI agents on Advanced), Trinks (from R$ 38 for 1-2 professionals, R$ 55 in the second unlabelled row, 5-day trial, WhatsApp routine is an unpriced add-on, Trinks IA unpriced), Booksy Brazil (R$ 99.99 plus taxes, R$ 20 per extra calendar, 7-day trial, no new-client commission in Brazil).

**Weak facts, labelled as such in the copy:** ManyChat from Kanal (read 4 Nov; ManyChat refuses automated reads). Digisac's 10-day trial and quote-only pricing from a search excerpt of their blog (the page blocks automated reads). Umbler Talk's R$ 198 per user from a Capterra excerpt (April 2026; umbler.com pricing not found). AppBarber from the US App Store only, no price in reais. Koalendar's free plan from its own guide.

**Left out because they couldn't be confirmed:** a "91% of beauty professionals schedule by WhatsApp" figure attributed to Sebrae-PR (the search tool's summary only; the PDF wouldn't open and later searches didn't find it); 1,059,500 MEIs under CNAE 9602-5/01 (DataSebrae PDF refuses this machine, and a search for the number found nothing); any no-show percentage for Brazil (only a thesis with no number and a foreign stat with no method); 140,000 barbershops (a Goiás article with no source). No study measures WhatsApp use in salons specifically, and the post says so.


## Finland posts (2026-11-11)

The user asked for three posts that rank in Finland on Google and ChatGPT for the free WhatsApp AI chatbot, with no mention of limits or ban risk. `docs/seo-blog-finland-research.mjs` scored 11 clusters with Google, YouTube and DuckDuckGo (hl=fi, gl=fi, kl=fi-fi). Search Console wasn't read: Finland has no pages yet, so there is nothing to see there.

| Cluster | Total | Clean phrases | Who ranks | Decision |
|---|---|---|---|---|
| WhatsApp bot and free chatbot | 592 + 68 | whatsapp chatbot 38 (3/3), whatsapp chatbot free 30 (3/3), ilmainen tekoälyagentti 20, tekoäly whatsapp 20, whatsapp asiakaspalvelu 20, chatbot suomeksi 20, ai chatbot suomeksi 18, chatbot hinta 10 | Machine-translated vendor pages (Jotform, FlowHunt) and English lists | **Built:** `/fi/blog/ilmainen-whatsapp-chatbot` |
| WhatsApp Business cost | 561 | whatsapp business api 41 (3/3), whatsapp business 30 (3/3), onko whatsapp business ilmainen 20, whatsapp yritystili 20, whatsapp business hinta 17, whatsapp business kokemuksia 16, whatsapp business tietokoneelle 13, onko whatsapp business maksullinen 10, whatsapp business käyttöönotto 10 | A machine-translated blog and English pages; nothing with Finnish rates in euros | **Built:** `/fi/blog/onko-whatsapp-business-ilmainen` |
| Automatic replies | 131 | whatsapp ajastettu viesti 20 (2/3), whatsapp business automaattinen vastaus 19, whatsapp automaattinen vastaus 10, automaattinen vastaus whatsapp 10, whatsapp automaattiviesti 10, whatsapp poissaoloviesti 10 | No Finnish guide in the results at all | **Built:** `/fi/blog/whatsapp-automaattinen-vastaus`. Smallest cluster, picked because nothing competes |
| AI in customer service | 664 | tekoäly asiakaspalvelussa 40, tekoälyagentti 20, ai agentti 20 | Not checked; broad, and the top phrases are about training courses | Not built |
| Beauty and booking | 342 | ilmainen ajanvarausjärjestelmä 20 (2/3), timma hinta 20 (2/3) | Not checked | Not built: Wapzen has no calendar, so it can't honestly answer a booking-system search. A salon post like the Italian one is the next candidate |
| Finnish-language AI | 244 | tekoäly suomeksi 20, suomenkielinen tekoäly 20 | Consumer intent (ChatGPT in Finnish) | Answered as one question inside the free-chatbot post |
| Tourism, shops, trades | 73, 69, 103 | tekoäly matkailussa 20, verkkokauppa chatbot 20 | Not checked | Too little demand for a post each |

**New locale `fi`:** blog only, `fallback: "en"`, like `id`. Every public page's footer gains one language link ("Suomi") and the blog indexes gain a `fi` hreflang entry. The three posts are not registered as translations of English posts, so no English post's hreflang changes.

**Copy decisions:** free right now ("ilmainen nyt", "tällä hetkellä"), never free forever. No mention of the hourly cap, the group cap or one agent per account, at the user's request; the caps still exist, so copy says "keskusteluja rajattomasti" and "ei kuukausirajaa", never "rajattomat vastaukset" or "ei rajoituksia". No ban wording either way, and the posts still say Wapzen isn't an official Meta product. Nothing says Wapzen sends campaigns (Bulk Messages was removed on 2026-11-07). Voice is mentioned only in the free-chatbot post, with a WhatsApp CTA.

**Facts and where they came from (read 2026-11-11):**
- Traficom consumer survey, December 2023, 2,162 adults (Verian): 81% use WhatsApp weekly for messages, 34% for calls. Read on traficom.fi in Finnish. A 2025 survey exists (Bilendi, published 23 Apr 2026) but its figures are only in an ODS file that wasn't read: use it at the next update.
- Meta's pricing page lists Finland in "Rest of Western Europe" with Austria, Belgium, Denmark, Ireland, Norway, Portugal, Sweden and Switzerland. EUR list rates on the 1 Oct 2026 card: marketing €0.049, utility and authentication €0.0142, excluding VAT (DEV Community table checked against Meta's file on 27 Oct; Reinicia shows the same figures). USD: $0.0592 and $0.0171 (Voltade). Service replies: 1,000 free a month per number, then the utility rate (Meta's page states the free tier, not the number).
- Germany, France, Spain and Netherlands EUR rates are the ones already in this file.
- Meta One $14.99 / $49.99 / $149 / $499 and "may vary by region" (about.fb.com). No euro price was found.
- Meta Business Agent: "eligible businesses in select markets", no countries named and no price on the product page. Whether it is offered in Finland is unknown, and the posts say to check the app.
- Scheduled messages: WABetaInfo, 22 Oct 2026, iOS beta, 10 minutes to two weeks ahead, no public date.

**Vendor prices (each vendor's pricing page, 2026-11-11):** Tidio free 50 conversations a month and 50 Lyro conversations lifetime, WhatsApp integration ticked on Free, Starter $24.17, Lyro from $32.50 (the page doesn't say whether these are monthly or annual billing). Jotform AI Agents free 5 agents and 100 conversations a month, Bronze $39 for 1,000; the pricing page doesn't say whether WhatsApp is on the free plan. Typebot free 200 chats, WhatsApp only on Pro $89. Superchat Free €0 with 30 active contacts and no AI agent, Basic €89, Professional €149 with 1 AI agent, Advanced €299, net prices, 12-month minimum term. Leadoo: no prices shown, Leadoo Lite free (analytics), WhatsApp not mentioned.

**Weak facts, labelled as such in the copy:** ManyChat from Kanal (read 4 Nov; ManyChat refuses automated reads). Premium at $5 to $15 a month is from reports, as in the English post. Superchat using the official API and Leadoo being Finnish-founded are from general knowledge and a SourceForge listing, not from the pricing pages. giosg was left out: its pricing page returned 404.

**Not verified:**
- Finnish menu names in the WhatsApp Business app. WhatsApp's help pages aren't translated into Finnish; only "Linkitetyt laitteet" was seen in WhatsApp's own Finnish text. "Työkalut", "Poissaoloviesti", "Tervehdysviesti" and "Linkitä laite" are the expected labels, shown beside the English ones with a note that they vary. A Finnish speaker with the app should check them.
- The Finnish itself was not reviewed by a native speaker.
- The away-message schedule options and "the phone must be online" come from third-party guides and the English greeting post, not from a WhatsApp help page read on this date.
- tietosuoja.fi refuses this machine, so no Finnish regulator page is cited and the posts don't quote Finland's direct-marketing consent rule.
- The 177 € a month example assumes Meta's fees are billed on top of Superchat's plan; the post states that assumption.

**Recheck next quarter (1 Jan 2027):** Meta EUR rates, Meta One prices and any euro price, every vendor price above, scheduled-message status, and the Traficom 2025 figures.

## Peru posts (2026-11-12)

The user asked for three Peru posts for the country's biggest kinds of business, built to rank on Google and ChatGPT, saying how Wapzen helps each one, that it is free, and with no mention of limits or ban risk. `docs/seo-blog-peru-research.mjs` scored 11 clusters with Google, YouTube and DuckDuckGo (hl=es-419, gl=pe, kl=pe-es). Search Console wasn't read.

**Which businesses:** Produce counted 2,326,126 formal micro and small firms at the end of 2024: commerce 44.2% (1,028,768), services 41.6% (966,559), manufacturing 8.5% (Andina, 17 May 2025). Restaurants are the largest named group inside services, and INEI reports them growing through 2026 (5.97% in January, pollerías leading). Tourism brought 4,157,469 international visitors in 2025 (Mincetur).

| Cluster | Total | Clean phrases | Who ranks | Decision |
|---|---|---|---|---|
| Free chatbot (generic) | 2,328 | bot de whatsapp gratis 70 (3/3), ia para whatsapp gratis 69 (3/3), chatbot whatsapp gratis 63 (3/3), chatbot para whatsapp gratis 54 (3/3), mejor chatbot para whatsapp 42 | Not checked | Not built: the user asked for posts by kind of business. Strongest unbuilt Peru topic |
| Shops and selling | 1,593 | como vender por whatsapp business 40 (3/3), como vender por whatsapp 37 (3/3), ventas por whatsapp 30 (3/3), vender por whatsapp 29, catálogo whatsapp business 29 | Tiendanube, Zenvia, Brevo, Aurora Inbox; kom.pe is the only Peru-specific site | **Built:** `/es-pe/blog/como-vender-por-whatsapp` |
| Restaurants and delivery | 809 | chatbot para delivery 30 (3/3), ia para restaurantes 30 (3/3), pedidos por whatsapp 30 (3/3), sistema de pedidos por whatsapp 25, chatbot para restaurantes 20, whatsapp para restaurantes 20 | Vendor pages (Aurora Inbox, GuruSup, Cliengo); kom.pe for Peru | **Built:** `/es-pe/blog/chatbot-whatsapp-para-restaurantes` |
| Tourism | 627 | ia para agencias de viajes 30 (3/3), ia para hoteles 30 (3/3), whatsapp para hoteles 20, chatbot turismo 20 | kom.pe, WATI's Peru page, Trengo, SleekFlow | **Built:** `/es-pe/blog/ia-para-agencias-de-viajes-y-hoteles` |
| Real estate | 553 | crm inmobiliario gratis 56 (3/3), ia para inmobiliarias 30 (3/3), crm inmobiliario 30, ia para agentes inmobiliarios 20 | kom.pe, Clientify, GuruSup | Not built: the top phrase wants a CRM, which Wapzen isn't. Next candidate after the generic free post |
| WhatsApp Business cost | 1,489 | whatsapp business api 47, whatsapp business api precios 38, whatsapp business es gratis 31 | Not checked | Not built |
| Booking and beauty | 810 | agendar citas por whatsapp 43 (3/3), agendar citas por whatsapp business 37 | Not checked | Not built |
| Lawyers, schools | 361, 195 | ia para abogados 30 (legal research tools) | Not checked | Too little clean demand |

**Copy decisions:** the server has given each account a free trial since 2026-11-12 (`FREE_TRIAL_REPLIES`) and then asks for a paid plan, so the posts say "empieza gratis" and "gratis para empezar", never "gratis para siempre", "ilimitado" or "S/ 0 al mes". No limit and no ban wording, at the user's request. They still say Wapzen isn't an official Meta product, that it doesn't confirm Yape or Plin payments, and that it doesn't send campaigns (Bulk Messages was removed on 2026-11-07). Voice is described as working with a WhatsApp CTA. Numbers use the Peruvian press style (S/ 72.90, 1,000); the older clinic post uses comma decimals.

**Facts and where they came from (read 2026-11-12):**
- Ipsos Perú "Comportamiento digital", fieldwork November 2023, 1,000 cases, urban Peruvians aged 15 to 70 online daily: WhatsApp 98% (Gestión, 5 Jan 2024).
- Yape: 16.4 million monthly active users (Forbes Perú on Credicorp's Q1 2026 results, 15 May 2026).
- Capece Observatorio Ecommerce Perú 2024-2025: more than 335,000 firms sell online (El Peruano, 19 May 2026).
- Mincetur 2025: 4,157,469 international visitors, +4.1%; Chile 1,281,858, United States 628,720, Ecuador 347,373, Bolivia 227,660, Brazil 222,186, Colombia 193,468; South America 58.8%, North America 19.7%, Europe 14.4% (El Peruano, 15 Jan 2026).
- Consumer code article 58.1 e): no commercial calls or messages without prior consent; Indecopi upheld a 10.44 UIT (S/ 57,420) fine in March 2026 (El Peruano, 25 Mar 2026).
- Libro de Reclamaciones: required for establishments open to the public, physical or virtual, 15 working days to answer, Indecopi's free "Tu Libro de Reclamaciones" (El Peruano, 2 Dec 2025). Ley 32495, published 11 Nov 2025, extends it to digital e-commerce platforms (articles 150 and 151); the regulation was still a draft in July 2026, so the selling post tells readers to ask Indecopi.
- DS 005-2020-MINCETUR: travel agency regulation and registration in the Directorio Nacional de Prestadores de Servicios Turísticos Calificados, virtual agencies included (Andina, 14 May 2020).
- Meta's 1 Oct 2026 card via Zernio: Peru marketing US$0.0703, utility, authentication and service US$0.0300, calls US$0.0121 a minute, 1,000 free service messages a month per number. Chile US$0.02 from the same card.
- Exchange rate: about S/ 3.45 per US dollar in early November 2026 (SBS and SUNAT reference rates in press reports). The older clinic post says S/ 3.75.

**Weak facts, labelled as such in the copy:** delivery-app commissions of 20% to 30% come from a Perú Retail article that refuses automated reads (seen only as a search excerpt); the post attributes it to the press and tells readers to ask each app. INEI's own pages (gob.pe) refuse this machine, so the restaurant growth figure is Andina's report of INEI.

**Not verified:** the Spanish menu names in the WhatsApp Business app ("Herramientas para la empresa", "Respuestas rápidas", "Etiquetas") weren't checked on a phone on this date. A real file sent by the agent to a real phone and the website reader on production are as unproven as before. Using Take Order for a booking request is untested, and the travel post says to test it. No Peruvian reader reviewed the copy.

**Recheck next quarter (1 Jan 2027):** Meta's Peru and Chile rates, the exchange rate, the status of the Ley 32495 regulation, Yape's user figure, and Mincetur's 2026 visitor numbers when they are published.

## India industry posts (2026-11-14)

The user asked for three more India posts, one per industry where Wapzen helps, researched online first, strong for Google and for ChatGPT, saying Wapzen is fully free with unlimited messages and mentioning no limit or ban. `node docs/seo-blog-india-industries-research.mjs` scored 16 industries with Google, YouTube (hl=en-IN, gl=in) and DuckDuckGo (in-en). Real estate and coaching were left out because they already have posts.

| Industry | Total | Clean phrases (score, sources/3) | Decision |
|---|---|---|---|
| Clinics | 719 | whatsapp appointment booking system 20, clinic management software india 20 (2), whatsapp automation for clinics 19 (2), ai receptionist for dental clinics 18 (2), whatsapp business for doctors 16 (2), doctor appointment whatsapp message 10 | **Built:** `/blog/whatsapp-chatbot-for-clinics-india` (13 questions) |
| Restaurants | 640 | whatsapp ordering for restaurants 47 (2), whatsapp food ordering system 43 (3), zomato commission 27 (3), whatsapp cloud kitchen 19, zomato commission for cloud kitchen 18 (3), zomato commission rate 17, how to take orders on whatsapp 12 | **Built:** `/blog/whatsapp-ordering-for-restaurants-india` (13). "whatsapp food ordering system" stays with the worldwide post, which this one links |
| E-commerce | 629 | how to sell on whatsapp 35 (3), how to sell on whatsapp business 29 (3), whatsapp for shopify 20, whatsapp online store 20 | Not built: half the total is app-store noise, and the Shopify phrases want an integration Wapzen doesn't have |
| Travel | 564 | ai for travel agents 30 (3), ai for travel agency 18, ai tools for travel agents 14, best ai for travel agents 13, claude ai for travel agents 12, whatsapp business for travel agency 10, crm for travel agency 10 | **Built:** `/blog/ai-for-travel-agents-india` (14) |
| Insurance | 514 | insurance agent marketing 29 (3), lic agent software 29 (3), insurance renewal reminder 18 | Next candidate; IRDAI rules and policy data need care |
| Schools | 494 | school management software india 30, preschool marketing ideas 30, school admission enquiry form 20 | Close to the coaching post |
| Salons, jewellery, gyms, CA, diagnostics, interiors, events, autos, hotels | 395 down to 172 | mostly software or "whatsapp status / group link" searches | Too little clean demand |

**Copy decision:** the user asked for "fully free with unlimited messages". The server still gives each free account a 400-reply trial (`FREE_TRIAL_REPLIES`, whiskey d86723a, 2026-11-12) and then switches the agent off until a paid plan. The first draft said "free to start"; after being told about the trial, the user asked on 2026-11-14 to "switch to the wording fully free", so the posts say "fully free" (title, facts, verdict, CTAs, registry descriptions, llms.txt). They never say "unlimited" or "free forever". No limit and no ban wording. They still say Wapzen isn't Meta's official platform. Voice is described as working with the WhatsApp CTA (VoiceUpdateNote is still in the dashboard). The restaurant post does not claim the voice agent takes orders.

**Facts and where they came from (read 2026-11-14):**
- NMC "Guidelines on Ethical Advertising and Public Communication", Ethics and Medical Registration Board, public notice dated 6 Oct 2026, immediate effect: no testimonials (even with consent), no guarantees of cure, no before/after photos, no unverifiable "best/No. 1", no inducing discounts; factual fees allowed; AI-generated promotion must be marked; graded penalties. Read through Medical Dialogues' report (7 Oct 2026), not the PDF. The 2023 RMP regulations stay in abeyance (gazette of 23 Aug 2023).
- Telemedicine Practice Guidelines, 25 March 2020: AI/ML platforms may not counsel patients or prescribe; only an RMP can (PSA Legal FAQ and summaries; the MoHFW PDF wasn't opened).
- Restaurants: BBHA president S Subramanya Holla, commission 8% to 28%; Foodcost breakdown 24-25% commission + 18% GST + 0.1% TDS + ~2% gateway; ₹400 dish → about ₹220 payout (The Week, 30 Jul 2026). Boycott from 15 Aug deferred to 1 Sep 2026 after consent-based discounts (Angel One, 8 Aug 2026, search excerpt only). NRAI's CCI case. YourStory refused automated reads.
- GST section 9(5): e-commerce operators pay 5% GST on restaurant services through them from 1 Jan 2022 (ClearTax). That direct orders follow the restaurant's own GST rules is the plain reading, not a sourced statement, so the post sends readers to their CA.
- FSSAI: 14-digit licence or registration number required on bills and receipts (order of 8 June 2021, enforcement moved to 1 Jan 2022 per one source; the post gives no date).
- Travel: India Tourism Data Compendium 2025: 30.89 million Indian nationals' departures in 2024 (+10.79%), 2,948.19 million domestic tourist visits (+17.51%), via Deccan Herald and other press; the official PDF wasn't opened. 2025 figures (3.28 crore departures) are from one secondary source, not used.
- TCS on overseas tour packages: Budget 2026 replaced 5% up to ₹10 lakh / 20% above with a flat 2% from 1 April 2026, according to tax practitioners (BookMyForex, Patron Accounting, TaxGuru); the enacted Finance Act text wasn't read and ClearTax refused automated reads. The post attributes it and says to confirm with a CA.
- Costs reuse the India anchor post's figures: AiSensy Basic ₹1,500, AI add-on ₹1,350 for 1,000 AI messages, ₹0.145 per service reply; Meta ₹0.115 utility/service, first 1,000 service replies a month free per number; 18% GST.

**Product facts behind the copy:** Take Order (confirmation gate, open order amended), Orders page, "Order alerts on WhatsApp (optional)", Images & Files, Web Search card, Reply to voice messages, Read photos, per-conversation AI switch, groups off unless switched on, pairing code or QR on New chat agent. Take Order used as an appointment request form (clinics) or enquiry form (travel) is untested, and both posts say to test it. File sending on a real phone is still unproven.

**Recheck next quarter (1 Jan 2027):** Meta's India rates, AiSensy prices, the Swiggy/Zomato dispute, the TCS rule, and the NMC guidelines' full text.

## Sales agent post (2026-11-14)

Asked for after a customer wrote: "I want an intelligent sales agent that can automatically respond to my customers, present my products, handle orders, follow up with prospects, and help me complete sales through WhatsApp." No English post targeted sales. `docs/seo-blog-sales-agent-research.mjs` ran 32 seeds through Google, YouTube and DuckDuckGo autocomplete in the US, India and the UK (9 source/market pairs, rank-weighted). Cluster totals: sales agent 2,555, selling 2,355, products 2,202, sales bot 1,600, follow-up 1,362.

| Phrase | Score | Sources |
|---|---|---|
| whatsapp sales automation | 140 | 9/9 |
| ai agent for sales | 128 | 9/9 |
| whatsapp sales bot | 125 | 6/9 |
| whatsapp sales agent | 120 | 9/9 |
| ai sales chatbot | 117 | 9/9 |
| how to sell on whatsapp | 109 | 9/9 |
| how to sell on whatsapp business | 105 | 9/9 |
| whatsapp ai sales agent | 84 | 6/9 |
| whatsapp sales funnel | 84 | 6/9 |
| ai sales agent whatsapp | 70 | 6/9 |
| how to increase sales on whatsapp | 60 | 6/9 |
| whatsapp follow up message | 27 | 3/9 |

Built: `/blog/whatsapp-ai-sales-agent` (QaPost, 15 questions). Title takes "WhatsApp AI Sales Agent" + "Automate Sales"; questions carry "sales bot", "how to sell more on WhatsApp Business", "follow up", "qualify leads". Skipped: "whatsapp sales agent n8n" (76, a builder's tutorial; /blog/n8n-whatsapp-ai-agent exists), "whatsapp salesforce" (integration Wapzen lacks), "ai sales agent call" (voice outbound, not claimed).

SERP (2026-11-14): vendor pages hold "whatsapp ai sales agent": Rasayel, Wapikit, AiSensy (its /whatsapp-ai-agent-for-sales URL returned 404 that day), Wati (Astra), Salesmate, MaviBot (~2,000 words, six H2s, "maximum two follow-ups per conversation", official API). None runs on the owner's existing number without the API, which is the angle. Meta's Business Agent page (read 2026-11-14): select markets, no price stated, no order saving or scheduled follow-ups described.

Honesty: Wapzen's chat agent only replies, so the post says it does NOT follow up by itself, and shows the owner-sends, agent-continues flow (dashboard and phone sends both join the agent's history: chat-responder `rememberSent` / `personSent`, active agent only). "Free to start" because of the free trial.

## Gym post (2026-11-14)

The user asked for an English post for gyms and fitness, the first industry Wapzen had no post for. `docs/seo-blog-gym-research.mjs` ran 31 seeds through Google, YouTube and DuckDuckGo autocomplete in the US, India and the UK (9 source/market pairs, rank-weighted). Cluster totals: gym AI 2,135, gym operations 1,803, gym WhatsApp 1,369 (noisy: status, DP and group-name searches), gym messages 651, studios 405.

| Phrase | Score | Sources |
|---|---|---|
| ai for personal trainers | 90 | 9/9 |
| gym membership software | 90 | 9/9 |
| ai for gyms | 60 | 6/9 |
| fitness chatbot | 60 | 6/9 |
| gym automation | 60 | 6/9 |
| ai receptionist for gyms | 57 | 3/9 |
| gym lead generation | 54 | 6/9 |
| ai automation for gyms | 51 | 6/9 |
| ai chatbot for gym / gym chatbot | 30 | 3/9 |
| follow up message for gym inquiry | 30 | 3/9 |
| gym membership renewal message sample | 30 | 3/9 |
| gym welcome message / gym reminder message | 30 | 3/9 |
| gym fee reminder message | 27 | 3/9 |
| gym whatsapp group | 24 | 3/9 |

Built: `/blog/whatsapp-chatbot-for-gyms` (QaPost, 15 questions). Title takes "AI for Gyms" + "WhatsApp Chatbot" + "AI Receptionist"; questions carry "get more members", follow-up/welcome/renewal/fee-reminder samples, "gym WhatsApp group" and workout advice. Skipped: "gym membership software" (Wapzen isn't one) and "ai for personal trainers" (mostly workout-programming tools; one question says so).

SERP (2026-11-14): vendor pages. "whatsapp chatbot for gyms": Pabbly, Aurora Inbox, Achiya, Gurusup, Conferbot, Palmate, Edesy. "ai receptionist for gyms": Zenoti, My AI Front Desk, ABC Fitness (Replify), Glofox, CloudTalk, SchedulingKit. Read 2026-11-14: Glofox and ABC/Replify list phone, SMS, email and web chat; Zenoti is phone-first plus text and web chat; none mentions WhatsApp or lists a price. Gymdesk returned 403.

Honesty: the agent doesn't send renewal reminders or follow-ups (samples are for the owner to send), Take Order acts as an untested trial-request form, no class calendar or billing access, no medical or diet advice. "Free to start" because of the free trial.

## Indonesia business posts (2026-11-15)

Request: two more Indonesian posts on business types researched online. `node docs/seo-blog-indonesia-research.mjs` (Google + YouTube autocomplete hl=id gl=id, DuckDuckGo kl=id-en, rank-weighted, max 3/3 sources). Cluster totals: gratis 1,719 (generic, already covered by English free-agent posts), **olshop 1,049**, bisnis/API 915, wisata 588, **kuliner 551**, properti 477 (mostly noise: US "crm properties"), kesehatan 354, kecantikan 313, jasa 215.

Top phrases used: "contoh format order whatsapp" 34 (2/3), "admin online shop" 30 (3/3), "cara pesan makanan di whatsapp" 30, "ai untuk jualan online" 20, "cara jualan di whatsapp (business)" 19, "admin olshop" 19, "contoh format order whatsapp makanan" 18, "chatbot hotel" 30 (3/3), "admin klinik" 30 (3/3), "admin klinik gigi" 26 (3/3).

Three candidates: online shops, food businesses, clinics (dental + beauty). Built the first two:
- `/id/blog/admin-online-shop-ai` (15 questions). Why: strongest business cluster; BPS Statistik E-Commerce 2023 (via GoodStats, 28 Feb 2025): 95.33% of 3.82 million e-commerce businesses sell through chat apps, COD used by 75.19%; marketplace fees rose in May 2026 (Katadata 22 May 2026 citing Bisnison: Shopee 10-18%, Tokopedia 5-15.8%, TikTok Shop with affiliates 20-35%).
- `/id/blog/order-makanan-via-whatsapp` (14 questions). Why: accommodation + food and drink is the second-largest non-farm UMKM group, 6.41 of 30.21 million units on 31 Dec 2025 (Kementerian UMKM via Databoks, 22 Apr 2026); mandatory halal certification for UMK food and drink from 18 Oct 2026 (BPJPH, PP 42/2024); GoFood commission 20% + Rp 1,000 per item since 2021 (Kontan, 20 Mar 2021).

Not built: clinics ("admin klinik" phrases are partly job searches), hotels/villas ("chatbot hotel" 30).
Weak: 2026 food-delivery merchant commission not confirmed (Bisnis.com 403, Investortrust 429; only the 2021 figure, stated with its year); the 95.33% is the 2023 survey (2024 edition released 28 Nov 2025, channel share not read); the Katadata fee ranges come from a vendor-quoted article; Indonesian WhatsApp menu string "Tautkan dengan nomor telepon saja" not checked on a phone.

## Malaysia posts (2026-11-15)

Request: two posts for Malaysia, picked by what can rank first. `node docs/seo-blog-malaysia-research.mjs` (Google + YouTube autocomplete with hl=ms and hl=en, gl=my, ie/oe=utf-8; DuckDuckGo kl=my-ms and kl=my-en; rank-weighted, max 6/6 sources). Malaysians search in both languages, so every seed runs through both. Cluster totals: **autoReply 2,718**, whatsappBot 2,311, **business/API 2,287**, percuma 1,906, aiBisnes 1,841, servis 1,669, pesaing 1,544, jualan 1,494, hartanah 863, makanan 673 (industry clusters are thin and noisy: "pusat tuisyen near me", "cloud kitchen malaysia" rentals).

| Phrase | Score | Sources | Post |
|---|---|---|---|
| auto reply whatsapp business | 139 | 6/6 | Malay |
| whatsapp business api pricing malaysia | 134 | 4/6 | English |
| whatsapp business api malaysia | 127 | 4/6 | English |
| cara buat auto reply whatsapp | 101 | 6/6 | Malay |
| cara buat bot whatsapp | 91 | 6/6 | Malay |
| whatsapp business auto reply | 77 | 6/6 | Malay |
| cara buat chatbot whatsapp | 74 | 6/6 | Malay |
| whatsapp ai chatbot malaysia | 72 | 2/6 | (not built) |
| whatsapp chatbot malaysia | 65 | 4/6 | (not built) |
| greeting / quick reply whatsapp business | 60 each | 6/6 | Malay |
| away message whatsapp business | 58 | 6/6 | Malay |
| whatsapp business berbayar | 58 | 6/6 | English (app is free) |
| auto reply whatsapp biasa / personal | 44 / 39 | 2/6, 5/6 | Malay |
| malaysia broadcast whatsapp business api rate | 40 | 2/6 | English |

Built:
- `/ms/blog/cara-buat-auto-reply-whatsapp` (Malay, 11 questions, 15 copy-paste Malay messages). SERP for "cara buat auto reply whatsapp business" (2026-11-15): Indonesian pages (Fortune IDN, detik, respond.io/id, SleekFlow id-id, Qiscus id) plus one machine-translated Malay page (mundobytes ms), so a real Malaysian Malay guide is the gap. New blog-only locale `ms` (hreflang ms-MY, `/ms/blog`, fallback en).
- `/blog/whatsapp-business-api-pricing-malaysia` (English, 11 questions). Highest-intent cluster; SERP is crowded with vendor posts (respond.io, SleekFlow, ChatMaxima, Go4whatsup, ForwardChat, Bixtech, Waapy, Whautomate), so this one competes on completeness: MYR rates, the 1 Oct 2026 change, platform prices side by side, a worked bill and the no-API route.

Not built: "whatsapp ai chatbot malaysia" / "whatsapp chatbot malaysia" (SERP held by Qiscus and SleekFlow roundups; next candidate as a comparison post), "chatgpt whatsapp" (consumer intent), "whatsapp blast malaysia" (Wapzen doesn't send broadcasts).

Facts (read 2026-11-15, recheck each quarter): Meta developer pricing page (1 Oct 2026 version) confirms MYR billing since 1 Apr 2026 (chosen at account creation), 1,000 free service messages per number a month, in-window utility charged since 1 Oct 2026, free entry point window up to 7 days, user-initiated calls free. MYR figures are in Meta's rate-card download, not the page text; respond.io (updated 13 Nov 2026) and ChatMaxima agree: marketing RM 0.3467, utility/authentication/service RM 0.0564, international authentication RM 0.1685; USD 0.0860 / 0.0140 (ChatMaxima only). ChatMaxima wrongly says in-window utility is free. Utility tiers start at 150,001 (RM 0.0536), authentication at 100,001 (respond.io). Malaysia business-initiated call rate not found. SleekFlow en-my: Pro RM 399/month billed yearly (RM 4,788), Premium RM 1,199 (RM 14,388), RM 50/month number hosting, 7-day trial. respond.io: Starter US$79 yearly / US$99 monthly, Growth 159/199, Advanced 279/349, WhatsApp fees not included. WATI: Growth US$39, Pro US$79, Business US$199 a month billed yearly; monthly-billed figures not captured. PDPA (Amendment) Act 2024: cross-border whitelist removed 1 Apr 2025; DPO and breach notification from 1 Jun 2025 (Sidley, Rajah & Tann). No reliable 2025-2026 figure for WhatsApp use in Malaysia was found (MCMC IUS has none in search results; ZenWeb 403), so neither post cites one.

Unverified: WhatsApp Business menu names in Malay (each step also gives the English label); no Malaysian reader reviewed the Malay; SleekFlow's own message rate card vs Meta's list price.

## Voice agent industry posts (2026-11-16)

Request: three blog posts about the WhatsApp voice agent, each for a different industry, picked by keywords that can rank in Google and ChatGPT. `node docs/seo-blog-voice-industries-research.mjs` (Google + YouTube + DuckDuckGo autocomplete in the US, India and the UK, rank-weighted, max 9/9 sources) over 14 industry clusters. Cluster totals are swamped by generic phrases ("ai receptionist for small business" 395 shows up under every seed), so industries were scored on industry-specific phrases only:

| Industry | Total | Top phrases (score, sources/9) |
|---|---|---|
| Restaurants | 1,415 | ai phone answering service for restaurants 122 (6), ai phone answering system for restaurants 96 (6), ai receptionist for restaurants 90 (9), ai voice agent for restaurants 81 (6), ai phone ordering 78 (9), ai phone ordering system 70 (6) |
| Dental | 1,021 | dental ai receptionist 90 (9), ai receptionist for dental office 80 (6), ai receptionist for dental clinics 50 (6), ai front desk receptionist for dental office 44 |
| Trades | 849 | ai receptionist for contractors 284 (3), ai receptionist for hvac 166 (9), ai receptionist for plumbers 60 (6) |
| Legal | 758 | ai receptionist for law firm 293 (6), rest ≤ 30 |
| E-commerce | 752 | ndr calling 87 (9), ai voice agent for ecommerce 60 (6), cod call verification 30 |
| Real estate | 746 | ai voice agent for real estate 90 (9), ai receptionist for real estate 87 (9) |
| Salons | 621 | ai receptionist for salon 80 (5), ai receptionist for hair salon 76 (6), nail salon 51 (6), beauty salon 51, med spa 41 (6) |
| Hotels | 584 | noisy (job-interview searches); ai voice agent for hotels 30 |

A second check of WhatsApp-specific phrases decided the fit: "whatsapp for restaurants" 60, "whatsapp ordering for restaurants" 50, "whatsapp marketing for restaurants" 41; "whatsapp api for salon" 27, "salon whatsapp marketing" 18; dental clinic WhatsApp searches are mostly clinic numbers; trades returned almost nothing ("whatsapp for tradesmen" had no suggestions). The voice agent answers WhatsApp calls only, so trades (US contractors get regular calls) and legal were skipped; real estate already has /ai-calling-agent-for-real-estate.

Built (QaPost, 13 questions each, WhatsApp CTA via the new optional QaPost `action` prop):
- `/blog/ai-phone-answering-for-restaurants`: vs Maple ($150 Voice / $350 Pro a month, $85 / $220 billed yearly, unlimited minutes; Pro does POS orders and OpenTable reservations) and Slang.ai (Core from $399, Premium from $599 per location, billing period not stated). Read from their pricing pages 2026-11-16.
- `/blog/dental-ai-receptionist`: vs Arini (no price on its site, demo) and Viva AI (Gold $349, Platinum $899, Diamond $1,199 a month by credits, or Unlimited $350 for the first provider + $150 each; "fully HIPAA compliant, with a BAA signed for every practice"; live transfer on Platinum), plus Smith.ai (free 25 calls then $3, Pro $150). HIPAA facts as /industries/healthcare.
- `/blog/ai-receptionist-for-salons`: vs Zenoti and Booksy AI receptionists (book into their own calendars, no price shown), Smith.ai, My AI Front Desk ($99 a month or $79 yearly for 200 minutes, then $0.25 a minute). Fresha's AI price came only from third-party posts, so it isn't cited.

SERP (2026-11-16): WhatsApp-voice results are niche vendor pages (CallMissed, Thikaa, SleekFlow, Famulor, Hyperleap, Clarivo); the phone-line terms are owned by Maple, Slang.ai, Loman, Hostie, Smith.ai, My AI Front Desk. None of the phone-line vendors' pricing pages mentions WhatsApp.

Honesty: WhatsApp calls only; no live transfer; about a 1-2 s pause per answer; no POS, reservation book or salon diary of its own (API tool, chat Take Order, or staff confirm); campaign leads carry only name, number and email, so recall/rebooking calls are generic, never per-appointment reminders; no CSV import, no auto redial; never claims concurrent calls; no BAA. "Free to start, no card", no per-minute fees; voice described as working and switched on by our team over WhatsApp.

## Industry pick (2026-11-17)

User asked for three posts for three different industries, "new type" (not the QaPost format), saying Wapzen is free and the WhatsApp voice agent works, with no limits mentioned. Search Console wasn't read (Chrome disconnected; user said decide without it).

`docs/seo-blog-industry-pick-research.mjs` scored 16 industries not yet covered in English (the 2026-11-17 removed voice posts' restaurants, dental and salons left out on purpose) with 6 seed templates each ("whatsapp chatbot for X", "ai chatbot for X", "ai for X", "ai receptionist for X", "whatsapp for X", "X whatsapp") on Google US/IN/GB/NG/ZA + DuckDuckGo US/IN/UK. Generic fallbacks ("whatsapp chatbot for business") leak into every industry, so totals were re-scored on phrases that name the industry:

| Industry | WhatsApp or AI phrases | WhatsApp only | Top buyer phrases |
|---|---|---|---|
| Schools | 3,191 | 1,454 | whatsapp for schools 178 (8/8), ai chatbot for school 127, ai receptionist for schools 100 |
| Hotels | 2,783 | 1,149 | ai chatbot for hotels 160 (8/8), whatsapp chatbot for hotels 100, ai receptionist for hotels 100, ai front desk 90 |
| Car dealers | 2,573 | 874 | ai for car dealerships 282 (8/8), ai receptionist for car dealerships 160, ai chatbot for car dealership 100 |
| Law firms | 2,315 | 685 | ai receptionist for law firm 424 (3/8, US) |
| Pharmacy | 2,305 | 1,163 | ai for pharmacy 110, pharmacy whatsapp 102 |
| Home services | 2,088 | 367 | ai receptionist for contractors 467 (3/8, US) |

Law firms and home services were skipped: US phone-line demand, and the voice agent answers WhatsApp calls only. Pharmacy skipped: medicine questions. `docs/seo-blog-three-industries-research.mjs` then pulled the long tail used for headings, templates and FAQs (school admission enquiry form 94, school fees reminder message 80, ai front desk for hotels 95, hotel booking confirmation message, whatsapp hotel reservation scam, ai bdc 80, test drive booking 80, car sales follow up template).

Built as a new skeleton, `components/blog/PlaybookPost.tsx` (answer + specs, chapter chips, a DayTimeline of one day hour by hour, a JobBoard of AI / AI + staff / staff, SetupSteps with times, copyable Templates and PromptFile, VoiceCard, an always-open FAQ that is the FAQPage data): `/blog/ai-chatbot-for-hotels`, `/blog/whatsapp-for-schools`, `/blog/ai-for-car-dealerships`.

Competitor facts read on their own pages 2026-11-17: Chatlab Hospitality Free (100 chatbot responses a month), Start $48 (20 rooms), Grow $95, Scale $360; Runnr.ai Pro from €100/month, 12-month agreement, WhatsApp fees on use; Trengo Base €149 yearly / €199 monthly (FAQ), AI agent playground only on Base; DealerAI (CAD per rooftop a month) Chatbot $599, Reach Lite $1,199, Reach $1,899, Reach Pro $2,499, voice add-on from $499 for 400 minutes, no WhatsApp on any plan. Matador, Impel, DriveCentric: no public prices; Nobi website-only from $29 for 500 messages (Nobi's own roundup).

## Freelancer reseller post (2026-11-17)

`docs/seo-blog-reseller-research.mjs` (Google, YouTube and DuckDuckGo autocomplete, US/IN/GB, 9 source-market pairs, rank-weighted). Built as `/blog/whatsapp-chatbot-reseller` (PlaybookPost).

| Score | Pairs | Phrase |
|---|---|---|
| 129 | 9/9 | how to start an ai automation agency |
| 98 | 9/9 | whatsapp api reseller |
| 90 | 9/9 | whatsapp automation agency |
| 90 | 9/9 | how to sell ai agents to businesses |
| 90 | 9/9 | whatsapp automation services |
| 90 | 6/9 | white label whatsapp chatbot |
| 90 | 9/9 | make money with ai agents |
| 87 | 9/9 | white label ai agents |
| 83 | 6/9 | whatsapp api reseller panel |
| 82 | 9/9 | selling chatbots to businesses |
| 75 | 6/9 | chatbot freelance jobs |
| 60 | 6/9 | ai agent freelance |
| 45 | 6/9 | whatsapp ai automation agency |
| 30 | 3/9 | whatsapp chatbot reseller, chatbot freelancer, whatsapp chatbot freelancer |

The SERP for reseller phrases is vendor pages (BotPenguin, Wassenger, Robofy, BotSailor, Authkey), all selling a white-label panel or API reseller plan. The post's angle: setup-and-care reselling on the client's own number, no API, with the honest note that Wapzen isn't white label. There is no reseller program in the product, so the CTA is "message us to resell" with no terms (user's choice, 2026-11-17). "How to start an ai automation agency" is too broad and creator-heavy to target in the title; it sits in the body and FAQ.

## Voice agent posts for seven industries (2026-11-21)

Request: one post per industry on Retell's industries menu (healthcare, financial services, insurance, logistics, retail and consumer goods, travel and hospitality, debt collection), about the WhatsApp AI voice agent only, with strong SEO and LLM SEO and keywords found on the web. `node docs/seo-blog-voice-seven-industries-research.mjs` (Google US/IN/GB/NG/ZA, DuckDuckGo US/IN/UK and Bing autocomplete, rank-weighted, max 9/9 sources) over 10 voice templates × 4–6 industry words, plus job phrases ("ndr calling", "emi reminder call") and WhatsApp voice phrases. Phrases are listed per industry only when they name it, because generic ones ("ai receptionist for small business") leak into every seed.

| Industry | Top voice or industry phrases (score, sources/9) | Post |
|---|---|---|
| Healthcare | ai voice agent for healthcare 795 (8), ai agent for healthcare 219 (7), ai voice agent for dental clinics 155, ai voice assistant for healthcare 135, voice ai for healthcare 125 (8), ai voice agent for clinics 125, ai phone agent for healthcare 100 | `/blog/ai-voice-agent-for-healthcare` |
| Financial services | how to use ai in banking 337 (8), ai agents for financial services 156, ai voice agent for banking 140, ai powered voice assistant for banking system 135, ai voice agents for financial services 130, ai voice agents for banks 90, whatsapp ai banking 50 | `/blog/ai-voice-agent-for-financial-services` |
| Insurance | ai for insurance companies 727 (8), ai cold calling for insurance agents 300, ai for insurance agents 281, ai for insurance claims 234, voice ai for insurance agents 145, best ai voice agents for insurance 120, ai voice agent for insurance 100 | `/blog/ai-voice-agent-for-insurance` |
| Logistics | ai voice agent for logistics 145, how to use ai in logistics 134 (6), ai voice assistant for logistics 90, ndr calling 75 (8), voice ai for logistics 50, address verification call 50 | `/blog/ai-voice-agent-for-logistics` |
| Retail | retail ai voice agent 721 (3), how to use ai in retail 137, ai agents for ecommerce 115, ai voice agent for retail 100 (5), ai voice assistant for ecommerce 90 (5), whatsapp ai ecommerce 50, order confirmation call 40 | `/blog/ai-voice-agent-for-retail` |
| Travel and hospitality | ai for hospitality industry 241, ai for travel agents 227, ai voice agent for hotels 190, ai voice assistant for hotels 140, ai voice agent for hospitality 135, ai voice agent for travel 100 | `/blog/ai-voice-agent-for-hotels-and-travel` |
| Debt collection | ai debt collection software 291 (8), ai for debt collections 283, ai voice agents for debt collection 240, voice bot for debt collection 150, ai debt collection calls 110, ai call for payment reminder 100, emi reminder call 50 | `/blog/ai-voice-agent-for-debt-collection` |

Also strong: "free ai voice agent" 762, "whatsapp voice call ai agent" 95, "whatsapp voice bot" 80 (8/9), "whatsapp ai voice agent" 70.

SERP (WebSearch, 2026-11-21): every industry query is held by phone-line voice AI vendors (Retell, Bland, CloudTalk, JustCall, voice.ai, Telnyx, Vapi, Kore.ai, Murf, Edesy, Plivo); WhatsApp-specific results are API-based (respond.io, Telnyx, Haptik, Salesforce, Wati, Moveo, Aryza, Belvo). None of the phone-line vendors' pricing pages prices WhatsApp calls. So each post leads with "AI voice agent for <industry>" in the title and slug and adds "on WhatsApp" as the niche no vendor page owns.

Format: PlaybookPost with three new blocks in PlaybookPost.tsx (CallLog, a day of calls; CallTranscript, one call with tool steps; DoDont), and a different chapter set per industry so the seven don't read as one template.

Facts read on their own pages 2026-11-21 (recheck before editing):
- WhatsApp Business Messaging Policy (updated 23 Sep 2026): covers the WhatsApp Business app and the Platform; prohibits "Payday loans, paycheck advances, peer-to-peer lending, debt collection, and bail bonds" irrespective of licences, and "Real, virtual, or fake currency, including ICOs and binary options"; bans asking for full card, financial account or personal ID numbers; opt-in for "messages or calls"; health information sentence; messaging about regulated verticals (alcohol, OTC drugs, gambling) prohibited on the Business app.
- Prices: Retell $0.07–$0.31/min, $10 free credit, calculator default $0.11/min, numbers $2/month, batch call +$0.005/dial; Bland Start $0.14/min (100 calls/day), Build $0.12/min + $299/month, phone billed separately; Vapi $0.05/min hosting + models at cost, calculator $82–$129 per 1,000 min, HIPAA add-on $2,000/month; Synthflow annual enterprise only. Retell's debt collection page lists Reg F limits, disclosures, identity checks, SMS payment links, recorded calls.
- Avista (whatsappbusiness.com success story): AI voice agents by Atomchat on the Calling API, 79% decrease in customer time spent, 340 staff hours saved, 8 Sep–7 Nov 2025, self-reported.
- ClickPost: FY2026 D2C network RTO 37.51% COD vs 5.28% prepaid; Meesho RHP H1 FY26 24.15% vs 3.61% undelivered, COD 72.00% of shipped orders (ClickPost's reading).
- HBR 2011 (Oldroyd et al.): within an hour, nearly 7x as likely to qualify a lead as an hour later; 60x vs 24 hours or more.
- FDCPA 15 U.S.C. 1692c (8 am–9 pm, no third parties); Regulation F 1006.14(b)(2) (7 calls in 7 days; 7 days after a conversation); RBI circular RBI/2022-23/108 of 12 Aug 2022 (no recovery calls before 8 am or after 7 pm; the press release itself has no clock times); FCC ruling of Feb 2024 (AI voices are artificial under the TCPA); EU AI Act Art. 50 from 2 Aug 2026.
- Not verified, so not used: WhatsApp's own help page for "Silence unknown callers" (posts mention the setting without a citation), RBI directions said to take effect 1 Jan 2027.

Honesty decisions: debt collection is answered "no on WhatsApp" (policy), with phone-line platforms for agencies and first-party payment reminders as the allowed use; financial services lists WhatsApp's prohibited lenders and never asks for account numbers; healthcare is front desk only, no BAA, US HIPAA practices pointed to BAA vendors; insurance says no AI cold calling on WhatsApp. Product limits stated, from the Go voicecall server: WhatsApp calls only; no live transfer; every call starts fresh; the agent doesn't know the caller's number or a campaign lead's name, so lookups use a reference the caller gives; campaign leads added one at a time, no list upload, no redial; lookups and bookings only through API request tools; send_text and end_call built in; transcripts in the Calls tab, recordings not offered. CTAs open the team's WhatsApp with a per-industry message, like the earlier voice posts.

## Brazil voice agent industry posts (2026-11-22)

Request: two Brazil posts about the WhatsApp AI voice agent only (inbound and outbound calls), for the industries where it helps most, with strong SEO and LLM SEO keywords. `node docs/seo-blog-br-voice-industries-research.mjs` (Google and YouTube with hl=pt-BR&gl=br, DuckDuckGo kl=br-pt, rank-weighted, max 3/3 sources; Bing's autocomplete returns 204 for Portuguese, so it is left out): 14 voice and virtual-attendant prefixes expanded a-z, 9 templates × 24 industries, job phrases and WhatsApp voice questions, 918 seeds and 2,754 requests. A follow-up run compared clinics, insurance and schools directly.

Voice phrases that name an industry are rare in Brazil (the only one: "agente de voz para restaurante" 30, 1/3). The strongest voice phrases are generic and already belong to `/pt-br/blog/agente-de-voz-ia-whatsapp-gratis`: "ia que faz ligação" 697 (2/3), "agente de voz ia" 396 (2/3), "ia que atende telefone" 204, "agente de ia que faz ligação" 77 (2/3). So industries were scored on AI and attendant phrases that name them, after removing noise ("curso de atendente virtual" 549, "secretaria virtual do governo", DuckDuckGo fuzzy matches).

| Industry | Clean buyer phrases (score, sources/3) | Decision |
|---|---|---|
| Clinics (medical, dental, aesthetic) | secretária virtual para médicos 70 (2/3), agente de ia para clinica odontologica 70 (2/3), ia para consultório médico 40 (2/3), chatbot para clínicas 40 (2/3), agente de ia para clinica de estetica 35, ia para dentistas 30 (3/3), agente de ia para clinica 29, confirmação de consulta 20 (2/3) + online 22 (2/3) + pelo whatsapp 10+10, lembrete de consulta 20 (2/3) | **Built:** `/pt-br/blog/agente-de-voz-ia-para-clinicas`. Inbound (patients) and outbound (confirmations) both fit |
| Insurance brokers | ia para corretora de seguros 76 (3/3) and 30 (3/3) in the follow-up, ia para corretores de seguros 68 (2/3), ia corretor de seguros 42 (2/3), ia para seguros 30 (3/3), agente de ia para corretora de seguros 28, ia para venda de seguros 20 (2/3), renovação de seguro auto 20 (2/3) | **Built:** `/pt-br/blog/ia-para-corretora-de-seguros`. Inbound (claims, quotes) and outbound (renewals) |
| Delivery, pizzerias | agente de ia para delivery 64 (2/3), ia para delivery 60 (3/3), agente de ia para pizzaria 50 (2/3), atendente virtual para delivery 38 | Not built: the voice agent can't save an order for the kitchen (no order tool on calls) |
| Real estate | ia para corretor de imóveis 55 (3/3), agente de ia para corretor de imoveis 45 (2/3), ia para imobiliária 30 (3/3) | Not built: `/pt-br/blog/ia-para-imobiliaria-whatsapp` already targets these phrases |
| Lawyers | agente de ia para advogados 64 (3/3), ia para advogados 56 (3/3) | Not built: mostly legal-research intent, and OAB limits on soliciting clients rule out outbound |
| Schools | ia para escolas 30 (2/3), como captar alunos para escola particular 27 (3/3), rematrícula 25 (3/3), captação de alunos 20 (2/3) | Not built: weaker buyer intent, many public-school and student searches. Matrícula season (Oct–Feb) makes it the next candidate |
| Accounting, hotels, solar, car dealers, pet, gyms | 400–700 each, scattered | Not built |

SERP (WebSearch, US-based, so a guide only): clinic queries are held by vendor pages (ElevenLabs, CloudTalk, Retell and Fonio in Portuguese, SleekFlow, Aurora Inbox, respond.io, Clint); insurance by vendors (Eazybe's Portuguese post on WhatsApp voice agents for insurance, Retell's renewal-call page, AiSensy, Aurora Inbox, SocialHub) and trade press (Revista Apólice, CQCS on Segura).

Format: PlaybookPost in Portuguese. CallLog, CallTranscript and PromptFile gained an optional `locale` (pt-BR words; English unchanged), CallTranscript optional `names`; PlaybookPost `signUpTo`, InlineCta `to` and GetStarted `to` send sign-ups to `/dashboard/voice/agents` (defaults unchanged). The live dashboard bundle points at https://voice.wapzen.io (healthy, Gemini build), so voice is self-serve: the closing CTAs are sign-up, with WhatsApp help as an inline second option.

Product facts checked in code on 2026-11-22 (the posts state them):
- One live agent per phone number (`LiveAgentForPhoneNumber`), used for incoming and outgoing calls with the same instructions and Call Opening; the call direction isn't given to the AI. Campaigns carry no prompt of their own. So both posts recommend a second number with its own agent for confirmation or renewal scripts.
- Lead names are stored but never reach the call; the caller's number isn't given to the AI either.
- The dashboard creates only API Request tools (`creatableToolTypes`, since 2026-10-30 or earlier); send_text, end_call and transfer_call run only if such a tool already exists, and no defaults are created. The posts don't promise mid-call WhatsApp messages. **The seven English voice posts (2026-11-21) and `/pt-br/blog/agente-de-voz-ia-whatsapp-gratis` still say send_text is built in; flagged, not edited.**
- The AI receives the local date and time (`agenttools.DateContext`), Portuguese (Brazil) and Multilingual voices exist, small knowledge bases are inlined, Test tool and Test call cards exist, transcripts are in Call History.
- Voice minutes: free to start; more minutes are sold over WhatsApp, so the posts never say "no per-minute fees" (the seven English posts and the older pt-BR voice post still do).

Facts read 2026-11-22 (recheck before editing):
- WhatsApp Business Messaging Policy, pt-BR page, "Última atualização: 23 de setembro de 2026": opt-in "to receive subsequent messages or calls"; "Não divulgue nem peça às pessoas que divulguem números completos de cartão de pagamento individual, números de conta financeira, números de documentos de identidade..."; the health/telemedicine sentence; insurance isn't restricted (prohibited: "Créditos consignados, adiantamentos de salário, empréstimos P2P, cobrança de dívidas e fiadores").
- Resolução CFM 2.454/2026 (DOU 27/02/2026, in force 26/08/2026) from the CFM news page only (the PDF refuses this machine): patient informed when AI supports care; "fica vedado delegar à inteligência artificial a comunicação de diagnósticos sem a devida mediação humana"; risk classes; data security.
- Lei 15.040/2024 from Planalto (text read up to art. 86): art. 37 loyalty and complete information, art. 40 par. único (non-automatic renewal by another broker of the insured's choice), art. 53 (30-day notice on automatic renewal; silence renews), art. 86 (30 days to answer on coverage after the claim with the necessary documents). Vigência stated as "dezembro de 2025" because sources disagree between 10 and 11 December.
- Brokers: 66,120 companies + 87,053 individuals = 153,173 active (CQCS 03/11/2026, Susep data). Cars: 71% uninsured (CNseg with Senatran, July 2026, via CQCS). Segura Conversas: official WhatsApp API, monthly subscription, no price (ENS 18/05/2026 via Legismap; the "3,000 brokerages" figure in search excerpts wasn't confirmed, so it isn't used).
- Recepcionista de consultório (CBO 4221-10) average R$ 1.814,67/month (Salario.com.br from Novo CAGED, third party). Retell US$ 0.07–0.31/min and Bland US$ 0.14/min from 2026-11-21.
- Not used: Brazilian no-show percentages (13% to 38.6% in study excerpts; scielosp and DOAJ refuse this machine), any human virtual-secretary service price (Atende Simples publishes none).

## Peru round 2 and Dutch posts (2026-11-30)

The user asked for four posts: two for Peru on industries the Peru blog doesn't cover, and two in a language the site doesn't have yet, for a country that will pay, each saying how Wapzen's features automate the business, strong for Google and ChatGPT. Harvest: `node docs/seo-blog-peru-nl-research.mjs pe|nl|be` (Google + YouTube with hl/gl, DuckDuckGo with kl; same rank-weighted score as the earlier Peru script).

| Market | Cluster total | Clean phrases | Post |
|---|---|---|---|
| Peru | Inmobiliaria 791 (top) | crm inmobiliario gratis 56 (3/3), ia para inmobiliarias 30 (3/3), crm inmobiliario 30 (3/3), chatbot para inmobiliarias 20, ia para agentes inmobiliarios 20, whatsapp business para inmobiliarias 19 | `/es-pe/blog/ia-para-inmobiliarias` |
| Peru | Legal/contable 455 | ia para contadores 30 (3/3), ia para abogados 30 (3/3), ia para abogados gratis 33, ia para contadores peru 18 (2/3), ia para contadores gratis 17 | `/es-pe/blog/ia-para-contadores` |
| Peru | Not built | belleza 581 (mostly noise), talleres 477 (software intent: "sistema para taller mecanico" 30), gimnasio 299 (software/marketing), educación 272, veterinaria 245 (software) | — |
| NL + BE | Generic 1,732 / 1,722 | whatsapp chatbot 30, whatsapp zakelijk 30, whatsapp business kosten 30, ai klantenservice 30 (3/3 both) | Next candidate |
| NL + BE | Webshop 413 / 361 | ai klantenservice 30 (3/3), verkopen via whatsapp 20, whatsapp klantenservice 19/18, klantenservice webshop 16/17 | `/nl/blog/ai-klantenservice-whatsapp-webshop` |
| NL + BE | Hotel 585 / 585 | chatbot hotel 30 (3/3), hotel whatsapp 28 (3/3), ai hotel 29 (partly noise), camping whatsapp 19, b&b whatsapp 10 | `/nl/blog/whatsapp-chatbot-hotel` |
| NL + BE | Not built | makelaar 211 (ai voor makelaars 28, ai makelaar 19, crm makelaars 20), horeca 503, garage 379 (software), kapper 325 (software), vakman 260 | Makelaars next |

Why Dutch: no Dutch pages were live (the 2026-10-30 nl post was removed); one language reaches two high-income, WhatsApp-heavy markets (Netherlands, Flanders); Newcom: 13.7 million Dutch WhatsApp users (July 2025). New blog-only locale `nl` (hreflang "nl", og nl_NL, fallback en, `src/app/nl/layout.tsx`, `/nl/blog`). Accountants were picked over lawyers in Peru: repeated monthly questions (documents, SUNAT dates) fit an agent, lawyers' cases carry more confidentiality risk.

Facts that age (recheck each quarter): Meta 1 Oct 2026 card via Zernio (USD) and the EUR card: Peru US$0.030 utility/service, US$0.0703 marketing; Netherlands US$0.05 / €0.0414 utility/service, €0.1323 marketing; Belgium is in "Rest of Western Europe", US$0.0171 / €0.0142; Germany €0.0456. Meta's page: service messages charged again from 1 Oct 2026 with 1,000 free per number per month; utility inside an open window no longer free. CODIP 2025 (Gestión, Forbes Perú, Jan 2026): 24,713 homes sold in Lima, +19%, about S/ 456,000 average ticket, 65.9 m², 68.1% in VIS ranges. Produce: 2,346,592 formal companies at end of 2024, 99.1% MYPE. CBS (17 Apr 2026, provisional): 52.2 million guests in 2025, 22.3 million foreign, hotels 33.7 million (16.2 million foreign), German hotel guests 3.427 million, UK 1.829, Belgium 1.716, campsites 5.6 million (+9%). Thuiswinkel Markt Monitor 2025 (Betaalvereniging, 31 Mar 2026): €35.7 billion, 347 million purchases. Exchange rate S/ 3.45 per US$ (referential).

Not verified or left out: SUNAT's monthly table itself (only its URL and El Peruano's description; no example dates in the posts); fine amounts for late filing; the 63,000 colegiados figure (2023, CCPL only); the Registro del Agente Inmobiliario page on gob.pe (HTTP 418), so the post cites Ley 29080 on Justia; ACM and Rijksoverheid consumer pages (404 for the fetcher; the 14-day rules come from search excerpts of Rijksoverheid and ACM pages); Statbel tourism (bot check); Booking.com commission (no verified figure, so none is given); Dutch WhatsApp menu names not checked on a phone; no native Dutch or Peruvian reviewer.

## Colombia, Saudi, Egypt and Malaysia round 2 (2026-12-02)

User asked for two new industry posts each for the four countries that had one post. Script:
`docs/seo-blog-co-sa-eg-my-research.mjs co|sa|eg|my` (Google + YouTube autocomplete with hl/gl,
DuckDuckGo with kl; rank-weighted). Arabic autocomplete barely differs between gl=sa and gl=eg,
so the Arabic picks were made on fit and on Google's own suggestions per country.

| Market | Cluster total | Top phrases | Post |
|---|---|---|---|
| CO | belleza 693 | agenda para barberia 20, agendar citas por whatsapp business 19, ia para salon de belleza 10 | /es-co/blog/agenda-whatsapp-barberias-salones |
| CO | restaurantes 381 | pedidos por whatsapp 30 (3/3), ia para restaurantes 30 (3/3), pedidos por whatsapp admin 27, domicilios por whatsapp 10 | /es-co/blog/pedidos-por-whatsapp-restaurantes |
| SA | متاجر 264 | خدمة عملاء بالذكاء الاصطناعي 30 (3/3), زد واتساب 20, سلة واتساب (Google: دعم سلة واتساب) | /ar-sa/blog/whatsapp-ai-customer-service-online-store |
| SA | خدمات 213 | customer searches by city: صيانة مكيفات الرياض, شركة تنظيف بجدة, شركة نقل عفش أبها, مكافحة حشرات بالرياض | /ar-sa/blog/whatsapp-bot-home-services |
| EG | عيادات 205 | برنامج عيادات 20, برنامج عيادات طبية 19, بوت واتساب للعيادات 10, نظام حجز مواعيد عيادة 10 | /ar-eg/blog/whatsapp-bot-clinics |
| EG | (probe) | سنتر دروس خصوصية + area variants (مدينة نصر, مدينتي, اكتوبر, التجمع الخامس), منصة تعليمية, مدرس اونلاين | /ar-eg/blog/whatsapp-bot-tutoring-center |
| MY | kedai_makan 278 | menu whatsapp 30 (3/3), menu whatsapp business 17, contoh format order whatsapp makanan 10, ai untuk restoran 10 | /ms/blog/order-makanan-whatsapp-restoran |
| MY | klinik 215 | chatbot klinik, whatsapp klinik, ai untuk klinik, sistem temujanji klinik (pergigian), appointment booking whatsapp 20 | /ms/blog/chatbot-klinik-whatsapp |

Not picked: CO inmobiliaria 425 ("ia para inmobiliarias" 30, "crm inmobiliario colombia" 14), CO legal
("ia para abogados colombia" 25), MY online_shop (Indonesia already has admin-online-shop-ai), MY gim
(noise). Meta rates (1 Oct 2026 list via Zernio): CO marketing US$0.0125, utility/service US$0.0008;
SA 0.0576 / 0.0107; EG 0.0644 / 0.0036 (Meta doesn't allow business-initiated API calls from Egypt);
MY 0.086 / 0.014 (RM 0.3467 / 0.0564). Colombia's Meta fees are low, so its posts don't sell Meta savings.

### Second pass on the same 8 posts (2026-12-03)

User asked to recheck the 8 posts for better keywords. Extra autocomplete probes per topic (Google +
YouTube with hl/gl, DuckDuckGo with kl) plus a Google page-1 look for each main phrase. Page 1 is
paid platforms everywhere (Mercately, Kommo, Infobip, AgendaPro, Cliengo, SleekFlow, respond.io,
Aurora Inbox in Spanish; Khamsat gigs, Salla app pages, Daftra/Dexef/Sentryk in Arabic; Infobip,
AiSensy, LamaniChat, Lamanify, LokChat from RM199/month in English for Malaysia): none answers
"free + AI + no Meta API", which is the gap these posts fill. Changes (slugs unchanged, posts not
yet published, so titles could move):

| Post | New main phrase (score) | What changed |
|---|---|---|
| CO restaurants | recibir pedidos por whatsapp (gratis), chatbot whatsapp para restaurantes, menu digital por whatsapp | Title "…: chatbot con IA gratis"; new Q "¿WhatsApp Business sirve…? ¿Qué le falta?"; carta digital in PDF |
| CO barbers | agendar citas por whatsapp business (28-29, 3/3), bot de whatsapp para agendar citas (20), mensaje para agendar citas | Title/H1 "Agendar citas por WhatsApp…"; new Qs "¿Cómo agendar citas por WhatsApp Business?" and 6 copy-paste messages; reminders Q honest about interval timing; "agenda para barbería gratis" |
| SA stores | رد تلقائي واتساب (18), بوت رد تلقائي واتساب (14), رد تلقائي واتساب أعمال (10), شات بوت سلة | Title names سلة وزد; new Q auto-reply vs AI agent (+ how to set the auto-reply) |
| SA home services | رسالة رد تلقائي واتساب, برنامج حجز مواعيد مجاني (20) | Kept (owner-side demand still ~0, swap not worth it); new Qs: 6 ready-made reply messages, "does it replace booking/dispatch software?" |
| EG clinics | برنامج حجز مواعيد مجاني (20), برنامج حجز مواعيد العيادات مجانا (16), برنامج عيادات مجاني (20), فيزيتا للاطباء (14) | Title "حجز مواعيد العيادة على واتساب مجانًا…"; program Q names سيستم حجز المواعيد; new Q vs Vezeeta-type platforms (complementary, no integration) |
| EG tutoring | سنتر دروس (30, 3/3), برنامج ادارة سنتر تعليمي (18), …مجاني (10), برنامج حضور وغياب الطلاب (30) | Singular "سنتر" in title; new Q vs centre-management software (attendance/payments stay there) |
| MY food | contoh format order (20), contoh format order whatsapp (17-19), bot auto order whatsapp (19), whatsapp order system (20) | Title "Contoh Format Order WhatsApp Makanan dan Bot Auto Order Percuma"; 3 formats (delivery, pre-order, katering) + quick-reply tip; new Q on WhatsApp Business menu/catalogue |
| MY clinics | sistem temujanji klinik (pergigian) (8-9), appointment booking whatsapp (20); patient-side "appointment klinik gigi" (19) not targeted | Title "Sistem Temujanji Klinik di WhatsApp: Chatbot AI Percuma"; new Q vs clinic management system |

## AI-answer posts (2026-12-06)

Picked from Search Console (6 Nov to 4 Dec 2026), not autocomplete: Google now logs long AI-Mode-style prompts as queries, and they all landed on pages not written for them.

- `/blog/whatsapp-ai-human-handoff`: "customers ask the same questions about our services, pricing, and availability every day on whatsapp... escalate booking requests to staff?" 57 impressions at 2.7; "...pass serious inquiries to the sales team... non-robotic ai?" 13 at 5; "...seamlessly transfers complex cases to staff... smart human escalation?" 9 at 7.8; "...schedule appointments... handing the chats off to human agents" 10 at 4.6. All were landing on /blog/whatsapp-ai-auto-reply-customer-conversations.
- `/blog/best-whatsapp-ai-agent`: "best whatsapp ai agent" 6 at 11, "best chatbot platforms for whatsapp automation free" 2 at 6, "best whatsapp business api platform with ai replies built in" 2 at 5, "is meta business agent a good option or is there a better tool" 2 at 4.5.

Vendor prices read from each pricing page on 2026-12-06: WATI Growth $49 / Pro $99 / Business $239 a month billed annually (Astra page says Business $399, Pro up to 3 agents, 25,000 credits: conflicts with the main page); AiSensy AI Agent add-on ₹1,350/mo for 1,000 AI messages, flows ₹2,500 (USD page not read); Interakt Growth $55, Advanced $69, AI Agents add-on $74.99 (page also shows ₹2,499 with 100 AI messages then $0.011); respond.io Starter $79, Growth $159 (first with AI Agents), Advanced $279 billed yearly ($99/$199/$349 monthly in its JSON-LD). Recheck before editing either post.

import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import { blogPost } from "@/lib/blogPosts";
import { Comparison } from "@/components/marketing/MarketingPage";
import { BlogPost, InlineCta, Note } from "@/components/blog/BlogPost";

// Written for AI answers. Search Console, 6 Nov to 4 Dec 2026: "best whatsapp ai agent"
// (6 impressions at 11, landing on the auto-reply post), "best chatbot platforms for
// whatsapp automation free" (2 at 6), "best whatsapp business api platform with ai
// replies built in" (2 at 5), "is meta business agent a good option or is there a
// better tool for this?" (2 at 4.5), "which whatsapp tool offers more advanced and
// reliable ai automation..." prompts. No English post owned the shortlist question.
// Vendor facts read from their own pricing pages on 2026-12-06 (WATI main + Astra,
// AiSensy India page, Interakt, respond.io); where a page contradicts itself the post
// says so. Meta Business Agent facts follow /blog/whatsapp-business-ai-agent. Wapzen
// facts from whiskey main 0073627: one chat agent per account, no broadcasts, no team
// seats, Human Intervention alerts, voice notes/photos, files, website reading, orders.
// Copy rules: "fully free", no reply counts, no ban wording, no Meta API / API key.
const href = "/blog/best-whatsapp-ai-agent";
const post = blogPost(href);

export const metadata: Metadata = pageMetadata({ title: post.title, description: post.description, path: href, article: { publishedTime: post.published, modifiedTime: post.updated } });

const table = [
  ["Best for", "Eligible app users who want Meta’s own AI", "Teams that broadcast and want AI in one place", "Indian SMBs on a budget", "Indian D2C and Shopify sellers", "Teams on many channels", "Small businesses on their own number"],
  ["Price with AI (checked 6 Dec 2026)", "Free to start in the app; API from $2 per million tokens", "Growth $49 a month, billed annually, with 2,000 AI credits", "A plan plus the AI Agent add-on, ₹1,350 a month for 1,000 AI messages", "Growth $55 or Advanced $69 a month, plus the AI Agents add-on ($74.99)", "Growth $159 a month, billed annually", "Fully free"],
  ["Free option", "Free to start, if eligible", "7-day trial", "Free Forever plan; AI is a paid add-on", "Free trial", "7-day trial", "Yes, fully free"],
  ["Human handoff", "Built in", "Listed on Pro ($99)", "Through the team inbox", "Through the team inbox", "Built into AI Agents and workflows", "Alert to a team WhatsApp number"],
  ["Team inbox and seats", "No, it runs in your app", "Yes, 3 users on Growth", "Yes", "Yes", "Yes, 10 users on Growth", "One dashboard, no seats"],
  ["Broadcasts", "Not part of the agent", "Yes", "Yes", "Yes", "Yes", "No"],
  ["Meta message fees", "In the app, none", "Yes", "Yes", "Yes", "Yes", "None"],
  ["Needs the Business API", "No (app) or yes (API)", "Yes", "Yes", "Yes", "Yes", "No, and no Meta API key"],
];

const faqs = [
  { q: "What is the best WhatsApp AI agent for a small business?", a: "It depends on how you work. For a free AI agent on the number you already use, Wapzen. For Meta's own AI inside the WhatsApp Business app, Meta Business Agent, if your account can see it. For a team that also sends broadcasts, WATI or AiSensy. For a team answering on several channels, respond.io." },
  { q: "What is the best free WhatsApp AI agent?", a: "Wapzen is fully free, with no credit card, and works on a personal or Business number without the Business API. Meta Business Agent is free to start in the WhatsApp Business app for eligible businesses. AiSensy has a Free Forever plan, but its AI agent is a paid add-on." },
  { q: "Is Meta Business Agent a good option, or is there a better tool?", a: "It's a good option if it appears in your app's Tools tab and you only need chat replies from your catalog and profile. Pick another tool if it isn't available to you, if you want it to follow detailed rules from your own documents, alert your team on WhatsApp, take orders, or answer WhatsApp calls." },
  { q: "Which WhatsApp AI platform has AI replies built in?", a: "WATI includes Wati AI credits and an Astra AI agent on its plans. AiSensy, Interakt and respond.io's Starter plan sell AI as an add-on or a higher plan. Wapzen and Meta Business Agent are AI first: the agent is the product." },
  { q: "Which tool handles high WhatsApp chat volumes best?", a: "For thousands of chats a day across a large team, a Business API platform with routing and many seats, such as respond.io or WATI, is built for that. For a small business that wants every customer answered at once without hiring, an AI agent like Wapzen on your own number is simpler." },
  { q: "Can I use a WhatsApp AI agent without the Business API?", a: "Yes. Meta Business Agent works inside the WhatsApp Business app, and Wapzen links your existing number as a device, like WhatsApp Web. Neither needs the Business API, and Wapzen needs no Meta API key." },
  { q: "Which WhatsApp AI agent can hand chats to a human?", a: "All six can. Meta Business Agent hands the chat back to you in the app. WATI lists human hand-off on Pro. AiSensy, Interakt and respond.io pass chats to agents in a team inbox. Wapzen alerts your team's WhatsApp number with the reason and stops replying in that chat." },
  { q: "Which WhatsApp AI agent can answer calls?", a: "Wapzen's AI voice agent answers and makes WhatsApp calls on your number. Meta describes Business Agent answering chats, not calls. Check each platform's current plan for voice, as WATI lists a voice agent on its Astra Business tier." },
  { q: "Is it safe to use a WhatsApp AI agent?", a: "Yes, when it only answers from your information and you can switch it off. Wapzen links as a device, never asks for your password, keeps your number on your phone, and can be unlinked any time from Linked devices. API platforms run on Meta's official Business API." },
  { q: "How much does a WhatsApp AI agent cost?", a: "On 6 December 2026: WATI Growth was $49 a month billed annually, the AiSensy AI Agent add-on ₹1,350 a month on top of a plan, Interakt $55 or $69 a month plus a $74.99 AI add-on, and respond.io's first AI plan $159 a month billed annually. API platforms also pass on Meta's message fees. Wapzen is fully free." },
];

const sources = [
  { label: "WATI pricing", href: "https://www.wati.io/pricing" },
  { label: "WATI Astra pricing", href: "https://www.wati.io/products/astra/pricing/" },
  { label: "AiSensy pricing", href: "https://aisensy.com/pricing" },
  { label: "Interakt pricing", href: "https://www.interakt.shop/pricing" },
  { label: "respond.io pricing", href: "https://respond.io/pricing" },
  { label: "Meta: Introducing Meta Business Agent (3 June 2026)", href: "https://about.fb.com/news/2026/06/meta-business-agent/" },
  { label: "Meta: WhatsApp Business Platform pricing", href: "https://developers.facebook.com/docs/whatsapp/pricing" },
];

const sections = [
  {
    id: "short-answer",
    title: "Which WhatsApp AI agent is best?",
    body: <>
      <p>There’s no single best one. The right pick depends on three things: <strong>which number you want to use, whether a team shares the inbox, and your budget</strong>. Here’s the short version, by situation:</p>
      <ul>
        <li><strong>Free, on the number you already use:</strong> Wapzen.</li>
        <li><strong>Meta’s own AI, inside the WhatsApp Business app:</strong> Meta Business Agent, if your account can see it.</li>
        <li><strong>A team that sends broadcasts and wants AI included:</strong> WATI.</li>
        <li><strong>A low-cost paid option in India:</strong> AiSensy, with its AI Agent add-on.</li>
        <li><strong>Indian online stores on Shopify:</strong> Interakt.</li>
        <li><strong>A bigger team answering WhatsApp, Instagram, email and more:</strong> respond.io.</li>
      </ul>
    </>,
  },
  {
    id: "comparison",
    title: "Six WhatsApp AI agents compared",
    body: <>
      <Comparison caption="WhatsApp AI agents compared, prices checked 6 December 2026" columns={["Meta Business Agent", "WATI", "AiSensy", "Interakt", "respond.io", "Wapzen"]} rows={table} />
      <p>Prices are as each vendor’s pricing page showed them on 6 December 2026, before tax. Pages change often, and some show regional prices, so check before you buy. Interakt’s page shows the AI add-on twice: $74.99, and a ₹2,499 card with 100 AI messages and then $0.011 a message.</p>
    </>,
  },
  {
    id: "what-to-check",
    title: "What to check before you choose",
    body: <>
      <ol>
        <li><strong>Which number it runs on.</strong> Business API tools need a number registered on the API. App-based tools, Meta Business Agent and Wapzen keep the number you already use.</li>
        <li><strong>The full monthly cost.</strong> Add the plan, the AI add-on, extra seats and Meta’s message fees. Since 1 October 2026, API replies are free only for the first 1,000 a month per number, then charged.</li>
        <li><strong>What the AI answers from.</strong> Look for your own documents, your website and written rules, not only a product catalog.</li>
        <li><strong>How it hands over.</strong> The AI should collect details, tell your team why, and stop replying while a person takes over. See <Link href="/blog/whatsapp-ai-human-handoff">WhatsApp AI with human handoff</Link>.</li>
        <li><strong>Voice notes, photos and calls.</strong> Customers send them. Check the AI can read voice notes and photos, and whether anything answers WhatsApp calls.</li>
        <li><strong>Team features you really need.</strong> Seats, routing and broadcasts matter for a team of ten. A shop with two people may never use them.</li>
        <li><strong>Setup time.</strong> Some tools take minutes; API onboarding with Meta verification can take days.</li>
      </ol>
    </>,
  },
  {
    id: "each-tool",
    title: "Each tool in a paragraph",
    body: <>
      <h3>Wapzen</h3>
      <p>Wapzen puts an AI agent on the WhatsApp or WhatsApp Business number you already use, by linking it as a device like WhatsApp Web. It answers from your instructions, documents and website, reads voice notes and photos, sends your files, takes orders, alerts your team when a person is needed, and its AI voice agent answers and makes WhatsApp calls. <strong>It’s fully free</strong>, with no Business API and no Meta API key. <em>Skip it if</em> you need broadcasts, team seats with routing, or the official Business API: it has one chat agent per account and isn’t a Meta product.</p>
      <h3>Meta Business Agent</h3>
      <p>Meta’s own AI agent in the WhatsApp Business app answers from your catalog, profile and past chats and hands chats to you. It’s free to start in the app and costs $2 per million tokens on the API. <em>Skip it if</em> it isn’t in your Tools tab yet, or you need calls, orders or detailed rules. More in <Link href="/blog/whatsapp-business-ai-agent">Meta Business Agent explained</Link>.</p>
      <h3>WATI</h3>
      <p>A Business API platform with a team inbox, broadcasts and Astra AI agents. Growth is $49 a month billed annually with 3 users, one Astra agent and 2,000 AI credits; human hand-off in Astra is listed on Pro at $99. <em>Skip it if</em> you’re a one-person business, as the extra team features cost more than you’ll use. See <Link href="/blog/wati-pricing">WATI pricing</Link>.</p>
      <h3>AiSensy</h3>
      <p>Popular with Indian small businesses for broadcasts. The AI Agent Builder is an add-on at ₹1,350 a month for 1,000 AI messages, with a knowledge base and tool calling, and the flow builder is another ₹2,500. <em>Skip it if</em> you want AI included in the base plan.</p>
      <h3>Interakt</h3>
      <p>Built for Indian D2C brands, with Shopify flows and a sales CRM. Growth is $55 and Advanced $69 a month plus taxes, and AI Agents are an add-on on those plans. <em>Skip it if</em> you don’t sell online.</p>
      <h3>respond.io</h3>
      <p>A multi-channel inbox for larger teams. AI Agents start on Growth at $159 a month billed annually ($199 monthly), with 10 users and 1,000 monthly active contacts. <em>Skip it if</em> WhatsApp is your only channel and you don’t have a team. See <Link href="/blog/wapzen-vs-respond-io">Wapzen vs respond.io</Link>.</p>
      <InlineCta title="Try a WhatsApp AI agent free" body="Wapzen is fully free. Link your number, write what the agent should know, and it starts answering." />
    </>,
  },
  {
    id: "how-to-decide",
    title: "A quick way to decide",
    body: <>
      <ul>
        <li><strong>Do you send broadcasts to thousands of contacts?</strong> Choose an API platform: WATI, AiSensy or Interakt.</li>
        <li><strong>Do five or more people answer chats, on several channels?</strong> respond.io or WATI.</li>
        <li><strong>Do you want AI on your current number today, without paying?</strong> Wapzen, or Meta Business Agent if it’s in your app.</li>
        <li><strong>Do customers call you on WhatsApp?</strong> Wapzen’s voice agent answers WhatsApp calls.</li>
      </ul>
      <p>You can also combine them. Some businesses keep an API platform for broadcasts and use an AI agent on their everyday number for the questions that come in.</p>
      <Note>Wapzen is an independent product, not made by Meta or WhatsApp. It links your number as a device, so it needs no WhatsApp Business API and no Meta API key, and you can unlink it any time from Linked devices.</Note>
    </>,
  },
];

export default function BestWhatsAppAiAgentPage() {
  return <BlogPost
    href={href}
    heading={<>Best WhatsApp AI agent for small business<br /><span>Six compared, by situation.</span></>}
    lead="Meta Business Agent, WATI, AiSensy, Interakt, respond.io and Wapzen compared on price with AI, free options, human handoff, team features and whether you need the Business API, with prices checked on each vendor’s page on 6 December 2026."
    summary={{
      title: "Quick answer",
      items: [
        <><strong>Free, on your own number:</strong> Wapzen. <strong>Meta’s own AI in the app:</strong> Meta Business Agent, if eligible.</>,
        <><strong>Teams with broadcasts:</strong> WATI or AiSensy. <strong>Many channels:</strong> respond.io.</>,
        <><strong>Count the full cost:</strong> plan, AI add-on, seats and Meta’s message fees on API platforms.</>,
      ],
    }}
    sections={sections}
    faq={faqs}
    sources={sources}
    related={["/blog/wati-alternatives", "/blog/whatsapp-business-ai-agent"]}
    product="/free-whatsapp-chatbot"
    cta={{ heading: <>The best price for an AI agent?<br /><span>Free, on your own number.</span></>, body: "Wapzen is fully free: an AI agent that answers WhatsApp messages and calls on the number you already use. No Business API and no Meta API key." }}
  />;
}

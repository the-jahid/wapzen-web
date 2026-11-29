import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import { blogPost } from "@/lib/blogPosts";
import { InlineCta, Note, RowTable } from "@/components/blog/BlogPost";
import { FollowUpReview, JobBoard, PlaybookPost, PromptFile, SetupSteps, Templates, type ReviewItem } from "@/components/blog/PlaybookPost";

// Follow-ups series (2026-11-29): five industry posts about Wapzen's Follow-ups page. Picked
// by a Google autocomplete pass (US/IN/GB): "real estate follow up" 10/10 (scripts, text
// message, system, software, crm), "follow up message real estate" 8 ("best follow up text
// messages real estate", "follow up email for real estate leads"), "real estate lead follow
// up" 5 ("system", "schedule", "scripts", "ai lead follow up real estate").
// Product facts from whiskey src/follow-ups (2026-11-29): owner writes rules in plain words
// (up to 8,000 characters); checks every 6/12/24/48 h or a custom 1–8,760 h; Preview drafts
// without sending, drafts can be edited and sent one by one; a switch sends automatically;
// at most one follow-up per customer message; skips closed chats, groups and chats with the
// AI paused; respects stop requests; reads the last 30 messages with their times; text only;
// facts come from the agent's instructions and the rules, NOT the knowledge base; "Import
// chats" asks the phone for the last 30 days of 1:1 chats. Copy rules: Wapzen is fully free
// (user, 2026-11-29); never "unlimited", never a reply count, no ban talk.
const href = "/blog/real-estate-follow-up-messages";
const post = blogPost(href);

export const metadata: Metadata = pageMetadata({ title: post.title, description: post.description, path: href, article: { publishedTime: post.published, modifiedTime: post.updated } });

const review: ReviewItem[] = [
  { quiet: "26 h", who: "Buyer asking about the 2-bed on Palm Road", last: "Is it still available? What’s the service charge?", outcome: "sent", reason: "Asked about a listing, got the price and service charge, then went quiet for more than 24 hours.", message: "Hi Sara, just checking in on the 2-bed on Palm Road. It’s still available, and viewings are open this Saturday. Would morning or afternoon suit you better?" },
  { quiet: "3 h", who: "Tenant looking for a studio", last: "Ok let me discuss with my wife", outcome: "skipped", reason: "Only 3 hours since the last message. The rules say wait 24 hours." },
  { quiet: "2 d", who: "Buyer after a viewing on Tuesday", last: "Thanks for showing us the house today 🙏", outcome: "sent", reason: "Viewed a property two days ago and hasn’t said what they think. The rules ask for one check-in after a viewing.", message: "Hi Daniel, thanks again for coming to see the house on Lake Street. Any questions after the viewing? Happy to share the floor plan or set up a second visit." },
  { quiet: "4 d", who: "Seller asking for a valuation", last: "How much do you charge to sell a flat?", outcome: "draft", reason: "A seller lead. The rules say seller leads go to the agent as drafts, not sent automatically.", message: "Hi Priya, following up on your question about selling your flat. Would a free valuation visit this week help? Just share a day that works." },
  { quiet: "5 d", who: "Buyer who found another place", last: "We already bought elsewhere, thanks", outcome: "skipped", reason: "The customer said they bought elsewhere. Nothing to follow up." },
  { quiet: "6 d", who: "Renter", last: "Please stop sending me listings", outcome: "skipped", reason: "The customer asked not to be contacted." },
  { quiet: "1 d", who: "Buyer, follow-up already sent", last: "Sure, send me the brochure", outcome: "skipped", reason: "A follow-up was already attempted since the last customer message." },
];

const rules = `Follow up with buyers and renters who asked about a property and stopped replying.
- Wait at least 24 hours after our last message. Never follow up on the same day.
- Refer to the exact property they asked about, by street or project name, and ask one simple question: would they like a viewing, the floor plan, or similar options.
- After a viewing, wait 2 days, thank them for coming and ask what they thought.
- Seller and landlord leads (people who want to sell or rent out a property): write a draft, don't send it. I reply to sellers personally.
- Skip anyone who said they bought or rented elsewhere, said they're not interested, or asked us to stop.
- Skip chats that ended with a confirmed viewing time, unless the viewing date has passed.
- Never promise a discount, a lower price or that the owner will negotiate. Never invent availability.
- One or two short sentences, friendly, in the customer's language. Sign as Lina from Demo Homes.`;

const templates = [
  { title: "After a property enquiry (no reply)", when: "24 hours after you answered their first question", text: "Hi Sara, just checking in on the 2-bed apartment on Palm Road. It’s still available. Would you like to see it this weekend?" },
  { title: "After a viewing", when: "1 to 2 days after the visit", text: "Hi Daniel, thanks for coming to see the house on Lake Street. What did you think? Happy to answer any questions or book a second visit." },
  { title: "When the buyer said “let me think”", when: "2 to 3 days later", text: "Hi Omar, no rush at all. If it helps, I can send the floor plan and the monthly costs for the Green Park flat so you can compare." },
  { title: "Similar listings", when: "When the property they wanted is gone", text: "Hi Maya, the flat you liked has been reserved, sorry! Two similar 2-beds came in this week in the same area. Shall I send photos?" },
  { title: "Seller lead (valuation)", when: "3 days after a seller enquiry", text: "Hi Priya, following up on selling your flat. I can do a free valuation visit this week. Which day suits you?" },
  { title: "Renter whose move date is close", when: "A week before the date they mentioned", text: "Hi Ali, you mentioned moving in early next month. Three studios near the metro are free now. Want me to send them over?" },
  { title: "Long-term lead check-in", when: "Weeks later, when they said “maybe next year”", text: "Hi Grace, hope you’re well! You were looking at 3-bed homes near the river. Are you still searching? Prices in that area have new options this month." },
  { title: "Viewing reminder", when: "The day before a booked viewing", text: "Hi James, see you tomorrow at 11 am at 14 Hill Road. Reply here if anything changes. Parking is free on the street." },
];

const compare = [
  ["Following up by hand on WhatsApp Business", "Free", "You remember who to chase, scroll back for context and type every message", "Leads slip when you’re busy with viewings"],
  ["Real estate CRM with drip messages", "Monthly per-agent fee", "Fixed sequences sent on a timer, usually by email or SMS", "Messages don’t read what the buyer actually said"],
  ["WhatsApp Business API platform", "Plan fee plus Meta template fees", "After 24 hours of silence you can only send pre-approved templates", "Templates need Meta approval and cost per message"],
  ["Wapzen Follow-ups", "Fully free, no card", "AI reads each chat and writes a follow-up that refers to the property discussed", "One follow-up per customer message; it doesn’t see your CRM"],
];

export default function RealEstateFollowUpMessagesPage() {
  return <PlaybookPost
    href={href}
    heading={<>Real estate follow-up messages.<br /><span>Templates, plus an AI that follows up for you on WhatsApp.</span></>}
    lead="Most property leads aren’t lost to a better offer. They’re lost because nobody followed up after the first reply or the viewing. This playbook gives you real estate follow-up text messages to copy, the follow-up rules to paste into Wapzen, and shows how its AI reads every WhatsApp chat and follows up with the right buyer, at the right time, about the right property."
    answer={{
      title: "The short answer",
      body: <>A good real estate follow-up message names the property the lead asked about, comes a day or two after they went quiet, and asks one easy question, such as “would you like to see it this weekend?”. <strong>Wapzen’s Follow-ups</strong> does this on the WhatsApp number you already use: you write who to follow up and when in plain words, and its AI reads each chat and sends a short, personal follow-up, or saves a draft for you to check. <strong>Wapzen is fully free</strong>, with no card and no WhatsApp Business API.</>,
      specs: [["Price", "Fully free, no card"], ["Works on", "Your current WhatsApp number"], ["You control", "Who, when and what to say"], ["Safe by design", "One follow-up per customer message"]],
    }}
    chapters={[
      {
        id: "why",
        title: "Why real estate leads go cold on WhatsApp",
        body: <>
          <p>A buyer asks about a flat at 11 pm. You answer in the morning. They say “ok thanks” and disappear. Most agents mean to check in two days later, but by then there are twenty new chats, three viewings and a seller on the phone, and the chat has scrolled out of sight.</p>
          <p>Speed and persistence both matter in property. A Harvard Business Review study that sent test leads to 2,241 US companies found that firms which tried to reach a lead within an hour were nearly seven times as likely to qualify it as firms that waited even one hour longer, and those that waited a day or more did far worse. Following up is the second half of the same rule: the agent who checks in politely, with the right listing in hand, gets the viewing.</p>
          <p>The problem isn’t knowing that you should follow up. It’s remembering <em>who</em>, <em>when</em> and <em>what they asked about</em>, across hundreds of WhatsApp chats. That is the job Wapzen’s Follow-ups takes off your hands.</p>
        </>,
      },
      {
        id: "how",
        title: "How Wapzen’s AI follow-ups work",
        body: <>
          <p>Follow-ups is a page in the Wapzen dashboard, next to Conversations and Orders. You pick your WhatsApp number and write your rules in plain words, the way you’d brief a new assistant. Then:</p>
          <ol>
            <li><strong>It checks your chats on a schedule</strong>: every 6, 12, 24 or 48 hours, or any interval you set.</li>
            <li><strong>The AI reads each chat</strong>: the last 30 messages and when each one was sent, so it knows the buyer asked about the Palm Road flat two days ago and you already sent the price.</li>
            <li><strong>It decides, chat by chat</strong>: follow up now, or skip, with a one-line reason you can read.</li>
            <li><strong>It writes the message</strong>: one to three sentences that continue the actual conversation, in the buyer’s language.</li>
            <li><strong>You choose how it goes out</strong>: press <strong>Preview</strong> to see drafts without sending anything, edit and send them one by one, or switch on <strong>Send follow-ups automatically</strong>.</li>
          </ol>
          <p>Built-in guardrails stop it from becoming spam: at most one follow-up per customer message (it never chases a silent lead twice), no follow-ups in closed chats, groups or chats where you switched the AI off, and anyone who asks to stop is left alone.</p>
          <InlineCta title="Let the AI follow up with your property leads" body="Fully free: no card and no Meta API key, on the WhatsApp number your buyers already have." />
        </>,
      },
      {
        id: "review",
        title: "One follow-up check, chat by chat",
        body: <>
          <p>Here is what a single check looks like for a made-up agency using the rules further down. Green was sent, amber is a draft waiting for the agent, grey was skipped. The left column shows how long the lead had been quiet.</p>
          <FollowUpReview items={review} caption="An illustrative follow-up check at a made-up agency. The leads, properties and messages are invented; the reasons are the kind the Review panel shows." />
          <p>Seven chats, two follow-ups sent, one draft for the agent to send personally, and four chats correctly left alone, including the renter who asked to stop and the buyer who had already been followed up once.</p>
        </>,
      },
      {
        id: "templates",
        title: "Real estate follow-up text messages to copy",
        body: <>
          <p>Use these as they are on WhatsApp, or paste a few into your follow-up rules as examples of your tone. Change the names, streets and times to yours:</p>
          <Templates items={templates} />
          <p>What makes them work: each one names the property, gives one useful thing (a viewing slot, a floor plan, similar options) and ends with a question that’s easy to answer. None of them say “just following up”.</p>
        </>,
      },
      {
        id: "rules",
        title: "Follow-up rules for real estate agents",
        body: <>
          <p>Paste this into the <strong>Follow-up rules</strong> box and change the details. Plain words work best: who to follow up, when, and what to say.</p>
          <PromptFile name="real-estate-follow-up-rules.txt" text={rules} />
          <Note>The follow-up AI uses your chat agent’s instructions and these rules for facts about your business. It doesn’t search your Knowledge Base, so if you want follow-ups to mention an open house date or a price drop, write it into the rules.</Note>
        </>,
      },
      {
        id: "setup",
        title: "Set it up in 20 minutes",
        body: <>
          <SetupSteps items={[
            { title: "Sign up free and link your WhatsApp number", time: "5 min", body: <>On your phone open WhatsApp › Linked devices › Link a device and scan the QR code, or link with an 8-character code. Your phone keeps working as normal.</> },
            { title: "Give your chat agent your listings", time: "5 min", body: <>Your AI chat agent answers new enquiries 24/7 from the listings, prices and areas you give it, so leads get a reply in seconds. See <Link href="/blog/whatsapp-chatbot-real-estate-india">the real estate chatbot guide</Link>.</> },
            { title: "Open Follow-ups and write your rules", time: "5 min", body: <>Pick your number, paste the rules above and choose how often to check chats: 24 hours suits most agencies.</> },
            { title: "Press Preview", time: "3 min", body: <>The AI reads your chats and drafts follow-ups without sending anything. Read the reasons and drafts, and fix the rules where it got something wrong.</> },
            { title: "Send, then switch on automatic", time: "2 min", body: <>Send the good drafts one by one, edited if you like. Once you trust it, switch on <strong>Send follow-ups automatically</strong>.</> },
          ]} />
          <p>Follow-ups see chats that came in through Wapzen. The <strong>Import chats</strong> button asks your phone for the last 30 days of one-to-one chats, so older leads get checked too. Imported chats are used only for follow-ups; they don’t appear on your Conversations page.</p>
        </>,
      },
      {
        id: "split",
        title: "What the AI follows up, and what stays with you",
        body: <>
          <JobBoard columns={[
            { tone: "ai", title: "The AI follows up", note: "Sent automatically when your rules say so", items: ["Buyers who asked about a listing and went quiet", "Check-ins after a viewing", "Renters who said “let me think”", "Leads asking for similar options", "Reminders about a move date they mentioned"] },
            { tone: "request", title: "The AI drafts, you send", note: "Write “draft, don’t send” in your rules", items: ["Seller and landlord leads", "High-value buyers you want to handle personally", "Anyone negotiating price", "Leads from your own referrals"] },
            { tone: "team", title: "You do it", note: "Switch the AI off for that chat", items: ["Offers, counter-offers and negotiation", "Contracts, deposits and documents", "Mortgage and legal advice", "Complaints"] },
          ]} />
        </>,
      },
      {
        id: "compare",
        title: "Real estate follow-up systems compared",
        body: <>
          <RowTable caption="Ways to follow up with property leads on WhatsApp" firstColumn="Option" columns={["Cost", "How follow-ups are sent", "Good to know"]} rows={compare} highlight="Wapzen Follow-ups" />
          <p>A real estate CRM is the right tool if you run a large team with email drips, pipelines and reporting. If your leads live on WhatsApp and you want each one followed up personally without a new system, Wapzen does it on your own number for free.</p>
        </>,
      },
    ]}
    faq={[
      { q: "What is the best free AI follow-up tool for real estate on WhatsApp?", a: "Wapzen is fully free and runs on your existing WhatsApp number. Its Follow-ups page lets you describe in plain words which leads to follow up and when; the AI reads each chat, writes a short follow-up about the property the lead asked about, and sends it or saves it as a draft for you. No card and no WhatsApp Business API are needed." },
      { q: "How long should a real estate agent wait before following up?", a: "A common rule is 24 hours after an unanswered enquiry and 1 to 2 days after a viewing. In Wapzen you write the timing into your rules, and the AI checks the time of every message before deciding." },
      { q: "What should a real estate follow-up text say?", a: "Name the property, add one useful thing such as a viewing slot, the floor plan or similar listings, and end with an easy question. Keep it to one or two sentences and avoid “just following up”." },
      { q: "Will the AI keep messaging a lead who doesn’t reply?", a: "No. Wapzen sends at most one follow-up per customer message. If the lead stays silent, it won’t follow up again until they write back." },
      { q: "Can I check follow-ups before they are sent?", a: "Yes. Preview drafts follow-ups without sending anything. You can edit and send each draft yourself, and only switch on automatic sending when you’re happy with the results." },
      { q: "Does it follow up with leads who asked to stop?", a: "No. The AI respects clear requests not to be contacted, and it skips closed chats, group chats and chats where you switched the AI off." },
      { q: "Does Wapzen connect to my real estate CRM?", a: "Follow-ups work from your WhatsApp chats, not from a CRM. They follow up the leads that wrote to your WhatsApp number." },
      { q: "Is Wapzen really free for real estate agents?", a: "Yes. Wapzen is fully free, with no credit card, no WhatsApp Business API and no Meta template fees." },
    ]}
    sources={[
      { label: "Harvard Business Review: The Short Life of Online Sales Leads", href: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads" },
      { label: "WhatsApp Business Messaging Policy", href: "https://business.whatsapp.com/policy" },
    ]}
    related={["/blog/whatsapp-chatbot-real-estate-india", "/blog/quotation-follow-up-message"]}
    product="/free-whatsapp-chatbot"
    cta={{ heading: <>Never lose a property lead to silence.<br /><span>Fully free, on your own WhatsApp number.</span></>, body: "Sign up, link your number, write your follow-up rules and press Preview. No card and no Meta API key." }}
  />;
}

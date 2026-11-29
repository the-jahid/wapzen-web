import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import { blogPost } from "@/lib/blogPosts";
import { InlineCta, Note, RowTable } from "@/components/blog/BlogPost";
import { FollowUpReview, JobBoard, PlaybookPost, PromptFile, SetupSteps, Templates, type ReviewItem } from "@/components/blog/PlaybookPost";

// Follow-ups series (2026-11-29), see real-estate-follow-up-messages for the product facts.
// Keyword pick: web search named automotive as the industry most quoted in lead follow-up
// benchmarks; autocomplete (US/IN/GB/AE/NG) "car sales follow up" 7 ("car sales follow up
// text template", "car sales follow up text", "car sales follow up templates", "car
// dealership follow up call script"). Complements /blog/ai-for-car-dealerships (the AI
// agent for showroom chats); that post is not edited (additive only).
// Honesty: the AI never values trade-ins or negotiates; no DMS link.
const href = "/blog/car-sales-follow-up-text";
const post = blogPost(href);

export const metadata: Metadata = pageMetadata({ title: post.title, description: post.description, path: href, article: { publishedTime: post.published, modifiedTime: post.updated } });

const review: ReviewItem[] = [
  { quiet: "2 d", who: "Buyer asking about a 2021 Toyota Corolla", last: "What’s the final price? Is finance possible?", outcome: "sent", reason: "Got the price and finance options, then went quiet for two days. The rules ask for a test drive invitation.", message: "Hi Arif, the 2021 Corolla you asked about is still here. Would you like to take it for a test drive this week? Saturday morning is free." },
  { quiet: "1 d", who: "Customer after a test drive", last: "Nice car, I’ll discuss with family", outcome: "sent", reason: "Test drove yesterday and wanted to talk to family. One check-in after a test drive is due.", message: "Hi Meera, thanks for test driving the Honda Vezel yesterday. Any questions from the family? Happy to send the service history or the finance breakdown." },
  { quiet: "3 d", who: "Buyer with a trade-in", last: "How much will you give for my 2015 Axio?", outcome: "draft", reason: "Trade-in value question. The rules say trade-ins go to the sales manager as drafts.", message: "Hi Tanvir, thanks for sending the photos of your Axio. Could you bring it in this week so our team can inspect it and give you a firm trade-in figure?" },
  { quiet: "4 h", who: "Buyer comparing two SUVs", last: "Let me check my budget", outcome: "skipped", reason: "Only 4 hours since our last message." },
  { quiet: "2 d", who: "Buyer who booked a car", last: "Booking amount sent ✅", outcome: "skipped", reason: "The customer already paid the booking amount." },
  { quiet: "5 d", who: "Buyer who bought elsewhere", last: "Bought from another showroom, thanks", outcome: "skipped", reason: "The customer bought elsewhere." },
];

const rules = `Follow up with car buyers who were interested and went quiet. Sign as Sami from Demo Motors.
- Enquiry about a car, no visit booked: after 2 days, mention the exact car (make, model, year) and invite them for a test drive.
- After a test drive: the next day, thank them by naming the car and offer one useful thing: service history, finance breakdown or a second drive.
- Finance questions left open: offer to send the finance breakdown the chat already mentions; never quote new rates.
- Trade-in value, price negotiation or "best price" requests: draft only, don't send. The sales manager handles numbers.
- Skip buyers who booked or bought, bought elsewhere, said they're not buying now, or asked us to stop.
- Never say a car is reserved, sold or that another buyer is interested unless the chat says so. Never invent prices, discounts or stock.
- Two short sentences, friendly, in the customer's language.`;

const templates = [
  { title: "After an online enquiry", when: "1 to 2 days after you answered", text: "Hi Arif, the 2021 Corolla you asked about is still available. Would you like to see it or take it for a test drive this week?" },
  { title: "After a test drive", when: "The next day", text: "Hi Meera, thanks for test driving the Honda Vezel yesterday. Any questions from the family? I can send the service history or the finance breakdown." },
  { title: "Finance follow-up", when: "When they asked about loans and went quiet", text: "Hi Rahul, want me to send the monthly payment options for the Corolla with 30% down? It takes a minute to check." },
  { title: "Trade-in invitation", when: "When they asked about their old car", text: "Hi Tanvir, bring your Axio in any day this week and we’ll inspect it and give you a firm trade-in figure in 20 minutes." },
  { title: "Similar car in stock", when: "When the car they liked is sold", text: "Hi Faisal, the white Vezel sold, sorry! A grey 2020 Vezel with lower mileage just arrived. Want photos?" },
  { title: "Booked car, delivery update", when: "After the customer paid a booking amount", text: "Hi Nadia, your Corolla is being prepared. Delivery is set for Thursday at 3 pm at the showroom. See you then!" },
  { title: "After the sale", when: "A week after delivery", text: "Hi Nadia, how are you enjoying the Corolla? If you have any questions about the first service, just message us here." },
  { title: "Service reminder for past buyers", when: "When the first service is due", text: "Hi Arif, your Corolla’s first service is due this month. Shall we book a time for you?" },
];

const compare = [
  ["Salesperson following up by hand", "Staff time", "Each salesperson remembers their own leads and types each text", "Leads are lost when someone is busy or leaves"],
  ["Dealer CRM / BDC software", "Monthly dealer subscription", "Tasks and automated texts or emails from the CRM", "Powerful, but often SMS or email rather than WhatsApp"],
  ["WhatsApp Business API platform", "Plan fee plus Meta template fees", "Pre-approved templates after 24 hours", "Templates can’t mention the exact car and conversation"],
  ["Wapzen Follow-ups", "Fully free, no card", "AI reads each WhatsApp chat and writes a follow-up about the car discussed", "No DMS link; never values trade-ins"],
];

export default function CarSalesFollowUpTextPage() {
  return <PlaybookPost
    href={href}
    heading={<>Car sales follow-up texts.<br /><span>Templates, plus AI follow-ups for every WhatsApp lead.</span></>}
    lead="Car buyers shop around. They ask three showrooms about the same model, test drive two, and buy from the one that stayed in touch. This playbook gives dealers car sales follow-up text templates to copy, the follow-up rules to paste into Wapzen, and shows how its AI follows up every WhatsApp lead about the exact car they wanted."
    answer={{
      title: "The short answer",
      body: <>A strong car sales follow-up text names the exact car, comes a day or two after the enquiry or test drive, and offers the next step: a test drive, the service history or a finance breakdown. <strong>Wapzen’s Follow-ups</strong> does it on your showroom’s WhatsApp number: its AI reads each buyer’s chat, decides who is due, and sends a short, specific follow-up, or saves a draft for the sales manager when trade-ins or price come up. <strong>Wapzen is fully free</strong>, with no card and no WhatsApp Business API.</>,
      specs: [["Price", "Fully free, no card"], ["Works on", "Your showroom’s WhatsApp number"], ["Follows up", "Enquiries, test drives, finance"], ["Never pushy", "One follow-up per buyer message"]],
    }}
    chapters={[
      {
        id: "why",
        title: "Why follow-up decides car sales",
        body: <>
          <p>Automotive is one of the industries most often quoted in lead follow-up studies, and for good reason: a car is a big purchase, buyers compare several dealers, and the decision takes days or weeks. The showroom that answers fast and follows up personally gets the test drive, and the test drive usually decides the sale.</p>
          <p>On WhatsApp, leads arrive from Facebook Marketplace, classified ads, your website and walk-ins who saved your number. Each salesperson means to follow up, but with dozens of chats a day, the buyer who said “let me check with my wife” on Tuesday is forgotten by Friday.</p>
          <p>Follow-ups in car sales come at clear moments: after an online enquiry, after a test drive, when finance or a trade-in question is open, after a booking, and after delivery. Each one needs to name the car, which is exactly what a generic reminder can’t do.</p>
        </>,
      },
      {
        id: "how",
        title: "How Wapzen follows up car buyers",
        body: <>
          <ol>
            <li><strong>Write your rules</strong> on the Follow-ups page in plain words: who to follow up, when, and what to offer.</li>
            <li><strong>Choose how often to check</strong>: every 6, 12, 24 or 48 hours, or your own interval.</li>
            <li><strong>The AI reads each buyer’s chat</strong>, the last 30 messages with their dates, so it knows which car, which price, and whether they test drove.</li>
            <li><strong>It decides and explains</strong> each chat: follow up now or skip, with a one-line reason.</li>
            <li><strong>Preview, then automate</strong>: see drafts without sending, edit and send them one by one, or switch on automatic sending.</li>
          </ol>
          <p>When the buyer replies, your <Link href="/blog/ai-for-car-dealerships">AI showroom agent</Link> carries on the conversation: stock, photos and test drive requests.</p>
          <InlineCta title="Follow up every car buyer on WhatsApp" body="Fully free, on your showroom’s own number. No card, no Meta API key." />
        </>,
      },
      {
        id: "review",
        title: "One follow-up check at a showroom",
        body: <>
          <p>A made-up used car dealer using the rules below. Green was sent, amber is a draft for the sales manager, grey was skipped. The left column is how long the buyer had been quiet.</p>
          <FollowUpReview items={review} caption="An illustrative follow-up check at a made-up dealership. Buyers, cars and messages are invented." />
          <p>Two buyers invited back about the exact car they wanted, a trade-in left for the manager, and the buyers who had booked or bought elsewhere left alone.</p>
        </>,
      },
      {
        id: "templates",
        title: "Car sales follow-up text templates",
        body: <>
          <p>Copy these for WhatsApp or SMS, or paste a few into your rules as examples of your showroom’s tone:</p>
          <Templates items={templates} />
          <p>The pattern: name the car, give one reason to reply, and make the next step small. Avoid fake pressure such as “another buyer is interested” unless it’s true; the sample rules forbid it.</p>
        </>,
      },
      {
        id: "rules",
        title: "Follow-up rules for car dealers",
        body: <>
          <PromptFile name="car-sales-follow-up-rules.txt" text={rules} />
          <Note>Follow-ups use your chat agent’s instructions, these rules and the chat itself. They don’t search your Knowledge Base or stock list, so if a car sells, the AI only knows from the chat. Mention weekend offers or new arrivals in the rules when you want follow-ups to use them.</Note>
        </>,
      },
      {
        id: "setup",
        title: "Set it up in 20 minutes",
        body: <>
          <SetupSteps items={[
            { title: "Sign up free and link the showroom WhatsApp", time: "5 min", body: <>Scan the QR code from WhatsApp › Linked devices, or link with an 8-character code. Salespeople keep using the phone as normal.</> },
            { title: "Give your chat agent your stock", time: "10 min", body: <>A stock list with make, model, year, mileage and price lets the AI answer new enquiries in seconds and send car photos.</> },
            { title: "Paste the follow-up rules", time: "3 min", body: <>Open Follow-ups, pick the number, paste the rules above and check chats every 24 hours.</> },
            { title: "Preview, then switch on", time: "2 min", body: <>Read the drafts and reasons, send a few by hand, then switch on <strong>Send follow-ups automatically</strong>.</> },
          ]} />
          <p><strong>Import chats</strong> asks the showroom phone for the last 30 days of one-to-one chats, so buyers who messaged before you linked are followed up too.</p>
        </>,
      },
      {
        id: "split",
        title: "What the AI follows up, and what stays with sales",
        body: <>
          <JobBoard columns={[
            { tone: "ai", title: "The AI follows up", note: "Sent automatically under your rules", items: ["Enquiries with no visit booked", "Check-ins after a test drive", "Open finance questions", "Similar cars when one sells", "After-sale and service check-ins"] },
            { tone: "request", title: "The AI drafts, sales sends", note: "Write “draft only” in your rules", items: ["Trade-in values", "Price negotiation and “best price”", "Fleet and corporate buyers"] },
            { tone: "team", title: "Your team does it", note: "Switch the AI off for that chat", items: ["Final price and paperwork", "Loan approvals", "Delivery problems and complaints"] },
          ]} />
        </>,
      },
      {
        id: "compare",
        title: "Car dealer follow-up tools compared",
        body: <>
          <RowTable caption="Ways to follow up car sales leads on WhatsApp" firstColumn="Option" columns={["Cost", "How it works", "Good to know"]} rows={compare} highlight="Wapzen Follow-ups" />
          <p>Large dealer groups with a BDC team will want a dealer CRM. Independent and used car dealers whose buyers live on WhatsApp can follow up every lead personally with Wapzen, for free, without changing their phone number.</p>
        </>,
      },
    ]}
    faq={[
      { q: "What should a car sales follow-up text say?", a: "Name the exact car, add one useful thing such as a test drive slot, the service history or a finance breakdown, and ask one easy question. Keep it to one or two sentences." },
      { q: "When should a car salesperson follow up?", a: "A day or two after an online enquiry, the day after a test drive, and when a finance or trade-in question is left open. In Wapzen you write the timing into your rules and the AI checks the dates of every message." },
      { q: "Is there a free AI tool for car dealer follow-ups on WhatsApp?", a: "Wapzen is fully free. Its Follow-ups page reads the buyer chats on your showroom’s WhatsApp number and sends short follow-ups about the car each buyer asked about, or saves drafts for your sales team. No card and no WhatsApp Business API." },
      { q: "Can the AI give trade-in values or negotiate price?", a: "No. Wapzen’s AI never values a trade-in or negotiates. The sample rules have those chats drafted for the sales manager." },
      { q: "Will the AI keep texting a buyer who doesn’t reply?", a: "No. Wapzen sends at most one follow-up per buyer message, skips closed chats, groups and chats where the AI is off, and respects anyone who asks to stop." },
      { q: "Does it connect to my dealer management system?", a: "No. Follow-ups work from the WhatsApp chats on your number. Keep your DMS or CRM for stock and paperwork." },
      { q: "Does it work for used car dealers and motorbike showrooms?", a: "Yes. Any showroom that sells on WhatsApp can use it: new and used car dealers, motorbike showrooms, car importers and rental companies." },
    ]}
    sources={[
      { label: "Harvard Business Review: The Short Life of Online Sales Leads", href: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads" },
      { label: "WhatsApp Business Messaging Policy", href: "https://business.whatsapp.com/policy" },
    ]}
    related={["/blog/ai-for-car-dealerships", "/blog/quotation-follow-up-message"]}
    product="/free-whatsapp-chatbot"
    cta={{ heading: <>Be the showroom that follows up.<br /><span>Fully free, on your own WhatsApp number.</span></>, body: "Sign up, link your number, paste your follow-up rules and press Preview. No card and no Meta API key." }}
  />;
}

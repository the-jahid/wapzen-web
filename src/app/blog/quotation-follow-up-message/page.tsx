import type { Metadata } from "next";
import { pageMetadata } from "@/lib/pageMetadata";
import { blogPost } from "@/lib/blogPosts";
import { InlineCta, Note, RowTable } from "@/components/blog/BlogPost";
import { FollowUpReview, JobBoard, PlaybookPost, PromptFile, SetupSteps, Templates, type ReviewItem } from "@/components/blog/PlaybookPost";

// Follow-ups series (2026-11-29), see real-estate-follow-up-messages for the product facts.
// Keyword pick: autocomplete (US/IN/GB/AE/NG) "quotation follow up" 10 and "follow up after
// quotation" 10, including "quotation follow up whatsapp messages" and "follow up message
// after quotation"; earlier pass "follow up message after quotation" 10/10. Industry:
// contractors, renovation, interior design, solar, AC/home services, B2B suppliers and
// printers, who send quotes on WhatsApp and lose them to silence.
const href = "/blog/quotation-follow-up-message";
const post = blogPost(href);

export const metadata: Metadata = pageMetadata({ title: post.title, description: post.description, path: href, article: { publishedTime: post.published, modifiedTime: post.updated } });

const review: ReviewItem[] = [
  { quiet: "3 d", who: "Homeowner, kitchen renovation quote", last: "Received the quotation, will check and revert", outcome: "sent", reason: "A quotation was sent three days ago with no reply. The rules say follow up after 3 days.", message: "Hi Mr. Hasan, did you get a chance to look at the kitchen renovation quotation? Happy to explain any line or adjust the cabinet finish to fit your budget." },
  { quiet: "2 d", who: "Office manager, printing order", last: "Send me the price for 500 brochures", outcome: "sent", reason: "Got a price for 500 brochures, no decision yet. The quote is still valid.", message: "Hi Nadia, just checking on the 500 brochures. The price we quoted holds until Friday. Shall we start the design proof?" },
  { quiet: "5 d", who: "Factory buyer, bulk steel order", last: "Price is higher than other supplier", outcome: "draft", reason: "Price objection on a large order. The rules say draft these; only the owner negotiates.", message: "Hi Mr. Rao, thanks for the feedback on the steel quotation. Could you share the other supplier’s spec and delivery time? We’ll see what we can do." },
  { quiet: "1 d", who: "Homeowner, solar panel quote", last: "Ok thanks", outcome: "skipped", reason: "Only 1 day since the quote. The rules say wait 3 days." },
  { quiet: "4 d", who: "Client who accepted", last: "Go ahead, advance sent", outcome: "skipped", reason: "The client accepted the quotation. Nothing to follow up." },
  { quiet: "6 d", who: "Client, AC servicing quote", last: "We found someone else, thanks", outcome: "skipped", reason: "The client chose another provider." },
];

const rules = `Follow up with clients who received a quotation from us and haven't decided.
- First follow-up 3 days after we sent the quotation, if they haven't accepted, declined or replied with questions we still owe answers to.
- Mention the job or product and quantity from the quote (e.g. "the kitchen renovation", "500 brochures") and ask one question: any questions, or shall we go ahead?
- If the quote has a validity date in the chat, you may say it's valid until then. Never invent deadlines, discounts or price changes.
- Price objections, "too expensive", or comparisons with other suppliers: draft only, don't send. I handle negotiation.
- Quotes over 500,000 taka: draft only.
- Skip clients who accepted, paid an advance, chose someone else, said the project is cancelled, or asked us to stop.
- Professional and friendly, two sentences at most, in the client's language. Sign as Rahim, Demo Builders.`;

const templates = [
  { title: "First follow-up after quotation", when: "2 to 3 days after sending the quote", text: "Hi Mr. Hasan, did you get a chance to look at the kitchen renovation quotation? Happy to explain any item or adjust it to your budget." },
  { title: "Quote validity reminder", when: "A few days before the quote expires", text: "Hi Nadia, a quick note that the price for the 500 brochures is valid until Friday. Shall we start the design proof?" },
  { title: "Offer a call or site visit", when: "When the job is big or technical", text: "Hi Ayesha, would a 10-minute call help to go through the solar quotation? I can also visit the roof again if you’d like." },
  { title: "Option to fit the budget", when: "When they said it’s over budget", text: "Hi Mr. Rao, thanks for being honest about the budget. We can do the same work with a standard finish for less. Shall I send a second option?" },
  { title: "After a revised quotation", when: "2 days after sending the revision", text: "Hi Sam, did the revised quotation with the extra two windows work for you? If yes, we can start on Monday." },
  { title: "Polite last check", when: "A week or two later, if still no answer", text: "Hi Karim, I don’t want to keep messaging, so this is my last check on the office painting quote. If the timing isn’t right, no problem at all." },
  { title: "Quotation sent confirmation", when: "Right after sending the quote", text: "Hi Mr. Hasan, here’s your quotation for the kitchen renovation (attached). It’s valid for 15 days. Any question, just reply here." },
];

const compare = [
  ["Following up by hand", "Free", "Remember every open quote, scroll back, type each message", "Quotes slip when you’re on site"],
  ["CRM or quoting software reminders", "Monthly per-user fee", "Task reminders for your team, or fixed email sequences", "Someone still has to write and send the WhatsApp message"],
  ["WhatsApp Business API platform", "Plan fee plus Meta template fees", "Pre-approved templates after 24 hours", "Templates can’t mention what the client actually asked"],
  ["Wapzen Follow-ups", "Fully free, no card", "AI reads each chat and writes a follow-up about the job quoted", "Follows the quotes sent in WhatsApp chats"],
];

export default function QuotationFollowUpMessagePage() {
  return <PlaybookPost
    href={href}
    heading={<>Quotation follow-up messages on WhatsApp.<br /><span>Samples, plus an AI that chases every open quote.</span></>}
    lead="You visited the site, priced the job and sent the quotation on WhatsApp. The client said “will check and revert”, and that was the last you heard. This playbook gives contractors, suppliers and service businesses follow-up messages after a quotation, the rules to paste into Wapzen, and shows how its AI follows up every open quote on your own WhatsApp number."
    answer={{
      title: "The short answer",
      body: <>A good follow-up message after a quotation comes 2 to 3 days after the quote, names the job (“the kitchen renovation”, “500 brochures”), offers help and asks one question: “any questions, or shall we go ahead?”. <strong>Wapzen’s Follow-ups</strong> sends these for you: its AI reads each WhatsApp chat, finds quotes with no decision, and sends a short, specific follow-up or saves a draft when price talks need you. <strong>Wapzen is fully free</strong>, with no card and no WhatsApp Business API.</>,
      specs: [["Price", "Fully free, no card"], ["Works on", "Your business WhatsApp number"], ["For", "Contractors, suppliers, services"], ["Never pushy", "One follow-up per client message"]],
    }}
    chapters={[
      {
        id: "why",
        title: "Why quotations go unanswered",
        body: <>
          <p>A client who asked for a quotation is your warmest lead. When they go quiet, it’s rarely a firm no. Usually they are comparing two other quotes, waiting for a partner or a manager to approve, unsure about one line item, or simply busy.</p>
          <p>A single, specific follow-up answers all of these: it reminds them of you, invites the question they didn’t ask, and makes saying yes easy. The businesses that lose quotes are mostly the ones that never follow up, because the owner is on site, the quote is buried under fifty new chats, and nobody keeps a list.</p>
          <p>This is common in renovation and construction, interior design, solar installation, AC and home services, printing, furniture, event services, and B2B suppliers and wholesalers: anyone who sends prices on WhatsApp and waits for a decision.</p>
        </>,
      },
      {
        id: "how",
        title: "How Wapzen follows up your quotations",
        body: <>
          <ol>
            <li><strong>Write your rules</strong> on the Follow-ups page in plain words: follow up quotes with no decision after 3 days, what to mention, what to leave to you.</li>
            <li><strong>Choose how often to check</strong>: every 6, 12, 24 or 48 hours, or your own interval. 24 hours suits most businesses.</li>
            <li><strong>The AI reads each chat</strong> with the dates of every message, so it can tell a quote sent three days ago from one sent this morning, and a client who said “go ahead” from one who said “will revert”.</li>
            <li><strong>It writes the follow-up</strong>: one or two sentences about the actual job and quantity, in the client’s language, never inventing deadlines or discounts.</li>
            <li><strong>You stay in control</strong>: Preview drafts everything without sending, you edit and send one by one, and automatic sending is a switch you turn on when ready.</li>
          </ol>
          <InlineCta title="Follow up every quotation, automatically" body="Fully free, on the WhatsApp number your clients already use. No card, no Meta API key." />
        </>,
      },
      {
        id: "review",
        title: "One follow-up check at a contractor",
        body: <>
          <p>A made-up renovation and supply business using the rules below. Green was sent, amber is a draft for the owner, grey was skipped. The left column is how long the client had been quiet.</p>
          <FollowUpReview items={review} caption="An illustrative follow-up check at a made-up business. Clients, jobs and prices are invented." />
          <p>Two open quotes chased, a negotiation left for the owner, and three chats correctly left alone, including the client who had already paid an advance.</p>
        </>,
      },
      {
        id: "templates",
        title: "Follow-up message after quotation: samples",
        body: <>
          <p>Copy these for WhatsApp, or paste them into your rules so the AI matches your tone:</p>
          <Templates items={templates} />
          <p>Three rules make quotation follow-ups work: name the job, give a reason to reply (an explanation, an option, a start date), and never sound like you’re chasing a debt. One follow-up per silence is usually enough.</p>
        </>,
      },
      {
        id: "rules",
        title: "Quotation follow-up rules to paste",
        body: <>
          <PromptFile name="quotation-follow-up-rules.txt" text={rules} />
          <Note>Follow-ups use your chat agent’s instructions, these rules and the chat itself for facts. They don’t search your Knowledge Base, and they send text only, so attach a new quotation PDF yourself when a client asks for a revision.</Note>
        </>,
      },
      {
        id: "setup",
        title: "Set it up in 15 minutes",
        body: <>
          <SetupSteps items={[
            { title: "Sign up free and link your business WhatsApp", time: "5 min", body: <>Scan the QR code from WhatsApp › Linked devices, or use the 8-character pairing code. You keep using your phone as normal.</> },
            { title: "Open Follow-ups and paste your rules", time: "5 min", body: <>Pick your number, paste the rules above, change the amounts and names, and choose 24 hours.</> },
            { title: "Import recent chats", time: "2 min", body: <><strong>Import chats</strong> asks your phone for the last 30 days of one-to-one chats, so quotes you sent before linking get followed up too.</> },
            { title: "Preview, send, then automate", time: "3 min", body: <>Read the drafts and reasons, send the good ones, and switch on <strong>Send follow-ups automatically</strong>.</> },
          ]} />
        </>,
      },
      {
        id: "split",
        title: "What to automate and what to keep",
        body: <>
          <JobBoard columns={[
            { tone: "ai", title: "Send automatically", note: "Friendly, factual reminders", items: ["Quotes with no reply after 3 days", "Quotes close to their validity date", "Revised quotes with no answer", "Clients who said “will revert”"] },
            { tone: "request", title: "Draft for you", note: "Write “draft only” in your rules", items: ["Price objections and negotiation", "Very large quotes", "Long-standing key accounts"] },
            { tone: "team", title: "Do it yourself", note: "Switch the AI off in that chat", items: ["Contracts and advance payments", "Site visits and measurements", "Complaints and disputes"] },
          ]} />
        </>,
      },
      {
        id: "compare",
        title: "Quotation follow-up tools compared",
        body: <>
          <RowTable caption="Ways to follow up quotations on WhatsApp" firstColumn="Option" columns={["Cost", "How it works", "Good to know"]} rows={compare} highlight="Wapzen Follow-ups" />
          <p>On the WhatsApp Business API, once 24 hours pass after the client’s last message, you can only send a pre-approved template, and Meta charges for it. Wapzen links your number like WhatsApp Web, so its follow-ups are ordinary messages about the actual job, with no template fees.</p>
        </>,
      },
    ]}
    faq={[
      { q: "How do I write a follow-up message after sending a quotation?", a: "Wait 2 to 3 days, name the job or product and quantity, offer to explain or adjust anything, and end with one easy question such as “shall we go ahead?”. Keep it to one or two sentences." },
      { q: "When should I follow up on a quotation?", a: "Two to three days after sending it is a common first follow-up, and again close to the quote’s validity date. In Wapzen you set the timing in your rules and the AI checks the date of every message." },
      { q: "Is there a free tool that follows up quotations on WhatsApp?", a: "Wapzen is fully free. Its Follow-ups page reads the chats on your existing WhatsApp number, finds quotations with no decision, and sends a short follow-up about the job or saves a draft for you. No card and no WhatsApp Business API." },
      { q: "Can the AI negotiate or give discounts?", a: "Only if your rules tell it exactly what it may offer. The sample rules have price objections drafted for the owner, and the AI is told never to invent discounts or deadlines." },
      { q: "Will the AI keep chasing a client who doesn’t answer?", a: "No. Wapzen sends at most one follow-up per client message, and it respects anyone who asks to stop." },
      { q: "Can it send the quotation PDF again?", a: "Follow-ups are text messages. Send a revised quotation PDF yourself, or let your chat agent send files you have uploaded when a client asks." },
      { q: "Which businesses use quotation follow-ups?", a: "Contractors, renovation and interior design firms, solar installers, AC and home service companies, printers, furniture makers, event services, and B2B suppliers and wholesalers." },
    ]}
    sources={[
      { label: "Meta for Developers: WhatsApp Business Platform pricing", href: "https://developers.facebook.com/docs/whatsapp/pricing" },
      { label: "WhatsApp Business Messaging Policy", href: "https://business.whatsapp.com/policy" },
    ]}
    related={["/blog/whatsapp-ai-sales-agent", "/blog/real-estate-follow-up-messages"]}
    product="/free-whatsapp-chatbot"
    cta={{ heading: <>Stop losing quotes to “will revert”.<br /><span>Fully free, on your business WhatsApp.</span></>, body: "Sign up, link your number, paste your follow-up rules and press Preview. No card and no Meta API key." }}
  />;
}

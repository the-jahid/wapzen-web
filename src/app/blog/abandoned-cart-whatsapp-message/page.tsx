import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import { blogPost } from "@/lib/blogPosts";
import { InlineCta, Note, RowTable } from "@/components/blog/BlogPost";
import { FollowUpReview, JobBoard, PlaybookPost, PromptFile, SetupSteps, Templates, type ReviewItem } from "@/components/blog/PlaybookPost";

// Follow-ups series (2026-11-29), see real-estate-follow-up-messages for the product facts.
// Autocomplete (US/IN/GB): "abandoned cart whatsapp" 10/10 ("abandoned cart whatsapp message",
// "... message template", "... message shopify", "abandoned cart recovery whatsapp",
// "shopify abandoned cart whatsapp"). Honesty: Wapzen doesn't see website or Shopify carts.
// It follows up WhatsApp chats where a shopper asked, got prices or an order summary, and
// stopped; the post says so in its own chapter and FAQ. Baymard's 70.22% average (50 studies,
// list updated 22 Sep 2025) confirmed by web search 2026-11-29.
const href = "/blog/abandoned-cart-whatsapp-message";
const post = blogPost(href);

export const metadata: Metadata = pageMetadata({ title: post.title, description: post.description, path: href, article: { publishedTime: post.published, modifiedTime: post.updated } });

const review: ReviewItem[] = [
  { quiet: "20 h", who: "Shopper who asked for the black sneakers in size 42", last: "How much with delivery to Dhanmondi?", outcome: "sent", reason: "Got the price and delivery charge, then stopped replying. The rules say follow up after 12 hours.", message: "Hi Rafi, the black sneakers in size 42 are still in stock 👟 With delivery to Dhanmondi it’s 3,450 taka, cash on delivery. Shall I place the order for you?" },
  { quiet: "14 h", who: "Customer who got an order summary", last: "Wait, let me check with my sister", outcome: "sent", reason: "The order summary was sent but never confirmed. One reminder is due.", message: "Hi Nadia, your order is ready to go: 2 cotton kurtis (M), 2,600 taka with delivery. Just reply YES to confirm, or tell me what to change." },
  { quiet: "2 h", who: "Shopper comparing colours", last: "Send me the blue one photo", outcome: "skipped", reason: "Only 2 hours since our last message." },
  { quiet: "1 d", who: "Customer who already ordered", last: "Ok confirmed, thank you!", outcome: "skipped", reason: "The order was confirmed. Nothing to follow up." },
  { quiet: "3 d", who: "Shopper who said it’s too expensive", last: "Too costly for me", outcome: "draft", reason: "Price objection. The rules say draft these for the owner, because only the owner can offer a discount.", message: "Hi Tania, totally understand. If it helps, the same bag in canvas is 1,200 taka. Want a photo?" },
  { quiet: "2 d", who: "Customer", last: "Don’t message me again", outcome: "skipped", reason: "The customer asked not to be contacted." },
];

const rules = `Follow up with shoppers who were close to buying and stopped replying.
- Wait 12 hours after our last message.
- If they asked about a product and got the price, remind them of that exact product, the price we gave and that it's in stock if our last message said so. Ask if they'd like to order.
- If we sent an order summary and they never confirmed, show the summary again in one line and ask them to reply YES or tell us what to change.
- If they said it's too expensive or asked for a discount: write a draft, don't send. Only I decide on discounts.
- Skip anyone who confirmed an order, said they bought elsewhere, isn't interested, or asked us to stop.
- Never invent discounts, free delivery, stock or delivery dates. Use only prices already given in the chat.
- One or two short sentences, friendly, one emoji at most, in the customer's language.`;

const templates = [
  { title: "Product asked about, no order", when: "12 to 24 hours after you sent the price", text: "Hi Rafi, the black sneakers in size 42 are still in stock 👟 3,450 taka with delivery. Shall I book them for you?" },
  { title: "Order summary not confirmed", when: "A few hours to a day later", text: "Hi Nadia, your order is ready: 2 cotton kurtis (M), 2,600 taka with delivery. Reply YES to confirm, or tell me what to change." },
  { title: "Low stock (only when true)", when: "When the item really is running out", text: "Hi Sam, only 2 of the linen shirts you liked are left in your size. Want me to keep one for you until tonight?" },
  { title: "Size or colour help", when: "When they asked about fit and went quiet", text: "Hi Leila, not sure about the size? Send me your usual size in another brand and I’ll tell you which one fits best." },
  { title: "Payment not finished", when: "When they chose bank transfer and didn’t send it", text: "Hi Arjun, just checking whether the payment for your order went through. Need the account details again?" },
  { title: "Alternative product", when: "When the item they wanted sold out", text: "Hi Tania, the tan bag sold out, sorry! The same style in black is in stock at 1,800 taka. Shall I send a photo?" },
  { title: "Cash on delivery confirmation", when: "Before you dispatch a COD order", text: "Hi Rafi, confirming your cash on delivery order: black sneakers, size 42, 3,450 taka, delivered tomorrow. Reply YES and we’ll send it." },
];

const compare = [
  ["Shopify or store abandoned cart apps", "App fee, plus Meta template fees on the API", "Website checkouts started by shoppers who left their number", "Sees the cart, but only sends fixed templates"],
  ["WhatsApp Business API platforms", "Plan fee plus Meta fees per marketing template", "Pre-approved templates once the 24-hour window has closed", "Needs a Business API number and template approval"],
  ["Following up by hand", "Free", "You scroll back through chats and type each reminder", "Easy to forget when orders are busy"],
  ["Wapzen Follow-ups", "Fully free, no card", "AI reads each WhatsApp chat and writes a follow-up about the product discussed", "Works on WhatsApp chats, not website carts"],
];

export default function AbandonedCartWhatsAppMessagePage() {
  return <PlaybookPost
    href={href}
    heading={<>Abandoned cart WhatsApp messages.<br /><span>Win back shoppers who went quiet, with AI follow-ups.</span></>}
    lead="On WhatsApp, a lost sale rarely looks like an abandoned checkout. It looks like a shopper who asked the price, got photos, said “let me think” and never came back. This playbook shows how online stores, Instagram shops and COD sellers follow up those chats with Wapzen’s AI, with abandoned cart WhatsApp message templates you can copy."
    answer={{
      title: "The short answer",
      body: <>An abandoned cart WhatsApp message reminds a shopper of the exact product they wanted, the price, and asks one question: “shall I place the order?”. <strong>Wapzen’s Follow-ups</strong> sends these for chats on your own WhatsApp number: its AI reads each conversation, spots shoppers who stopped before ordering or never confirmed their order summary, and sends one short, personal reminder, or saves a draft for you. <strong>Wapzen is fully free</strong>, with no card, no Business API and no template fees.</>,
      specs: [["Price", "Fully free, no card"], ["Works on", "Your current WhatsApp number"], ["Recovers", "Chats that stopped before the order"], ["Never spams", "One follow-up per customer message"]],
    }}
    chapters={[
      {
        id: "what",
        title: "What an abandoned cart looks like on WhatsApp",
        body: <>
          <p>The Baymard Institute puts the average online shopping cart abandonment rate at 70.22%, across 50 studies. Sellers who take orders on WhatsApp lose sales the same way, just in a different shape. The “abandoned cart” is a chat:</p>
          <ul>
            <li><strong>Price asked, no order:</strong> “How much is this?” “1,800 taka.” …silence.</li>
            <li><strong>Order summary never confirmed:</strong> your agent read the order back, and the shopper never said yes.</li>
            <li><strong>Payment not finished:</strong> they chose bank transfer or mobile money and didn’t send it.</li>
            <li><strong>Stuck on a detail:</strong> size, colour, delivery time, “let me ask my husband”.</li>
          </ul>
          <p>Each of these shoppers already wanted the product. A friendly reminder a few hours later, about <em>that</em> product at <em>that</em> price, wins a good share of them back. The hard part is doing it for every chat, every day.</p>
          <Note>Wapzen works on your WhatsApp chats. It doesn’t see carts left on your website or Shopify checkout. For those, a store app that captures the shopper’s number at checkout is the right tool; Wapzen covers the sales that happen in chat.</Note>
        </>,
      },
      {
        id: "how",
        title: "How Wapzen follows up abandoned chats",
        body: <>
          <ol>
            <li><strong>Write your rules</strong> on the Follow-ups page in plain words: who to follow up, after how long, and what to say.</li>
            <li><strong>Choose how often to check</strong>: every 6, 12, 24 or 48 hours, or your own interval. Online stores often pick 12 hours.</li>
            <li><strong>The AI reads each chat</strong> with the times of the messages and decides whether your rules call for a follow-up now. Every decision comes with a short reason.</li>
            <li><strong>It writes a reminder</strong> that names the product and the price already given in the chat, in the shopper’s language.</li>
            <li><strong>Preview first, then automate</strong>: Preview shows drafts without sending. Edit and send them one by one, then switch on automatic sending when you’re happy.</li>
          </ol>
          <p>When the shopper replies “yes”, your <Link href="/blog/whatsapp-order-taking-chatbot">AI order-taking agent</Link> carries on in the same chat, confirms the order and saves it to your Orders page.</p>
          <InlineCta title="Recover WhatsApp sales you’re losing to silence" body="Fully free, on the number your shoppers already message. No card, no Meta API key." />
        </>,
      },
      {
        id: "review",
        title: "One follow-up check at an online store",
        body: <>
          <p>A made-up fashion seller with the rules below. Green was sent, amber is a draft for the owner, grey was skipped. The left column is how long the shopper had been quiet.</p>
          <FollowUpReview items={review} caption="An illustrative follow-up check at a made-up online store. Shoppers, products and prices are invented." />
          <p>Two sales back in play, a price objection left to the owner, and the shopper who already ordered and the one who asked to stop were both left alone.</p>
        </>,
      },
      {
        id: "templates",
        title: "Abandoned cart WhatsApp message templates",
        body: <>
          <p>Copy these for manual follow-ups or paste them into your rules as tone examples. Swap in your products, prices and currency:</p>
          <Templates items={templates} />
          <p>Keep urgency honest. “Only 2 left” works because it’s true; a fake countdown teaches shoppers to ignore you. The sample rules tell the AI never to invent stock, discounts or delivery dates.</p>
        </>,
      },
      {
        id: "rules",
        title: "Follow-up rules for online stores",
        body: <>
          <PromptFile name="online-store-follow-up-rules.txt" text={rules} />
          <Note>Follow-ups take business facts from your chat agent’s instructions, these rules and the chat itself. They don’t search your Knowledge Base, so write any offer you want mentioned straight into the rules, for example “free delivery on orders over 3,000 taka this week”.</Note>
        </>,
      },
      {
        id: "setup",
        title: "Set it up in 20 minutes",
        body: <>
          <SetupSteps items={[
            { title: "Sign up free and link your shop’s WhatsApp", time: "5 min", body: <>Scan the QR code from WhatsApp › Linked devices, or use the 8-character pairing code. Your phone keeps working.</> },
            { title: "Set up your chat agent", time: "10 min", body: <>Give it your products, prices and delivery charges, and switch on <strong>Take Order</strong> so it can confirm orders. The <Link href="/blog/whatsapp-cod-order-confirmation">COD confirmation guide</Link> shows the flow.</> },
            { title: "Paste your follow-up rules", time: "3 min", body: <>Open Follow-ups, pick your number, paste the rules above and choose 12 hours.</> },
            { title: "Preview, then switch on", time: "2 min", body: <>Read the drafts and reasons, send a few by hand, and switch on <strong>Send follow-ups automatically</strong>.</> },
          ]} />
        </>,
      },
      {
        id: "split",
        title: "What to automate and what to keep",
        body: <>
          <JobBoard columns={[
            { tone: "ai", title: "Send automatically", note: "Safe, factual reminders", items: ["Price given, no order", "Order summary not confirmed", "Size or colour question left open", "Payment not finished"] },
            { tone: "request", title: "Draft for you", note: "Write “draft, don’t send”", items: ["Price objections and discount requests", "Bulk or wholesale enquiries", "Unhappy customers"] },
            { tone: "team", title: "Do it yourself", note: "Switch the AI off in that chat", items: ["Refunds and returns", "Delivery problems", "Custom orders"] },
          ]} />
        </>,
      },
      {
        id: "compare",
        title: "WhatsApp abandoned cart recovery options compared",
        body: <>
          <RowTable caption="Ways to recover abandoned carts and chats on WhatsApp" firstColumn="Option" columns={["Cost", "What it follows up", "Good to know"]} rows={compare} highlight="Wapzen Follow-ups" />
          <p>On the WhatsApp Business API, a business can only reply freely for 24 hours after the customer’s last message. After that, every reminder has to be a pre-approved template, and Meta charges marketing templates per message. Wapzen links your number like WhatsApp Web and doesn’t use the API, so its follow-ups are ordinary chat messages with no Meta fees.</p>
        </>,
      },
    ]}
    faq={[
      { q: "What is an abandoned cart WhatsApp message?", a: "A short reminder sent on WhatsApp to a shopper who showed interest but didn’t finish buying. It names the product and price and asks if they’d like to order. On WhatsApp-first stores the “cart” is usually a chat that stopped after the price was given or before the order was confirmed." },
      { q: "Is there a free tool to send abandoned cart reminders on WhatsApp?", a: "Wapzen is fully free. Its Follow-ups page reads the chats on your existing WhatsApp number, finds shoppers who stopped before ordering, and sends one short, personal reminder or saves it as a draft for you. No card, no Business API and no template fees." },
      { q: "Does Wapzen recover Shopify or website abandoned carts?", a: "No. Wapzen follows up WhatsApp chats, not website checkouts. For Shopify carts, use a store app that captures the shopper’s number at checkout." },
      { q: "When should I send an abandoned cart message on WhatsApp?", a: "Within a day while the shopper still remembers the product. Many sellers use 12 to 24 hours after their last message. In Wapzen you set the wait in your rules and how often chats are checked." },
      { q: "Will the AI keep sending reminders?", a: "No. Wapzen sends at most one follow-up per customer message, skips closed and paused chats and groups, and respects anyone who asks to stop." },
      { q: "Can the AI offer a discount in the follow-up?", a: "Only if your rules tell it to, with the exact offer. The AI is told never to invent discounts, stock or delivery dates. Many stores have price objections drafted for the owner instead." },
      { q: "Do follow-ups reply in the customer’s language?", a: "Yes. Follow-ups are written in the language of the customer’s latest message, unless your agent’s instructions require one fixed language." },
    ]}
    sources={[
      { label: "Baymard Institute: cart abandonment rate statistics", href: "https://baymard.com/lists/cart-abandonment-rate" },
      { label: "Meta for Developers: WhatsApp Business Platform pricing", href: "https://developers.facebook.com/docs/whatsapp/pricing" },
      { label: "WhatsApp Business Messaging Policy", href: "https://business.whatsapp.com/policy" },
    ]}
    related={["/blog/whatsapp-order-taking-chatbot", "/blog/whatsapp-cod-order-confirmation"]}
    product="/free-whatsapp-chatbot"
    cta={{ heading: <>Turn “let me think” into orders.<br /><span>Fully free, on your shop’s WhatsApp.</span></>, body: "Sign up, link your number, paste your follow-up rules and press Preview. No card and no Meta API key." }}
  />;
}

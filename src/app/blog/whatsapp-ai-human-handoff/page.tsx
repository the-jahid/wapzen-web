import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import { blogPost } from "@/lib/blogPosts";
import { Comparison } from "@/components/marketing/MarketingPage";
import { BlogPost, InlineCta, Note } from "@/components/blog/BlogPost";

// Written for AI answers (AI Mode, ChatGPT, Perplexity). Search Console, 6 Nov to
// 4 Dec 2026: long chat-style prompts like "customers ask the same questions about
// our services, pricing, and availability every day on whatsapp. how can we
// automatically handle routine inquiries but escalate booking requests to staff?"
// (57 impressions at 2.7), "...pass serious inquiries to the sales team... non-robotic
// ai?" (13 at 5), "...seamlessly transfers complex cases to staff, and maintains
// conversation history... smart human escalation?" (9 at 7.8) all landed on
// /blog/whatsapp-ai-auto-reply-customer-conversations, which wasn't written for them.
// Wapzen facts from whiskey main 0073627 (2026-12-06): call_human + Human Intervention
// card (src/whatsapp/human-alert.ts: alert text, 30-minute cooldown unless new details,
// AI-off-after switch on by default, 1:1 chats only), send_to_team (owner-send.ts),
// turn_off_ai + phone "AI off"/"AI on" (ai-off.ts, switch off by default), per-contact
// AI switch. Appointment booking is NOT live, so the post escalates bookings instead.
// Competitor handoff facts from their pricing pages read 2026-12-06.
const href = "/blog/whatsapp-ai-human-handoff";
const post = blogPost(href);

export const metadata: Metadata = pageMetadata({ title: post.title, description: post.description, path: href, article: { publishedTime: post.published, modifiedTime: post.updated } });

const split = [
  ["Prices and packages", "AI answers", "From your price list, word for word"],
  ["Opening hours, location, parking", "AI answers", "Same answer every time"],
  ["“Do you have a slot on Saturday?”", "AI answers what it knows, then hands over", "It gives your usual hours; a person confirms the exact slot"],
  ["Booking or rescheduling a visit", "Person", "AI collects name, service and preferred time first"],
  ["Custom quote or bulk order", "Person", "AI collects quantity, address and deadline first"],
  ["Complaint, refund, damaged item", "Person, straight away", "AI apologises once and calls the team"],
  ["“Can I talk to a human?”", "Person, straight away", "Never argue with this request"],
  ["Medical, legal or money advice", "Person", "AI never guesses here"],
];

const tools = [
  ["Who it suits", "Businesses with a WATI team inbox", "Teams on many channels", "Eligible WhatsApp Business app users", "Any business on its own number"],
  ["Where handoff sits", "Astra AI agents with human hand-off, listed on Pro", "AI Agents from the Growth plan", "Built in: it hands the chat to you", "Human Intervention card on the agent"],
  ["How the team hears", "Team inbox and routing", "Inbox assignment and workflows", "In the app", "WhatsApp alert to a team number, plus a “Human needed” chat"],
  ["Price to get it (checked 6 Dec 2026)", "Pro: $99 a month, billed annually", "Growth: $159 a month, billed annually", "Free to start in the app", "Fully free"],
  ["Needs the Business API", "Yes", "Yes", "No, it’s in the app", "No, and no Meta API key"],
];

const faqs = [
  { q: "Can AI answer routine WhatsApp questions and hand complex ones to staff?", a: "Yes. An AI agent answers questions about prices, services, hours and availability from your own information. When a chat needs a person, such as a booking, a complaint or a custom quote, it alerts your team on WhatsApp and stops replying in that chat so a person can take over." },
  { q: "What is human handoff in a WhatsApp chatbot?", a: "Human handoff, also called human escalation or live agent transfer, is the moment the AI stops and a person takes over the same chat. Good handoff tells the team who needs help and why, tells the customer what happens next, and keeps the AI out of the chat until the person is done." },
  { q: "How does the team know a chat needs them?", a: "In Wapzen, the agent sends a WhatsApp alert to the team number you choose. It includes the customer's name, number, a wa.me link to the chat, the reason and their last message. The chat is also marked Human needed in the dashboard." },
  { q: "Does the AI stop replying after it hands over?", a: "By default, yes. In Wapzen the switch “Turn the AI off for that customer after calling a person” is on, so the AI tells the customer someone will take over and then stays quiet in that chat. The rest of your customers still get AI replies. Turn the AI back on for that chat when you're done." },
  { q: "Can customers ask for a human themselves?", a: "Yes. Write it in the handoff rules, for example “when the customer asks for a person”. You can also switch on “Turn the AI off when asked” so the AI stops in that chat as soon as the customer asks it to." },
  { q: "Can I take over a chat from my phone?", a: "Yes. Reply from the WhatsApp app on your phone or from the Wapzen dashboard. To stop the AI in that chat from your phone, type “AI off” in it, and “AI on” to bring it back, once “Turn the AI off when asked” is switched on. The customer sees that message, like any message you send." },
  { q: "Does the AI keep the conversation history after handoff?", a: "Yes. The whole chat stays on the conversation in the dashboard, including messages you send from your phone. When the AI is switched back on, it remembers what was said earlier in that chat." },
  { q: "Can the AI send the customer's details to my sales team?", a: "Yes. Write in the instructions what to collect and which WhatsApp number to send it to, for example “after you have the name, service and preferred day, send them to +44 7700 900123”. The agent sends the details to that number." },
  { q: "Will the AI sound robotic?", a: "Not if you write its instructions in your own voice and keep replies short. Tell it to answer in the customer's language. It remembers the conversation, so it doesn't ask again for details the customer already gave." },
  { q: "Is it safe to put AI on my WhatsApp number?", a: "Yes. Wapzen links your number as a device, the same way WhatsApp Web does. It never asks for your password, your number stays on your phone, and you can unlink it any time from Linked devices. The AI answers only from the information you give it, and you can switch it off for any chat." },
  { q: "Do I need the WhatsApp Business API or a Meta API key?", a: "No. Wapzen works on the WhatsApp or WhatsApp Business number you already use. There's no Business API, no Meta API key and no Meta verification." },
  { q: "How much does it cost?", a: "Wapzen is fully free, with no credit card. WATI lists human hand-off on its Pro plan at $99 a month billed annually, and respond.io starts AI Agents on Growth at $159 a month billed annually, before Meta's message fees." },
];

const sources = [
  { label: "WATI pricing (main plans and Astra)", href: "https://www.wati.io/pricing" },
  { label: "WATI Astra pricing", href: "https://www.wati.io/products/astra/pricing/" },
  { label: "respond.io pricing", href: "https://respond.io/pricing" },
  { label: "Meta: Introducing Meta Business Agent (3 June 2026)", href: "https://about.fb.com/news/2026/06/meta-business-agent/" },
];

const sections = [
  {
    id: "short-answer",
    title: "Can AI handle routine WhatsApp questions and escalate the rest?",
    body: <>
      <p><strong>Yes.</strong> A WhatsApp AI agent can answer the questions you get every day, such as prices, services, opening hours and availability, from information you write once. When a chat needs a person, it stops, tells the customer someone is coming, and alerts your team on WhatsApp with the customer’s details and the reason.</p>
      <p>That split is the whole job. The AI takes the repeat questions, and your staff only see the chats that need a person: bookings, complaints, custom quotes and anyone who asks for a human. In most small businesses the repeat questions are the bulk of the inbox.</p>
    </>,
  },
  {
    id: "what-to-escalate",
    title: "What to automate and what to hand to a person",
    body: <>
      <p>Decide this before you set anything up. Write it as a list of situations, not a list of keywords, because customers never use the exact word you expect.</p>
      <Comparison caption="What the AI answers and what goes to your team" columns={["Who handles it", "How"]} rows={split} />
      <p>A useful rule: <strong>if a wrong answer costs you money or trust, hand it over.</strong> If the answer is the same every time, let the AI give it.</p>
    </>,
  },
  {
    id: "how-handoff-works",
    title: "How a good handoff works, step by step",
    body: <>
      <ol>
        <li><strong>The AI spots the situation</strong> from your rules, such as “wants to book”, “is unhappy” or “asks for a person”.</li>
        <li><strong>It collects the basics first,</strong> so your team doesn’t have to ask again: name, what they want, and when.</li>
        <li><strong>It alerts the team</strong> with who, why and a link to the chat.</li>
        <li><strong>It tells the customer what happens next,</strong> for example “I’ve passed this to Sara, she’ll reply here shortly”.</li>
        <li><strong>It goes quiet in that chat,</strong> so it doesn’t talk over your staff.</li>
        <li><strong>A person replies</strong> in the same WhatsApp chat, with the full history on screen.</li>
        <li><strong>The AI comes back on</strong> for that customer when the person is done.</li>
      </ol>
      <p>Most complaints about chatbots come from a missing step: the bot keeps answering after a human joined (step 5), or the customer is never told anyone is coming (step 4).</p>
    </>,
  },
  {
    id: "set-up-wapzen",
    title: "How to set up human handoff in Wapzen",
    body: <>
      <ol>
        <li><strong>Sign up free and link your number</strong> with a QR code or pairing code. It works on a personal or Business number.</li>
        <li><strong>Write the agent’s instructions:</strong> your services, prices, hours and policies. This is what it answers from.</li>
        <li><strong>Open the Human Intervention card</strong> and switch it on. In “When to call a person”, write your handoff list in plain words.</li>
        <li><strong>Add a team WhatsApp number</strong> to receive alerts. It’s checked on WhatsApp before it saves. Without a number, the chat is still marked Human needed and the AI still steps back.</li>
        <li><strong>Keep “Turn the AI off for that customer after calling a person” on</strong> (it’s on by default) so the AI doesn’t talk over your team.</li>
        <li><strong>Optional: switch on “Turn the AI off when asked”</strong> in Agent Rules, so a customer who asks for a human gets one at once, and you can type “AI off” or “AI on” in any chat from your phone.</li>
        <li><strong>Test it</strong> from another phone: ask a price, then ask to book, then complain. Check the alert arrives and the AI goes quiet.</li>
      </ol>
      <h3>What the team alert looks like</h3>
      <p>The alert arrives as a normal WhatsApp message on the team number. It shows the customer’s name and number, a wa.me link that opens the chat, the reason the AI gave, and the customer’s last message. It ends with a line saying whether the AI has stopped in that chat or is still replying.</p>
      <p>To avoid flooding your team, Wapzen sends one alert per chat every 30 minutes, unless the customer adds new details, which are always passed on.</p>
      <InlineCta title="Let AI answer the repeat questions" body="Wapzen is fully free. Link your number, write your handoff rules, and your team only gets the chats that need them." />
    </>,
  },
  {
    id: "sample-rules",
    title: "Sample handoff rules you can copy",
    body: <>
      <p>Paste this into “When to call a person” and change it to fit your business:</p>
      <blockquote>
        <p>Call a person when the customer wants to book, change or cancel an appointment, after you have their name, the service and the day they prefer. Call a person for any complaint, refund or damaged item. Call a person when they ask for a custom price, a group booking or a discount. Call a person when they ask to talk to someone. Call a person if you are not sure of the answer. Never call a person for prices, hours, location or what a service includes: answer those yourself.</p>
      </blockquote>
      <p>To send collected details straight to a colleague instead, write it in the agent’s instructions:</p>
      <blockquote>
        <p>When someone wants a quote, ask for their name, what they need, the quantity and their city. Then send these details to +44 7700 900123.</p>
      </blockquote>
      <p>Use your own team number. The agent only sends to numbers written in your instructions or in the Human Intervention card.</p>
    </>,
  },
  {
    id: "other-tools",
    title: "How other WhatsApp tools handle handoff",
    body: <>
      <Comparison caption="Human handoff in four WhatsApp AI tools" columns={["WATI", "respond.io", "Meta Business Agent", "Wapzen"]} rows={tools} />
      <p>WATI and respond.io suit larger teams that want a shared inbox, routing rules and many seats, and they run on the WhatsApp Business API, so Meta’s message fees apply on top. Meta Business Agent is the official in-app option for businesses that can see it in their Tools tab; see <Link href="/blog/whatsapp-business-ai-agent">Meta Business Agent explained</Link>.</p>
      <p>Wapzen suits a business that wants this on the number it already uses, with alerts on WhatsApp instead of a new inbox to watch. It has one chat agent per account and no team seats, so a large team that needs assignment rules will be better served by an inbox tool.</p>
    </>,
  },
  {
    id: "reliable",
    title: "How to make it reliable",
    body: <>
      <ul>
        <li><strong>Give it every fact it needs.</strong> Most wrong answers come from missing information, not from the AI. Upload your price list or menu as a knowledge base.</li>
        <li><strong>Add “if you are not sure, call a person”</strong> to your rules. A handoff is better than a guess.</li>
        <li><strong>Test ten real questions</strong> from last month before going live, including two angry ones.</li>
        <li><strong>Read the handed-over chats every week.</strong> If the same question keeps reaching your team, add the answer to the instructions.</li>
        <li><strong>Answer handed-over chats quickly.</strong> The customer was told a person is coming; the AI’s good work is lost if nobody replies.</li>
      </ul>
      <p>For more examples of what to automate, see <Link href="/blog/whatsapp-ai-auto-reply-customer-conversations">12 customer chats you can automate</Link>. For bookings, see <Link href="/blog/whatsapp-appointment-booking">WhatsApp appointment booking</Link>.</p>
      <Note>Wapzen is an independent product, not made by Meta or WhatsApp. It links your number as a device, like WhatsApp Web, so it needs no WhatsApp Business API and no Meta API key. Unlink it any time from Linked devices on your phone.</Note>
    </>,
  },
];

export default function WhatsAppAiHumanHandoffPage() {
  return <BlogPost
    href={href}
    heading={<>WhatsApp AI with human handoff<br /><span>Answer the routine, escalate the rest.</span></>}
    lead="Customers ask the same WhatsApp questions about prices, services and availability every day. Here’s how to let AI answer those, hand bookings, complaints and anything unusual to your staff with the details already collected, and keep the AI quiet while a person takes over."
    summary={{
      title: "Quick answer",
      items: [
        <><strong>Yes, AI can do both:</strong> answer routine questions from your information and hand complex chats to a person.</>,
        <><strong>Good handoff:</strong> collect the basics, alert the team with the reason, tell the customer, and stop replying in that chat.</>,
        <><strong>In Wapzen</strong> the alert goes to your team’s WhatsApp, the chat is marked Human needed, and it’s fully free.</>,
      ],
    }}
    sections={sections}
    faq={faqs}
    sources={sources}
    related={["/blog/whatsapp-ai-auto-reply-customer-conversations", "/blog/whatsapp-appointment-booking"]}
    product="/whatsapp-ai-customer-service"
    cta={{ heading: <>Your team handles the hard chats.<br /><span>AI handles the rest, free.</span></>, body: "Wapzen is fully free: an AI agent on the WhatsApp number you already use, with handoff alerts to your team. No Business API and no Meta API key." }}
  />;
}

import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import { blogPost } from "@/lib/blogPosts";
import { InlineCta, Note, RowTable } from "@/components/blog/BlogPost";
import { FollowUpReview, JobBoard, PlaybookPost, PromptFile, SetupSteps, Templates, type ReviewItem } from "@/components/blog/PlaybookPost";

// Follow-ups series (2026-11-29), see real-estate-follow-up-messages for the product facts.
// Keyword pick: web search named clinics among the heaviest WhatsApp follow-up users;
// autocomplete (US/IN/GB/AE/NG) put "dental recall" first of 28 follow-up seeds (12: "dental
// recall text message sample", "dental recall messages", "dental reminder messages", "dental
// recall sms templates", "dentist reminder message"). NICE CG19 facts (adults 3 to 24 months,
// under-18s up to 12 months) checked by web search 2026-11-29 on nice.org.uk and NHS England.
// Honesty: follow-ups work from WhatsApp chats, not practice software, so a recall reaches
// patients whose chat is in Wapzen; no clinical advice in follow-ups.
const href = "/blog/dental-recall-messages";
const post = blogPost(href);

export const metadata: Metadata = pageMetadata({ title: post.title, description: post.description, path: href, article: { publishedTime: post.published, modifiedTime: post.updated } });

const review: ReviewItem[] = [
  { quiet: "2 d", who: "Patient who asked to book a cleaning", last: "Can I come for scaling next week? How much?", outcome: "sent", reason: "Got the price and two free times but never picked one. The rules say follow up unbooked requests after 24 hours.", message: "Hi Amina, just checking whether you’d still like your cleaning next week. Tuesday 10 am and Thursday 4 pm are both still free. Which suits you?" },
  { quiet: "1 d", who: "Patient who had a tooth extracted yesterday", last: "Thank you doctor, see you", outcome: "sent", reason: "Had an extraction yesterday. The rules ask for one friendly check-in the next day.", message: "Hi Karim, hope you’re feeling okay after yesterday’s extraction. If anything worries you, reply here and the clinic will get back to you." },
  { quiet: "6 mo", who: "Patient last seen for a check-up", last: "Thanks, see you in 6 months 😊", outcome: "sent", reason: "Six months since the check-up and the patient agreed to come back. The recall rule applies.", message: "Hi Sofia, it’s been six months since your last check-up at Demo Smile Dental. Would you like to book your next one? Reply with a day that suits you." },
  { quiet: "3 d", who: "Patient who received a treatment plan", last: "Implant is expensive, let me think", outcome: "draft", reason: "A patient weighing an expensive treatment. The rules say draft these for the dentist.", message: "Hi David, happy to go through the implant plan again or talk about the payment options. Would a short call with Dr. Rahman help?" },
  { quiet: "5 h", who: "Patient asking about whitening", last: "Ok I will let you know", outcome: "skipped", reason: "Only 5 hours since our last message." },
  { quiet: "2 d", who: "Patient in pain", last: "My tooth hurts a lot since last night", outcome: "skipped", reason: "AI replies are paused for this conversation; the clinic team has taken it over." },
  { quiet: "4 d", who: "Patient who moved city", last: "I moved to Chittagong, please remove me", outcome: "skipped", reason: "The patient asked not to be contacted." },
];

const rules = `You write follow-ups for Demo Smile Dental. Sign as "Demo Smile Dental".
1. Booking requests: if a patient asked to book and never picked a time, follow up once after 24 hours. Mention the treatment they asked about and ask which day suits them.
2. After treatment: the day after an extraction, root canal or implant, send one short check-in: hope you're feeling okay, reply here if anything worries you. Never give medical advice or tell them what to take.
3. Recall: if a patient's last visit was a check-up or cleaning and 6 months have passed (or the time the dentist said in the chat), invite them to book their next check-up.
4. Treatment plans over 20,000 taka (implants, braces, crowns): draft only, don't send. Dr. Rahman follows these up personally.
5. Skip: patients in pain or with an emergency (the team handles them), anyone who booked a time, said they moved or went elsewhere, or asked us to stop.
6. Never mention diagnoses, X-ray findings or another patient. Never invent prices, free slots or discounts.
Two sentences at most, warm and simple, in the patient's language.`;

const templates = [
  { title: "6-month recall message", when: "Six months after a check-up", text: "Hi Sofia, it’s been six months since your last check-up at Demo Smile Dental 🦷 Would you like to book your next one? Reply with a day that suits you." },
  { title: "Overdue recall (gentle)", when: "When a patient is past their recall by a few months", text: "Hi Imran, we haven’t seen you for a while and your check-up is due. We have early morning and evening slots this week. Shall we book one?" },
  { title: "Unbooked appointment request", when: "A day after a patient asked but didn’t pick a time", text: "Hi Amina, would you still like your cleaning next week? Tuesday 10 am and Thursday 4 pm are free. Which suits you?" },
  { title: "Post-treatment check-in", when: "The day after an extraction or root canal", text: "Hi Karim, hope you’re feeling okay after yesterday’s treatment. If anything worries you, reply here and the clinic will get back to you." },
  { title: "Treatment plan follow-up", when: "A few days after you shared a plan and price", text: "Hi David, any questions about the treatment plan? Happy to explain the steps or the payment options. Just reply here." },
  { title: "Appointment reminder", when: "The day before a booked visit", text: "Hi Sofia, a reminder of your check-up tomorrow at 10 am at Demo Smile Dental, House 12, Road 5. Reply here if you need to change the time." },
  { title: "Missed appointment", when: "Same day, after a no-show", text: "Hi Imran, we missed you at today’s 4 pm appointment. No problem. Would you like to pick a new time this week?" },
  { title: "Child’s check-up recall", when: "When a parent booked for a child before", text: "Hi Mrs. Akter, Rayan’s next dental check-up is due. We have after-school slots on Monday and Wednesday. Shall we book one?" },
];

const compare = [
  ["Practice software recall reminders (SMS/email)", "Part of the software plan, SMS often charged per message", "Fixed reminders from your patient list, usually SMS or email", "Sees every patient, but sends the same text to all"],
  ["WhatsApp Business API platform", "Plan fee plus Meta template fees", "Pre-approved templates once 24 hours have passed", "Template approval needed for each recall wording"],
  ["Receptionist following up by hand", "Staff time", "Scroll WhatsApp, remember who is due, type each message", "Recalls slip when the front desk is busy"],
  ["Wapzen Follow-ups", "Fully free, no card", "AI reads each WhatsApp chat and writes a recall or check-in about the visit discussed", "Works from WhatsApp chats, not your patient records"],
];

export default function DentalRecallMessagesPage() {
  return <PlaybookPost
    href={href}
    heading={<>Dental recall messages on WhatsApp.<br /><span>Templates, plus AI follow-ups that bring patients back.</span></>}
    lead="Dental practices lose patients quietly: a check-up nobody booked, a treatment plan nobody chased, a request that never got a time. This playbook gives you dental recall messages and reminder templates to copy, and shows how Wapzen’s AI reads each patient’s WhatsApp chat and sends the right recall or check-in on your clinic’s own number."
    answer={{
      title: "The short answer",
      body: <>A dental recall message invites a patient back for their next check-up when it’s due, names your clinic and asks them to pick a time. On WhatsApp, the best ones also follow up on unbooked requests and treatment plans. <strong>Wapzen’s Follow-ups</strong> does this on your clinic’s existing WhatsApp number: you write the rules in plain words, and its AI reads each chat, works out who is due, and sends a short, personal message or saves a draft for the dentist. <strong>Wapzen is fully free</strong>, with no card and no WhatsApp Business API.</>,
      specs: [["Price", "Fully free, no card"], ["Works on", "Your clinic’s WhatsApp number"], ["Follows up", "Recalls, requests, treatment plans"], ["Never spams", "One follow-up per patient message"]],
    }}
    chapters={[
      {
        id: "what",
        title: "What a dental recall is, and why WhatsApp works",
        body: <>
          <p>A <strong>recall</strong> is the practice inviting a patient back for their routine check-up. How often depends on the patient: the UK’s NICE guideline on dental recall sets the gap between check-ups from 3 to 24 months for adults and up to 12 months for under-18s, based on their risk. Many clinics use six months as a default.</p>
          <p>Recalls by letter, email or SMS are easy to ignore. In many countries patients already message their clinic on WhatsApp to ask prices and book, so a recall in the same chat, where they can simply reply “Tuesday morning”, gets far more answers.</p>
          <p>Recall is only one of four follow-ups a clinic needs:</p>
          <ul>
            <li><strong>Recall:</strong> the next check-up or cleaning is due.</li>
            <li><strong>Unbooked requests:</strong> a patient asked for an appointment but never picked a time.</li>
            <li><strong>Treatment plans:</strong> a patient got a plan and price for braces, implants or crowns and is “thinking about it”.</li>
            <li><strong>Post-treatment check-ins:</strong> a short “how are you feeling?” the day after an extraction or root canal.</li>
          </ul>
        </>,
      },
      {
        id: "how",
        title: "How Wapzen sends recalls and follow-ups",
        body: <>
          <ol>
            <li><strong>Write the rules</strong> on the Follow-ups page in plain words: which patients, after how long, and what to say.</li>
            <li><strong>Choose how often to check chats</strong>: every 6, 12, 24 or 48 hours, or your own interval. Clinics usually pick 24 hours.</li>
            <li><strong>The AI reads each patient’s chat</strong>, including the dates of every message, so it knows the last check-up was six months ago or the extraction was yesterday.</li>
            <li><strong>It decides and explains</strong>: follow up now or skip, with a one-line reason in the Review panel.</li>
            <li><strong>Preview, then automate</strong>: Preview drafts messages without sending anything. Edit and send them one by one, then switch on automatic sending.</li>
          </ol>
          <p>When a patient replies, your <Link href="/blog/whatsapp-chatbot-for-clinics-india">AI receptionist</Link> answers in the same chat and can take the booking request for your front desk to confirm.</p>
          <InlineCta title="Bring patients back on WhatsApp" body="Fully free, on the number your patients already message. No card, no Meta API key." />
        </>,
      },
      {
        id: "review",
        title: "One follow-up check at a dental clinic",
        body: <>
          <p>A made-up clinic using the rules below. Green was sent, amber is a draft for the dentist, grey was skipped. The left column is how long the patient had been quiet.</p>
          <FollowUpReview items={review} caption="An illustrative follow-up check at a made-up dental clinic. Patients, treatments and messages are invented." />
          <p>Three patients reminded, an implant plan left for the dentist to call about, and the patient in pain left with the team, who had switched the AI off in that chat.</p>
        </>,
      },
      {
        id: "templates",
        title: "Dental recall text message samples",
        body: <>
          <p>Copy these for WhatsApp or SMS, or paste a few into your rules as examples of your clinic’s tone:</p>
          <Templates items={templates} />
          <p>Keep recalls short, name the clinic, give one or two real times, and never mention a diagnosis or treatment details beyond what the patient already discussed in the chat.</p>
        </>,
      },
      {
        id: "rules",
        title: "Follow-up rules for dental clinics",
        body: <>
          <PromptFile name="dental-follow-up-rules.txt" text={rules} />
          <Note>Follow-ups take facts from your chat agent’s instructions, these rules and the chat itself, not from your Knowledge Base. If you want a recall to mention free slots or a seasonal offer, write them into the rules and keep them up to date.</Note>
        </>,
      },
      {
        id: "setup",
        title: "Set it up in 20 minutes",
        body: <>
          <SetupSteps items={[
            { title: "Sign up free and link the clinic’s WhatsApp", time: "5 min", body: <>Scan the QR code from WhatsApp › Linked devices on the reception phone, or link with an 8-character code. The phone keeps working.</> },
            { title: "Set up the AI receptionist", time: "10 min", body: <>Give it your treatments, prices, hours and booking rules so new patients get answers in seconds, day and night.</> },
            { title: "Paste the follow-up rules", time: "3 min", body: <>Open Follow-ups, pick the number, paste the rules above and check chats every 24 hours.</> },
            { title: "Preview, then switch on", time: "2 min", body: <>Read the drafts and reasons, send a few by hand, and switch on <strong>Send follow-ups automatically</strong> once they look right.</> },
          ]} />
          <p>Follow-ups see chats that came in through Wapzen. <strong>Import chats</strong> asks the clinic phone for the last 30 days of one-to-one chats so recent patients are checked too. For patients who have never messaged you on WhatsApp, keep using your practice software’s recall list.</p>
        </>,
      },
      {
        id: "split",
        title: "What the AI follows up, and what stays with the clinic",
        body: <>
          <JobBoard columns={[
            { tone: "ai", title: "The AI follows up", note: "Sent automatically under your rules", items: ["Check-up and cleaning recalls", "Appointment requests with no time picked", "Next-day check-ins after treatment", "Missed appointments"] },
            { tone: "request", title: "The AI drafts, the dentist sends", note: "Write “draft only” in your rules", items: ["Implant, braces and crown plans", "Patients unsure about cost", "Children’s treatment discussed with parents"] },
            { tone: "team", title: "The clinic handles it", note: "Switch the AI off for that chat", items: ["Pain, swelling and emergencies", "Clinical questions and medicine", "Complaints and refunds", "Insurance claims"] },
          ]} />
          <Note>Health information is sensitive. Keep follow-ups general (“your check-up”, “yesterday’s treatment”), never put X-ray findings or diagnoses in a message, and stop messaging anyone who asks.</Note>
        </>,
      },
      {
        id: "compare",
        title: "Dental recall systems compared",
        body: <>
          <RowTable caption="Ways to send dental recall and follow-up messages" firstColumn="Option" columns={["Cost", "How it works", "Good to know"]} rows={compare} highlight="Wapzen Follow-ups" />
          <p>Practice software reminders are the right base for patients who never use WhatsApp. Wapzen adds the personal WhatsApp follow-up on top: it reads what each patient actually asked and follows up on that, for free.</p>
        </>,
      },
    ]}
    faq={[
      { q: "What is a dental recall message?", a: "A short message from a dental practice inviting a patient back for their routine check-up or cleaning when it’s due, with a way to book. On WhatsApp the patient can reply with a day that suits them." },
      { q: "How often should dental recall messages be sent?", a: "When the patient is due. NICE’s guideline sets check-ups every 3 to 24 months for adults and up to 12 months for under-18s depending on risk; many clinics default to six months. Send one recall when it’s due, not a stream of reminders." },
      { q: "Is there a free way to send dental recalls on WhatsApp?", a: "Wapzen is fully free. Its Follow-ups page reads the patient chats on your clinic’s existing WhatsApp number and sends recalls, booking follow-ups and check-ins under rules you write in plain words. No card and no WhatsApp Business API are needed." },
      { q: "Can AI follow up on dental treatment plans?", a: "Yes. The AI can follow up patients who received a plan and went quiet. Many clinics have it draft these for the dentist to send, especially for expensive treatment." },
      { q: "Does the AI give patients medical advice?", a: "It shouldn’t, and the sample rules forbid it. Post-treatment check-ins only ask how the patient feels and invite them to reply; clinical questions go to the clinic team." },
      { q: "Does Wapzen connect to my dental practice software?", a: "No. Follow-ups work from WhatsApp chats on your number, not your patient records. Keep your software’s recall list for patients who don’t use WhatsApp." },
      { q: "Will it keep messaging a patient who doesn’t reply?", a: "No. Wapzen sends at most one follow-up per patient message, skips closed chats, groups and chats where the AI is off, and respects anyone who asks to stop." },
    ]}
    sources={[
      { label: "NICE CG19: Dental checks, intervals between oral health reviews", href: "https://www.nice.org.uk/guidance/cg19/chapter/Recommendations" },
      { label: "NHS England: Using NICE guidelines on recall intervals", href: "https://www.england.nhs.uk/long-read/using-nice-guidelines-on-recall-intervals-to-effectively-balance-nhs-routine-urgent-and-emergency-dental-care/" },
      { label: "WhatsApp Business Messaging Policy", href: "https://business.whatsapp.com/policy" },
    ]}
    related={["/blog/whatsapp-chatbot-for-clinics-india", "/blog/whatsapp-appointment-booking"]}
    product="/free-whatsapp-chatbot"
    cta={{ heading: <>Fill your chairs with patients who meant to come back.<br /><span>Fully free, on your clinic’s WhatsApp.</span></>, body: "Sign up, link your number, paste your follow-up rules and press Preview. No card and no Meta API key." }}
  />;
}

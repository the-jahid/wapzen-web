import type { Metadata } from "next";
import { pageMetadata } from "@/lib/pageMetadata";
import { LocaleBlogIndex } from "@/components/blog/LocaleBlogIndex";

const path = "/nl/blog";
const title = "WhatsApp-blog voor bedrijven in Nederland en België";
const description = "Praktische WhatsApp- en AI-gidsen voor webshops, hotels, B&B's en campings in Nederland en Vlaanderen: AI-klantenservice, automatische antwoorden en de kosten van de WhatsApp Business API.";

export const metadata: Metadata = pageMetadata({ title, description, path, locale: "nl" });

export default function BlogNlPage() {
  return <LocaleBlogIndex
    locale="nl"
    description={description}
    heading={["Wapzen", "Blog"]}
    intro="Praktische gidsen voor ondernemers in Nederland en Vlaanderen: hoe je WhatsApp-berichten dag en nacht met AI beantwoordt, wat de WhatsApp Business API kost en hoe je een gratis AI-agent op je eigen nummer zet."
    postsHeading="Artikelen"
    solutionsHeading="Oplossingen"
  />;
}

import ContactForm from "@/components/ContactForm";
import { Intro, Arrow } from "@/components/Shared";
import { pages, WHATSAPP_NUMBER, CONTACT_EMAIL } from "@/data/site";
import { introductions, packages } from "@/data/content";
export const metadata = pages.contact;

export default async function Contact({ searchParams }: { searchParams: Promise<{ package?: string }> }) {
  const pkg = (await searchParams).package;
  const selected = packages.find((p) => p.name === pkg)?.name || "";
  return (
    <div className="wrap contact block">
      <div>
        <Intro {...introductions.contact}>{introductions.contact.copy}</Intro>
        <a className="textlink" href={`https://wa.me/${WHATSAPP_NUMBER}`}>
          WhatsApp +{WHATSAPP_NUMBER} <Arrow />
        </a>
        <a className="textlink" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL} <Arrow />
        </a>
      </div>
      <ContactForm key={selected} initial={selected} />
    </div>
  );
}

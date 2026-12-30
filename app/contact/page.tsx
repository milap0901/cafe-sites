import ContactForm from "@/components/ContactForm";
import { Intro, Arrow } from "@/components/Shared";
import { menus } from "@/data/stories";
import { pages, WHATSAPP_NUMBER, CONTACT_EMAIL } from "@/data/site";
import { introductions, packages } from "@/data/content";
export const metadata = pages.contact;

export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ package?: string; need?: string; from?: string }>;
}) {
  const { package: pkg, need, from } = await searchParams;
  const choice = need === "menu" ? "Online menu" : need === "ordering" ? "Booking & ordering" : "";
  const selected = packages.find((p) => p.name === pkg)?.name || "";
  return (
    <div className="wrap contact block">
      <div>
        <Intro {...introductions.contact}>{introductions.contact.copy}</Intro>
        <a className="textlink" href={`https://wa.me/${WHATSAPP_NUMBER}`}>
          Chat directly on WhatsApp <Arrow />
        </a>
        <a className="textlink" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL} <Arrow />
        </a>
      </div>
      <ContactForm
        key={selected + choice + from}
        animated={
          from === "cinder" ? "Cinder" : from === "storybook" || from === "sundae" ? menus[from].name : ""
        }
        includePlan={from === "planner"}
        initial={selected}
        choice={choice}
      />
    </div>
  );
}

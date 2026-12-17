// Single place for site-wide details. Set NEXT_PUBLIC_CONTACT_EMAIL in .env.local before launch.
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "[CONTACT_EMAIL]";
// WhatsApp number in international format, digits only (91 = India). Enquiries from the contact form go here.
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "917575000949";
export const TAGLINE = "We craft digital experiences for cafés.";

export const NAV = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
] as const;

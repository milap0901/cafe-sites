export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "cafesites0@gmail.com";
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917575000949";
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || (domain ? `https://${domain}` : "http://localhost:3000"),
).origin;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/demo", label: "Live demo" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
];
export const pages = {
  home: {
    title: "CafeSites — Websites for cafés, bakeries and coffee roasters",
    description:
      "Custom websites for cafés, bakeries and roasters. Give guests an easy way to read your menu, find your café and book a table.",
  },
  work: {
    title: "Our work",
    description:
      "Explore website concepts for a specialty roaster, a garden bistro and a neighbourhood bakery.",
  },
  demo: {
    title: "Interactive café demo",
    description:
      "Try a café menu redesign, send a sample order to the kitchen, alert the waiter and split the bill.",
  },
  services: {
    title: "Services & packages",
    description:
      "Compare café website packages, from a simple menu and directions to table bookings, pre-orders and online shops.",
  },
  about: {
    title: "About the studio",
    description:
      "Meet the thinking behind CafeSites and see how we turn your café’s personality into a website your team can run.",
  },
  contact: {
    title: "Start a project",
    description: "Share your café website brief by WhatsApp or email. We’ll reply within one working day.",
  },
};
export const scene = {
  enabled: process.env.NEXT_PUBLIC_ENABLE_3D !== "false",
  pixelRatio: 1.7,
  floatSpeed: 1.24,
  paper: "#ff621e",
};

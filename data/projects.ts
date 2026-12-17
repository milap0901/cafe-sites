// Portfolio data. To add a real client: add an entry here and set `image` to a file in /public/images.
// Entries without `image` render the CSS mockup and a "Concept" chip.
export type Project = {
  slug: string;
  name: string;
  kind: string;
  variant: "m1" | "m2" | "m3";
  url: string;
  navLeft: string;
  navRight: string;
  lead: string; // headline text before the highlighted part
  em: string; // highlighted part of the headline
  foot: string;
  cta: string;
  short: string; // one-liner for the homepage
  need: string;
  did: string;
  chips: string[];
  image?: string;
  imageAlt?: string;
};

export const projects: Project[] = [
  {
    slug: "ember-and-oak",
    name: "Ember & Oak",
    kind: "Specialty roaster",
    variant: "m1",
    url: "emberandoak.example",
    navLeft: "Ember & Oak",
    navRight: "Beans · Brew guide · Visit",
    lead: "Roasted slowly, ",
    em: "poured carefully.",
    foot: "Single origins, roasted weekly",
    cta: "Shop beans",
    short:
      "A dark, quiet site for a roaster that sells beans and subscriptions as well as coffee by the cup.",
    need: "sell beans and subscriptions online without losing the feel of the café.",
    did: "a dark, calm design with big product photography, a brew guide that brings people back, and clear opening hours for walk-ins.",
    chips: ["Design", "Shop", "Local search"],
  },
  {
    slug: "leaf-and-lantern",
    name: "Leaf & Lantern",
    kind: "Garden bistro",
    variant: "m2",
    url: "leafandlantern.example",
    navLeft: "Leaf & Lantern",
    navRight: "Menu · Events · Find us",
    lead: "Lunch under ",
    em: "the trees.",
    foot: "Open Tue–Sun, 9am to 10pm",
    cta: "Book a table",
    short:
      "Light and airy, with a seasonal menu the owner changes herself and a booking button that is never more than a tap away.",
    need: "a menu that changes with the season, and tables that fill on weekends.",
    did: "a light, airy layout, a menu the owner edits herself in minutes, and a booking button on every screen.",
    chips: ["Design", "Booking", "Easy editing"],
  },
  {
    slug: "sugar-lane",
    name: "Sugar Lane",
    kind: "Corner bakery",
    variant: "m3",
    url: "sugarlane.example",
    navLeft: "Sugar Lane",
    navRight: "Today · Cakes · Visit",
    lead: "Fresh from ",
    em: "7am.",
    foot: "Pre-order cakes for pickup",
    cta: "Order a cake",
    short: "A bold, friendly site with a daily-bakes board and simple cake pre-orders.",
    need: "stop losing cake orders to missed phone calls.",
    did: "a bold, friendly design, a daily-bakes board and a simple pre-order form for cakes and pickups.",
    chips: ["Design", "Pre-orders", "Mobile-first"],
  },
];

// Add a project with a unique slug. Set concept to false for commissioned work.
export type Project = {
  slug: string;
  concept: boolean;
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
    concept: true,
    name: "Ember & Oak",
    kind: "Specialty roaster",
    variant: "m1",
    url: "emberandoak.example",
    navLeft: "Ember & Oak",
    navRight: "Home · Menu · Shop",
    lead: "Roasted slowly, ",
    em: "poured carefully.",
    foot: "Single origins, roasted weekly",
    cta: "Shop beans",
    short: "Explore the house blend, pick a bag size and choose a grind for the way you brew.",
    need: "Help visitors choose beans for home without losing the feel of the café.",
    did: "A warm palette and close-up photography lead into a shop where shoppers can compare bag sizes, see the price change and choose their grind.",
    chips: ["Design", "Shop", "Grind selection"],
  },
  {
    slug: "leaf-and-lantern",
    concept: true,
    name: "Leaf & Lantern",
    kind: "Garden bistro",
    variant: "m2",
    url: "leafandlantern.example",
    navLeft: "Leaf & Lantern",
    navRight: "Home · Menu · Book",
    lead: "Lunch under ",
    em: "the trees.",
    foot: "Open Tue–Sun, 9am to 10pm",
    cta: "Book a table",
    short: "Browse the bistro menu, then try booking a garden table for Saturday.",
    need: "A menu that changes with the season, and tables that fill on weekends.",
    did: "A light, airy layout, a short seasonal menu, and a booking button on every screen.",
    chips: ["Design", "Booking", "Seating times"],
  },
  {
    slug: "sugar-lane",
    concept: true,
    name: "Sugar Lane",
    kind: "Corner bakery",
    variant: "m3",
    url: "sugarlane.example",
    navLeft: "Sugar Lane",
    navRight: "Home · Menu · Cakes",
    lead: "Fresh from ",
    em: "7am.",
    foot: "Pre-order cakes for pickup",
    cta: "Order a cake",
    short: "Choose a celebration cake size, check the price and pick a collection time.",
    need: "Stop losing cake orders to missed phone calls.",
    did: "A bright storefront pairs the bakery menu with a cake pre-order form. Customers see the price and pickup time together before confirming.",
    chips: ["Design", "Pre-orders", "Mobile-first"],
  },
];

import type { CSSProperties } from "react";
import { projects } from "./projects";
import { products } from "./demo";
import { sizes, flavours } from "./custom";
import { packages } from "./content";

export const palettes = [
  { label: "Espresso", ink: "#382017", paper: "#fff2d7", accent: "#fea666" },
  { label: "Garden", ink: "#174932", paper: "#faf5de", accent: "#d2e774" },
  { label: "Cherry", ink: "#96183b", paper: "#fff0ed", accent: "#ffbdce" },
  { label: "Cobalt", ink: "#203e88", paper: "#fcf7e8", accent: "#aecfee" },
  { label: "Plum", ink: "#502349", paper: "#fff3e6", accent: "#e4b6fa" },
];

const cakePrices = [850, 1500, 2050];
const [flatWhite, icedLatte, toast, cookie] = products;
export const themes = {
  m1: {
    label: "Roaster",
    palette: 0,
    shot: "latte",
    alt: "A flat white by a sunny window",
    labelAction: "Shop beans",
    checkout: {
      subject: "House blend",
      sizeLabel: "Bag size",
      sizes: ["250 g", "500 g", "1 kg"],
      prices: [450, 830, 1590],
      optionLabel: "Grind",
      options: ["Whole bean", "Espresso", "Filter"],
      day: "",
      action: "Try checkout",
    },
    menu: [flatWhite, icedLatte, cookie],
  },
  m2: {
    label: "Bistro",
    palette: 1,
    shot: "garden",
    alt: "Tables under lemon trees on a sunny terrace",
    labelAction: "Book a table",
    checkout: {
      subject: "Garden table",
      sizeLabel: "Party size",
      sizes: ["2 guests", "3 guests", "4 guests", "6 guests"],
      prices: [],
      optionLabel: "Saturday seating",
      options: ["12:30 pm", "2:00 pm", "6:30 pm"],
      day: "Saturday",
      action: "Try reservation",
    },
    menu: [toast, { name: "Pizza", detail: "Choose a size and toppings", price: sizes[0].price }, icedLatte],
  },
  m3: {
    label: "Bakery",
    palette: 2,
    shot: "cake",
    alt: "A pink and white celebration cake with cherries",
    labelAction: "Order a cake",
    checkout: {
      subject: "Cherry celebration cake",
      sizeLabel: "Cake size",
      sizes: ["500 g", "1 kg", "1.5 kg"],
      prices: cakePrices,
      optionLabel: "Saturday pickup",
      options: ["11:00 am", "2:00 pm", "5:00 pm"],
      day: "Saturday",
      action: "Try pre-order",
    },
    menu: [
      { name: "Cherry cake", detail: "500 g · Saturday pickup", price: cakePrices[0] },
      cookie,
      { name: "Gelato", detail: "Build your own cup", price: flavours[0].price },
    ],
  },
} as const;
export type Theme = keyof typeof themes;
export type Identity = { name: string; theme: Theme; palette: number };
export const original: Identity = { name: "", theme: "m1", palette: 0 };

export const capabilities = [
  { name: "Gallery", level: 1, page: "Gallery" },
  { name: "Interactive menu", level: 1, page: "Menu" },
  { name: "Table bookings", level: 1, page: "Reservations" },
  { name: "Online shop", level: 2, page: "Shop" },
  { name: "QR ordering", level: 2, page: "Table orders" },
  { name: "Kitchen & billing", level: 2, page: "Staff dashboard" },
];
export type Plan = { features: string[]; budget: string; monthly: string };
export const initialPlan: Plan = { features: [], budget: "", monthly: "" };
export const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");

export function estimate(plan: Plan) {
  const selected = capabilities.filter((f) => plan.features.includes(f.name));
  const level = Math.max(0, ...selected.map((f) => f.level));
  const pages = level ? ["Home", "Menu", "Visit"] : ["Home with menu & directions"];
  const launchBudget = Number(plan.budget) - 12 * Number(plan.monthly);
  return {
    tier: packages[level].name,
    launchBudget,
    sections: [...new Set([...pages, ...selected.map((f) => f.page)])],
  };
}

export const sampleName = (brand: Identity) =>
  brand.name.trim() || projects.find((p) => p.variant === brand.theme)?.name || "Your café";
export function themeStyle(brand: Identity) {
  const c = palettes[brand.palette];
  return { "--brand": c.ink, "--stock": c.paper, "--highlight": c.accent } as CSSProperties;
}

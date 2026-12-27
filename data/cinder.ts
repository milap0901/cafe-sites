export const specials = [
  {
    id: "burger",
    category: "Burgers",
    name: "The Cinder",
    accent: "Double",
    description:
      "Two seared patties, melted cheddar, caramelised onions, pickles and house sauce on toasted brioche.",
    price: 395,
    sheet: "stack",
    options: [],
  },
  {
    id: "pizza",
    category: "Pizza",
    name: "Basil",
    accent: "Margherita",
    description:
      "A wood-fired crust with fresh mozzarella, cherry tomatoes, basil and a drizzle of olive oil.",
    price: 495,
    sheet: "napoli",
    options: [],
  },
  {
    id: "steak",
    category: "Steaks",
    name: "Rosemary",
    accent: "Ribeye",
    description: "Grilled over hot coals and finished in a cast iron pan with rosemary and garlic butter.",
    price: 895,
    sheet: "grill",
    options: ["Medium rare", "Medium", "Well done"],
  },
] as const;

export type Special = (typeof specials)[number];

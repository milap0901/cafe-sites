// Prices for the fictional Ember & Oak menu, in whole rupees.
export const sizes = [
  { name: "7 inch", price: 199 },
  { name: "10 inch", price: 299 },
  { name: "12 inch", price: 399 },
];
export const toppings = [
  { name: "Tomato", price: 20, color: "#e44725" },
  { name: "Basil", price: 10, color: "#408635" },
  { name: "Olives", price: 35, color: "#322623" },
  { name: "Mushroom", price: 40, color: "#bc8a62" },
  { name: "Sweet corn", price: 25, color: "#ffca1f" },
  { name: "Onion", price: 20, color: "#a45c99" },
  { name: "Mozzarella", price: 35, color: "#fff8e5" },
];
export const vessels = [
  { name: "Cup", price: 0 },
  { name: "Waffle cone", price: 30 },
];
export const flavours = [
  { name: "Vanilla", price: 80, color: "#ffe2a4" },
  { name: "Strawberry", price: 90, color: "#f890ae" },
  { name: "Pistachio", price: 110, color: "#a5c478" },
  { name: "Chocolate", price: 95, color: "#915244" },
  { name: "Mango", price: 90, color: "#ffb12b" },
  { name: "Blueberry", price: 105, color: "#ad87cb" },
];
export const sauces = [
  { name: "None", price: 0, color: "transparent" },
  { name: "Fudge", price: 25, color: "#512315" },
  { name: "Berry", price: 20, color: "#c61d48" },
  { name: "Caramel", price: 20, color: "#c66b17" },
];
export const extras = [
  { name: "Sprinkles", price: 10 },
  { name: "Wafer", price: 20 },
  { name: "Cream", price: 15 },
  { name: "Cherry", price: 10 },
];

export type Recipe =
  | { kind: "Pizza"; size: number; extras: number[] }
  | { kind: "Gelato"; vessel: number; scoops: number[]; sauce: number; extras: number[] };

export function describe(recipe: Recipe) {
  const pizza = recipe.kind === "Pizza";
  const base = pizza
    ? sizes[recipe.size].price
    : recipe.scoops.reduce((sum, i) => sum + flavours[i].price, 0) +
      sauces[recipe.sauce].price +
      vessels[recipe.vessel].price;
  const picked = recipe.extras.map((i) => (pizza ? toppings : extras)[i]);
  const details = pizza
    ? [sizes[recipe.size].name, "Tomato base"]
    : [
        vessels[recipe.vessel].name,
        ...recipe.scoops.map((i) => flavours[i].name),
        ...(recipe.sauce ? [sauces[recipe.sauce].name + " sauce"] : []),
      ];
  return {
    name: pizza ? "Pizza" : "Ice cream",
    detail: [...details, ...picked.map((p) => p.name)].join(" · "),
    price: base + picked.reduce((sum, p) => sum + p.price, 0),
    recipe,
  };
}

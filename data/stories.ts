export const menus = {
  storybook: { name: "The Little Table", label: "Pop-up menu", instruction: "Scroll to turn the pages" },
  sundae: { name: "Cloud Scoop", label: "Sundae shop", instruction: "Scroll to build your sundae" },
};
export type Menu = keyof typeof menus;

export const courses = [
  {
    name: "Garden pizza",
    price: 425,
    section: "From the oven",
    note: "Basil, tomato and mozzarella on a crispy crust.",
    hint: "Lift a slice",
    undo: "Return the slice",
  },
  {
    name: "House double",
    price: 365,
    section: "From the grill",
    note: "Two patties, cheddar and pickles on brioche.",
    hint: "See the layers",
    undo: "Stack it up",
  },
  {
    name: "Berry sundae",
    price: 245,
    section: "Something sweet",
    note: "Berry and vanilla gelato with wafers and a cherry.",
    hint: "Add sprinkles",
    undo: "Remove sprinkles",
  },
];

export const sundaes = [
  { name: "Berry", scoops: [5, 0, 1], note: "Blueberry, vanilla & strawberry", price: 245, tint: "#ff95ac" },
  { name: "Mango", scoops: [2, 0, 4], note: "Pistachio, vanilla & mango", price: 265, tint: "#ffbc42" },
  { name: "Cocoa", scoops: [0, 2, 3], note: "Vanilla, pistachio & chocolate", price: 285, tint: "#bc795c" },
];

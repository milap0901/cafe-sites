// Fictional items and prices for the browser-only ordering example.
export const products = [
  { name: "Flat white", detail: "Double shot · Milk", price: 180, art: "cup", group: "Coffee" },
  { name: "Iced latte", detail: "Oat milk · Vegan", price: 220, art: "latte", group: "Coffee" },
  { name: "Berry toast", detail: "Brioche · Almond", price: 240, art: "toast", group: "Food" },
  { name: "Choco chip", detail: "Dark chocolate · Eggless", price: 110, art: "cookie", group: "Food" },
] as const;
export const journey = [
  {
    title: "Menu redesign",
    short: "Menu",
    copy: "Drag toppings onto a pizza and bake it, or swipe through gelato flavours and stack your scoops. Watch the price change, then send your order from table 4.",
  },
  {
    title: "Kitchen screen",
    short: "Kitchen",
    copy: "The kitchen gets a ticket with the table number and exact quantities. Tick off each item as you prepare it.",
  },
  {
    title: "Waiter alert",
    short: "Service",
    copy: "A ready alert shows the server which order to collect and where to take it. Follow the route to table 4.",
  },
  {
    title: "Itemised bill",
    short: "Bill",
    copy: "The bill uses the same items and prices the guest chose. Try splitting it between friends, then mark the sample bill paid.",
  },
  {
    title: "Owner dashboard",
    short: "Owner",
    copy: "See which tables are waiting, which dishes are ready and how much this order added to sales. Tap a table for its status.",
  },
];
export const floor = [
  "Dining",
  "Ready",
  "Free",
  "Ordering",
  "Dining",
  "Free",
  "Cooking",
  "Bill due",
  "Dining",
  "Ready",
];

// Fictional items and prices for the browser-only ordering example.
export const products = [
  { name: "Flat white", detail: "Double shot · Milk", price: 180, art: "cup", group: "Coffee" },
  { name: "Iced latte", detail: "Oat milk · Vegan", price: 220, art: "latte", group: "Coffee" },
  { name: "Berry toast", detail: "Brioche · Almond", price: 240, art: "toast", group: "Food" },
  { name: "Choco chip", detail: "Dark chocolate · Eggless", price: 110, art: "cookie", group: "Food" },
] as const;
export const journey = [
  {
    title: "Sample order",
    copy: "We’ve added a coffee and cookie as an example. Change the items or send them to the demo kitchen.",
  },
  { title: "Prepare the order", copy: "Tap each item when it’s ready. Then alert the waiter." },
  {
    title: "Serve the table",
    copy: "The waiter sees which table to serve. Open the bill when the guests are ready.",
  },
  { title: "Check the bill", copy: "Split the total if you like, then mark the sample bill as paid." },
  { title: "See your sales", copy: "Your sample sale appears here. Tap any table to check its status." },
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

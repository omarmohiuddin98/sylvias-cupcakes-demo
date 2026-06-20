export const IS_DEMO = true;

export const PRODUCTS = [
  { name: "Classic Vanilla Cupcakes (box of 6)", price: 28 },
  { name: "Chocolate Buttercream Swirl (box of 6)", price: 30 },
  { name: "Gender Reveal Mini Cupcakes (dozen)", price: 45 },
  { name: "Custom Themed Cupcakes (dozen)", price: 0 },
];

export const BUSINESS = {
  name: "Sylvia's Cupcakes",
  tagline: "Fairfield West, Sydney",
  instagram: "@_sylviascupcakes",
  instagramUrl: "https://www.instagram.com/_sylviascupcakes/",
  bankName: "Commonwealth Bank",
  accountTitle: "Sylvia's Cupcakes",
  bsb: "062-000",
  accountNumber: "1234 5678",
};

export function genOrderId() {
  return "SC-" + Date.now().toString(36).toUpperCase().slice(-6);
}

export function formatDate(d) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" });
}

export function formatTime(t) {
  if (!t) return "";
  const [h, m] = t.split(":");
  const hr = parseInt(h);
  return `${hr > 12 ? hr - 12 : hr || 12}:${m} ${hr >= 12 ? "PM" : "AM"}`;
}

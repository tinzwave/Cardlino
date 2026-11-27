// ───────────────────────────────────────────────────────────────
// Cardlino Digital Solutions — single source of truth for content.
// Core facts come from the client's brief. [CONFIRM] = check with client.
// ───────────────────────────────────────────────────────────────

export const SITE = {
  name: "Cardlino Digital Solutions",
  short: "Cardlino",
  url: "https://www.cardlino.com", // [CONFIRM] live domain
  tagline: "Empowering Lives Through Technology.",
  goal: "Our goal is to make technology simple, accessible and reliable.",
  about:
    "CARDLINO DIGITAL SOLUTIONS is a CAC-registered technology business providing VTU services, digital financial solutions, software development, IT consultancy and innovative digital services.",
  phone: { display: "0907 097 0162", intl: "+2349070970162" },
  // [CONFIRM] that this line is on WhatsApp.
  whatsapp: "2349070970162",
};

export function wa(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const NAV = [
  { label: "Services", href: "#services" },
  { label: "Why Cardlino", href: "#why" },
  { label: "How It Works", href: "#how" },
  { label: "Contact", href: "#contact" },
];

export type ServiceIcon = "signal" | "wallet" | "code" | "compass" | "spark";

// The five services named in the brief, in the brief's order.
// [CONFIRM] the exact VTU items offered (airtime, data, electricity, cable TV).
export const SERVICES: { id: string; name: string; icon: ServiceIcon; text: string; points: string[] }[] = [
  {
    id: "vtu",
    name: "VTU Services",
    icon: "signal",
    text: "Airtime and data top-ups for every major network, plus electricity tokens and cable TV renewals, handled quickly and confirmed every time.",
    points: ["Airtime & data bundles", "Electricity tokens", "Cable TV subscriptions"],
  },
  {
    id: "finance",
    name: "Digital Financial Solutions",
    icon: "wallet",
    text: "Simple, dependable ways to pay bills and move value digitally, for individuals and for small businesses that want less hassle.",
    points: ["Bill payments", "Digital payment set-up", "Support for small businesses"],
  },
  {
    id: "software",
    name: "Software Development",
    icon: "code",
    text: "Websites, web apps and mobile apps built around how your business actually works, clean, fast and easy to use.",
    points: ["Websites", "Web & mobile apps", "Business tools"],
  },
  {
    id: "consultancy",
    name: "IT Consultancy",
    icon: "compass",
    text: "Clear advice on the right tools, systems and set-up, so you spend on technology that solves real problems.",
    points: ["Tech planning", "Systems set-up", "Ongoing support"],
  },
  {
    id: "innovation",
    name: "Innovative Digital Services",
    icon: "spark",
    text: "New ideas, done properly. We help you take everyday processes online and find smarter ways to serve your customers.",
    points: ["Digital transformation", "Automation", "Custom solutions"],
  },
];

// From the brief: "simple, accessible and reliable".
export const PILLARS = [
  {
    word: "Simple",
    text: "No jargon and no confusing steps. Tell us what you need and we take care of it.",
  },
  {
    word: "Accessible",
    text: "Reach us on a call or WhatsApp. Technology should work for everyone, not only experts.",
  },
  {
    word: "Reliable",
    text: "A CAC-registered business you can hold to its word, with every transaction confirmed.",
  },
];

export const STEPS = [
  { n: "01", title: "Reach out", text: "Call or send a WhatsApp message to 0907 097 0162." },
  { n: "02", title: "Tell us what you need", text: "A top-up, a bill, a website or advice. Share the details and we’ll confirm the cost upfront." },
  { n: "03", title: "Consider it done", text: "We deliver and confirm. Top-ups are sorted in minutes; projects follow a clear plan." },
];

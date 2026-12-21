export const company = {
  name: "Subterraneus Inc",
  place: "Janesville, WI",
  phoneDisplay: "573-235-7828",
  phoneHref: "tel:+15732357828",
  email: "cxservice@subterraneus.net",
  motto: "Qui vivunt sub terra",
  states: ["Wisconsin", "Minnesota", "Missouri", "North Dakota"],
};

export const nav = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#gallery", label: "Gallery" },
  { href: "#press", label: "Press" },
  { href: "#contact", label: "Contact" },
];

export const sectionIds = ["home", "about", "services", "work", "gallery", "press", "contact"] as const;

export type Article = {
  publication: string;
  date: string;
  kind: string;
  title: string;
  summary: string;
  href: string;
  image: "drill" | "crew" | "operator";
  quote?: string;
};

/** Newest first. The first item is the featured story on the site. */
export const articles: Article[] = [
  {
    publication: "Global Trenchless",
    date: "December 10, 2026",
    kind: "Headline story",
    title: "Subterraneus expands regional presence in Midwest",
    summary:
      "How a Socket Fiber backlog of about 150 drops in 2021 grew into millions of feet of fiber and conduit, the primary drop contract for Gateway Fiber across five states, and a new market in Michigan.",
    href: "https://globaltrenchlessnews.com/subterraneus-expands-regional-presence-in-midwest/",
    image: "drill",
    quote: "History speaks louder than promises. Promises can be broken, history tells an accurate story.",
  },
  {
    publication: "Street Insider",
    date: "December 6, 2026",
    kind: "Feature",
    title: "A people-first approach to building underground telecom infrastructure",
    summary:
      "The company turns down work that offers its crews no room to grow, and it tells clients the news early, good or bad. The story starts in 2017 with basement installs and a small crew.",
    href: "https://www.streetinsider.com/Press+Releases/Subterraneus+Inc+Announces+Its+People-First+Approach+to+Building+Underground+Telecom+Infrastructure/27441144.html",
    image: "crew",
  },
  {
    publication: "Dig Different",
    date: "August 2025",
    kind: "Cover story",
    title: "From basement installs to backbone fiber builds",
    summary:
      "The magazine cover follows Subterraneus from service drops into horizontal drilling and fiber design, including an 11,000-foot backbone build for Edge Broadband in East Troy, Wisconsin.",
    href: "https://www.digdifferent.com/editorial/2025/08/wisconsin-company-goes-from-basement-installs-to-backbone-fiber-builds",
    image: "operator",
    quote: "I used to make clay for my father to throw pots. Now I make clay to keep holes open.",
  },
];

export const coverage = [
  {
    state: "Wisconsin",
    detail: "We operate across the Midwest with active locations in Wisconsin, Minnesota, Missouri, and North Dakota.",
  },
  {
    state: "Minnesota",
    detail: "We operate across the Midwest with active locations in Wisconsin, Minnesota, Missouri, and North Dakota.",
  },
  {
    state: "Missouri",
    detail: "We operate across the Midwest with active locations in Wisconsin, Minnesota, Missouri, and North Dakota.",
  },
  {
    state: "North Dakota",
    detail: "We operate across the Midwest with active locations in Wisconsin, Minnesota, Missouri, and North Dakota.",
  },
] as const;

export const processSteps = [
  {
    title: "Locate",
    kicker: "Before a blade hits dirt",
    body: "Crews mark what’s already in the ground so the work stays safe and the neighborhood stays intact.",
  },
  {
    title: "Drill or bury",
    kicker: "The cleanest path",
    body: "Directional drills, plows, or an open cut when that’s the right call. The method follows the plant, the street, and the yard.",
  },
  {
    title: "Place the plant",
    kicker: "Fiber, conduit, copper",
    body: "Product goes in the path that was just opened. Handholes, drops, and splices are finished like someone has to live with them.",
  },
  {
    title: "Restore the yard",
    kicker: "Leave it looking cared for",
    body: "Sod, soil, and sidewalks go back. The person at the address should see a finished job, not a scar.",
  },
] as const;

export const quoteTypes = [
  "Service installation",
  "Horizontal directional drilling",
  "OSP (Outside Plant Construction)",
  "Hydro-excavation",
  "Something else",
] as const;

export const services = [
  {
    title: "Horizontal Directional Drilling",
    kicker: "Trenchless excavation",
    body: "Trenchless excavation is the cleanest and most effective method for low impact underground product placement. We utilize the newest and most sophisticated equipment available to safely and efficiently install our customers products.",
  },
  {
    title: "Service Installation",
    kicker: "Underground drop buries",
    body: "We got our start with underground drop buries and they are still our main focus. From communications lines (fiber, coax or even copper) to dog fences or electrical, our seasoned drop crews are clean, efficient and most importantly, extremely customer service oriented!",
  },
  {
    title: "OSP (Outside Plant Construction)",
    kicker: "From the ground up",
    body: "With a fleet of equipment including tracked plows, directional drills, excavators and more. We can build our customers outside infrastructure from the ground up. Small projects or hundreds of miles. We are equipped and experienced and ready to get the job done.",
  },
  {
    title: "Hydro-Excavation",
    kicker: "Safe utility exposure",
    body: "The safest way to day light existing utilities, place new products in high traffic areas or just clean out hard to get placed. Hydro-excavation is something we utilize as often as possible to keep things clean and more importantly, SAFE.",
  },
] as const;

export const capabilities = [
  {
    title: "Telecom construction",
    items: ["Fiber installation", "Conduit placement", "Trenching", "Plowing"],
  },
  {
    title: "Utility infrastructure",
    items: ["Horizontal directional drilling", "Hydro-excavation", "Outside plant construction", "ISP support services"],
  },
  {
    title: "ISP support",
    items: ["Small local ISPs", "Major telecom providers", "Service drops", "Multi-location projects"],
  },
] as const;

export const reasons = [
  "Skilled & Safety-Focused Team",
  "Midwest Coverage with Multiple Locations",
  "Cleanest, Highest-Quality Work",
  "Commitment to Supporting Our People",
  "Unmatched Communication",
] as const;

export const values = [
  { title: "People First", body: "We support and pay our team fairly." },
  { title: "Quality Work", body: "Clean, consistent, and dependable results." },
  { title: "Integrity", body: "Always transparent and reliable." },
  { title: "Community Focused", body: "Proudly serving Midwest communities." },
] as const;

export const faqs = [
  {
    q: "What services does Subterraneus Inc provide?",
    a: "We specialize in telecom and underground construction, including fiber installation, conduit placement, trenching, plowing, utility infrastructure, and ISP support services. We work with both small local ISPs and major telecom providers.",
  },
  {
    q: "Which areas do you serve?",
    a: "We operate across the Midwest with active locations in Wisconsin, Minnesota, Missouri, and North Dakota. For larger projects, we may also consider work outside these regions.",
  },
  {
    q: "Do you work with small or local internet service providers?",
    a: "Yes. We take pride in supporting smaller and local ISPs, in addition to working with major telecom companies. Every client receives the same level of quality and professionalism.",
  },
  {
    q: "What makes Subterraneus Inc different from other construction companies?",
    a: "We are a people-first company. We support our team, prioritize safety, and maintain high standards of clean, precise workmanship. Our reputation for quality has even earned us a feature on the August 2025 cover of Dig Different magazine.",
  },
  {
    q: "Can you handle large-scale telecom construction projects?",
    a: "Absolutely. We have the team, equipment, and experience necessary to manage both small local jobs and large, multi-location telecom infrastructure projects.",
  },
] as const;

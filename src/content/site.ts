export const company = {
  name: "Subterraneus Inc",
  place: "Janesville, Wisconsin",
  phoneDisplay: "(573) 235-7828",
  phoneHref: "tel:+15732357828",
  email: "cxservice@subterraneus.net",
  motto: "Qui vivunt sub terra",
  states: ["Wisconsin", "Minnesota", "Missouri", "North Dakota", "Michigan"],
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
    detail: "Home in Janesville. The company started here as an owner-operated drop crew, and the office is still here.",
  },
  {
    state: "Minnesota",
    detail: "Crews run telecom and underground work across the state, including neighborhood fiber builds.",
  },
  {
    state: "Missouri",
    detail: "Plant, drops, and directional drilling for ISPs that need a partner already on the ground.",
  },
  {
    state: "North Dakota",
    detail: "Infrastructure work held to the same safety and restoration standard as the home crews.",
  },
  {
    state: "Michigan",
    detail: "The newest market, opened through the Gateway Fiber partnership and now including work for Brightspeed.",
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
  "Service drop",
  "Directional drilling",
  "Outside plant",
  "Hydro excavation",
  "Something else",
] as const;

export const services = [
  {
    title: "Service installation",
    kicker: "Where the company started",
    body: "Underground drop buries are still the main focus. From communications lines (fiber, coax, or copper) to dog fences and electrical, the drop crews work clean, move efficiently, and treat the person at the end of the line as the customer.",
  },
  {
    title: "Horizontal directional drilling",
    kicker: "Trenchless placement",
    body: "Trenchless excavation is the cleanest, lowest-impact way to place product underground. Crews run current drill equipment to install it safely and efficiently, including crossings where open cutting is the wrong call.",
  },
  {
    title: "Outside plant construction",
    kicker: "From a short run to hundreds of miles",
    body: "Tracked plows, directional drills, excavators, and the rest of the fleet. Subterraneus builds outside infrastructure from the ground up, for a single job or a long build, and shows up equipped to finish it.",
  },
  {
    title: "Hydro excavation",
    kicker: "Daylight it, then keep moving",
    body: "The safest way to daylight existing utilities, place new product in high-traffic areas, or clean out a spot that is hard to reach. Crews use it whenever it keeps the work cleaner and, more importantly, safe.",
  },
] as const;

export const capabilities = [
  {
    title: "Telecom construction",
    items: ["Fiber placement", "Conduit installation", "Trenching and plowing", "Aerial and underground services"],
  },
  {
    title: "Utility infrastructure",
    items: ["Horizontal directional drilling support", "Locating and mapping", "Site preparation", "Handholes, poles, and restorations"],
  },
  {
    title: "ISP support",
    items: ["Turn-key construction", "Local providers and national carriers", "Workmanship the end user can live with", "Project planning from one drop to many sites"],
  },
] as const;

export const reasons = [
  "Skilled, safety-focused crews",
  "Locations across the Midwest",
  "Clean, high-quality work",
  "A real commitment to the people on the crew",
  "Communication that keeps a job moving",
] as const;

export const values = [
  { title: "People first", body: "Fair pay, a safe job, and a crew worth staying with. The work is only as good as the people doing it." },
  { title: "Quality work", body: "Clean, consistent, and dependable. Yards, streets, and plant should look like someone cared." },
  { title: "Integrity", body: "Transparent with the client, reliable on the schedule, and straight about what the ground will allow." },
  { title: "Community focused", body: "The person who lives on the street is part of the job. Crews work across five Midwest states like they expect to be invited back." },
] as const;

export const faqs = [
  {
    q: "What services does Subterraneus Inc provide?",
    a: "Telecom and underground construction: fiber installation, conduit, trenching, plowing, utility infrastructure, and ISP support. The main focus is service drops, so the person signing up for new service gets careful work at the house, not just footage in the ground.",
  },
  {
    q: "Which areas do you serve?",
    a: "Wisconsin, Minnesota, Missouri, North Dakota, and Michigan. Larger projects outside those states are considered when the fit is right.",
  },
  {
    q: "Do you work with small or local internet service providers?",
    a: "Yes. Smaller and local ISPs get the same standard of work as the major telecom companies.",
  },
  {
    q: "What makes Subterraneus Inc different?",
    a: "It is a people-first company. The crew is supported, safety comes first, and the work is held to a clean, precise standard. That reputation put Subterraneus on the August 2025 cover of Dig Different magazine.",
  },
  {
    q: "Can you handle large-scale telecom construction?",
    a: "Yes. The team, equipment, and experience cover a single local drop and multi-location infrastructure builds.",
  },
] as const;

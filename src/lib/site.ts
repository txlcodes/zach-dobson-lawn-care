export const site = {
  name: "Zach Dobson Lawn Care",
  shortName: "Zach Dobson Lawn Care",
  phone: "(605) 555-0100", // TODO: real phone number needed — none found on Facebook page
  phoneHref: "tel:+16055550100",
  email: "info@zachdobsonlawncare.com", // placeholder — confirm with client
  address: "Sioux Falls, SD", // mobile lawn care — no storefront/counter
  mapsHref: "https://maps.google.com/?q=Sioux+Falls,+SD",
  hours: "Call ahead to confirm today's hours",
  tagline: "Sioux Falls lawn care — mowing, dethatching & aeration done right.",
  serving: "Mowing, landscaping & yard care for Sioux Falls, SD and nearby towns",
  city: "Sioux Falls",
  region: "the Sioux Falls area", // broader service region, used in narrative copy
  license: "", // leave blank if not applicable, shows nowhere if empty

  // ── Logo ──────────────────────────────────────────────────────────────
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Mowing · Landscaping · Yard Care",
  },

  // ── Header red strip (now olive/rust accent) ────────────────────────
  headerTag: "Sioux Falls' go-to lawn crew — mowing, dethatching & aeration",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "A local lawn care crew handling landscaping, dethatching, weekly and bi-weekly mowing, one-time mows, aeration and junk removal for homeowners and businesses across Sioux Falls, SD.",
  footerVisitLine: "Free quotes — call or text to get on the schedule",
  footerAreaSuffix: "and surrounding Sioux Falls, South Dakota communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Ready for a lawn you don't have to think about?",
  ctaHeadingAccent: "Get a free quote.",
  ctaSub:
    "Call or send a message with your address and what you need — mowing, dethatching, aeration or a junk pickup — and we'll get you a straight quote fast.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "flame" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 👋 Welcome to Zach Dobson Lawn Care. What can we help you with?",
    quick: [
      { key: "quote", label: "🌱 Free mowing quote" },
      { key: "recurring", label: "📅 Weekly / bi-weekly service" },
      { key: "onetime", label: "✂️ One-time mow" },
      { key: "other", label: "🍂 Dethatching, aeration or junk removal" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      quote: "Free mowing quote",
      recurring: "Weekly / bi-weekly service",
      onetime: "One-time mow",
      other: "Dethatching, aeration or junk removal",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. What's your address and what do you need done?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Zach Dobson Lawn Care | Mowing & Landscaping in Sioux Falls, SD",
      description:
        "Zach Dobson Lawn Care handles landscaping, dethatching, weekly and bi-weekly mowing, one-time mows, aeration and junk removal across Sioux Falls, SD. Free quotes.",
      keywords: [
        "lawn care Sioux Falls SD",
        "lawn mowing Sioux Falls",
        "weekly mowing service Sioux Falls",
        "dethatching Sioux Falls SD",
        "aeration Sioux Falls",
        "landscaping Sioux Falls SD",
        "junk removal Sioux Falls",
        "yard cleanup Sioux Falls SD",
      ],
    },
    services: {
      title: "Services | Zach Dobson Lawn Care — Sioux Falls, SD",
      description:
        "Landscaping, dethatching, weekly and bi-weekly mowing, one-time mows, aeration and junk removal — Zach Dobson Lawn Care in Sioux Falls, SD. Free quotes.",
    },
    contact: {
      title: "Contact | Zach Dobson Lawn Care — Sioux Falls, SD",
      description:
        "Get a free lawn care quote in Sioux Falls, SD. Call, text or send a message for mowing, dethatching, aeration or junk removal.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/100001786580917", icon: "facebook" },
  { label: "Google", href: "https://maps.google.com/?q=Sioux+Falls,+SD", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Weekly Mowing",
  "Bi-Weekly Mowing",
  "One-Time Mow",
  "Dethatching",
  "Aeration",
  "Landscaping",
  "Junk Removal",
  "Something Else",
];
export const contactFormButtonLabel = "Get My Free Quote";

// Icon strip directly under the hero
export const serviceStrip = [
  { label: "Weekly & Bi-Weekly Mows", icon: "wrench" },
  { label: "Dethatching & Aeration", icon: "gauge" },
  { label: "Landscaping", icon: "showerhead" },
  { label: "Junk Removal", icon: "droplets" },
];

// "Tired of…" pain points
export const painPoints = [
  "A mowing crew that shows up whenever they feel like it",
  "Getting a different price every time you call",
  "A lawn that gets thatchy and compacted year after year",
  "Piles of yard debris nobody will haul away",
  "Overgrown beds and edges nobody bothered to clean up",
  "Chasing down a lawn guy who never texts back",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "wrench",
    title: "Reliable Mowing Schedule",
    desc: "Weekly, bi-weekly or a one-time mow — we show up when we say we will, every time.",
  },
  {
    icon: "handshake",
    title: "Free, Straight Quotes",
    desc: "Tell us your address and what you need. You'll get a real number back — no games.",
  },
  {
    icon: "store",
    title: "Full-Service Yard Care",
    desc: "Mowing, dethatching, aeration, landscaping and junk removal — one crew, one call.",
  },
  {
    icon: "warehouse",
    title: "Local & Dependable",
    desc: "A Sioux Falls lawn care crew that treats your yard like it's the only one on the route.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "Free quote before any work is scheduled",
  "Reliable weekly and bi-weekly mowing routes",
  "Dethatching and aeration for a healthier lawn",
  "Landscaping and cleanup for beds, edges and borders",
  "Junk removal to clear yard debris in one trip",
];

// Honest trust strip
export const trustBadges = [
  "Free Quotes",
  "Reliable Scheduling",
  "Weekly & Bi-Weekly Routes",
  "Residential & Commercial",
  "Local Crew",
  "Sioux Falls, SD",
];

// What We Do (image cards)
export const services = [
  {
    title: "Weekly & Bi-Weekly Mowing",
    desc: "A reliable mowing route on the schedule that fits your lawn — weekly or bi-weekly, rain or shine, so it never gets away from you.",
    img: "/images/repair-plumber.jpg",
  },
  {
    title: "One-Time Mows",
    desc: "Coming back from vacation, selling the house, or just need it cut once? We'll get it looking sharp with a single visit — no contract required.",
    img: "/images/pipes.jpg",
  },
  {
    title: "Dethatching",
    desc: "Thick thatch chokes your grass out over time. We break it up and clear it so water, air and nutrients actually reach the roots.",
    img: "/images/tools.jpg",
  },
  {
    title: "Aeration",
    desc: "Core aeration relieves compacted soil so your lawn can grow thicker and healthier — best done before overseeding or fertilizing.",
    img: "/images/faucet.jpg",
  },
  {
    title: "Landscaping",
    desc: "Bed cleanups, edging, mulch and general yard tidying — landscaping work that keeps the whole property looking cared for, not just the grass.",
    img: "/images/fittings.jpg",
  },
  {
    title: "Junk Removal",
    desc: "Yard debris, old furniture, branches and cleanup piles — hauled off in one trip so you don't have to deal with it yourself.",
    img: "/images/fixtures.jpg",
  },
];

export const reasons = [
  {
    title: "We Show Up On Schedule",
    desc: "Weekly and bi-weekly routes run like clockwork — no guessing when the crew is coming.",
  },
  {
    title: "Free Quotes, No Pressure",
    desc: "Send your address and what you need. You'll get a straight number back, no hard sell.",
  },
  {
    title: "One Crew, Every Yard Job",
    desc: "Mowing, dethatching, aeration, landscaping and junk removal — you don't need five different companies.",
  },
  {
    title: "Local to Sioux Falls",
    desc: "A crew that knows the area and treats every yard on the route the same — with care.",
  },
];

export const steps = [
  {
    title: "Reach Out",
    desc: "Call, text or send a message with your address and what you need done.",
  },
  {
    title: "Get a Free Quote",
    desc: "We'll give you a straight price for mowing, dethatching, aeration, landscaping or junk removal.",
  },
  {
    title: "Get On the Schedule",
    desc: "Weekly, bi-weekly or a one-time visit — pick what fits, we'll lock in the date.",
  },
  {
    title: "We Do the Work",
    desc: "Our crew shows up and gets it done right, whether it's one visit or a standing route.",
  },
  {
    title: "Enjoy the Yard",
    desc: "A lawn that's actually taken care of, without you having to lift a finger.",
  },
];

export const testimonials = [
  {
    name: "Sioux Falls Homeowner",
    area: "Sioux Falls, SD",
    text: "Placeholder testimonial — confirm real reviews with the client before publishing. Zach's crew has been reliable every week and the lawn has never looked better.",
  },
  {
    name: "Brandon Homeowner",
    area: "Brandon, SD",
    text: "Placeholder testimonial — confirm real reviews with the client before publishing. Had a big cleanup and junk removal job done in a single afternoon, no hassle.",
  },
  {
    name: "Tea Homeowner",
    area: "Tea, SD",
    text: "Placeholder testimonial — confirm real reviews with the client before publishing. Aeration and dethatching made a real difference in how thick the grass came in this spring.",
  },
];

export const areas = [
  "Sioux Falls",
  "Brandon",
  "Tea",
  "Harrisburg",
  "Lennox",
  "Crooks",
  "Baltic",
  "Hartford",
  "Dell Rapids",
  "Valley Springs",
  "Renner",
  "Rowena",
];

export const faqs = [
  {
    q: "Do you offer weekly and bi-weekly mowing?",
    a: "Yes — pick whichever schedule fits your lawn and budget. We keep a reliable route so you always know when we're coming.",
  },
  {
    q: "Can I just get a one-time mow?",
    a: "Absolutely, no contract required. Whether it's a single cut before a visit or a house sale, we can come out for a one-time mow.",
  },
  {
    q: "What's the difference between dethatching and aeration?",
    a: "Dethatching removes the built-up layer of dead grass and debris sitting on top of the soil. Aeration pulls small plugs of soil out to relieve compaction underneath. Many lawns benefit from both.",
  },
  {
    q: "Do you handle landscaping beyond mowing?",
    a: "Yes — bed cleanups, edging, mulch and general yard tidying are all part of what we do, not just mowing.",
  },
  {
    q: "Do you do junk removal too?",
    a: "We do. Yard debris, cleanup piles, old furniture and branches can be hauled off, often in the same visit as your lawn work.",
  },
  {
    q: "How do I get a quote?",
    a: "Call or send a message with your address and what you need done. Quotes are free and we'll give you a straight number.",
  },
  {
    q: "What areas do you serve?",
    a: "We serve Sioux Falls and nearby towns including Brandon, Tea, Harrisburg, Lennox, Crooks and more — ask if you don't see your town listed.",
  },
  {
    q: "Do you work with businesses, not just homeowners?",
    a: "Yes, we handle both residential and commercial properties.",
  },
];

export const gallery = [
  { img: "/images/repair-plumber.jpg", title: "Weekly & bi-weekly mowing" },
  { img: "/images/pipes.jpg", title: "One-time mows" },
  { img: "/images/tools.jpg", title: "Dethatching" },
  { img: "/images/faucet.jpg", title: "Aeration" },
  { img: "/images/fittings.jpg", title: "Landscaping & bed cleanup" },
  { img: "/images/fixtures.jpg", title: "Junk removal" },
  { img: "/images/commercial.jpg", title: "Commercial properties" },
  { img: "/images/home.jpg", title: "Every yard, done right" },
];

// Single source of truth for all site copy and contact details.
// Keep the EmailJS identifiers here in sync with the live EmailJS dashboard.

export const SITE = {
  name: "Hi-Ampere Electrical Ltd.",
  phone: "+15875660218",
  phoneDisplay: "+1 (587) 566-0218",
  email: "hiampere29@gmail.com",
  address: "313 Wild Rose Way NW, Edmonton, AB T6T 1M7, Canada",
  whatsappUrl:
    "https://wa.me/15875660218?text=" +
    encodeURIComponent(
      "Hello Hi-Ampere Electrical Ltd., I am interested in your electrical services and would like to get a quote."
    ),
  timezone: "America/Edmonton",
};

// EmailJS identifiers (unchanged from the live site).
export const EMAILJS = {
  publicKey: "hshH8F1-vQW_9wHrZ",
  serviceId: "service_an4qs89",
  templateId: "template_hw9x97d",
};

export const STATS = [
  { target: 5, suffix: "+", label: "Years in business" },
  { target: 800, suffix: "+", label: "Projects completed" },
  { target: 700, suffix: "+", label: "Happy customers" },
  { target: 24, suffix: "/7", label: "Emergency support" },
];

export const SERVICES = [
  {
    key: "emergency",
    title: "Emergency Electrical Repairs",
    short: "Emergency",
    desc: "Rapid response for outages, failures and electrical hazards. Our emergency team works around the clock, every day of the year.",
    points: ["Power outages and tripped systems", "Burning smells, sparks and hazards", "Arrival within 60 minutes in primary service areas"],
    icon: "bolt",
  },
  {
    key: "wiring",
    title: "Wiring & Rewiring",
    short: "Wiring",
    desc: "Complete residential and commercial wiring, from new builds to full rewiring of older properties.",
    points: ["New construction wiring", "Full rewiring of older homes", "Work built to the Canadian Electrical Code"],
    icon: "plug",
  },
  {
    key: "panel",
    title: "Panel Upgrades",
    short: "Panels",
    desc: "Modernise your electrical panel so it can handle today's power demands safely and efficiently.",
    points: ["Capacity assessment", "Modern breaker panel installation", "ESA-inspected and certified"],
    icon: "panel",
  },
  {
    key: "lighting",
    title: "Lighting Installation",
    short: "Lighting",
    desc: "Ambient, task and accent lighting design and installation, with LED upgrades and smart lighting systems.",
    points: ["Ambient, task and accent layouts", "LED retrofits", "Smart lighting systems"],
    icon: "bulb",
  },
  {
    key: "ev",
    title: "EV Charger Installation",
    short: "EV Chargers",
    desc: "Home and commercial EV charger installs, with permits and inspection handled for you.",
    points: ["Home and commercial chargers", "Permits and inspection", "Load-checked, safe installs"],
    icon: "car",
  },
  {
    key: "commercial",
    title: "Commercial Electrical",
    short: "Commercial",
    desc: "Full-service electrical for offices, retail, warehouses and industrial facilities across Canada.",
    points: ["Offices, retail and warehouses", "Industrial facilities", "Scheduled work around your operations"],
    icon: "building",
  },
  {
    key: "residential",
    title: "Residential Electrical",
    short: "Residential",
    desc: "Everyday home electrical work, from outlets and switches to circuits, ceiling fans and full renovations.",
    points: ["Outlets, switches and circuits", "Ceiling fans and fixtures", "Full renovation electrical"],
    icon: "home",
  },
  {
    key: "inspections",
    title: "Safety Inspections",
    short: "Inspections",
    desc: "Thorough electrical safety audits and ESA-compliant inspections, for peace of mind.",
    points: ["Full safety audits", "ESA-compliant inspections", "Clear written findings"],
    icon: "shield",
  },
];

export const WHY_US = [
  { title: "5+ years in business", desc: "Over five years delivering quality electrical work across Alberta and beyond." },
  { title: "Licensed & certified", desc: "Every electrician is fully licensed, insured and ESA-certified." },
  { title: "Transparent pricing", desc: "No hidden fees. Upfront quotes and flat-rate pricing on most services." },
  { title: "Safety first, always", desc: "Every job follows the Canadian Electrical Code and strict safety standards." },
  { title: "Fast response", desc: "Same-day and next-day appointments available, with emergency response in under 60 minutes." },
  { title: "Modern equipment", desc: "Current diagnostic tools and professional-grade equipment on every job." },
];

export const TESTIMONIALS = [
  {
    name: "Sukh Matharu",
    city: "Edmonton, AB",
    text: "Hi Ampere completely rewired our 1960s home in under a week. Clean, punctual, and their work passed inspection first try. Worth every penny.",
    initials: "SM",
  },
  {
    name: "Den Columbus",
    city: "Edmonton, AB",
    text: "Had an electrical emergency at 11pm and they arrived within 45 minutes. Fixed the issue quickly and even identified a separate hazard we didn't know about.",
    initials: "DC",
  },
  {
    name: "Jennifer Kowalski",
    city: "Jasper, AB",
    text: "Installed three EV chargers at our commercial property. Clean installation, and they handled all the permits. Our go-to electrician from now on.",
    initials: "JK",
  },
  {
    name: "Marcus Thompson",
    city: "Edmonton, AB",
    text: "The panel upgrade was seamless. They explained everything clearly, finished ahead of schedule, and cleaned up perfectly. I've already recommended them to four neighbours.",
    initials: "MT",
  },
];

export const FAQS = [
  {
    q: "Are your electricians licensed and insured in Canada?",
    a: "Yes. All our electricians hold valid provincial licences and are covered by liability insurance and WSIB. We carry the required certifications for work in every province we operate in.",
  },
  {
    q: "Do you offer 24/7 emergency electrical services?",
    a: "Yes. Our emergency response team is available around the clock, 365 days a year, and aims to arrive within 60 minutes for emergency calls in our primary service areas.",
  },
  {
    q: "Do you pull permits for electrical work?",
    a: "Yes. We handle the required electrical permits through the Electrical Safety Authority (ESA) and local municipalities. All work is inspected and certified to Canadian Electrical Code standards.",
  },
];

export const AREAS = [
  { name: "Edmonton", note: "Home base, 24/7 emergency coverage" },
  { name: "Jasper", note: "Residential and commercial work" },
  { name: "Greater Alberta", note: "Scheduled jobs across the province" },
  { name: "Across Canada", note: "Commercial and industrial projects" },
];

export const GALLERY = [
  {
    label: "Panel upgrade, home",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=1200&q=75",
  },
  {
    label: "Commercial wiring",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=75",
  },
  {
    label: "Smart lighting, Edmonton",
    category: "Lighting",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&q=75",
  },
  {
    label: "Emergency repair, Edmonton",
    category: "Emergency",
    image: "https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

export const GALLERY_FILTERS = ["All", "Residential", "Commercial", "Lighting", "Emergency"];

// Business hours in Edmonton local time. Emergency is always 24/7.
export const HOURS = {
  weekday: { open: 7, close: 20 }, // Mon–Fri
  saturday: { open: 8, close: 18 },
};

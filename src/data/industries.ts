export const industries = [
  {
    slug: "businesses", title: "Businesses & Corporate Offices", kind: "industry",
    text: "Equip your team, connect your office and plan ongoing IT support.",
    image: "/images/who-we-serve/businesses-corporate-v2.webp",
    imageAlt: "Office colleagues working with desktop computers, a printer and network equipment",
  },
  {
    slug: "education", title: "Schools & Training Centres", kind: "industry",
    text: "Computers, connected labs and technical help for teaching and learning.",
    image: "/images/who-we-serve/schools-training-v2.webp",
    imageAlt: "Instructor and learners working at desktop computer stations in a training room",
  },
  {
    slug: "retail-hospitality", title: "Retail & Hospitality", kind: "industry",
    text: "Support for front-desk computers, printing, Wi-Fi and everyday IT needs.",
    image: "/images/who-we-serve/retail-hospitality-v2.webp",
    imageAlt: "Receptionist using a desktop computer at a hospitality reception desk",
  },
  {
    slug: "estates-property", title: "Estates & Property Managers", kind: "industry",
    text: "Discuss connectivity, surveillance requirements and support across your properties.",
    image: "/images/who-we-serve/estates-property-v2.webp",
    imageAlt: "Property representatives reviewing surveillance footage and CCTV equipment",
  },
  {
    slug: "events-projects", title: "Events & Project Teams", kind: "industry",
    text: "Equipment, connectivity and setup assistance for the work you’re planning.",
    image: "/images/who-we-serve/events-projects-v2.webp",
    imageAlt: "Event team preparing a laptop, printer and connectivity equipment at an event desk",
  },
  {
    slug: "public-institutions-ngos", title: "NGOs & Public Institutions", kind: "industry",
    text: "Equipment supply and IT support shaped around your programme requirements.",
    image: "/images/who-we-serve/ngos-public-v2.webp",
    imageAlt: "Programme coordinators working with computers and office IT equipment",
  },
  {
    slug: "individuals", title: "Individuals & Home Users", kind: "personal",
    text: "Find the computer, repairs and connection support your home workspace needs.",
    image: "/images/who-we-serve/individuals-home-v2.webp",
    imageAlt: "Home-office professional working at a desk with a laptop, desktop computer and router",
  },
] as const;

export const industryDirectory = industries.filter(item => item.kind === "industry");
export const homeUserIndustry = industries.find(item => item.kind === "personal")!;

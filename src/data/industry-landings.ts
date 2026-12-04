import { industries } from "./industries";
import { officeArticlePreviews, officeFaqs, officeQuoteQuestions, officeScenarios } from "./business-industry";
import type { GuideQuestion } from "./quote-guide";

type ImageCopy = { image: string; alt: string };
type Copy = { title: string; text: string };
export type IndustrySolution = Copy & { href: string; icon: "laptop" | "wifi" | "wrench" | "support" };
export type IndustryLanding = {
  slug: string; title: string; description: string;
  hero: { title: string; lead: string; description: string; cta: string; image: string; mobileImage?: string; alt: string; links: [string, string, string] };
  challenges: { title: string; intro: string; items: Copy[] };
  solutions: { title: string; image: string; alt: string; items: IndustrySolution[] };
  scenarios: { title: string; intro: string; items: (Copy & ImageCopy & { need: string })[] };
  enquiry: { heading: string; description: string; questions: GuideQuestion[]; points: string[] };
  steps: { title: string; items: Copy[] };
  insights: { title: string; intro: string; previews: ({ title: string } & ImageCopy)[] };
  faqs: { question: string; answer: string }[];
  closing: { title: string; text: string };
};

const service = {
  supply: "/services/equipment-supply", network: "/services/network-infrastructure",
  maintenance: "/services/upgrades-maintenance", support: "/services/technical-support",
  repair: "/services/repairs-maintenance", printers: "/services/printer-copier-support", security: "/services/cctv-security",
};
const sharedFaqs = [
  { question: "How do I request a quote?", answer: "Use the short enquiry on this page, then review your answers and add your contact details. Include your location, quantities or symptoms, budget and preferred timing where possible. Nothing is sent until you submit." },
  { question: "What warranty or after-sales support is included?", answer: "Coverage depends on the equipment, whether it is new or pre-owned, and the agreed service. Request the applicable warranty, exclusions and after-sales arrangements in writing before placing an order." },
  { question: "How are availability, delivery and installation confirmed?", answer: "Share your location and required date. Stock, delivery options, installation scope, scheduling and any charges are confirmed for your request before you commit." },
];
const solution = (icon: IndustrySolution["icon"], title: string, text: string, href: string): IndustrySolution => ({ icon, title, text, href });

const business: IndustryLanding = {
  slug: "businesses", title: "Businesses & Corporate Offices",
  description: "Computer supply, office networking, repairs and IT maintenance for businesses. Discuss your team, workspace and budget with Service Centre NG.",
  hero: { title: "Keep work moving.", lead: "The right computers. A connected office. Practical IT support.", description: "Planned around your people, workspace and budget.", cta: "Discuss Your Office Needs", image: "/images/industries/business-workstation-desktop-v1.webp", mobileImage: "/images/industries/business-workstation-mobile-v1.webp", alt: "Office computers, printer and Wi-Fi router arranged on an oak desk", links: ["Equip your team", "Connect your office", "Care for your equipment"] },
  challenges: { title: "When technology holds up the working day.", intro: "Start with the problem your team is facing.", items: [
    { title: "Slow or unreliable computers", text: "Daily tasks take longer. Devices need attention." },
    { title: "Connection problems", text: "Wi-Fi gaps and network faults interrupt work." },
    { title: "No clear support plan", text: "Recurring issues keep landing on your desk." },
  ] },
  solutions: { title: "A practical setup. A clear way forward.", image: "/images/industries/business-hardware-care-v1.webp", alt: "IT technician inspecting a desktop computer’s internal hardware in an office", items: [
    solution("laptop", "Equip your workstations", "Laptops, desktops and accessories for the tasks your team handles.", service.supply),
    solution("wifi", "Connect your office", "Discuss cabling, Wi-Fi and network equipment around your space.", service.network),
    solution("wrench", "Care for your equipment", "Repairs, compatible upgrades, printer support and maintenance.", service.maintenance),
    solution("support", "Get technical guidance", "Help with software setup, troubleshooting and your next IT decision.", service.support),
  ] },
  scenarios: { title: "New office? Growing team? Existing IT issues?", intro: "We’ll start from where you are.", items: officeScenarios },
  enquiry: { heading: "Tell us about your office.", description: "A few details help us understand the work—not just the equipment.", questions: officeQuoteQuestions, points: ["Your team size", "Your location", "Your priorities"] },
  steps: { title: "From your requirements to an agreed plan.", items: [
    { title: "Share your setup", text: "Tell us about your team, devices and current issues." },
    { title: "Review the scope", text: "Discuss suitable options, responsibilities and pricing." },
    { title: "Arrange the work", text: "Agree access, timing and practical next steps." },
  ] },
  insights: { title: "Practical reads for your next IT decision.", intro: "Advice for choosing, connecting and maintaining workplace technology.", previews: officeArticlePreviews },
  faqs: officeFaqs,
  closing: { title: "Let’s get your office requirements on the table.", text: "A new setup, a growing team or a problem to solve. Start the conversation." },
};

type Sector = {
  slug: string; description: string;
  hero: [string, string, string, string]; links: [string, string, string];
  challenges: [string, string, [string, string][]]; solutionsTitle: string; solutions: IndustrySolution[];
  scenariosTitle: string; scenarios: [string, string, string, string][];
  audience: { label: string; options: string[] }; enquiryHeading: string; enquiryIntro: string; points: string[];
  steps: [string, string][]; insightIntro: string; guides: string[];
  faqs: [string, string][]; closing: [string, string];
};

const sectors: Sector[] = [
  {
    slug: "education", description: "Computer supply, lab networking, repairs and IT maintenance for schools and training centres. Plan technology around your learners, teaching needs and budget.",
    hero: ["Make room for learning.", "Connected labs. Capable computers. Support for the school day.", "Technology planned around your learners, staff and curriculum.", "Discuss Your School Setup"],
    links: ["Equip your lab", "Connect your campus", "Care for your computers"],
    challenges: ["Keep the lesson on track.", "When equipment gets in the way, teaching time is lost.", [
      ["Computers that struggle", "Older devices may not handle the applications a class needs."], ["Uneven connectivity", "Dead spots and shared connections interrupt lessons and administration."], ["Maintenance left until a fault", "Unplanned repairs can leave workstations out of use."],
    ]],
    solutionsTitle: "Build around how you teach.", solutions: [
      solution("laptop", "Equip teaching and computer labs", "Discuss quantities and specifications for staff, learners and the software you use.", service.supply),
      solution("wifi", "Connect learning spaces", "Plan wired connections and Wi-Fi around rooms, users and existing infrastructure.", service.network),
      solution("wrench", "Maintain the devices you have", "Assess faults, compatible upgrades and preventive maintenance across your equipment.", service.maintenance),
      solution("support", "Support school administration", "Technical help with office computers, software configuration and everyday IT issues.", service.support),
    ],
    scenariosTitle: "A new lab? More learners? Equipment to refresh?", scenarios: [
      ["Plan a computer lab", "A new computer lab", "Share your room layout, class size and teaching applications.", "sector"],
      ["Equip teachers and learners", "Computers for staff or learners", "Choose specifications around the work each group needs to do.", "hero"],
      ["Bring devices back into use", "Repairs & lab maintenance", "Discuss faults, upgrades and a workable maintenance schedule.", "care"],
    ],
    audience: { label: "How many computers need supply or support?", options: ["1–10", "11–30", "31–60", "More than 60", "Not sure yet"] },
    enquiryHeading: "Tell us about your learning space.", enquiryIntro: "Start with your learners, applications and the equipment you need.", points: ["Class size and device count", "Teaching applications", "Term dates and access"],
    steps: [["Share the learning requirements", "Tell us about your classes, applications and existing devices."], ["Review equipment and scope", "Discuss specifications, connectivity and the work to include."], ["Plan around the school calendar", "Agree access, preparation and suitable installation or maintenance dates."]],
    insightIntro: "Planning advice for school computers, lab connections and equipment care.", guides: ["What to include in a school computer lab brief", "Planning connectivity for a shared computer lab", "Preparing school computers for a new term"],
    faqs: [
      ["Can you help plan a new computer lab?", "Yes. Share the room layout, number of learners, teaching applications and available power and network connections. We can discuss equipment and networking requirements; any additional electrical or building work should be identified separately."],
      ["Can we discuss new and pre-owned computers?", "Yes. Tell us the applications, expected use and budget. We’ll discuss suitable options and confirm condition, specifications and availability for the proposed equipment."],
      ["Will the computers run our teaching or examination software?", "Provide the software names, versions and published system requirements before choosing equipment. Compatibility, operating systems and any licensing responsibilities need to be confirmed for the proposed setup."],
      ["Can you upgrade an existing computer lab?", "Share a device list, specifications and the issues you want to address. We’ll assess suitable repair or upgrade options and identify equipment that may need replacement."],
      ["Can maintenance take place outside teaching hours?", "Tell us about term dates, examination periods and site access. We can discuss a suitable work window; the schedule and scope are agreed before a visit."],
    ], closing: ["Let’s plan the technology behind your next lesson.", "Tell us what your school needs to teach, connect and keep in working order."],
  },
  {
    slug: "retail-hospitality", description: "Computers, printer support, Wi-Fi and IT maintenance for shops, hotels and hospitality teams. Discuss your front desk, back office and day-to-day technology needs.",
    hero: ["Keep service flowing.", "From the front desk to the back office, make technology work for your team.", "Practical equipment and support for busy customer-facing spaces.", "Discuss Your Business Setup"],
    links: ["Equip your front desk", "Connect your space", "Maintain your equipment"],
    challenges: ["Small IT issues. Very visible interruptions.", "Your team needs equipment that supports the next customer.", [
      ["An unreliable front desk", "Slow computers and printer faults interrupt everyday service."], ["Wi-Fi that falls short", "Coverage and connection problems affect staff and shared spaces."], ["Too many disconnected fixes", "Recurring faults need a clearer view of the equipment and setup."],
    ]], solutionsTitle: "Support the way your business serves.", solutions: [
      solution("laptop", "Equip reception and administration", "Computers and accessories chosen around the applications your staff use.", service.supply),
      solution("wifi", "Plan practical connectivity", "Review cabling, coverage, user numbers and staff or guest network requirements.", service.network),
      solution("wrench", "Keep printing in the picture", "Describe your office printer or copier model, faults and support requirements.", service.printers),
      solution("support", "Get help with everyday IT", "Discuss troubleshooting, maintenance and software configuration for your existing setup.", service.support),
    ], scenariosTitle: "Opening up? Adding locations? Fixing recurring issues?", scenarios: [
      ["Prepare a new location", "A new shop or hospitality setup", "Plan computers, printing and connections before staff start work.", "sector"],
      ["Equip your front desk", "Front-desk or office equipment", "Share your applications, workstation count and equipment requirements.", "hero"],
      ["Resolve recurring IT faults", "Repairs & connectivity support", "Tell us what fails, when it happens and which devices are affected.", "sector"],
    ], audience: { label: "How many locations need help?", options: ["One location", "2–5 locations", "More than 5 locations", "Planning a new location", "Not sure yet"] },
    enquiryHeading: "Tell us how your location works.", enquiryIntro: "A front desk, shop floor or back office—start with the area that needs attention.", points: ["Locations and workstations", "Applications and devices", "Trading hours and access"],
    steps: [["Describe your operation", "Share your locations, applications and the issues affecting service."], ["Review the proposed work", "Confirm equipment compatibility, responsibilities and costs."], ["Agree a suitable work window", "Plan access and preparation around your opening hours."]],
    insightIntro: "Practical planning for reception equipment, workplace Wi-Fi and printer support.", guides: ["Choosing computers for a front-desk team", "Questions to ask before improving staff and guest Wi-Fi", "What to record before requesting printer support"],
    faqs: [
      ["Can you help with reception and back-office computers?", "Yes. Share the software your team uses, workstation count and any connected printers or devices. We can discuss equipment and support around those requirements."],
      ["Can you support our POS or hotel management software?", "Tell us the software and vendor first. We can discuss the computer, network and device setup, while software licensing, integrations and vendor-controlled changes need to be confirmed with the relevant provider."],
      ["Can staff and guest Wi-Fi be considered separately?", "Yes. Share the site layout, expected users and current equipment. Network separation, coverage and suitable hardware can be assessed as part of the networking scope."],
      ["Can you repair a receipt printer or specialist device?", "Send the make, model and fault description before arranging work. Supportability, parts and compatibility must be confirmed for the specific device; not every specialist printer is covered."],
      ["Can work take place before opening or after closing?", "Share your trading hours and access restrictions. We’ll discuss available work windows and the likely effect on your equipment before agreeing a schedule."],
    ], closing: ["Give your team a clearer way to work.", "Tell us about the equipment and connections behind your customer service."],
  },
  {
    slug: "estates-property", description: "IT equipment, network planning and CCTV enquiries for estates and property managers. Discuss office technology, surveillance requirements and maintenance across your sites.",
    hero: ["See your property’s IT clearly.", "Connected offices. Considered CCTV. Practical technical support.", "Start with the layout, responsibilities and requirements of your site.", "Discuss Your Property Needs"],
    links: ["Equip your office", "Plan site connectivity", "Maintain your equipment"],
    challenges: ["Different spaces. One setup to understand.", "Start with the gaps your property team encounters.", [
      ["Coverage that needs a review", "The current camera or network layout may not suit how the site is used."], ["Connections across buildings", "Distance, access and existing cabling affect the network plan."], ["Unclear equipment history", "Missing device records make recurring faults harder to trace."],
    ]], solutionsTitle: "Plan around the property itself.", solutions: [
      solution("support", "Discuss surveillance requirements", "Review areas of interest, current cameras and recording or viewing needs. Scope is subject to confirmation.", service.security),
      solution("wifi", "Connect management spaces", "Assess cabling, Wi-Fi and network equipment around your buildings and site layout.", service.network),
      solution("laptop", "Equip the management office", "Computers and accessories for administration, records and day-to-day coordination.", service.supply),
      solution("wrench", "Plan equipment maintenance", "Discuss device condition, recurring faults and an agreed maintenance scope.", service.maintenance),
    ], scenariosTitle: "A new site? Coverage concerns? Equipment to maintain?", scenarios: [
      ["Plan a property setup", "A new property IT setup", "Share the buildings, management spaces and technology you need to connect.", "sector"],
      ["Discuss CCTV requirements", "CCTV & surveillance requirements", "Explain the areas you need to review and any existing cameras or recorders.", "hero"],
      ["Review existing equipment", "Network & equipment maintenance", "Bring together the device list, faults and access arrangements for your site.", "sector"],
    ], audience: { label: "What type of property needs support?", options: ["Residential estate", "Commercial property", "Mixed-use development", "Multiple properties", "Other / not sure"] },
    enquiryHeading: "Tell us about your property.", enquiryIntro: "Your layout, existing equipment and areas of concern help shape the next step.", points: ["Site and building layout", "Existing devices", "Access and permissions"],
    steps: [["Describe the site", "Share the layout, equipment records and areas needing attention."], ["Assess the requirements", "Discuss survey needs, permissions, technical scope and costs."], ["Coordinate access", "Agree the work window and a named contact for the property."]],
    insightIntro: "Planning considerations for property networks, device records and surveillance enquiries.", guides: ["What to prepare for a property IT assessment", "Questions to ask when reviewing CCTV coverage", "Keeping a useful equipment register across properties"],
    faqs: [
      ["Can you review an existing CCTV setup?", "Share the camera and recorder models, layout and the problem you want to address. The assessment, compatibility, available support and any proposed CCTV work are subject to confirmation for your site."],
      ["Can you connect equipment across separate buildings?", "That depends on distances, routes, existing infrastructure and site conditions. Share a layout so a suitable assessment and networking scope can be discussed."],
      ["Can we view cameras remotely?", "Remote viewing depends on the equipment, connectivity and authorised access arrangements. Suitability and configuration need to be assessed; access should only be provided to people authorised by the property."],
      ["Can you maintain equipment across several properties?", "Share the locations, device inventory and support needs. Visits, coverage, access, responsibilities and any ongoing arrangement are agreed for the sites included."],
      ["What permissions are needed before work starts?", "Identify the person authorised to approve the work and arrange access. Building permissions, cabling routes, equipment access and surveillance privacy responsibilities should be clarified before installation or configuration."],
    ], closing: ["Start with the property. Build a clearer plan.", "Share your site requirements and the equipment you already have."],
  },
  {
    slug: "events-projects", description: "Computer supply, networking and technical setup enquiries for events and project teams. Plan quantities, applications, connectivity and access around your project schedule.",
    hero: ["Get the setup ready.", "Equipment and connections for the work you’re bringing together.", "Planned around your venue, team and project dates.", "Discuss Your Event or Project"],
    links: ["Equip your project", "Connect your venue", "Prepare your devices"],
    challenges: ["A fixed date needs a clear brief.", "The equipment list is only part of the plan.", [
      ["Unclear device requirements", "Applications, accessories and user numbers determine what you need."], ["An unfamiliar venue network", "Coverage, capacity and access need checking before setup."], ["Little time for changes", "Late additions and missing details can complicate preparation."],
    ]], solutionsTitle: "Plan the setup before the start date.", solutions: [
      solution("laptop", "Specify the equipment", "Share computer quantities, applications, peripherals and your equipment purchase requirements.", service.supply),
      solution("wifi", "Review venue connectivity", "Discuss the existing network, expected users and connection requirements with your venue.", service.network),
      solution("support", "Prepare devices for the work", "Agree software configuration, access and compatibility checks for the intended tasks.", service.support),
      solution("wrench", "Check equipment condition", "Assess existing computers and peripherals before they are assigned to the project.", service.maintenance),
    ], scenariosTitle: "An event desk? A project rollout? Equipment to prepare?", scenarios: [
      ["Equip an event desk", "Event registration equipment", "List the registration tasks, applications and devices each desk needs.", "sector"],
      ["Support a project team", "Project team equipment", "Share the team size, specifications and intended period of use.", "hero"],
      ["Review the venue setup", "Venue network & setup support", "Describe connectivity needs, venue permissions and the preparation window.", "sector"],
    ], audience: { label: "How many computers or workstations are involved?", options: ["1–5", "6–20", "21–50", "More than 50", "Not sure yet"] },
    enquiryHeading: "Tell us what you’re planning.", enquiryIntro: "Include your dates, location and the tasks the equipment needs to handle.", points: ["Dates and preparation time", "Device and user counts", "Venue connectivity"],
    steps: [["Share the project brief", "Send dates, venue details, applications and equipment quantities."], ["Confirm the proposed setup", "Review availability, network responsibilities and the agreed support scope."], ["Coordinate preparation", "Agree access, checks and the schedule before the event or project starts."]],
    insightIntro: "Useful briefs and checks for event equipment, project devices and venue networks.", guides: ["Writing an equipment brief for an event desk", "Questions to ask your venue about connectivity", "A pre-project computer setup checklist"],
    faqs: [
      ["Can we purchase equipment for a project?", "Yes. We focus on equipment sales and IT services. Share quantities, specifications and location for suitable purchase options."],
      ["Can you help with registration desk computers?", "Share the registration application, workstation count and connected devices. We can discuss suitable equipment and setup; application access and vendor-specific requirements need to be confirmed."],
      ["Can you provide the venue’s internet connection?", "Networking support and internet service are separate requirements. Tell us what the venue already provides so connectivity, provider responsibilities and any equipment needs can be clarified."],
      ["Is on-site event support included?", "It is only included when expressly agreed. If you need a technician present, provide the venue, dates, hours and expected responsibilities so availability and costs can be discussed."],
      ["How much notice should we give?", "Contact us as early as possible with firm dates and a device list. Lead time depends on availability, configuration, delivery and venue access; a last-minute request cannot be assumed available."],
    ], closing: ["Put the setup on your project plan.", "Bring the dates, device list and venue details. We’ll discuss the next step."],
  },
  {
    slug: "public-institutions-ngos", description: "Computer supply, network setup and IT maintenance for NGOs and public institutions. Discuss programme requirements, specifications, locations and procurement documentation.",
    hero: ["Support the work that matters.", "Practical technology for programme teams and public-facing offices.", "Equipment and IT support shaped around your requirements and resources.", "Discuss Your Programme Needs"],
    links: ["Equip your programme", "Connect your offices", "Care for your devices"],
    challenges: ["Give the programme a workable IT plan.", "Clear requirements help teams choose and support the right equipment.", [
      ["Different roles and locations", "Office and field teams may need different devices and connections."], ["Specifications to get right", "Equipment choices need to match applications, quantities and budgets."], ["Assets needing attention", "A device list and fault history help prioritise repairs and maintenance."],
    ]], solutionsTitle: "Turn programme needs into a clear brief.", solutions: [
      solution("laptop", "Specify team equipment", "Discuss computer specifications, quantities and accessories for the roles involved.", service.supply),
      solution("wifi", "Plan office connectivity", "Review network requirements at your programme office and other included locations.", service.network),
      solution("wrench", "Maintain your IT assets", "Assess repairs, suitable upgrades and maintenance needs against your equipment list.", service.maintenance),
      solution("support", "Get technical input", "Clarify setup requirements, software configuration and support responsibilities.", service.support),
    ], scenariosTitle: "A new programme? More team members? Devices to maintain?", scenarios: [
      ["Equip a programme", "Equipment for a new programme", "Share the roles, quantities and specifications in your procurement brief.", "sector"],
      ["Add devices for a team", "Computers for programme staff", "Discuss suitable equipment for office-based and mobile work.", "hero"],
      ["Review existing assets", "IT asset repairs & maintenance", "Identify faults, locations and the devices that need attention first.", "sector"],
    ], audience: { label: "How many computers need supply or support?", options: ["1–10", "11–30", "31–60", "More than 60", "Not sure yet"] },
    enquiryHeading: "Tell us what your programme needs.", enquiryIntro: "Start with the device list, locations and any procurement requirements.", points: ["Roles and device quantities", "Specifications and budget", "Locations and documentation"],
    steps: [["Share the requirements", "Provide specifications, quantities, locations and the intended schedule."], ["Clarify scope and documents", "Review the proposed equipment, responsibilities and requested quotation details."], ["Agree the next steps", "Confirm approvals, availability, delivery or site access before work is scheduled."]],
    insightIntro: "Planning notes for equipment briefs, programme devices and IT asset maintenance.", guides: ["Preparing a clear programme equipment specification", "Choosing computers for office and mobile programme work", "Building an IT asset list for maintenance planning"],
    faqs: [
      ["Can you quote against a written equipment specification?", "Yes. Send the specifications, quantities, delivery location and required date. Any proposed alternatives or availability limitations should be identified during the quotation discussion."],
      ["Can you provide procurement documentation?", "List the documents and quotation format your organisation requires. We’ll confirm what can be supplied before you proceed; vendor registration or eligibility should not be assumed."],
      ["Can devices be planned for multiple locations?", "Share every location, quantity and local contact. Delivery, installation, access and support arrangements need to be confirmed separately for the sites included."],
      ["Can you help choose computers for field staff?", "Tell us about applications, travel, connectivity and working conditions. These requirements help guide suitable specifications, battery considerations and accessory discussions without assuming a single model fits every role."],
      ["Can we include maintenance in our programme planning?", "Yes. Provide the device inventory, locations and expected use. Coverage, schedules, responsibilities and costs can be discussed as a separate or included scope, subject to agreement."],
    ], closing: ["Build a clearer technology brief for your programme.", "Share the equipment, locations and support your team needs to carry out its work."],
  },
  {
    slug: "individuals", description: "Laptops, desktops, repairs, upgrades and home networking support for individuals. Find practical options for study, work and everyday computing with Service Centre NG.",
    hero: ["Make your everyday work easier.", "Your next computer. A useful upgrade. Help when something goes wrong.", "Practical advice for your needs, your home and your budget.", "Discuss What You Need"],
    links: ["Find your computer", "Connect your workspace", "Care for your device"],
    challenges: ["Start with what’s getting in your way.", "You don’t need to know the technical answer to ask for help.", [
      ["Too many computer choices", "The right specification depends on what you actually need to do."], ["A slow or faulty device", "Performance problems need a diagnosis before you decide on a fix."], ["A connection that interrupts", "Home Wi-Fi and device setup issues can make everyday tasks harder."],
    ]], solutionsTitle: "Find a next step that makes sense.", solutions: [
      solution("laptop", "Choose a computer for your tasks", "Discuss new and pre-owned options around your applications, preferences and budget.", service.supply),
      solution("wrench", "Repair or upgrade your device", "Describe the symptoms or performance needs so compatibility and repair options can be checked.", service.repair),
      solution("wifi", "Connect your home workspace", "Get help assessing Wi-Fi, router setup and connections between your devices.", service.network),
      solution("support", "Get help with setup", "Discuss software installation, configuration and everyday technical questions.", service.support),
    ], scenariosTitle: "Buying a computer? Fixing one? Setting up at home?", scenarios: [
      ["Find your next computer", "A laptop or desktop to buy", "Tell us your main tasks, preferred size and budget.", "hero"],
      ["Get help with a device", "Computer repairs or upgrades", "Share the model, symptoms and any changes before the problem started.", "care"],
      ["Improve your home setup", "Home network or setup support", "Describe your workspace, connections and the help you need.", "sector"],
    ], audience: { label: "What will you mainly use the technology for?", options: ["Everyday tasks", "School or study", "Work or business", "Creative or demanding applications", "More than one / not sure"] },
    enquiryHeading: "Let’s start with what you need.", enquiryIntro: "Tell us about the computer you want, the problem you have or the setup you’re planning.", points: ["Your everyday tasks", "Your device or budget", "Your location and timing"],
    steps: [["Tell us what you need", "Describe your tasks, budget or the issue with your current device."], ["Discuss the options", "Review suitable equipment, a diagnosis or the proposed support scope."], ["Agree the next step", "Confirm costs, availability and any drop-off, delivery or visit arrangements."]],
    insightIntro: "Helpful guides for choosing a computer, describing a fault and improving your workspace.", guides: ["Choosing a laptop around the tasks you actually do", "What to check before requesting a RAM or SSD upgrade", "What to tell a technician about a computer fault"],
    faqs: [
      ["Can you help me choose between new and pre-owned?", "Yes. Tell us your tasks, budget and preferences. We can discuss suitable options and confirm the condition, specifications and warranty terms of the equipment offered."],
      ["Do I need to know what is wrong before asking for a repair?", "No. Describe what happens, the device model and any error messages. A diagnosis may be needed before the repair scope and price can be confirmed."],
      ["Will extra RAM or an SSD make my computer faster?", "It may help some performance problems, but suitability depends on the model, existing hardware and actual cause of the slowdown. Compatibility and condition should be checked before buying an upgrade."],
      ["What should I do about my files before a repair?", "Back up important files if you can and tell us if the device contains data you need. Discuss access and any storage-related work before authorising it; do not assume that repair includes backup or data recovery."],
      ["Can you help with home Wi-Fi or software setup?", "Yes. Share the router or device models, symptoms and software involved. We’ll discuss what can be supported, any legitimate licence requirements and whether remote or on-site help is suitable."],
    ], closing: ["Let’s find what works for you.", "A computer, a repair or help with your setup. Tell us where you’d like to start."],
  },
];

function buildSector(config: Sector): IndustryLanding {
  const item = industries.find(item => item.slug === config.slug)!;
  const image = `/images/industries/${config.slug}-equipment-v1.webp`;
  const imageAlt = {
    education: "Desktop computers, a student laptop and network equipment arranged for a learning space",
    "retail-hospitality": "Front-desk computer, office printer, receipt printer and router on an oak desk",
    "estates-property": "Property management laptop, surveillance monitor, CCTV cameras, recorder and router",
    "events-projects": "Event laptops, printer, network switch and registration lanyards arranged on a desk",
    "public-institutions-ngos": "Programme team laptops, office printer, monitor and project folders on a desk",
    individuals: "Home workspace laptop, monitor, keyboard, router and external storage on a desk",
  }[config.slug]!;
  const scenarioImages = { sector: { image: item.image, alt: item.imageAlt }, hero: { image, alt: imageAlt }, care: { image: "/images/hero-services/repairs-v1.webp", alt: "Technician working on an open laptop" } };
  const questions: GuideQuestion[] = [
    { id: "need", label: "What do you need help with?", options: [...config.scenarios.map(item => item[1]), "More than one / not sure"] },
    { id: "audience", ...config.audience },
  ];
  return {
    slug: config.slug, title: item.title, description: config.description,
    hero: { title: config.hero[0], lead: config.hero[1], description: config.hero[2], cta: config.hero[3], image, alt: imageAlt, links: config.links },
    challenges: { title: config.challenges[0], intro: config.challenges[1], items: config.challenges[2].map(([title, text]) => ({ title, text })) },
    solutions: { title: config.solutionsTitle, image: item.image, alt: item.imageAlt, items: config.solutions },
    scenarios: { title: config.scenariosTitle, intro: "Choose a starting point. You can add the details in your enquiry.", items: config.scenarios.map(([title, need, text, kind]) => ({ title, need, text, ...scenarioImages[kind as keyof typeof scenarioImages] })) },
    enquiry: { heading: config.enquiryHeading, description: config.enquiryIntro, questions, points: config.points },
    steps: { title: "From your requirements to an agreed plan.", items: config.steps.map(([title, text]) => ({ title, text })) },
    insights: { title: "A little reading before your next decision.", intro: config.insightIntro, previews: config.guides.map((title, index) => ({ title, ...[scenarioImages.hero, scenarioImages.sector, scenarioImages.hero][index] })) },
    faqs: [...config.faqs.map(([question, answer]) => ({ question, answer })), ...sharedFaqs],
    closing: { title: config.closing[0], text: config.closing[1] },
  };
}

export const industryLandings: IndustryLanding[] = [business, ...sectors.map(buildSector)];
export function getIndustryLanding(slug: string) { return industryLandings.find(item => item.slug === slug); }

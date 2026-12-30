import type { Dictionary } from "./types";

export const en: Dictionary = {
  locale: "en",
  htmlLang: "en",
  path: "/en",
  otherLocale: "bg",
  otherPath: "/",
  homePath: "/en",
  meta: {
    title: "Custom Websites & Apps | Tvoreo Software Studio, Bulgaria",
    description:
      "Software studio in Ruse, Bulgaria. We build custom websites, online stores, mobile apps, and AI solutions. Free initial estimate within 24 hours.",
    keywords: [
      "custom website",
      "web development Bulgaria",
      "web design",
      "online store",
      "mobile app",
      "QR menu",
      "software studio",
      "Next.js",
    ],
    openGraph: {
      title: "Tvoreo — Software built to fit.",
      description: "Software studio from Ruse: custom websites, apps, online stores, and QR systems.",
      locale: "en_US",
    },
  },
  jsonLd: {
    slogan: "Software built to fit.",
    description:
      "Tvoreo is a software studio from Ruse, Bulgaria that builds custom websites, online stores, web and mobile apps, AI solutions, and QR systems for businesses in Bulgaria and Europe.",
    offerCatalogName: "Services",
  },
  nav: [
    { href: "#uslugi", label: "Services" },
    { href: "#proekti", label: "Work" },
    { href: "#proces", label: "Process" },
    { href: "#ekip", label: "About" },
  ],
  header: {
    skip: "Skip to content",
    logoAria: "Tvoreo — home",
    navAria: "Main navigation",
    langAria: "Language",
    cta: "Start a project",
  },
  mobileNav: {
    open: "Open menu",
    close: "Close menu",
    navAria: "Mobile navigation",
    cta: "Start a project",
  },
  hero: {
    studio: "Software studio",
    loadPrefix: "This page loaded in",
    loadSuffix: "s",
    titleWords: ["We build", "software", "to fit."],
    lede: "Design that sells. Code that lasts.",
    sub: "We create websites, online stores, and apps shaped around the needs of your business. From the first idea to the finished product, with attention to every detail.",
    ctaPrimary: "Get a free estimate",
    ctaSecondary: "See our work",
    callLead: "Have a question?",
    callLink: "Give us a call.",
    codeSnippet: `
// app/(home)/hero.tsx · Tvoreo
import { Mark } from "@/components/mark";
import { LoadBadge } from "@/components/load-badge";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <p className="eyebrow">Software studio · Ruse, Bulgaria</p>

      <h1 id="hero-title">
        We build software
        <em className="accent">to fit.</em>
      </h1>

      <p className="lede">Design that sells. Code that lasts.</p>
      <p className="sub">
        From the first idea to the finished product,
        with attention to every detail.
      </p>

      <nav className="cta" aria-label="Primary actions">
        <Button href="#ocenka" magnetic>Get a free estimate</Button>
        <Button href="#proekti" variant="ghost">See our work</Button>
      </nav>

      <Mark brackets="follow-cursor" open="on-scroll" />
      <LoadBadge source="PerformancePaintTiming" />
    </section>
  );
}
`,
  },
  designCode: {
    design: "Design",
    code: "Code",
    sliderAria: "Design | Code slider: reveal the code behind the design",
    cursor: "Drag",
  },
  proof: {
    aria: "Proof points",
    marquee: [
      "No templates",
      "No WordPress",
      "Next.js · TypeScript",
      "iOS & Android",
      "Quote within 24 hours",
      "Fixed proposal",
      "You own the code",
      "Bulgaria & Europe",
    ],
    stats: [
      { v: "10", l: "Years of experience" },
      { v: "100+", l: "Projects delivered", tag: "Bulgaria & Europe" },
      { v: "24 h", l: "Initial estimate", tag: "Free" },
      { v: "1:1", l: "Direct communication", tag: "No middlemen" },
    ],
  },
  services: {
    kicker: "01 — What we do",
    title: "Software solutions",
    titleMuted: "for your business.",
    lede: "From a one-week landing page to platforms with thousands of users.",
    tiles: [
      {
        id: "web",
        type: "site",
        title: "Websites",
        text: "Present your business professionally and turn visitors into customers.",
        cls: "t-web",
        cursor: "Estimate",
        domainExample: "your-name.com",
      },
      {
        id: "shop",
        type: "shop",
        title: "Online stores",
        text: "Sell online with a smooth process for orders, payments, and product management.",
        cls: "t-shop",
        cursor: "Estimate",
        addToCart: "Add",
      },
      {
        id: "app",
        type: "webapp",
        title: "Web applications",
        text: "Digitize your business processes and manage everything from one place.",
        cls: "t-app",
        cursor: "Estimate",
      },
      {
        id: "museum",
        type: "ai",
        title: "AI solutions",
        text: "Automate repetitive tasks, save time, and cut down on manual work.",
        cls: "t-museum",
        cursor: "Estimate",
      },
      {
        id: "mobile",
        type: "mobile",
        title: "Mobile apps",
        text: "Reach your customers directly on their phones with iOS and Android apps.",
        cls: "t-mobile",
        cursor: "Estimate",
      },
      {
        id: "qr",
        type: "qr",
        title: "Restaurant solutions",
        text: "Make ordering and payment easier with a digital menu opened by QR code.",
        cls: "t-qr",
        cursor: "Estimate",
      },
    ],
    otherTitle: "Something else?",
    otherText: "Have a specific problem or idea? Together we will find the right solution.",
    otherCursor: "Tell us",
  },
  work: {
    kicker: "02 — Selected work",
    title: "Projects that",
    titleAccent: "are live today.",
    lede: "A slice of our recent work.",
    featuredPill: "Full case",
    featuredMeta: "Platform · Ruse ·",
    featuredTitle: "All4Ruse",
    featuredText:
      "A digital platform that brings the cultural life and entertainment of Ruse together in one place. It makes events easier for locals to discover and helps local organizers reach a wider audience.",
    kpiRegistrations: "Sign-ups",
    kpiEvents: "Events",
    kpiVisits: "Visits / month",
    featuredYear: "2025",
    screenPlaceholder: "Screen capture",
    cursorView: "View",
    allProjects: "All projects",
    allCursor: "All",
    featuredDesktopAlt: "All4Ruse homepage with event listings, filters, and calendar for Ruse",
    featuredMobileAlt: "All4Ruse on mobile: event cards with save and like actions",
    others: [
      {
        k: "museum",
        sector: "Culture & tourism",
        title: "Mobile app for a museum",
        text: "A digital guide that lets visitors explore the exhibits at their own pace, even without an internet connection.",
        shotAlt: "Museum guide app: hall map and exhibit sections on the home screen",
      },
      {
        k: "food",
        sector: "Hospitality",
        title: "Online food & drink ordering",
        text: "Web app for ordering food and drinks.",
        shotAlt: "Restaurant online menu with categories, dishes, and prices",
      },
      {
        k: "qr",
        sector: "Hospitality",
        title: "QR system for a restaurant",
        text: "A solution that lets guests browse the menu, order, and pay straight from their phone, without waiting for a server.",
        shotAlt: "Mobile table-order menu with cart and checkout",
      },
      {
        k: "dentist",
        sector: "Dental",
        title: "Website for a dental clinic",
        text: "A site designed to earn parents' trust, present the clinic's services, and make it easier for future patients to get in touch.",
        shotAlt: "Pediatric dental clinic website with appointment booking",
      },
      {
        k: "manufacturing",
        sector: "Manufacturing",
        title: "Company landing page",
        text: "Company overview, services, and contact form.",
        shotAlt: "Mobile site for metalworking with services and part inquiry",
      },
      {
        k: "online-store",
        sector: "Book store",
        title: "Online store",
        text: "Funnel-style web shop with checkout and delivery.",
        shotAlt: "Book online store with order and delivery flow",
      },
    ],
  },
  whyCode: {
    kicker: "03 — Code vs template",
    title: "Why custom",
    titleMuted: "development?",
    lede: "Your business is unique. Your software should be too. We build solutions around your needs, without the limits of ready-made templates.",
    compareAria: "Comparison",
    modeTemplate: "Typical template site",
    modeTvoreo: "Tvoreo",
    rows: [
      { k: "Custom design", tpl: "The same theme thousands of sites use", tv: "You stand out from your competitors." },
      { k: "Optimization", tpl: "Theme and plugins ship code you never use", tv: "Your customers don't waste time waiting." },
      { k: "Security", tpl: "WordPress sites are a common target", tv: "We take responsibility for good development practices." },
      { k: "Growth", tpl: "Limited by what the theme allows", tv: "You add new features when your business needs them." },
      { k: "Ownership", tpl: "Licenses and subscriptions for themes and plugins", tv: "You keep control of your project." },
    ],
    labAria: "Measured on this page",
    liveTag: "live",
    labTitle: "Measured on this page, right now, in your browser.",
    labNote: "Not marketing numbers — they come straight from your browser. Reload to see new values.",
    metrics: {
      visible: "Content visible",
      ttfb: "First byte (TTFB)",
      transfer: "Transferred",
      requests: "Requests",
      cls: "Layout shift (CLS)",
      cached: "cache",
    },
  },
  process: {
    kicker: "04 — How we work",
    title: "From idea",
    titleMuted: "to finished product.",
    steps: [
      { t: "Tell us about your business.", d: "Reach us by phone, email, or the form. You don't need a technical brief." },
      { t: "Get an initial estimate.", d: "We discuss the options, the approximate price, and the time needed." },
      { t: "We settle the details.", d: "You get a specific offer with an agreed scope, price, and timeline." },
      { t: "We start building.", d: "You follow the progress, test the product, and give feedback." },
      { t: "We launch together.", d: "You get the finished product, training on how to use it, and the option of ongoing support." },
    ],
  },
  estimator: {
    kicker: "05 — Estimator",
    title: "What will my project",
    titleAccent: "cost?",
    unsure: {
      lead: "Not sure exactly what you need?",
      link: "Contact us directly",
      tail: "and we will help you choose the best solution.",
    },
    lede: "Answer a few short questions and we will send a price and timeline estimate within 24 hours. Free and no obligation.",
    summaryTitle: "Your brief",
    shortLabels: ["Type", "Scope", "Features", "Timeline", "Budget", "Contact"],
    stepTitles: [
      "What do you want to build?",
      "How big is the project?",
      "Requirements",
      "When do you need it?",
      "What budget do you have in mind?",
      "How can we reach you?",
    ],
    types: [
      { v: "ai", l: "AI solution", d: "We implement AI that fits your business", i: "M4 5h16v14H4zM4 9h16" },
      { v: "site", l: "Custom company website", d: "Tailored to your requirements", i: "M3 5h18v14H3zM3 9h18M8 13h8M8 16h5" },
      { v: "shop", l: "Online store", d: "Catalog, cart, payments, shipping", i: "M3 4h2l2.4 11h11L21 7H6.2M9 20h.01M17 20h.01" },
      { v: "webapp", l: "Web application", d: "Accounts, bookings, and more", i: "M3 4h18v16H3zM8 4v16M11 9h7M11 13h5" },
      { v: "mobile", l: "Mobile app", d: "iOS and Android", i: "M7 2h10v20H7zM11 18h2" },
      { v: "other", l: "Something else", d: "Museum, system, integration, idea", i: "M8 6 2 12l6 6M16 6l6 6-6 6" },
    ],
    sizes: [
      { v: "s", l: "Small", d: "A few screens — e.g. landing page or brochure site." },
      { v: "m", l: "Medium", d: "Multiple pages, CMS, bilingual. E.g. company site or store." },
      { v: "l", l: "Large", d: "Accounts, payments, integrations, admin. E.g. a web platform." },
    ],
    features: [
      { v: "multi", l: "Two or more languages" },
      { v: "login", l: "Login and user profiles" },
      { v: "pay", l: "Online payments" },
      { v: "integr", l: "Integrations (warehouse, CRM, couriers)" },
      { v: "cms", l: "I edit content myself (CMS)" },
      { v: "booking", l: "Bookings / calendar" },
      { v: "unsure", l: "Not sure yet — need advice" },
    ],
    whens: [
      { v: "asap", l: "As soon as possible" },
      { v: "q", l: "Within 3 months" },
      { v: "half", l: "Within 6 months" },
      { v: "flex", l: "Flexible" },
    ],
    budgets: [
      { v: "b1", l: "€300 – €1,000" },
      { v: "b2", l: "€1,000 – €3,000" },
      { v: "b3", l: "€3,000 – €10,000" },
      { v: "b4", l: "€10,000+", d: "larger project" },
      { v: "unknown", l: "Not sure yet" },
    ],
    summaryNone: "—",
    summaryNoExtras: "No extras",
    stepOf: "Step",
    budgetHint: "This is your guide, not our price list. It helps us suggest the right scope.",
    fields: {
      name: "Name *",
      contact: "Email or phone *",
      site: "Link to your current site",
      siteOptional: "optional",
      note: "Short description",
      noteOptional: "optional",
      consent: "I agree my details are used only to reply to this inquiry.",
      companyHp: "Company",
    },
    errors: {
      name: "Please enter your name.",
      contact: "Enter an email or phone number we can reply to.",
      consent: "We need your consent to respond.",
    },
    navBack: "← Back",
    navSkip: "Skip",
    navNext: "Next",
    navSubmit: "Send inquiry",
    navSending: "Sending",
    sendError: "Something went wrong. Try again.",
    doneTitle: "We received your inquiry",
    doneText: "Within 24 hours on business days we will send a price and timeline estimate.",
    doneCta: "Book a call now",
    doneReset: "New inquiry",
    demoNote: "Demo mode: lead delivery is not configured yet, so nothing was sent.",
  },
  help: {
    kicker: "06 — Your situation",
    title: "How can",
    titleMuted: "we help?",
    cursor: "Estimate",
    items: [
      { type: "site", text: "You are starting a new business and need an online presence." },
      { type: "site", text: "You have an outdated website that no longer meets your needs." },
      { type: "shop", text: "You want to start selling online." },
      { type: "ai", text: "You lose time on manual, repetitive tasks." },
      { type: "other", text: "You have an idea for a digital product but don't know where to start." },
    ],
  },
  team: {
    name: "Silvena Miteva",
    role: "Founder · software engineer & entrepreneur",
    kicker: "07 — About me",
    title: "Behind every project",
    titleMuted: "is a personal approach.",
    paragraphs: [
      "I'm Silvena Miteva, founder of Tvoreo, software engineer, and entrepreneur.",
      "Besides building software for clients, I create and grow my own digital products. That lets me look at every project from a business perspective, not just a technical one.",
      "What matters to me is that the final product doesn't just look good and work, but solves a real problem and brings value to your business.",
      "When we work together, you communicate directly with me, from the first conversation to the launch of the project.",
    ],
  },
  reviews: {
    kicker: "08 — Reviews",
    title: "What clients",
    titleMuted: "say.",
    items: [
      {
        quote:
          "Working with Silvena was a pleasure from start to finish. Early on she traveled nearly 200 km to meet us in person and understand our needs better. Communication was easy, we were on the same page quickly, and throughout the process we felt professionalism, commitment, and a personal stake in the project. We would gladly work with her again.",
        name: "Client",
        meta: "Museum",
      },
      {
        quote:
          "We trusted Tvoreo with two projects and were very happy with the quality of delivery and communication throughout. Everything was delivered on the agreed timeline and to our requirements. A reliable partner.",
        name: "Client",
        meta: "Hospitality",
      },
      {
        quote:
          "I love how easy All4Ruse is to use. Everything is organized — I find the events I care about quickly without hunting across a dozen sites. It works great on my phone too. You can tell it was built with the people who use it in mind.",
        name: "All4Ruse",
        meta: "Platform user",
      },
    ],
  },
  faq: {
    kicker: "09 — FAQ",
    title: "Frequently asked",
    titleMuted: "questions.",
    lede: "Can't find an answer? Write to us — we reply personally.",
    items: [
      {
        q: "How much does a website or app cost?",
        a: "Every project is different, so we do not publish a price list. Submit an inquiry and within 24 hours we will send an estimate; after a call, a fixed offer.",
      },
      { q: "How long does it take to build a website?", a: "Landing pages 1–2 weeks, company sites 4–8 weeks, apps depend on scope." },
      { q: "Why not WordPress?", a: "For speed, security, and the freedom to grow the site into an app later." },
      { q: "Can I edit content myself?", a: "Yes — with a simple CMS and onboarding." },
      { q: "Who owns the code and domain?", a: "You do. You get access to the code and all accounts." },
      { q: "Do you work outside Ruse?", a: "Yes — across Bulgaria and abroad. We meet local clients in person in Ruse." },
      { q: "What happens after launch?", a: "Monthly maintenance or help when you need it." },
      { q: "Do you build things not on the list?", a: "Yes. Tell us the idea; if we need a specialist, we bring them in." },
      { q: "Will you show my project in your portfolio?", a: "Only if you agree. It can be anonymous — sector and city only." },
      {
        q: "Can you upgrade my existing website?",
        a: "It depends on how it was built. Send us a link and we will tell you whether it makes more sense to upgrade it or build a new one.",
      },
      {
        q: "Can I contact you if I don't have a clear idea for the project yet?",
        a: "Yes. You don't need a technical brief. Tell us about your business and we will help you choose the right solution. The initial consultation is free and without obligation.",
      },
      {
        q: "What additional costs will I have after the build?",
        a: "Usually a domain and hosting and, depending on the project, maintenance or external services such as online payment fees. We will discuss them before we start.",
      },
    ],
  },
  cta: {
    kicker: "10 — Contact",
    title: "Let's talk about",
    titleAccent: "your business.",
    lede: "Whether you have a specific project, a problem to solve, or just an idea, we will help you find the right solution.",
    note: "The initial consultation is free and without obligation.",
    primary: "Tell us about your project",
    call: "Give us a call",
    phone: "Phone",
    email: "Email",
    quickHeading: "In a hurry",
  },
  quickForm: {
    name: "Name",
    contact: "Email or phone",
    what: "What do you want to build?",
    companyHp: "Company",
    submit: "Send",
    sending: "Sending",
    fillError: "Fill in all three fields so we can reply.",
    sendError: "Something went wrong. Try again.",
    thanks: "Thank you!",
    thanksDetail: "We will reply personally within 24 hours on business days.",
    demoNote: "Demo mode: delivery is not configured yet, nothing was sent.",
  },
  formPrivacy: {
    lead: "We will use your data to reply to your inquiry and prepare an estimate. The data controller is",
    middle: "To learn how long we keep your data, which providers we work with and what your rights are, read our",
    privacyHref: "/en/privacy",
    privacyLabel: "Privacy Policy",
  },
  footer: {
    tagline: "Software built to fit.",
    pageTitle: "On this page",
    pageLinks: [
      { href: "#ocenka", label: "Estimator" },
      { href: "#kontakt", label: "Contact" },
      { href: "#vaprosi", label: "FAQ" },
      { href: "#uslugi", label: "Services" },
    ],
    legalLinks: [
      { href: "/en/terms", label: "Terms" },
      { href: "/en/privacy", label: "Privacy" },
    ],
    contactTitle: "Get in touch",
    cityLine: "Ruse, Bulgaria",
    cta: "Start a project",
    copyright: "© 2026 Tvoreo · Software studio · Ruse",
    made: "Built with code, not a template. Open the console ;)",
    pageNavAria: "Page sections",
    contactNavAria: "Contact",
    legalNavAria: "Legal",
  },
  loadBadge: {
    cursor: "Details",
    loaded: "This page appeared in",
    firstByte: "First byte",
    domReady: "DOM ready",
    transferred: "Transferred",
    requests: "Requests",
    fromCache: "from cache",
    footnote: "Measured in your browser via the Paint Timing and Navigation Timing APIs.",
  },
  notFound: {
    title: "Page not found",
    text: "The address may be wrong, or the page may have moved.",
    home: "Go to the homepage",
  },
  consoleNote: "Reading the code? We like you.\nSoftware built to fit → #ocenka",
  lead: {
    networkError: "No connection. Check your network and try again.",
    genericError: "Something went wrong. Try again.",
    invalidError: "Check your name and contact details.",
    deliveryError: "We could not send your inquiry. Please write to us directly at office@tvoreo.com.",
  },
};
export type Locale = "bg" | "en";

export type FaqItem = { q: string; a: string };

export type ReviewItem = { quote: string; name: string; meta: string };

export type EstimatorOpt = { v: string; l: string; d?: string; i?: string };

export type ServiceTile = {
  id: string;
  type: string;
  title: string;
  text: string;
  cls: string;
  cursor: string;
  addToCart?: string;
  domainExample?: string;
};

export type ProjectCard = {
  k: string;
  sector: string;
  title: string;
  who: string;
  text: string;
  shotAlt?: string;
};

export type TierDef = {
  id: string;
  n: string;
  lead: string;
  who: string;
  gets: string[];
  term: string;
  featured?: boolean;
  featuredLabel?: string;
  cta: string;
};

export type Dictionary = {
  locale: Locale;
  htmlLang: string;
  path: string;
  otherLocale: Locale;
  otherPath: string;
  homePath: "/" | "/en";
  meta: {
    title: string;
    description: string;
    keywords: string[];
    openGraph: { title: string; description: string; locale: string };
    twitter: { title: string; description: string };
  };
  jsonLd: {
    slogan: string;
    description: string;
    offerCatalogName: string;
    services: string[];
    inLanguage: string;
  };
  nav: { href: string; label: string }[];
  header: {
    skip: string;
    logoAria: string;
    navAria: string;
    langAria: string;
    cta: string;
  };
  mobileNav: {
    open: string;
    close: string;
    navAria: string;
    cta: string;
  };
  hero: {
    studio: string;
    loadPrefix: string;
    loadSuffix: string;
    titleWords: [string, string, string];
    lede: string;
    sub: string;
    ctaPrimary: string;
    ctaSecondary: string;
    codeSnippet: string;
  };
  proof: {
    aria: string;
    marquee: string[];
    years: string;
    yearsTag: string;
    projects: string;
    projectsTag: string;
    liveLoad: string;
    liveTag: string;
  };
  services: {
    kicker: string;
    title: string;
    titleMuted: string;
    lede: string;
    tiles: ServiceTile[];
    otherTitle: string;
    otherText: string;
    otherCursor: string;
  };
  work: {
    kicker: string;
    title: string;
    titleAccent: string;
    lede: string;
    featuredPill: string;
    featuredMeta: string;
    featuredTitle: string;
    featuredText: string;
    kpiRegistrations: string;
    kpiEvents: string;
    kpiVisits: string;
    caseStudySoon: string;
    phYear: string;
    phSoon: string;
    screenPlaceholder: string;
    cursorView: string;
    cursorSoon: string;
    allProjects: string;
    allCursor: string;
    featuredDesktopAlt: string;
    featuredMobileAlt: string;
    others: ProjectCard[];
  };
  whyCode: {
    kicker: string;
    title: string;
    titleMuted: string;
    lede: string;
    compareAria: string;
    modeTemplate: string;
    modeTvoreo: string;
    rows: { k: string; tpl: string; tv: string }[];
    labAria: string;
    liveTag: string;
    labTitle: string;
    labNote: string;
    metrics: {
      load: string;
      ttfb: string;
      transfer: string;
      requests: string;
      cls: string;
      cached: string;
    };
  };
  process: {
    kicker: string;
    title: string;
    titleMuted: string;
    lede: string;
    steps: { t: string; d: string; m: string }[];
  };
  estimator: {
    kicker: string;
    title: string;
    titleAccent: string;
    lede: string;
    summaryTitle: string;
    shortLabels: string[];
    stepTitles: string[];
    types: EstimatorOpt[];
    sizes: EstimatorOpt[];
    features: EstimatorOpt[];
    whens: EstimatorOpt[];
    budgets: EstimatorOpt[];
    summaryNone: string;
    summaryNoExtras: string;
    stepOf: string;
    budgetHint: string;
    fields: {
      name: string;
      contact: string;
      site: string;
      siteOptional: string;
      note: string;
      noteOptional: string;
      consent: string;
      companyHp: string;
    };
    errors: {
      name: string;
      contact: string;
      consent: string;
    };
    navBack: string;
    navSkip: string;
    navNext: string;
    navSubmit: string;
    navSending: string;
    sendError: string;
    doneTitle: string;
    doneText: string;
    doneCta: string;
    doneReset: string;
    demoNote: string;
  };
  tiers: {
    kicker: string;
    title: string;
    titleMuted: string;
    tiers: TierDef[];
    note: string;
  };
  team: {
    name: string;
    role: string;
    kicker: string;
    title: string;
    titleMuted: string;
    bio1: string;
    quote: string;
  };
  reviews: {
    kicker: string;
    title: string;
    titleMuted: string;
    items: ReviewItem[];
  };
  faq: {
    kicker: string;
    title: string;
    titleMuted: string;
    lede: string;
    items: FaqItem[];
  };
  cta: {
    kicker: string;
    title: string;
    titleAccent: string;
    lede: string;
    primary: string;
    phone: string;
    email: string;
    quickHeading: string;
  };
  quickForm: {
    name: string;
    contact: string;
    what: string;
    companyHp: string;
    submit: string;
    sending: string;
    fillError: string;
    sendError: string;
    thanks: string;
    thanksDetail: string;
    demoNote: string;
  };
  formPrivacy: {
    lead: string;
    middle: string;
    privacyHref: string;
    privacyLabel: string;
  };
  footer: {
    tagline: string;
    pageTitle: string;
    pageLinks: { href: string; label: string }[];
    legalLinks: { href: string; label: string }[];
    contactTitle: string;
    cityLine: string;
    cta: string;
    copyright: string;
    made: string;
    pageNavAria: string;
    contactNavAria: string;
    legalNavAria: string;
  };
  loadBadge: {
    cursor: string;
    loaded: string;
    firstByte: string;
    domReady: string;
    transferred: string;
    requests: string;
    fromCache: string;
    footnote: string;
  };
  lead: {
    networkError: string;
    genericError: string;
  };
};
export interface EventInfo {
  name: string;
  subtitle: string;
  tagline: string;
  durationHours: number;
  formatLabel: string;
  startDate: string | null;
  endDate: string | null;
  venue: string | null;
  mapEmbedUrl: string | null;
  operator: string;
  vault: string;
}

export interface Organiser {
  club: string;
  institution: string;
  shortInstitution: string;
}

export interface AboutContent {
  paragraphs: string[];
}

export interface Registration {
  registrationFormUrl: string | null;
  open: boolean;
  status: "soon" | "open" | "closed" | string;
}

export interface WhatToBring {
  kicker: string;
  title: string;
  intro: string;
  items: string[];
  note: string;
}

export interface ProcessStep {
  stage: string;
  title: string;
  description: string | null;
  fee: number | null;
  note: string | null;
}

export interface ProblemStatement {
  code: string;
  title: string | null;
  description: string | null;
}

export interface Domain {
  id: string;
  name: string;
  icon: string;
  problems: ProblemStatement[];
}

export interface Rule {
  type: "danger" | "info" | "pending" | string;
  icon: string | null;
  label: string | null;
  text: string | null;
}

export interface ScheduleItem {
  time: string | null;
  title: string | null;
  description: string | null;
}

export interface ScheduleDay {
  day: string;
  date: string | null;
  items: ScheduleItem[];
}

export interface FaqItem {
  question: string;
  answer: string | null;
}

export interface Contact {
  name: string;
  role: string | null;
  phone: string | null;
  email: string | null;
}

export interface Socials {
  instagram: string | null;
  linkedin: string | null;
  email: string | null;
}

export interface NavLink {
  href: string;
  label: string;
}

export interface SectionCopy {
  kicker: string;
  title: string;
  intro?: string;
}

export interface UiContent {
  placeholder: string;
  error: string;
  skipToContent: string;
  brand: { system: string; vault: string };
  nav: {
    ariaLabel: string;
    links: NavLink[];
    soundEnable: string;
    soundDisable: string;
    soundOnLabel: string;
    soundOffLabel: string;
    menuOpen: string;
    menuClose: string;
  };
  register: {
    open: string;
    soon: string;
    closed: string;
    dialogSoonTitle: string;
    dialogSoonBody: string;
    dialogClosedTitle: string;
    dialogClosedBody: string;
    close: string;
  };
  howToRegister: {
    kicker: string;
    title: string;
    formBadge: string;
    steps: string[];
    feeNote: string;
  };
  hero: {
    presents: string;
    badge: string;
    scroll: string;
  };
  countdown: {
    title: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    live: string;
    ended: string;
    tbaLabel: string;
    liveSub: string;
    endedSub: string;
    tbaSub: string;
    progressLive: string;
    progressWait: string;
    progressDone: string;
    ariaLabel: string;
  };
  sections: {
    about: SectionCopy;
    domains: SectionCopy;
    process: SectionCopy;
    schedule: SectionCopy;
    rules: SectionCopy;
    venue: SectionCopy;
    faq: SectionCopy;
    contact: SectionCopy;
  };
  poster: {
    label: string;
    title: string;
    placeholder: string;
    hint: string;
    caption: string;
    alt: string;
  };
  about: {
    facts: {
      date: string;
      venue: string;
      duration: string;
      format: string;
      organiser: string;
      durationSuffix: string;
    };
  };
  domains: {
    cardCodePrefix: string;
    viewButton: string;
    modalKicker: string;
    problemCount: string;
    classified: string;
    close: string;
  };
  process: {
    stagePrefix: string;
    feeLabel: string;
    noFee: string;
  };
  schedule: {
    tabsAria: string;
    timeLabel: string;
  };
  rules: {
    pending: string;
  };
  venue: {
    venueLabel: string;
    campusLabel: string;
    mapTitle: string;
    mapAria: string;
  };
  faq: {
    listAria: string;
  };
  contact: {
    coordinatorsLabel: string;
    socialsLabel: string;
    clubLabel: string;
    socialLabels: {
      instagram: string;
      linkedin: string;
      email: string;
    };
  };
  footer: {
    terminalHint: string;
    copyright: string;
    disclaimer: string;
    backToTop: string;
  };
  modal: {
    close: string;
  };
  terminal: {
    title: string;
    hint: string;
    welcome: string;
    prompt: string;
    inputLabel: string;
    unknown: string;
    helpTitle: string;
    commands: {
      help: string;
      domains: string;
      register: string;
      rules: string;
      clear: string;
      exit: string;
    };
    registerOnline: string;
    registerSoon: string;
    registerClosed: string;
    domainsHeader: string;
    rulesHeader: string;
    cleared: string;
    closeLabel: string;
  };
  notFound: {
    documentTitle: string;
    kicker: string;
    code: string;
    title: string;
    body: string;
    cta: string;
  };
}

export interface BootContent {
  title: string;
  lines: string[];
  skip: string;
  ready: string;
  ariaLabel: string;
}

export interface EventData {
  poster: string | null;
  event: EventInfo;
  organiser: Organiser;
  about: AboutContent;
  registration: Registration;
  whatToBring: WhatToBring;
  process: ProcessStep[];
  domains: Domain[];
  rules: Rule[];
  schedule: ScheduleDay[];
  faq: FaqItem[];
  contacts: Contact[];
  socials: Socials;
  ui: UiContent;
  boot: BootContent;
}

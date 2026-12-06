export type LinkItem = { label: string; href: string };

export type SiteInfo = {
  name: string;
  legalName: string;
  location: string;
  email: string;
  emailHref: string;
  phone: string;
  phoneHref: string;
  description: string;
  logoUrl: string;
  faviconUrl: string;
  footerTagline: string;
};

export type HeroContent = {
  eyebrow: string;
  title: string;
  lede: string;
  primary: LinkItem;
  secondary: LinkItem;
};

export type CtaContent = {
  eyebrow: string;
  title: string;
  lede: string;
  action: LinkItem;
};

export type SeoContent = {
  titleTemplate: string;
  description: string;
  ogImageUrl: string;
};

export type ProjectItem = {
  id: string;
  name: string;
  field: string;
  summary: string;
  year: string;
  href: string;
  imageUrl: string;
  published: boolean;
  frame: "catalog" | "basket" | "card" | "route" | "board" | "nodes";
};

export type TestimonialItem = {
  quote: string;
  role: string;
};

export type ProcessItem = {
  index: string;
  title: string;
  text: string;
};

export type ServiceFaq = { question: string; answer: string };
export type ServiceWorkflow = { title: string; text: string; icon: string };
export type ServicePortfolio = {
  name: string;
  field: string;
  summary: string;
  frame: ProjectItem["frame"];
};

export type ServiceItem = {
  index: string;
  slug: string;
  title: string;
  summary: string;
  detail: string;
  size: string;
  headline: string;
  lede: string;
  audience: string;
  engagement: string;
  stackLine: string;
  youBring: string[];
  offerings: string[];
  outcomes: string[];
  portfolio: ServicePortfolio[];
  workflow: ServiceWorkflow[];
  faq: ServiceFaq[];
  formTitle: string;
  formLede: string;
  published: boolean;
};

export type SiteContent = {
  site: SiteInfo;
  hero: HeroContent;
  nav: LinkItem[];
  industries: string[];
  stack: string[];
  services: ServiceItem[];
  process: ProcessItem[];
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
  cta: CtaContent;
  socials: LinkItem[];
  seo: SeoContent;
  copyrightYear: number;
};

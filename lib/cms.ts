import {
  cta,
  copyrightYear,
  hero,
  industries,
  nav,
  process,
  projects,
  services,
  site,
  socials,
  stack,
  testimonials,
} from "@/lib/content";
import { prisma } from "@/lib/db";
import type { ProjectItem, ServiceItem, SiteContent } from "@/lib/cms-types";
import { normalizeProjects, publishedProjectsFrom } from "@/lib/portfolio";
import { revalidatePath, unstable_noStore as noStore } from "next/cache";

const KEYS = [
  "site",
  "hero",
  "nav",
  "industries",
  "stack",
  "services",
  "process",
  "projects",
  "testimonials",
  "cta",
  "socials",
  "seo",
  "copyrightYear",
] as const;

export function defaults(): SiteContent {
  return {
    site: {
      ...site,
      logoUrl: "",
      faviconUrl: "",
      footerTagline: "Websites, apps, and AI.",
    },
    hero: JSON.parse(JSON.stringify(hero)),
    nav: nav.map((item) => ({ ...item })),
    industries: [...industries],
    stack: [...stack],
    services: JSON.parse(JSON.stringify(services.map((item) => ({ ...item, published: true })))),
    process: process.map((item) => ({ ...item })),
    projects: normalizeProjects(projects),
    testimonials: testimonials.map((item) => ({ ...item })),
    cta: JSON.parse(JSON.stringify(cta)),
    socials: socials.map((item) => ({ ...item })),
    seo: {
      titleTemplate: `${site.name} — ${hero.title}`,
      description: site.description,
      ogImageUrl: "",
    },
    copyrightYear,
  };
}

function parse<T>(value: string, fallback: T): T {
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export async function getContent(): Promise<SiteContent> {
  noStore();
  const fallback = defaults();
  try {
    const rows = await prisma.setting.findMany();
    if (!rows.length) return fallback;
    const map = Object.fromEntries(rows.map((row) => [row.key, row.value]));
    return {
      site: parse(map.site, fallback.site),
      hero: parse(map.hero, fallback.hero),
      nav: parse(map.nav, fallback.nav),
      industries: parse(map.industries, fallback.industries),
      stack: parse(map.stack, fallback.stack),
      services: parse(map.services, fallback.services),
      process: parse(map.process, fallback.process),
      projects: normalizeProjects(parse(map.projects, fallback.projects)),
      testimonials: parse(map.testimonials, fallback.testimonials),
      cta: parse(map.cta, fallback.cta),
      socials: parse(map.socials, fallback.socials),
      seo: parse(map.seo, fallback.seo),
      copyrightYear: parse(map.copyrightYear, fallback.copyrightYear),
    };
  } catch {
    return fallback;
  }
}

export async function getSetting<K extends keyof SiteContent>(key: K): Promise<SiteContent[K]> {
  const content = await getContent();
  return content[key];
}

export async function saveSetting<K extends keyof SiteContent>(key: K, value: SiteContent[K]) {
  await prisma.setting.upsert({
    where: { key },
    update: { value: JSON.stringify(value) },
    create: { key, value: JSON.stringify(value) },
  });
  revalidatePath("/", "layout");
  revalidatePath("/admin", "layout");
}

export async function saveContent(content: SiteContent) {
  await prisma.$transaction(
    KEYS.map((key) =>
      prisma.setting.upsert({
        where: { key },
        update: { value: JSON.stringify(content[key]) },
        create: { key, value: JSON.stringify(content[key]) },
      }),
    ),
  );
}

export async function publishedServices(): Promise<ServiceItem[]> {
  const { services } = await getContent();
  return services.filter((item) => item.published !== false);
}

export async function publishedProjects(): Promise<ProjectItem[]> {
  const { projects } = await getContent();
  return publishedProjectsFrom(projects);
}

export async function getServiceBySlug(slug: string): Promise<ServiceItem | undefined> {
  const list = await publishedServices();
  return list.find((item) => item.slug === slug);
}

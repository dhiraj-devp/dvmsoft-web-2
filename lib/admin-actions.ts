"use server";

import { clearSession, createSession, requireSession, verifyLogin } from "@/lib/auth";
import { getContent, saveSetting } from "@/lib/cms";
import type { LinkItem, ProjectItem, ServiceItem, SiteContent } from "@/lib/cms-types";
import { prisma } from "@/lib/db";
import { saveUpload } from "@/lib/uploads";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";

function text(form: FormData, key: string) {
  return String(form.get(key) ?? "").trim();
}

function list(form: FormData, key: string) {
  return form
    .getAll(key)
    .map((value) => String(value).trim())
    .filter(Boolean);
}

export async function loginAction(_prev: { error: string } | null, form: FormData) {
  const email = text(form, "email");
  const password = text(form, "password");
  const next = text(form, "next") || "/admin";
  const user = await verifyLogin(email, password);
  if (!user) return { error: "That email or password is not right." };
  await createSession(user);
  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function logoutAction() {
  await clearSession();
  redirect("/admin/login");
}

export async function saveBrandAction(form: FormData) {
  await requireSession();
  const content = await getContent();
  const logo = form.get("logo");
  const favicon = form.get("favicon");
  let logoUrl = content.site.logoUrl;
  let faviconUrl = content.site.faviconUrl;
  if (logo instanceof File && logo.size > 0) {
    logoUrl = (await saveUpload(logo, "logo")).url;
  }
  if (favicon instanceof File && favicon.size > 0) {
    faviconUrl = (await saveUpload(favicon, "favicon")).url;
  }
  const email = text(form, "email");
  const phone = text(form, "phone");
  await saveSetting("site", {
    name: text(form, "name"),
    legalName: text(form, "legalName"),
    location: text(form, "location"),
    email,
    emailHref: `mailto:${email}`,
    phone,
    phoneHref: `tel:${phone.replace(/\s+/g, "")}`,
    description: text(form, "description"),
    footerTagline: text(form, "footerTagline"),
    logoUrl,
    faviconUrl,
  });
  const socials: LinkItem[] = ["LinkedIn", "Instagram", "X", "GitHub"].map((label) => ({
    label,
    href: text(form, `social-${label}`),
  }));
  await saveSetting("socials", socials);
}

export async function saveHomepageAction(form: FormData) {
  await requireSession();
  await saveSetting("hero", {
    eyebrow: text(form, "eyebrow"),
    title: text(form, "title"),
    lede: text(form, "lede"),
    primary: { label: text(form, "primaryLabel"), href: text(form, "primaryHref") },
    secondary: { label: text(form, "secondaryLabel"), href: text(form, "secondaryHref") },
  });
  await saveSetting("cta", {
    eyebrow: text(form, "ctaEyebrow"),
    title: text(form, "ctaTitle"),
    lede: text(form, "ctaLede"),
    action: { label: text(form, "ctaActionLabel"), href: text(form, "ctaActionHref") },
  });
  const labels = list(form, "navLabel");
  const hrefs = form.getAll("navHref").map((value) => String(value).trim());
  await saveSetting(
    "nav",
    labels.map((label, index) => ({ label, href: hrefs[index] || "#" })),
  );
  await saveSetting("industries", list(form, "industry"));
  await saveSetting("stack", list(form, "stack"));
}

export async function saveSeoAction(form: FormData) {
  await requireSession();
  const content = await getContent();
  let ogImageUrl = content.seo.ogImageUrl;
  const image = form.get("ogImage");
  if (image instanceof File && image.size > 0) {
    ogImageUrl = (await saveUpload(image, "og")).url;
  }
  await saveSetting("seo", {
    titleTemplate: text(form, "titleTemplate"),
    description: text(form, "description"),
    ogImageUrl,
  });
  await saveSetting("copyrightYear", Number(text(form, "copyrightYear")) || new Date().getFullYear());
}

export async function saveProcessAction(form: FormData) {
  await requireSession();
  const titles = list(form, "processTitle");
  const texts = form.getAll("processText").map((value) => String(value));
  await saveSetting(
    "process",
    titles.map((title, index) => ({
      index: String(index + 1).padStart(2, "0"),
      title,
      text: String(texts[index] ?? "").trim(),
    })),
  );
}

export async function saveTestimonialsAction(form: FormData) {
  await requireSession();
  const quotes = list(form, "quote");
  const roles = form.getAll("role").map((value) => String(value));
  await saveSetting(
    "testimonials",
    quotes.map((quote, index) => ({ quote, role: String(roles[index] ?? "").trim() })),
  );
}

export async function savePortfolioProjectAction(form: FormData) {
  await requireSession();
  const content = await getContent();
  const id = text(form, "id") || `project-${Date.now()}`;
  let imageUrl = text(form, "imageUrl");
  const file = form.get("image");
  if (file instanceof File && file.size > 0) {
    imageUrl = (await saveUpload(file, "portfolio")).url;
  }
  const project: ProjectItem = {
    id,
    name: text(form, "name") || "Untitled project",
    field: text(form, "field"),
    year: text(form, "year"),
    href: text(form, "href"),
    summary: text(form, "summary"),
    imageUrl,
    published: form.get("published") === "on",
    frame: (text(form, "frame") as ProjectItem["frame"]) || "catalog",
  };
  const index = content.projects.findIndex((item) => item.id === id);
  const projects =
    index >= 0
      ? content.projects.map((item) => (item.id === id ? project : item))
      : [...content.projects, project];
  await saveSetting("projects", projects);
  redirect("/admin/portfolio");
}

export async function deletePortfolioProjectAction(form: FormData) {
  await requireSession();
  const id = text(form, "id");
  const content = await getContent();
  await saveSetting(
    "projects",
    content.projects.filter((item) => item.id !== id),
  );
}

export async function movePortfolioProjectAction(form: FormData) {
  await requireSession();
  const id = text(form, "id");
  const direction = Number(text(form, "direction")) || 0;
  const content = await getContent();
  const index = content.projects.findIndex((item) => item.id === id);
  const next = index + direction;
  if (index < 0 || next < 0 || next >= content.projects.length) return;
  const projects = [...content.projects];
  [projects[index], projects[next]] = [projects[next], projects[index]];
  await saveSetting("projects", projects);
}

export async function saveServiceAction(form: FormData) {
  await requireSession();
  const original = text(form, "originalSlug");
  const content = await getContent();
  const service: ServiceItem = {
    index: text(form, "index") || "01",
    slug: slugify(text(form, "slug") || text(form, "title")),
    title: text(form, "title"),
    summary: text(form, "summary"),
    detail: text(form, "detail"),
    size: text(form, "size") || "base",
    headline: text(form, "headline"),
    lede: text(form, "lede"),
    audience: text(form, "audience"),
    engagement: text(form, "engagement"),
    stackLine: text(form, "stackLine"),
    youBring: list(form, "youBring"),
    offerings: list(form, "offering"),
    outcomes: list(form, "outcome"),
    formTitle: text(form, "formTitle"),
    formLede: text(form, "formLede"),
    published: form.get("published") === "on",
    faq: zipPairs(list(form, "faqQuestion"), form.getAll("faqAnswer").map(String)),
    workflow: zipWorkflow(
      list(form, "stepTitle"),
      form.getAll("stepText").map(String),
      form.getAll("stepIcon").map(String),
    ),
    portfolio: zipPortfolio(form),
  };

  const others = content.services.filter((item) => item.slug !== original);
  if (others.some((item) => item.slug === service.slug)) {
    throw new Error("That service URL is already in use.");
  }
  const next = original
    ? content.services.map((item) => (item.slug === original ? service : item))
    : [...content.services, service];
  await saveSetting("services", next);
  redirect(`/admin/services/${service.slug}`);
}

export async function deleteServiceAction(form: FormData) {
  await requireSession();
  const slug = text(form, "slug");
  const content = await getContent();
  await saveSetting(
    "services",
    content.services.filter((item) => item.slug !== slug),
  );
  redirect("/admin/services");
}

export async function addServiceAction() {
  await requireSession();
  const content = await getContent();
  const slug = `new-service-${Date.now().toString().slice(-4)}`;
  const service: ServiceItem = {
    index: String(content.services.length + 1).padStart(2, "0"),
    slug,
    title: "New service",
    summary: "Short summary for the homepage card.",
    detail: "A little more detail for the card.",
    size: "base",
    headline: "New service headline",
    lede: "Explain this service in one or two sentences.",
    audience: "Who this is for.",
    engagement: "Typical timeline.",
    stackLine: "Tools you use.",
    youBring: ["What you need from the client"],
    offerings: ["What you build"],
    outcomes: ["What they get"],
    portfolio: [],
    workflow: [
      { title: "Plan", text: "First step", icon: "Plan" },
      { title: "Build", text: "Second step", icon: "Build" },
      { title: "Launch", text: "Last step", icon: "Launch" },
    ],
    faq: [{ question: "A common question?", answer: "A clear answer." }],
    formTitle: "Tell us about your project.",
    formLede: "A short note is enough.",
    published: false,
  };
  await saveSetting("services", [...content.services, service]);
  redirect(`/admin/services/${slug}`);
}

export async function uploadMediaAction(form: FormData) {
  await requireSession();
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) throw new Error("Choose a file.");
  await saveUpload(file, text(form, "kind") || "image");
}

export async function updateLeadAction(form: FormData) {
  await requireSession();
  const id = text(form, "id");
  const status = text(form, "status");
  await prisma.lead.update({ where: { id }, data: { status } });
}

export async function changePasswordAction(form: FormData) {
  const session = await requireSession();
  const nextPassword = text(form, "password");
  const name = text(form, "name") || session.name;
  if (nextPassword && nextPassword.length < 8) {
    throw new Error("Use at least 8 characters.");
  }
  await prisma.adminUser.update({
    where: { id: session.id },
    data: {
      name,
      ...(nextPassword ? { passwordHash: await bcrypt.hash(nextPassword, 12) } : {}),
    },
  });
  redirect("/admin/settings");
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

function zipPairs(questions: string[], answers: string[]) {
  return questions.map((question, index) => ({
    question,
    answer: String(answers[index] ?? "").trim(),
  }));
}

function zipWorkflow(titles: string[], texts: string[], icons: string[]) {
  return titles.map((title, index) => ({
    title,
    text: String(texts[index] ?? "").trim(),
    icon: String(icons[index] ?? "Plan").trim() || "Plan",
  }));
}

function zipPortfolio(form: FormData): ServiceItem["portfolio"] {
  const names = list(form, "workName");
  const fields = form.getAll("workField").map(String);
  const summaries = form.getAll("workSummary").map(String);
  const frames = form.getAll("workFrame").map(String);
  return names.map((name, index) => ({
    name,
    field: String(fields[index] ?? "").trim(),
    summary: String(summaries[index] ?? "").trim(),
    frame: (frames[index] as ProjectItem["frame"]) || "catalog",
  }));
}

export type { SiteContent };

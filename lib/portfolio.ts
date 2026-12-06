import type { ProjectItem } from "@/lib/cms-types";

export const FRAME_OPTIONS: { value: ProjectItem["frame"]; label: string; hint: string }[] = [
  { value: "catalog", label: "Shop", hint: "Product grid" },
  { value: "basket", label: "List", hint: "Cart or checklist" },
  { value: "card", label: "Card", hint: "Profile or pass" },
  { value: "route", label: "Tracking", hint: "Map or status" },
  { value: "board", label: "Board", hint: "Dashboard" },
  { value: "nodes", label: "Network", hint: "Connections" },
];

export function emptyProject(index = 0): ProjectItem {
  return {
    id: newId(),
    name: "",
    field: "",
    summary: "",
    year: String(new Date().getFullYear()),
    href: "",
    imageUrl: "",
    published: true,
    frame: FRAME_OPTIONS[index % FRAME_OPTIONS.length]?.value ?? "catalog",
  };
}

export function normalizeProjects(list: unknown): ProjectItem[] {
  if (!Array.isArray(list)) return [];
  return list.map((raw, index) => {
    const item = (raw ?? {}) as Partial<ProjectItem>;
    const frame = FRAME_OPTIONS.some((option) => option.value === item.frame)
      ? (item.frame as ProjectItem["frame"])
      : "catalog";
    return {
      id: item.id || `project-${index + 1}`,
      name: String(item.name ?? "").trim(),
      field: String(item.field ?? "").trim(),
      summary: String(item.summary ?? "").trim(),
      year: String(item.year ?? "").trim(),
      href: String(item.href ?? "").trim(),
      imageUrl: String(item.imageUrl ?? "").trim(),
      published: item.published !== false,
      frame,
    };
  });
}

export function publishedProjectsFrom(list: ProjectItem[]) {
  return list.filter((item) => item.published !== false && item.name);
}

function newId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `project-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

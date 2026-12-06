"use client";

import {
  deletePortfolioProjectAction,
  movePortfolioProjectAction,
  savePortfolioProjectAction,
} from "@/lib/admin-actions";
import { ProjectCover } from "@/components/project-cover";
import { ProjectFrame } from "@/components/project-frame";
import type { ProjectItem } from "@/lib/cms-types";
import { emptyProject, FRAME_OPTIONS } from "@/lib/portfolio";
import { useEffect, useMemo, useState } from "react";
import { useFormStatus } from "react-dom";

export function PortfolioEditor({ projects, live }: { projects: ProjectItem[]; live: number }) {
  const [draft, setDraft] = useState<ProjectItem | null>(null);
  const creating = Boolean(draft && !projects.some((item) => item.id === draft.id));

  function openCreate() {
    setDraft(emptyProject(projects.length));
  }

  useEffect(() => {
    if (!draft) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDraft(null);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [draft]);

  return (
    <div className="portfolio-manager">
      <div className="admin-row">
        <div>
          <h1 className="admin-h1">Portfolio</h1>
          <p className="admin-muted">
            {projects.length} {projects.length === 1 ? "project" : "projects"}
            <span> · </span>
            {live} live on the website
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openCreate}>
          Add project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="portfolio-empty">
          <p>No projects yet.</p>
          <p className="admin-muted">Add a project to show it on the homepage Work section and in the hero list.</p>
          <button type="button" className="btn btn-primary" onClick={openCreate}>
            Add your first project
          </button>
        </div>
      ) : (
        <ul className="portfolio-list">
          {projects.map((item, index) => (
            <li key={item.id} className="portfolio-row">
              <button type="button" className="portfolio-row-main" onClick={() => setDraft({ ...item })}>
                <ProjectCover project={item} className="portfolio-thumb" />
                <div className="portfolio-card-copy">
                  <div className="portfolio-card-meta">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span className={`portfolio-pill${item.published ? " is-live" : ""}`}>
                      {item.published ? "Live" : "Draft"}
                    </span>
                  </div>
                  <strong>{item.name || "Untitled project"}</strong>
                  <p className="admin-muted">
                    {[item.field, item.year].filter(Boolean).join(" · ") || "No field or year yet"}
                  </p>
                </div>
              </button>
              <div className="portfolio-row-actions">
                <form action={movePortfolioProjectAction}>
                  <input type="hidden" name="id" value={item.id} />
                  <input type="hidden" name="direction" value="-1" />
                  <button type="submit" className="btn btn-ghost btn-compact" disabled={index === 0}>
                    Up
                  </button>
                </form>
                <form action={movePortfolioProjectAction}>
                  <input type="hidden" name="id" value={item.id} />
                  <input type="hidden" name="direction" value="1" />
                  <button type="submit" className="btn btn-ghost btn-compact" disabled={index === projects.length - 1}>
                    Down
                  </button>
                </form>
                <button type="button" className="btn btn-ghost btn-compact" onClick={() => setDraft({ ...item })}>
                  Edit
                </button>
                <form
                  action={deletePortfolioProjectAction}
                  onSubmit={(event) => {
                    if (!window.confirm("Remove this project from the website?")) event.preventDefault();
                  }}
                >
                  <input type="hidden" name="id" value={item.id} />
                  <button type="submit" className="portfolio-remove">
                    Remove
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}

      {draft ? (
        <ProjectDrawer
          draft={draft}
          creating={creating}
          onChange={setDraft}
          onClose={() => setDraft(null)}
        />
      ) : null}
    </div>
  );
}

function ProjectDrawer({
  draft,
  creating,
  onChange,
  onClose,
}: {
  draft: ProjectItem;
  creating: boolean;
  onChange: (project: ProjectItem) => void;
  onClose: () => void;
}) {
  const [preview, setPreview] = useState<string | null>(null);
  const cover = useMemo(
    () => ({ ...draft, imageUrl: preview || draft.imageUrl }),
    [draft, preview],
  );

  return (
    <div className="portfolio-layer">
      <button type="button" className="portfolio-overlay" aria-label="Close panel" onClick={onClose} />
      <aside className="portfolio-drawer" role="dialog" aria-modal="true" aria-labelledby="portfolio-drawer-title">
        <form className="portfolio-drawer-form" action={savePortfolioProjectAction}>
          <div className="portfolio-drawer-head">
            <div>
              <p className="eyebrow">{creating ? "New" : "Edit"}</p>
              <h2 id="portfolio-drawer-title">{creating ? "Add project" : draft.name || "Edit project"}</h2>
            </div>
            <button type="button" className="portfolio-drawer-close" onClick={onClose} aria-label="Close">
              ×
            </button>
          </div>

          <div className="portfolio-drawer-body">
            <input type="hidden" name="id" value={draft.id} />
            <input type="hidden" name="imageUrl" value={draft.imageUrl} />
            <input type="hidden" name="frame" value={draft.frame} />
            <input type="hidden" name="published" value={draft.published ? "on" : "off"} />

            <label className="portfolio-cover-field">
              <span>Cover</span>
              <ProjectCover project={cover} className="portfolio-cover-preview" />
              <input
                key={draft.imageUrl || "empty"}
                name="image"
                type="file"
                accept="image/*"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  setPreview(file ? URL.createObjectURL(file) : null);
                }}
              />
              <small>Optional photo. If you skip this, the preview style below is used.</small>
              {draft.imageUrl || preview ? (
                <button
                  type="button"
                  className="admin-link-btn"
                  onClick={() => {
                    setPreview(null);
                    onChange({ ...draft, imageUrl: "" });
                  }}
                >
                  Remove cover
                </button>
              ) : null}
            </label>

            <label className="admin-field">
              <span>Project name</span>
              <input
                name="name"
                value={draft.name}
                placeholder="Thread Clothes"
                autoFocus
                onChange={(event) => onChange({ ...draft, name: event.target.value })}
              />
            </label>
            <div className="admin-grid-2">
              <label className="admin-field">
                <span>Field</span>
                <input
                  name="field"
                  value={draft.field}
                  placeholder="Retail"
                  onChange={(event) => onChange({ ...draft, field: event.target.value })}
                />
              </label>
              <label className="admin-field">
                <span>Year</span>
                <input
                  name="year"
                  value={draft.year}
                  placeholder="2025"
                  onChange={(event) => onChange({ ...draft, year: event.target.value })}
                />
              </label>
            </div>
            <label className="admin-field">
              <span>Short story</span>
              <textarea
                name="summary"
                rows={5}
                value={draft.summary}
                placeholder="What you built, in one or two sentences."
                onChange={(event) => onChange({ ...draft, summary: event.target.value })}
              />
            </label>
            <label className="admin-field">
              <span>Live link</span>
              <input
                name="href"
                value={draft.href}
                placeholder="https://"
                onChange={(event) => onChange({ ...draft, href: event.target.value })}
              />
              <small>Optional. Leave blank if there is no public URL yet.</small>
            </label>

            <fieldset className="portfolio-frames">
              <legend>Preview style</legend>
              <p className="admin-muted">Used when there is no cover photo.</p>
              <div className="portfolio-frame-grid">
                {FRAME_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={`portfolio-frame-opt${draft.frame === option.value ? " is-active" : ""}`}
                    onClick={() => onChange({ ...draft, frame: option.value })}
                  >
                    <span className="portfolio-frame-mini">
                      <ProjectFrame kind={option.value} />
                    </span>
                    <b>{option.label}</b>
                    <small>{option.hint}</small>
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="admin-check">
              <input
                type="checkbox"
                checked={draft.published}
                onChange={(event) => onChange({ ...draft, published: event.target.checked })}
              />
              Show on the website
            </label>
          </div>

          <div className="portfolio-drawer-foot">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <DrawerSave creating={creating} />
          </div>
        </form>
      </aside>
    </div>
  );
}

function DrawerSave({ creating }: { creating: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btn-primary" disabled={pending}>
      {pending ? "Saving…" : creating ? "Create project" : "Save project"}
    </button>
  );
}

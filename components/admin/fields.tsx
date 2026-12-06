"use client";

import { useState } from "react";

export function Field({
  name,
  label,
  defaultValue = "",
  type = "text",
  textarea = false,
  hint,
}: {
  name: string;
  label: string;
  defaultValue?: string | number;
  type?: string;
  textarea?: boolean;
  hint?: string;
}) {
  return (
    <label className="admin-field">
      <span>{label}</span>
      {textarea ? (
        <textarea name={name} defaultValue={String(defaultValue)} rows={4} />
      ) : (
        <input name={name} type={type} defaultValue={String(defaultValue)} />
      )}
      {hint ? <small>{hint}</small> : null}
    </label>
  );
}

export function RepeatText({
  name,
  label,
  values,
  textarea = false,
}: {
  name: string;
  label: string;
  values: string[];
  textarea?: boolean;
}) {
  const [items, setItems] = useState(values.length ? values : [""]);
  return (
    <fieldset className="admin-repeat">
      <legend>{label}</legend>
      {items.map((item, index) => (
        <div key={`${name}-${index}`} className="admin-repeat-row">
          {textarea ? (
            <textarea name={name} defaultValue={item} rows={3} />
          ) : (
            <input name={name} defaultValue={item} />
          )}
          <button type="button" onClick={() => setItems(items.filter((_, i) => i !== index))}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" className="admin-add" onClick={() => setItems([...items, ""])}>
        Add
      </button>
    </fieldset>
  );
}

export function RepeatNav({
  values,
}: {
  values: { label: string; href: string }[];
}) {
  const [items, setItems] = useState(values.length ? values : [{ label: "", href: "" }]);
  return (
    <fieldset className="admin-repeat">
      <legend>Menu</legend>
      {items.map((item, index) => (
        <div key={index} className="admin-repeat-row admin-repeat-grid">
          <input name="navLabel" defaultValue={item.label} placeholder="Label" />
          <input name="navHref" defaultValue={item.href} placeholder="/#services" />
          <button type="button" onClick={() => setItems(items.filter((_, i) => i !== index))}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" className="admin-add" onClick={() => setItems([...items, { label: "", href: "" }])}>
        Add link
      </button>
    </fieldset>
  );
}

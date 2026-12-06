"use client";

import { useState } from "react";

export function RepeatPairs({
  aName,
  bName,
  aLabel,
  bLabel,
  values,
}: {
  aName: string;
  bName: string;
  aLabel: string;
  bLabel: string;
  values: { a: string; b: string }[];
}) {
  const [items, setItems] = useState(values.length ? values : [{ a: "", b: "" }]);
  return (
    <div className="admin-stack">
      {items.map((item, index) => (
        <div key={index} className="admin-repeat-stack">
          <input name={aName} defaultValue={item.a} placeholder={aLabel} />
          <textarea name={bName} defaultValue={item.b} placeholder={bLabel} rows={3} />
          <button type="button" onClick={() => setItems(items.filter((_, i) => i !== index))}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" className="admin-add" onClick={() => setItems([...items, { a: "", b: "" }])}>
        Add
      </button>
    </div>
  );
}

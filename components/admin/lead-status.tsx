"use client";

import { updateLeadAction } from "@/lib/admin-actions";

export function LeadStatus({ id, status }: { id: string; status: string }) {
  return (
    <form action={updateLeadAction}>
      <input type="hidden" name="id" value={id} />
      <select name="status" defaultValue={status} onChange={(event) => event.currentTarget.form?.requestSubmit()}>
        <option value="new">New</option>
        <option value="read">Read</option>
        <option value="replied">Replied</option>
        <option value="archived">Archived</option>
      </select>
    </form>
  );
}

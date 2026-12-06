import { LeadStatus } from "@/components/admin/lead-status";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function InboxPage() {
  const leads = await prisma.lead.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <h1 className="admin-h1">Inbox</h1>
      <p className="admin-muted">Messages from the website contact form.</p>

      {leads.length === 0 ? (
        <div className="admin-card">
          <p>No enquiries yet.</p>
        </div>
      ) : (
        <div className="admin-stack">
          {leads.map((lead) => (
            <article key={lead.id} className="admin-card">
              <div className="admin-row">
                <div>
                  <h2>{lead.name}</h2>
                  <p className="admin-muted">
                    {lead.email}
                    {lead.company ? ` · ${lead.company}` : ""}
                    {lead.intent ? ` · ${lead.intent}` : ""}
                  </p>
                  <p className="admin-muted">
                    {lead.createdAt.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                  </p>
                </div>
                <LeadStatus id={lead.id} status={lead.status} />
              </div>
              <p style={{ marginTop: "0.75rem", whiteSpace: "pre-wrap" }}>{lead.message}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

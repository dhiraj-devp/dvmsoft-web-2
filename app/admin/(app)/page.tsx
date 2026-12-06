import { dashboardStats } from "@/lib/analytics";
import { getContent } from "@/lib/cms";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const [stats, content] = await Promise.all([dashboardStats(), getContent()]);
  const missing = [
    !content.site.logoUrl && "Logo",
    !content.site.faviconUrl && "Favicon",
    !content.seo.description && "SEO description",
    content.services.filter((item) => item.published).length === 0 && "Published services",
  ].filter(Boolean);

  return (
    <div>
      <h1 className="admin-h1">Dashboard</h1>
      <p className="admin-muted">How the website is doing, and what still needs a home.</p>

      <div className="admin-stats">
        <Stat label="Views · 7 days" value={stats.views7} href="/admin/analytics" />
        <Stat label="Views · 30 days" value={stats.views30} href="/admin/analytics" />
        <Stat label="New enquiries" value={stats.leadsNew} href="/admin/inbox" />
        <Stat label="All enquiries" value={stats.leadsAll} href="/admin/inbox" />
        <Stat label="Services" value={content.services.length} href="/admin/services" />
        <Stat
          label="Portfolio"
          value={content.projects.filter((item) => item.published !== false).length}
          href="/admin/portfolio"
        />
        <Stat label="Media files" value={stats.media} href="/admin/media" />
      </div>

      <div className="admin-grid-2">
        <section className="admin-card">
          <h2>Recent enquiries</h2>
          {stats.recentLeads.length === 0 ? (
            <p className="admin-muted">No messages yet. They will show here when someone uses the contact form.</p>
          ) : (
            <ul className="admin-list">
              {stats.recentLeads.map((lead) => (
                <li key={lead.id}>
                  <strong>{lead.name}</strong>
                  <span className="admin-muted"> · {lead.email}</span>
                  <p>{lead.message.slice(0, 120)}</p>
                </li>
              ))}
            </ul>
          )}
          <Link href="/admin/inbox" className="admin-inline">
            Open inbox
          </Link>
        </section>

        <section className="admin-card">
          <h2>Top pages · 30 days</h2>
          {stats.topPages.length === 0 ? (
            <p className="admin-muted">No page views yet. Open the public site to start collecting them.</p>
          ) : (
            <table className="admin-table">
              <tbody>
                {stats.topPages.slice(0, 5).map((row) => (
                  <tr key={row.path}>
                    <td>{row.path}</td>
                    <td>{row.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <Link href="/admin/analytics" className="admin-inline">
            Full analytics
          </Link>
        </section>
      </div>

      <div className="admin-grid-2" style={{ marginTop: "1rem" }}>
        <section className="admin-card">
          <h2>Site health</h2>
          {missing.length === 0 ? (
            <p>Logo, favicon, SEO, and services are in place.</p>
          ) : (
            <ul className="admin-list">
              {missing.map((item) => (
                <li key={String(item)}>Still missing: {item}</li>
              ))}
            </ul>
          )}
          <div className="admin-actions">
            <Link href="/admin/brand" className="btn btn-primary btn-compact">
              Brand & logo
            </Link>
            <Link href="/admin/analytics" className="btn btn-ghost btn-compact">
              Analytics
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

function Stat({ label, value, href }: { label: string; value: number; href?: string }) {
  const inner = (
    <>
      <span className="admin-muted">{label}</span>
      <strong>{value}</strong>
    </>
  );
  return href ? (
    <Link href={href} className="admin-stat">
      {inner}
    </Link>
  ) : (
    <div className="admin-stat">{inner}</div>
  );
}

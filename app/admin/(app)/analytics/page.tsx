import { dashboardStats } from "@/lib/analytics";

export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
  const stats = await dashboardStats();
  const max = Math.max(...stats.daily.map((row) => row.count), 1);

  return (
    <div>
      <h1 className="admin-h1">Analytics</h1>
      <p className="admin-muted">Page views from the live site. Admin visits are not counted.</p>

      <div className="admin-stats">
        <div className="admin-stat">
          <span className="admin-muted">Last 7 days</span>
          <strong>{stats.views7}</strong>
        </div>
        <div className="admin-stat">
          <span className="admin-muted">Last 30 days</span>
          <strong>{stats.views30}</strong>
        </div>
        <div className="admin-stat">
          <span className="admin-muted">Enquiries</span>
          <strong>{stats.leadsAll}</strong>
        </div>
      </div>

      <section className="admin-card">
        <h2>Views this week</h2>
        <div className="admin-bars">
          {stats.daily.length === 0 ? (
            <p className="admin-muted">No visits recorded yet. Open the public site to generate the first one.</p>
          ) : (
            stats.daily.map((row) => (
              <div key={row.day} className="admin-bar">
                <span>{row.day.slice(5)}</span>
                <i style={{ height: `${Math.max(8, (row.count / max) * 120)}px` }} />
                <b>{row.count}</b>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="admin-card" style={{ marginTop: "1rem" }}>
        <h2>Top pages · 30 days</h2>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Page</th>
              <th>Views</th>
            </tr>
          </thead>
          <tbody>
            {stats.topPages.length === 0 ? (
              <tr>
                <td colSpan={2}>No data yet.</td>
              </tr>
            ) : (
              stats.topPages.map((row) => (
                <tr key={row.path}>
                  <td>{row.path}</td>
                  <td>{row.count}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}

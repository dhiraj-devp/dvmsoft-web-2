import { addServiceAction, deleteServiceAction } from "@/lib/admin-actions";
import { getContent } from "@/lib/cms";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function ServicesAdminPage() {
  const { services } = await getContent();

  return (
    <div>
      <div className="admin-row">
        <div>
          <h1 className="admin-h1">Services</h1>
          <p className="admin-muted">Each service has its own public page under /services/…</p>
        </div>
        <form action={addServiceAction}>
          <button type="submit" className="btn btn-primary">
            Add service
          </button>
        </form>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>URL</th>
            <th>Status</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {services.map((service) => (
            <tr key={service.slug}>
              <td>{service.title}</td>
              <td>/services/{service.slug}</td>
              <td>{service.published ? "Live" : "Draft"}</td>
              <td className="admin-table-actions">
                <Link href={`/admin/services/${service.slug}`}>Edit</Link>
                <Link href={`/services/${service.slug}`} target="_blank">
                  View
                </Link>
                <form action={deleteServiceAction}>
                  <input type="hidden" name="slug" value={service.slug} />
                  <button type="submit">Delete</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

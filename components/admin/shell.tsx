import { logoutAction } from "@/lib/admin-actions";
import { AdminNav } from "@/components/admin/nav";
import type { Session } from "@/lib/auth";
import Link from "next/link";

export function AdminShell({ session, children }: { session: Session; children: React.ReactNode }) {
  return (
    <div className="admin">
      <aside className="admin-side">
        <Link href="/admin" className="admin-brand">
          Dvmsoft Admin
        </Link>
        <AdminNav />
        <div className="admin-user">
          <p>{session.name}</p>
          <p className="admin-muted">{session.email}</p>
          <form action={logoutAction}>
            <button type="submit" className="admin-link-btn">
              Sign out
            </button>
          </form>
          <Link href="/" className="admin-muted" style={{ display: "block", marginTop: "0.75rem" }}>
            View website
          </Link>
        </div>
      </aside>
      <div className="admin-main">{children}</div>
    </div>
  );
}

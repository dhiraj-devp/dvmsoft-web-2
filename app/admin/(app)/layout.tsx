import { AdminShell } from "@/components/admin/shell";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminAppLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return <AdminShell session={session}>{children}</AdminShell>;
}

import { Field } from "@/components/admin/fields";
import { changePasswordAction } from "@/lib/admin-actions";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const session = await getSession();

  return (
    <div>
      <h1 className="admin-h1">Settings</h1>
      <p className="admin-muted">Admin name and password. Keep this private.</p>
      <form className="admin-card admin-form" action={changePasswordAction}>
        <Field name="name" label="Your name" defaultValue={session?.name ?? ""} />
        <Field
          name="password"
          label="New password"
          type="password"
          hint="Leave blank to keep the current password. New passwords need at least 8 characters."
        />
        <button type="submit" className="btn btn-primary">
          Save account
        </button>
      </form>
    </div>
  );
}

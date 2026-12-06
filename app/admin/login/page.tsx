"use client";

import { loginAction } from "@/lib/admin-actions";
import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function LoginForm() {
  const search = useSearchParams();
  const [state, action] = useActionState(loginAction, null);

  return (
    <form className="admin-card admin-login-card" action={action}>
      <p className="eyebrow">Admin</p>
      <h1>Sign in</h1>
      <p className="admin-muted">Manage website content, media, and enquiries.</p>
      <input type="hidden" name="next" value={search.get("next") || "/admin"} />
      <label className="admin-field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label className="admin-field">
        <span>Password</span>
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      {state && "error" in state && state.error ? <p className="contact-error">{state.error}</p> : null}
      <button type="submit" className="btn btn-primary">
        Sign in
      </button>
      <p className="admin-muted" style={{ marginTop: "1rem" }}>
        First-time login is in your <code>.env</code> file: ADMIN_EMAIL and ADMIN_PASSWORD.
      </p>
    </form>
  );
}

export default function AdminLogin() {
  return (
    <main className="admin-login">
      <Suspense>
        <LoginForm />
      </Suspense>
    </main>
  );
}

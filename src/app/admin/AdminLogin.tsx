"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const json = await res.json().catch(() => ({}));
    setBusy(false);
    if (json.ok) router.refresh();
    else setError(json.error || "Sign-in failed.");
  }

  return (
    <form onSubmit={submit}>
      <Image src="/images/logo-mark.png" alt="" width={568} height={437} className="h-10 w-auto" />
      <h1 className="mt-6 font-serif text-3xl text-ink">Asquared &amp; Co. Admin</h1>
      <p className="mt-2 text-sm text-slate">Manage workshops, Founder&rsquo;s Desk reflections and enquiries.</p>
      <label htmlFor="pw" className="label mt-8">
        Password
      </label>
      <input
        id="pw"
        type="password"
        autoComplete="current-password"
        autoFocus
        className="field"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {error && (
        <p className="mt-3 text-sm text-[#9B2C2C]" role="alert">
          {error}
        </p>
      )}
      <button type="submit" disabled={busy || !password} className="btn-primary mt-6 w-full">
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

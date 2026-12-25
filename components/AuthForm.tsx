"use client";
import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type Mode = "login" | "signup" | "forgot" | "update";
const TITLES: Record<Mode, [string, string]> = {
  login: ["Sign in", "Sign in"], signup: ["Get started", "Create account"],
  forgot: ["Reset your password", "Send reset link"], update: ["Choose a new password", "Save password"],
};

export default function AuthForm({ mode, linkError }: { mode: Mode; linkError?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(linkError ? "That link is invalid or has expired." : "");
  const [notice, setNotice] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setError(""); setNotice("");
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") ?? ""), password = String(f.get("password") ?? "");
    const auth = createClient().auth;
    try {
      if (mode === "login") {
        const { error } = await auth.signInWithPassword({ email, password });
        if (error) throw error;
        window.location.assign("/dashboard");
      } else if (mode === "signup") {
        const { data, error } = await auth.signUp({ email, password, options: {
          emailRedirectTo: `${location.origin}/auth/callback`,
          data: { full_name: f.get("full_name"), firm_name: f.get("firm_name") } } });
        if (error) throw error;
        if (data.session) window.location.assign("/dashboard");
        else setNotice("Check your email to confirm your account.");
      } else if (mode === "forgot") {
        const { error } = await auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/auth/callback?next=/update-password` });
        if (error) throw error;
        setNotice("If that address has an account, a reset link is on its way.");
      } else {
        const { error } = await auth.updateUser({ password });
        if (error) throw error;
        window.location.assign("/dashboard");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally { setBusy(false); }
  }

  return (
    <main className="mx-auto max-w-sm px-6 py-16">
      <Link href="/"><img src="/logo-wordmark-olive.png" alt="RecordDigest" className="h-8" /></Link>
      <h1 className="mt-10 text-2xl font-semibold">{TITLES[mode][0]}</h1>
      <form onSubmit={submit} className="mt-6 space-y-4">
        {mode === "signup" && (<>
          <label className="field">Full name<input name="full_name" required autoComplete="name" /></label>
          <label className="field">Firm name<input name="firm_name" autoComplete="organization" /></label>
        </>)}
        {mode !== "update" && <label className="field">Email<input name="email" type="email" required autoComplete="email" /></label>}
        {mode !== "forgot" && <label className="field">Password<input name="password" type="password" required minLength={mode === "login" ? undefined : 8} autoComplete={mode === "login" ? "current-password" : "new-password"} /></label>}
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        {notice && <p role="status" className="text-sm text-brand">{notice}</p>}
        <button className="btn w-full" disabled={busy}>{busy ? "Please wait…" : TITLES[mode][1]}</button>
      </form>
      <p className="mt-6 text-sm">
        {mode === "login" && <><Link href="/forgot-password" className="underline">Forgot password?</Link> · <Link href="/signup" className="underline">Get started</Link></>}
        {mode === "signup" && <>Already registered? <Link href="/login" className="underline">Sign in</Link></>}
        {mode === "forgot" && <Link href="/login" className="underline">Back to sign in</Link>}
      </p>
    </main>
  );
}

import Link from "next/link";
import { requireUser } from "@/lib/supabase/server";
import { saveProfile } from "../actions";

export const metadata = { title: "Settings" };
export default async function Page({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const q = await searchParams;
  const { supabase, user } = await requireUser();
  const { data } = await supabase.from("rd_profiles").select("*").eq("id", user.id).maybeSingle();
  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <form action={saveProfile} className="mt-6 space-y-4">
        <label className="field">Full name<input name="full_name" defaultValue={data?.full_name} maxLength={200} /></label>
        <label className="field">Firm name<input name="firm_name" defaultValue={data?.firm_name} maxLength={200} /></label>
        <button className="btn">Save</button>
        {q.saved && <p role="status" className="text-sm text-brand">Saved.</p>}
        {q.error && <p role="alert" className="text-sm text-red-700">Could not save.</p>}
      </form>
      <p className="mt-6 text-sm">{user.email} · <Link className="underline" href="/update-password">Change password</Link></p>
    </div>
  );
}

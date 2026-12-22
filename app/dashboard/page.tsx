import Link from "next/link";
import { requireUser } from "@/lib/supabase/server";
import { createMatter } from "./actions";

export const metadata = { title: "Matters" };
export default async function Page() {
  const { supabase } = await requireUser();
  const { data: matters, error } = await supabase.from("rd_matters").select("*, rd_documents(count)").order("created_at", { ascending: false });
  if (error) return <p role="alert">Could not load your matters. Confirm the database migration in supabase/migrations has been run.</p>;
  return (
    <>
      <h1 className="text-2xl font-semibold">Matters</h1>
      <form action={createMatter} className="card mt-6 grid items-end gap-3 sm:grid-cols-4">
        <label className="field">Matter title<input name="title" required maxLength={200} /></label>
        <label className="field">Client name<input name="client_name" maxLength={200} /></label>
        <label className="field">Incident date<input name="incident_date" type="date" /></label>
        <button className="btn">New matter</button>
      </form>
      <ul className="mt-6 space-y-3">
        {matters.map((m) => (
          <li key={m.id}><Link href={`/dashboard/matters/${m.id}`} className="card flex justify-between">
            <span><b>{m.title}</b><br /><span className="text-sm text-slate-500">{m.client_name}</span></span>
            <span className="text-sm">{m.rd_documents[0]?.count ?? 0} records</span>
          </Link></li>
        ))}
        {!matters.length && <li className="text-slate-500">No matters yet. Create one to upload records.</li>}
      </ul>
    </>
  );
}

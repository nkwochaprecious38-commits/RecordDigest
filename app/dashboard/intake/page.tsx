import Link from "next/link";
import { requireUser } from "@/lib/supabase/server";
import { Qualify } from "@/components/MatterTools";
import { convertLead, createLead } from "../actions";

export const metadata = { title: "Intake" };
export default async function Page() {
  const { supabase } = await requireUser();
  const { data: leads, error } = await supabase.from("rd_leads").select("*").order("created_at", { ascending: false });
  if (error) return <p role="alert">Could not load leads. Confirm the database migration has been run.</p>;
  return (
    <>
      <h1 className="text-2xl font-semibold">Intake</h1>
      <form action={createLead} className="card mt-6 grid gap-3 sm:grid-cols-3">
        <label className="field">Name<input name="name" required maxLength={200} /></label>
        <label className="field">Phone or email<input name="contact" maxLength={200} /></label>
        <label className="field">Incident date<input name="incident_date" type="date" /></label>
        <label className="field sm:col-span-3">What happened<textarea name="description" required maxLength={5000} className="input h-24" /></label>
        <button className="btn sm:w-40">Add lead</button>
      </form>
      <ul className="mt-6 space-y-3">
        {leads.map((l) => (
          <li key={l.id} className="card space-y-2">
            <p><b>{l.name}</b> <span className="text-sm text-slate-500">{[l.contact, l.incident_date].filter(Boolean).join(" · ")}</span></p>
            <p className="whitespace-pre-wrap text-sm">{l.description}</p>
            {l.assessment && <div className="text-sm"><b>{l.assessment.priority} priority</b>
              <ul className="list-disc pl-5">{l.assessment.reasons.map((r: string, i: number) => <li key={i}>{r}</li>)}{l.assessment.questions.map((q: string, i: number) => <li key={`q${i}`}>Ask: {q}</li>)}</ul></div>}
            <div className="flex flex-wrap gap-3"><Qualify leadId={l.id} />
              {l.matter_id ? <Link className="underline" href={`/dashboard/matters/${l.matter_id}`}>Open matter</Link>
                : <form action={convertLead}><input type="hidden" name="id" value={l.id} /><button className="btn">Open a matter</button></form>}</div>
          </li>
        ))}
        {!leads.length && <li className="text-slate-500">No leads yet.</li>}
      </ul>
    </>
  );
}

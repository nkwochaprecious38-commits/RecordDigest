import { notFound } from "next/navigation";
import { requireUser } from "@/lib/supabase/server";
import { Digest } from "@/lib/ai";
import { chronological, dedupe, totals, usd } from "@/lib/records";
import { DRAFTS, DRAFT_KINDS } from "@/lib/drafts";
import { Analyze, Ask, DraftEditor, RemoveDoc, Upload } from "@/components/MatterTools";
import { addLien, deleteLien, deleteMatter } from "../../actions";

export const metadata = { title: "Matter" };
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, user } = await requireUser();
  const { data: matter } = await supabase.from("rd_matters").select("*").eq("id", id).maybeSingle();
  if (!matter) notFound();
  const [docs, analyses, messages, liens] = await Promise.all([
    supabase.from("rd_documents").select("*").eq("matter_id", id).order("created_at"),
    supabase.from("rd_analyses").select("*").eq("matter_id", id).order("created_at", { ascending: false }),
    supabase.from("rd_messages").select("*").eq("matter_id", id).order("created_at"),
    supabase.from("rd_liens").select("*").eq("matter_id", id).order("created_at"),
  ]);
  const digest = Digest.safeParse(analyses.data?.find((a) => a.kind === "digest")?.result).data;
  const drafts = DRAFT_KINDS.flatMap((k) => { const a = analyses.data?.find((x) => x.kind === k); return a ? [{ ...a, title: DRAFTS[k] }] : []; });
  const duplicates = digest ? dedupe(digest.charges).duplicates.length : 0;
  const lienTotal = (liens.data ?? []).reduce((n, l) => n + Math.round(Number(l.amount) * 100), 0) / 100;
  const money = digest && totals(digest);

  return (
    <div className="space-y-8">
      <div><h1 className="text-2xl font-semibold">{matter.title}</h1>
        <p className="text-sm text-slate-500">{[matter.client_name, matter.incident_date].filter(Boolean).join(" · ")}</p></div>
      <section className="card space-y-3">
        <h2 className="font-semibold">Records</h2>
        {docs.data?.map((d) => <div key={d.id} className="flex justify-between gap-3 text-sm"><span>{d.name}</span><RemoveDoc id={d.id} path={d.storage_path} /></div>)}
        <Upload matterId={id} userId={user.id} />
      </section>
      <Analyze matterId={id} />
      {digest && money && (<>
        <section className="card"><h2 className="font-semibold">Summary</h2><p className="mt-2 whitespace-pre-wrap">{digest.summary}</p></section>
        <section className="card overflow-x-auto"><h2 className="font-semibold">Chronology</h2>
          <table className="mt-2 w-full text-left text-sm"><thead><tr><th>Date</th><th>Provider</th><th>Event</th><th>Source</th></tr></thead>
            <tbody>{chronological(digest).map((e, i) => <tr key={i} className="border-t border-slate-100 align-top"><td className="py-2 pr-3 whitespace-nowrap">{e.date || "Undated"}</td><td className="pr-3">{e.provider}</td><td className="pr-3">{e.description}</td><td>{e.source}{e.page ? `, p. ${e.page}` : ""}</td></tr>)}</tbody></table></section>
        <section className="card"><h2 className="font-semibold">Medical charges: {usd(money.total)}</h2>
          {duplicates > 0 && <p className="text-sm text-slate-500">{duplicates} identical billed line(s) counted once.</p>}{money.byProvider.map((p) => <div key={p.provider} className="mt-1 flex justify-between text-sm"><span>{p.provider}</span><span>{usd(p.amount)}</span></div>)}</section>
        <section className="card"><h2 className="font-semibold">Diagnoses and gaps</h2>
          <ul className="mt-2 list-disc pl-5 text-sm">{digest.diagnoses.map((d, i) => <li key={i}>{d.name} <span className="text-slate-500">({d.source})</span></li>)}{digest.gaps.map((g, i) => <li key={`g${i}`}>Gap: {g}</li>)}</ul></section>
      </>)}
      {drafts.map((d) => <DraftEditor key={d.id} id={d.id} title={d.title} letter={d.result.letter} />)}
      <section className="card space-y-3"><h2 className="font-semibold">Liens: {usd(lienTotal)}</h2>
        {liens.data?.map((l) => (
          <form action={deleteLien} key={l.id} className="flex justify-between gap-3 text-sm"><input type="hidden" name="id" value={l.id} /><input type="hidden" name="matter_id" value={id} />
            <span>{l.holder} · {l.lien_type} · {l.status}</span><span>{usd(Number(l.amount))} <button className="ml-3 underline">Remove</button></span></form>
        ))}
        <form action={addLien} className="grid items-end gap-3 sm:grid-cols-5"><input type="hidden" name="matter_id" value={id} />
          <label className="field">Holder<input name="holder" required maxLength={200} /></label>
          <label className="field">Type<select name="lien_type" className="input">{["Medical", "Health insurer", "Government", "ERISA", "Attorney", "Other"].map((t) => <option key={t}>{t}</option>)}</select></label>
          <label className="field">Amount<input name="amount" type="number" min="0" step="0.01" required /></label>
          <label className="field">Status<select name="status" className="input">{["Open", "Negotiating", "Resolved"].map((t) => <option key={t}>{t}</option>)}</select></label>
          <button className="btn">Add lien</button></form>
      </section>
      <section className="card space-y-3"><h2 className="font-semibold">Ask the records</h2>
        {messages.data?.map((m) => <p key={m.id} className={`whitespace-pre-wrap text-sm ${m.role === "user" ? "font-medium" : ""}`}>{m.content}</p>)}
        <Ask matterId={id} /></section>
      <p className="text-xs text-slate-500">AI output can be wrong. Check every item against the source records.</p>
      <details><summary className="cursor-pointer text-sm text-red-700">Delete this matter</summary>
        <form action={deleteMatter} className="mt-2"><input type="hidden" name="id" value={id} /><button className="btn">Delete matter and its records</button></form></details>
    </div>
  );
}

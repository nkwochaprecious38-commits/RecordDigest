import { requireUser } from "@/lib/supabase/server";
import { FREE_RUNS, PLANS, planFor } from "@/lib/plans";

export const metadata = { title: "Billing" };
export default async function Page() {
  const { supabase, user } = await requireUser();
  const month = new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), 1)).toISOString();
  const [profile, usage, subs] = await Promise.all([
    supabase.from("rd_profiles").select("plan").eq("id", user.id).maybeSingle(),
    supabase.from("rd_usage_events").select("id", { count: "exact", head: true }).gte("created_at", month),
    supabase.from("rd_subscriptions").select("*").order("created_at", { ascending: false }),
  ]);
  const plan = planFor(profile.data?.plan);
  return (
    <>
      <h1 className="text-2xl font-semibold">Billing</h1>
      <p className="mt-2">Plan: <b>{plan?.name ?? "Free"}</b>. AI runs this month: {usage.count ?? 0} of {plan?.runs ?? FREE_RUNS}.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {PLANS.map((p) => (
          <div key={p.id} className="card"><h2 className="font-semibold">{p.name}</h2>
            <p className="my-2 text-3xl">${p.price}</p><p className="text-sm">{p.runs} AI runs per month</p>
            {plan?.id === p.id ? <p className="mt-4 text-sm font-medium text-brand">Current plan</p>
              : <a className="btn mt-4" href={`${p.link}?client_reference_id=${user.id}&prefilled_email=${encodeURIComponent(user.email ?? "")}`}>Upgrade</a>}
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-slate-500">Your plan changes once Stripe confirms the payment to our server.</p>
      {!!subs.data?.length && <ul className="mt-6 text-sm">{subs.data.map((s) => <li key={s.id}>{planFor(s.plan)?.name}: {s.status}, {new Date(s.created_at).toLocaleDateString("en-US")}</li>)}</ul>}
    </>
  );
}

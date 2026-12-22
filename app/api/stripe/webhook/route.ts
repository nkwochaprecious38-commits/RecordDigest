import { createHmac, timingSafeEqual } from "node:crypto";
import { adminClient } from "@/lib/supabase/admin";
import { PLANS } from "@/lib/plans";

function verified(payload: string, header: string, secret: string) {
  const items = header.split(",").map((s) => s.split("="));
  const t = items.find(([k]) => k === "t")?.[1];
  if (!t || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const expected = Buffer.from(createHmac("sha256", secret).update(`${t}.${payload}`).digest("hex"));
  return items.some(([k, v]) => k === "v1" && v.length === expected.length && timingSafeEqual(Buffer.from(v), expected));
}

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET, db = adminClient();
  if (!secret || !db) return new Response("Billing webhook not configured", { status: 503 });
  const payload = await request.text();
  if (!verified(payload, request.headers.get("stripe-signature") ?? "", secret)) return new Response("Bad signature", { status: 400 });
  const event = JSON.parse(payload), o = event.data.object;
  const check = ({ error }: { error: { message: string } | null }) => { if (error) throw new Error(error.message); };

  if ((event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") && o.payment_status === "paid") {
    const plan = PLANS.find((p) => p.price * 100 === o.amount_subtotal);
    if (plan && o.client_reference_id) {
      check(await db.from("rd_subscriptions").upsert({ user_id: o.client_reference_id, plan: plan.id, status: "active", stripe_customer_id: o.customer,
        stripe_subscription_id: o.subscription, stripe_session_id: o.id, amount_cents: o.amount_subtotal }, { onConflict: "stripe_session_id", ignoreDuplicates: true }));
      check(await db.from("rd_profiles").update({ plan: plan.id, stripe_customer_id: o.customer }).eq("id", o.client_reference_id));
    }
  } else if (event.type === "customer.subscription.deleted") {
    check(await db.from("rd_subscriptions").update({ status: "canceled" }).eq("stripe_subscription_id", o.id));
    const { data } = await db.from("rd_subscriptions").select("user_id").eq("stripe_subscription_id", o.id).maybeSingle();
    if (data) {
      const { data: other } = await db.from("rd_subscriptions").select("plan").eq("user_id", data.user_id).eq("status", "active")
        .order("created_at", { ascending: false }).limit(1).maybeSingle();
      check(await db.from("rd_profiles").update({ plan: other?.plan ?? "free" }).eq("id", data.user_id));
    }
  }
  return Response.json({ received: true });
}

import { NextResponse } from "next/server";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { z } from "zod";
import { createClient } from "./supabase/server";
import { adminClient } from "./supabase/admin";
import { aiConfigured } from "./ai";
import { UserError } from "./records";

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

// Shared guard for AI routes: same origin, signed in, owns the matter, within plan limit.
export async function aiRoute<T extends { matterId?: string }>(
  request: Request, schema: z.ZodType<T>, kind: string,
  work: (ctx: { supabase: SupabaseClient; user: User; input: T }) => Promise<void>,
) {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return fail("Forbidden", 403);
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return fail("Please sign in again.", 401);
  const input = schema.safeParse(await request.json().catch(() => null));
  if (!input.success) return fail("Invalid request.", 400);
  if (!aiConfigured()) return fail("AI processing is not configured yet (GEMINI_API_KEY is missing).", 503);
  if (input.data.matterId) {
    const { data: matter } = await supabase.from("rd_matters").select("id").eq("id", input.data.matterId).maybeSingle();
    if (!matter) return fail("Matter not found.", 404);
  }
  const { data: runId, error } = await supabase.rpc("rd_reserve_run", { run_kind: kind });
  if (error) return fail("Could not check your usage.", 500);
  if (!runId) return fail("You have used this month's AI runs. Upgrade on the Billing page.", 402);
  try {
    await work({ supabase, user, input: input.data });
    return NextResponse.json({ ok: true });
  } catch (e) {
    await adminClient()?.from("rd_usage_events").delete().eq("id", runId); // refund when possible
    if (e instanceof UserError) return fail(e.message, 400);
    console.error(e);
    return fail("Processing failed. Please try again.", 502);
  }
}

import { z } from "zod";
import { aiRoute } from "@/lib/run";
import { Digest, generate } from "@/lib/ai";
import { DRAFTS, DRAFT_KINDS } from "@/lib/drafts";
import { loadParts, totals, chronological, dedupe, usd, UserError } from "@/lib/records";

export const maxDuration = 180;
const Input = z.object({ matterId: z.uuid(), kind: z.enum(["digest", ...DRAFT_KINDS]) });
const Draft = z.object({ letter: z.string() });

export async function POST(request: Request) {
  return aiRoute(request, Input, "analysis", async ({ supabase, input }) => {
    const save = async (result: object) => {
      const { error } = await supabase.from("rd_analyses").insert({ matter_id: input.matterId, kind: input.kind, result });
      if (error) throw new Error(error.message);
    };
    if (input.kind === "digest") {
      const parts = await loadParts(supabase, input.matterId);
      const text = await generate(
        "You digest medical and billing records for a legal team. Extract only what the documents state. Dates are YYYY-MM-DD, or empty if absent. Set source to the document name. Amounts are numbers in USD, one entry per billed line, never totals or balances. List treatment or documentation gaps.",
        parts, Digest);
      await save(Digest.parse(JSON.parse(text)));
    } else {
      const { data } = await supabase.from("rd_analyses").select("result").eq("matter_id", input.matterId).eq("kind", "digest")
        .order("created_at", { ascending: false }).limit(1).maybeSingle();
      if (!data) throw new UserError("Run a record digest before drafting.");
      const d = Digest.parse(data.result);
      const text = await generate(
        `Draft ${DRAFTS[input.kind]} for a plaintiff firm from the digest. Use only the facts given, use the stated total of charges exactly, and leave [bracketed] placeholders for anything missing. It is a draft for attorney review.`,
        [{ text: JSON.stringify({ events: chronological(d), diagnoses: d.diagnoses, charges: dedupe(d.charges).unique, totalCharges: usd(totals(d).total), summary: d.summary }) }], Draft);
      await save(Draft.parse(JSON.parse(text)));
    }
  });
}

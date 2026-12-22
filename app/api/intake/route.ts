import { z } from "zod";
import { aiRoute } from "@/lib/run";
import { generate } from "@/lib/ai";
import { UserError } from "@/lib/records";

export const maxDuration = 120;
const Input = z.object({ leadId: z.uuid(), matterId: z.undefined().optional() });
const Assessment = z.object({ priority: z.enum(["High", "Medium", "Low"]), reasons: z.array(z.string()), questions: z.array(z.string()) });

export async function POST(request: Request) {
  return aiRoute(request, Input, "intake", async ({ supabase, input }) => {
    const { data: lead } = await supabase.from("rd_leads").select("*").eq("id", input.leadId).maybeSingle();
    if (!lead) throw new UserError("Lead not found.");
    const text = await generate(
      "Triage a potential personal injury enquiry for attorney review. Give a priority, the reasons, and follow-up questions to ask. Do not decide whether to accept the case or state legal conclusions.",
      [{ text: JSON.stringify({ incidentDate: lead.incident_date, description: lead.description }) }], Assessment);
    const { error } = await supabase.from("rd_leads").update({ assessment: Assessment.parse(JSON.parse(text)) }).eq("id", lead.id);
    if (error) throw new Error(error.message);
  });
}

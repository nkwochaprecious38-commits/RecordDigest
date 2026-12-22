import { z } from "zod";
import { aiRoute } from "@/lib/run";
import { generate } from "@/lib/ai";
import { loadParts } from "@/lib/records";

export const maxDuration = 180;
const Input = z.object({ matterId: z.uuid(), question: z.string().trim().min(1).max(2000) });

export async function POST(request: Request) {
  return aiRoute(request, Input, "question", async ({ supabase, input }) => {
    const parts = await loadParts(supabase, input.matterId);
    const answer = await generate(
      "Answer the question using only the attached records. Cite the document name for each fact. If the records do not say, say so.",
      [...parts, { text: `Question: ${input.question}` }]);
    const { error } = await supabase.from("rd_messages").insert([
      { matter_id: input.matterId, role: "user", content: input.question, created_at: new Date(Date.now() - 1).toISOString() },
      { matter_id: input.matterId, role: "assistant", content: answer },
    ]);
    if (error) throw new Error(error.message);
  });
}

import type { SupabaseClient } from "@supabase/supabase-js";
import type { Digest, Part } from "./ai";

export const MAX_TOTAL_BYTES = 15 * 1024 * 1024;

export async function loadParts(supabase: SupabaseClient, matterId: string): Promise<Part[]> {
  const { data: docs, error } = await supabase.from("rd_documents").select("*").eq("matter_id", matterId).order("created_at");
  if (error) throw new Error("Could not load documents");
  if (!docs?.length) throw new UserError("Upload at least one record first.");
  if (docs.reduce((n, d) => n + d.size_bytes, 0) > MAX_TOTAL_BYTES) throw new UserError("Records in this matter exceed 15 MB, the current analysis limit.");
  const parts: Part[] = [];
  for (const d of docs) {
    const { data, error } = await supabase.storage.from("rd-records").download(d.storage_path);
    if (error) throw new Error("Could not read a stored file");
    parts.push({ text: `Document: ${d.name}` });
    parts.push({ inlineData: { mimeType: d.mime_type, data: Buffer.from(await data.arrayBuffer()).toString("base64") } });
  }
  return parts;
}
export class UserError extends Error {}

// Totals and ordering are computed here, never by the model.
export function dedupe(charges: Digest["charges"]) {
  const seen = new Set<string>(), unique: Digest["charges"] = [], duplicates: Digest["charges"] = [];
  for (const c of charges) {
    const key = [c.date, c.provider, c.description, Math.round(c.amount * 100)].join("|").toLowerCase();
    (seen.has(key) ? duplicates : unique).push(c);
    seen.add(key);
  }
  return { unique, duplicates };
}
export function totals(d: Digest) {
  const byProvider = new Map<string, number>();
  let cents = 0;
  for (const c of dedupe(d.charges).unique) {
    const v = Math.round(c.amount * 100);
    cents += v;
    byProvider.set(c.provider, (byProvider.get(c.provider) ?? 0) + v);
  }
  return { total: cents / 100, byProvider: [...byProvider].map(([provider, v]) => ({ provider, amount: v / 100 })).sort((a, b) => b.amount - a.amount) };
}
export const chronological = (d: Digest) => [...d.events].sort((a, b) => a.date.localeCompare(b.date));
export const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

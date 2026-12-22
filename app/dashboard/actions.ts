"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireUser } from "@/lib/supabase/server";

export async function createMatter(form: FormData) {
  const { supabase } = await requireUser();
  const m = z.object({ title: z.string().trim().min(1).max(200), client_name: z.string().trim().max(200), incident_date: z.union([z.iso.date(), z.literal("")]) })
    .parse(Object.fromEntries(["title", "client_name", "incident_date"].map((k) => [k, form.get(k) ?? ""])));
  const { data, error } = await supabase.from("rd_matters").insert({ ...m, incident_date: m.incident_date || null }).select("id").single();
  if (error) redirect("/dashboard?error=save");
  redirect(`/dashboard/matters/${data.id}`);
}

export async function deleteMatter(form: FormData) {
  const { supabase } = await requireUser();
  const id = z.uuid().parse(form.get("id"));
  const { data: docs } = await supabase.from("rd_documents").select("storage_path").eq("matter_id", id);
  if (docs?.length) {
    const { error } = await supabase.storage.from("rd-records").remove(docs.map((d) => d.storage_path));
    if (error) redirect(`/dashboard/matters/${id}`);
  }
  await supabase.from("rd_matters").delete().eq("id", id);
  redirect("/dashboard");
}

export async function saveProfile(form: FormData) {
  const { supabase, user } = await requireUser();
  const p = z.object({ full_name: z.string().trim().max(200), firm_name: z.string().trim().max(200) })
    .parse({ full_name: form.get("full_name") ?? "", firm_name: form.get("firm_name") ?? "" });
  const { error } = await supabase.from("rd_profiles").update(p).eq("id", user.id);
  revalidatePath("/dashboard/settings");
  redirect(`/dashboard/settings?${error ? "error=1" : "saved=1"}`);
}

export async function addLien(form: FormData) {
  const { supabase } = await requireUser();
  const l = z.object({ matter_id: z.uuid(), holder: z.string().trim().min(1).max(200), lien_type: z.string().max(40), status: z.string().max(40), amount: z.coerce.number().min(0).max(1e9) })
    .parse(Object.fromEntries(form));
  const { error } = await supabase.from("rd_liens").insert(l);
  if (error) throw new Error("Could not save the lien.");
  revalidatePath(`/dashboard/matters/${l.matter_id}`);
}

export async function deleteLien(form: FormData) {
  const { supabase } = await requireUser();
  await supabase.from("rd_liens").delete().eq("id", z.uuid().parse(form.get("id")));
  revalidatePath(`/dashboard/matters/${z.uuid().parse(form.get("matter_id"))}`);
}

export async function createLead(form: FormData) {
  const { supabase } = await requireUser();
  const l = z.object({ name: z.string().trim().min(1).max(200), contact: z.string().trim().max(200), description: z.string().trim().min(1).max(5000), incident_date: z.union([z.iso.date(), z.literal("")]) })
    .parse(Object.fromEntries(["name", "contact", "description", "incident_date"].map((k) => [k, form.get(k) ?? ""])));
  const { error } = await supabase.from("rd_leads").insert({ ...l, incident_date: l.incident_date || null });
  if (error) throw new Error("Could not save the lead.");
  revalidatePath("/dashboard/intake");
}

export async function convertLead(form: FormData) {
  const { supabase } = await requireUser();
  const { data: lead } = await supabase.from("rd_leads").select("*").eq("id", z.uuid().parse(form.get("id"))).single();
  if (!lead || lead.matter_id) redirect("/dashboard/intake");
  const { data, error } = await supabase.from("rd_matters").insert({ title: `${lead.name} intake`, client_name: lead.name, incident_date: lead.incident_date }).select("id").single();
  if (error) throw new Error("Could not create the matter.");
  await supabase.from("rd_leads").update({ matter_id: data.id }).eq("id", lead.id);
  redirect(`/dashboard/matters/${data.id}`);
}

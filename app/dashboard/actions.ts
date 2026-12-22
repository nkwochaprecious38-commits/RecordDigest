"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireUser } from "@/lib/supabase/server";

export async function createMatter(form: FormData) {
  const { supabase } = await requireUser();
  const m = z.object({ title: z.string().trim().min(1).max(200), client_name: z.string().trim().max(200), incident_date: z.union([z.iso.date(), z.literal("")]) })
    .parse(Object.fromEntries(["title", "client_name", "incident_date"].map((k) => [k, form.get(k) ?? ""])));
  const { data, error } = await supabase.from("matters").insert({ ...m, incident_date: m.incident_date || null }).select("id").single();
  if (error) redirect("/dashboard?error=save");
  redirect(`/dashboard/matters/${data.id}`);
}

export async function deleteMatter(form: FormData) {
  const { supabase } = await requireUser();
  const id = z.uuid().parse(form.get("id"));
  const { data: docs } = await supabase.from("documents").select("storage_path").eq("matter_id", id);
  if (docs?.length) {
    const { error } = await supabase.storage.from("records").remove(docs.map((d) => d.storage_path));
    if (error) redirect(`/dashboard/matters/${id}`);
  }
  await supabase.from("matters").delete().eq("id", id);
  redirect("/dashboard");
}

export async function saveProfile(form: FormData) {
  const { supabase, user } = await requireUser();
  const p = z.object({ full_name: z.string().trim().max(200), firm_name: z.string().trim().max(200) })
    .parse({ full_name: form.get("full_name") ?? "", firm_name: form.get("firm_name") ?? "" });
  const { error } = await supabase.from("profiles").update(p).eq("id", user.id);
  revalidatePath("/dashboard/settings");
  redirect(`/dashboard/settings?${error ? "error=1" : "saved=1"}`);
}

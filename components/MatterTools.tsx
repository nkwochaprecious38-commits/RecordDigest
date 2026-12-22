"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

function useTask() {
  const router = useRouter();
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  async function run(label: string, task: () => Promise<void>) {
    setBusy(label); setError("");
    try { await task(); router.refresh(); }
    catch (e) { setError(e instanceof Error ? e.message : "Something went wrong."); }
    finally { setBusy(""); }
  }
  return { busy, error, run };
}
async function post(url: string, body: object) {
  const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Request failed.");
}
const Problem = ({ text }: { text: string }) => (text ? <p role="alert" className="mt-2 text-sm text-red-700">{text}</p> : null);

export function Upload({ matterId, userId }: { matterId: string; userId: string }) {
  const { busy, error, run } = useTask();
  return (
    <div>
      <label className="field">Add records (PDF, PNG, JPG or TXT, up to 15 MB)
        <input type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.txt" disabled={!!busy}
          onChange={(e) => {
            const input = e.currentTarget, files = [...(input.files ?? [])];
            run("upload", async () => {
              const supabase = createClient();
              for (const file of files) {
                if (file.size > 15 * 1024 * 1024) throw new Error(`${file.name} is larger than 15 MB.`);
                const path = `${userId}/${matterId}/${crypto.randomUUID()}`;
                const up = await supabase.storage.from("records").upload(path, file, { contentType: file.type });
                if (up.error) throw new Error(`${file.name}: ${up.error.message}`);
                const row = await supabase.from("documents").insert({ matter_id: matterId, name: file.name, storage_path: path, mime_type: file.type, size_bytes: file.size });
                if (row.error) { await supabase.storage.from("records").remove([path]); throw new Error(`${file.name}: ${row.error.message}`); }
              }
              input.value = "";
            });
          }} />
      </label>
      {busy && <p role="status" className="text-sm">Uploading…</p>}
      <Problem text={error} />
    </div>
  );
}

export function RemoveDoc({ id, path }: { id: string; path: string }) {
  const { busy, error, run } = useTask();
  return (<>
    <button className="text-sm underline" disabled={!!busy} onClick={() => run("remove", async () => {
      const supabase = createClient();
      const file = await supabase.storage.from("records").remove([path]);
      if (file.error) throw new Error(file.error.message);
      const row = await supabase.from("documents").delete().eq("id", id);
      if (row.error) throw new Error(row.error.message);
    })}>Remove</button>
    <Problem text={error} />
  </>);
}

export function Analyze({ matterId }: { matterId: string }) {
  const { busy, error, run } = useTask();
  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {([["digest", "Digest records"], ["demand", "Draft demand letter"]] as const).map(([kind, label]) => (
          <button key={kind} className="btn" disabled={!!busy} onClick={() => run(kind, () => post("/api/analyze", { matterId, kind }))}>
            {busy === kind ? "Working…" : label}
          </button>
        ))}
      </div>
      <Problem text={error} />
    </div>
  );
}

export function Ask({ matterId }: { matterId: string }) {
  const { busy, error, run } = useTask();
  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      const form = e.currentTarget, question = String(new FormData(form).get("q"));
      run("ask", async () => { await post("/api/chat", { matterId, question }); form.reset(); });
    }}>
      <div className="flex gap-3">
        <input name="q" className="input" required maxLength={2000} placeholder="Ask about these records" aria-label="Question" />
        <button className="btn" disabled={!!busy}>{busy ? "Working…" : "Ask"}</button>
      </div>
      <Problem text={error} />
    </form>
  );
}

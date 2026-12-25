import Link from "next/link";
import { requireUser } from "@/lib/supabase/server";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const { user } = await requireUser();
  return (
    <div className="min-h-screen">
      <header className="flex flex-wrap items-center gap-4 border-b border-slate-200 px-6 py-3 text-sm">
        <Link href="/dashboard" className="flex items-center gap-2"><img src="/logo-mark-olive.png" alt="" className="h-8" /><img src="/logo-wordmark-olive.png" alt="RecordDigest" className="h-6" /></Link>
        <nav className="flex gap-4"><Link href="/dashboard">Matters</Link><Link href="/dashboard/intake">Intake</Link><Link href="/dashboard/billing">Billing</Link><Link href="/dashboard/settings">Settings</Link></nav>
        <span className="ml-auto text-slate-500">{user.email}</span>
        <form action="/auth/signout" method="post"><button className="btn">Sign out</button></form>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
    </div>
  );
}

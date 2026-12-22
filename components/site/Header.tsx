"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { DARK_HEROES, MENUS } from "@/lib/site/nav";

const Chevron = () => <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>;

export default function Header() {
  const path = usePathname();
  const dark = DARK_HEROES.includes(path);
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const light = !dark && !open;
  return (
    <>
      <div className="bg-banner px-4 py-2.5 text-center text-sm text-forest">
        RecordDigest drafts are now editable and downloadable
        <Link href="/products/ai-drafting" className="ml-4 whitespace-nowrap hover:underline">See how drafting works ↗</Link>
      </div>
      <header className={`relative z-30 ${path === "/" && !open ? "!absolute w-full text-white" : open || dark ? "bg-night text-white" : "bg-white text-forest"}`}>
        <div className="wrap flex h-[76px] items-center justify-between gap-4">
          <Link href="/" aria-label="RecordDigest home" className="flex shrink-0 items-center gap-2"><span className="rounded-md bg-white p-1"><img src="/logo-mark.png" alt="" className="h-7 w-auto" /></span><img src={light ? "/logo-wordmark.png" : "/logo-wordmark-light.png"} alt="RecordDigest" className="h-6" /></Link>
          <nav className="hidden items-center gap-7 text-[.95rem] lg:flex">
            {MENUS.map((m) => m.href ? <Link key={m.label} href={m.href} className="hover:opacity-70">{m.label}</Link> : (
              <div key={m.label} className="group relative">
                <button className="flex items-center gap-2 py-6">{m.label}<Chevron /></button>
                <div className="invisible absolute left-0 top-full z-40 w-60 rounded-lg border border-slate-200 bg-white p-2 text-forest opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  {m.items!.map(([l, h]) => <Link key={h} href={h} className="block rounded px-3 py-2 hover:bg-mint">{l}</Link>)}
                </div>
              </div>
            ))}
          </nav>
          <div className="hidden gap-2 lg:flex">
            <Link href="/login" className="b-line !py-2">Sign In</Link>
            <Link href="/signup" className="b-lime !py-2">Get Started ↗</Link>
          </div>
          <button className="p-2 lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg width="24" height="24" aria-hidden><path d={open ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} stroke="currentColor" strokeWidth="2" /></svg>
          </button>
        </div>
        {open && (
          <nav className="wrap max-h-[75vh] overflow-y-auto pb-6 lg:hidden">
            {MENUS.map((m) => m.href ? <Link key={m.label} href={m.href} className="block border-t border-white/10 py-3">{m.label}</Link> : (
              <details key={m.label} className="border-t border-white/10 py-3"><summary className="flex cursor-pointer items-center justify-between">{m.label}<Chevron /></summary>
                {m.items!.map(([l, h]) => <Link key={h} href={h} className="block py-2 pl-3 text-sm">{l}</Link>)}</details>
            ))}
            <div className="mt-4 flex gap-3"><Link href="/login" className="b-line">Sign In</Link><Link href="/signup" className="b-lime">Get Started ↗</Link></div>
          </nav>
        )}
      </header>
    </>
  );
}

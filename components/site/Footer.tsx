import Link from "next/link";
import { FOOTER } from "@/lib/site/nav";

export default function Footer() {
  return (
    <footer className="bg-deep text-white">
      <div className="wrap py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-3 lg:grid-cols-[1fr_repeat(5,1fr)_.6fr]">
          <div className="col-span-2 flex items-center gap-2 self-start md:col-span-3 lg:col-span-1"><span className="rounded-md bg-white p-1"><img src="/logo-mark.png" alt="" className="h-7 w-auto" /></span><img src="/logo-wordmark-light.png" alt="RecordDigest" className="h-5 w-auto" /></div>
          {FOOTER.map(([title, links]) => (
            <div key={title}><h2 className="mb-5 font-semibold">{title}</h2>
              <ul className="space-y-4 text-sm">{links.map(([l, h]) => <li key={l}><Link href={h} className="hover:text-lime">{l}</Link></li>)}</ul></div>
          ))}
        </div>
        <div className="mt-12 flex gap-6 border-t border-white/15 pt-8 text-sm">
          <span>© {new Date().getFullYear()} RecordDigest</span>
          <Link href="/privacy-policy" className="underline">Privacy Policy</Link>
          <Link href="/terms-of-service" className="underline">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}

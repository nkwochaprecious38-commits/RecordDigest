import Link from "next/link";
// Temporary entry page: the full public site is built after the reference audit.
export default function Home() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-center gap-6 px-6 py-24 text-center">
      <img src="/logo-wordmark.png" alt="RecordDigest" className="h-10" />
      <div className="flex gap-3"><Link href="/signup" className="btn">Get started</Link><Link href="/login" className="btn">Sign in</Link></div>
    </main>
  );
}

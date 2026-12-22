"use client";
import { useEffect, useRef, useState } from "react";
import { Panel } from "./Art";

// Sticky side list that follows the block being read, as on the reference product pages.
export default function Tabs({ items }: { items: [string, string, string][] }) {
  const [on, setOn] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setOn(Number((e.target as HTMLElement).dataset.i)); }), { rootMargin: "-40% 0px -50% 0px" });
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);
  return (
    <div className="mt-12 grid gap-10 lg:grid-cols-[14rem_1fr]">
      <ul className="sticky top-10 hidden self-start lg:block">
        {items.map(([label], i) => (
          <li key={label}><button onClick={() => refs.current[i]?.scrollIntoView({ block: "center" })} className={`py-1.5 text-left text-sm ${on === i ? "text-lime" : "text-white/55"}`}>{label}</button></li>
        ))}
      </ul>
      <div className="space-y-16">
        {items.map(([label, title, text], i) => (
          <div key={label} data-i={i} ref={(el) => { refs.current[i] = el; }} className="grid items-start gap-6 md:grid-cols-2">
            <div><h3 className="mb-3 text-lg">{title}</h3><p className="rounded-lg border border-lime/60 p-4 text-sm leading-relaxed">{text}</p></div>
            <Panel n={i} />
          </div>
        ))}
      </div>
    </div>
  );
}

import Link from "next/link";
import { HeroScene, Icon, Panel } from "./Art";
import Tabs from "./Tabs";
import { PLANS, FREE_RUNS } from "@/lib/plans";

type T2 = [string, string];
type Link2 = [label: string, href: string];
export type Section =
  | { t: "home"; eyebrow: string; title: string; text: string; checks: string[] }
  | { t: "hero"; eyebrow: string; title: string; text: string; tone?: "dark" | "light"; center?: boolean; second?: Link2; checks?: string[] }
  | { t: "strip"; label?: string; items: string[] }
  | { t: "split"; title: string; text: string; link?: Link2 }
  | { t: "header"; title: string; link: Link2; cards: T2[] }
  | { t: "darkCards"; title: string; cards: [title: string, sub: string, text: string][] }
  | { t: "rows"; rows: [title: string, text: string, link: string, href: string][] }
  | { t: "resources"; title: string; cards: [kind: string, title: string, href: string][] }
  | { t: "faq"; title: string; intro?: string; items: T2[] }
  | { t: "ready"; title: string; underline: string; text: string }
  | { t: "action"; title: string; text: string }
  | { t: "grid"; title: string; text?: string; eyebrow?: string; cards: T2[]; tone?: "pale" | "white" | "mist" | "lime" | "dark" }
  | { t: "steps"; title: string; text?: string; items: T2[] }
  | { t: "tabs"; title: string; text?: string; items: [label: string, title: string, text: string][] }
  | { t: "compare"; title: string; text: string; left: [string, T2[]]; right: [string, T2[]] }
  | { t: "media"; eyebrow: string; title: string; text: string; bullets: string[]; flip?: boolean; lime?: boolean; chips?: string[] }
  | { t: "table"; eyebrow: string; title: string; cols: string[]; rows: [string, ...number[]][] }
  | { t: "prose"; title?: string; blocks: [heading: string, text: string][] }
  | { t: "pricing"; title: string; text: string };

const Arrow = () => <span aria-hidden>↗</span>;
const Start = () => <Link href="/signup" className="b-lime">Get Started <Arrow /></Link>;
const Checks = ({ items }: { items: string[] }) => (
  <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-sm">{items.map((c) => <li key={c}><span className="mr-2 text-lime">✓</span>{c}</li>)}</ul>
);
const Head = ({ title, text, eyebrow }: { title: string; text?: string; eyebrow?: string }) => (
  <div className="mx-auto max-w-3xl text-center">
    {eyebrow && <p className="eyebrow mb-3 uppercase text-olive">{eyebrow}</p>}
    <h2 className="h2">{title}</h2>{text && <p className="mt-4">{text}</p>}
  </div>
);
const TONES = { pale: "bg-gradient-to-b from-mint/60 to-pale", white: "bg-white", mist: "bg-mist", lime: "bg-[#f4fcd0]", dark: "bg-night text-white" };

function render(s: Section, i: number) {
  switch (s.t) {
    case "home": return (
      <section key={i} className="relative flex min-h-[760px] items-center overflow-hidden text-white">
        <HeroScene />
        <div className="wrap relative pt-24 pb-16">
          <h1 className="eyebrow">{s.eyebrow}</h1>
          <h2 className="mt-6 text-[2.75rem] font-bold leading-none md:text-6xl">{s.title}</h2>
          <p className="mt-6 max-w-xl text-lg">{s.text}</p>
          <div className="mt-8"><Start /></div>
          <Checks items={s.checks} />
        </div>
      </section>);
    case "hero": return (
      <section key={i} className={s.tone === "dark" ? "bg-night text-white" : "bg-white"}>
        <div className={`wrap py-16 md:py-20 ${s.center ? "text-center" : ""}`}>
          <h1 className="eyebrow">{s.eyebrow}</h1>
          <h2 className={`h1 mt-4 max-w-2xl ${s.center ? "mx-auto" : ""}`}>{s.title}</h2>
          <p className={`mt-5 max-w-xl ${s.center ? "mx-auto" : ""}`}>{s.text}</p>
          <div className={`mt-7 flex flex-wrap gap-3 ${s.center ? "justify-center" : ""}`}><Start />{s.second && <Link href={s.second[1]} className="b-line">{s.second[0]}</Link>}</div>
          {s.checks && <Checks items={s.checks} />}
        </div>
      </section>);
    case "strip": return (
      <section key={i} className="overflow-hidden bg-night py-7 text-white">
        {s.label && <p className="wrap mb-4">{s.label}</p>}
        <div className="marquee">{[...s.items, ...s.items].map((x, k) => <span key={k} aria-hidden={k >= s.items.length} className="whitespace-nowrap px-10 text-sm font-semibold uppercase tracking-widest text-white/80">{x}</span>)}</div>
      </section>);
    case "split": return (
      <section key={i} className="border-b border-slate-200 bg-gradient-to-b from-mist to-white"><div className="wrap sec reveal grid gap-8 lg:grid-cols-2">
        <h2 className="h2 max-w-md">{s.title}</h2>
        <div><p className="text-lg">{s.text}</p>{s.link && <Link href={s.link[1]} className="b-line mt-6">{s.link[0]} <Arrow /></Link>}</div>
      </div></section>);
    case "header": return (
      <section key={i} className="wrap sec reveal">
        <div className="flex flex-wrap items-center justify-between gap-4"><h2 className="h2">{s.title}</h2><Link href={s.link[1]} className="b-line">{s.link[0]} <Arrow /></Link></div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">{s.cards.map(([a, b]) => <div key={a} className="rounded-xl border border-slate-200 bg-mist p-6"><h3 className="h3">{a}</h3><p className="mt-3 text-sm">{b}</p></div>)}</div>
      </section>);
    case "darkCards": return (
      <section key={i} className="bg-night text-white"><div className="wrap sec">
        <h2 className="h2 text-center">{s.title}</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{s.cards.map(([a, b, c], k) => (
          <div key={a} className="reveal rounded-2xl bg-white/10 p-6"><span className="text-lime"><Icon i={k} /></span><h3 className="h3 mt-6">{a}</h3><p className="mt-4 text-sm font-semibold">{b}</p><p className="mt-3 text-sm text-white/85">{c}</p></div>))}</div>
      </div></section>);
    case "rows": return (
      <section key={i} className="bg-gradient-to-b from-mist to-white"><div className="wrap sec">
        {s.rows.map(([a, b, l, h]) => (
          <div key={a} className="reveal grid gap-5 border-t border-slate-200 py-10 lg:grid-cols-[9fr_11fr]">
            <h2 className="max-w-xs text-2xl font-semibold leading-tight md:text-3xl">{a}</h2>
            <div><p>{b}</p><Link href={h} className="mt-6 inline-block text-sm hover:underline">{l} <Arrow /></Link></div>
          </div>))}
      </div></section>);
    case "resources": return (
      <section key={i} className="wrap sec text-center"><h2 className="h2">{s.title}</h2>
        <div className="mt-12 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">{s.cards.map(([k, title, h], n) => (
          <Link key={title} href={h} className="reveal flex flex-col rounded-xl border border-slate-200 p-1 transition hover:-translate-y-1 hover:shadow-lg">
            <Panel n={n} /><div className="flex flex-1 flex-col p-4"><span className="text-sm uppercase">{k}</span><h3 className="mt-2 text-lg">{title}</h3><span className="mt-auto pt-8 text-sm">Read Now <span className="text-olive">↗</span></span></div>
          </Link>))}</div>
        <Link href="/resources" className="b-lime mt-10">See more resources</Link>
      </section>);
    case "faq": return (
      <section key={i} className="bg-mist"><div className="wrap sec grid gap-10 lg:grid-cols-[2fr_3fr]">
        <div><h2 className="h2">{s.title}</h2>{s.intro && <p className="mt-4 max-w-xs">{s.intro}</p>}</div>
        <div className="space-y-3">{s.items.map(([q, a]) => (
          <details key={q} className="group rounded-xl bg-white p-6 shadow-sm"><summary className="flex cursor-pointer list-none items-center gap-4 font-semibold"><span className="transition group-open:rotate-180">⌄</span>{q}</summary><p className="mt-4 text-sm leading-relaxed">{a}</p></details>))}</div>
      </div></section>);
    case "ready": return (
      <section key={i} className="bg-forest text-white"><div className="wrap flex flex-wrap items-start justify-between gap-6 py-16">
        <div><h2 className="h2">{s.title} <span className="underline decoration-lime decoration-4 underline-offset-8">{s.underline}</span></h2><p className="mt-5">{s.text}</p></div><Start />
      </div></section>);
    case "action": return (
      <section key={i} className="bg-pale px-5 py-16"><div className="mx-auto max-w-3xl rounded-xl bg-gradient-to-r from-[#223f48] to-forest p-10 text-center text-white">
        <h2 className="text-3xl font-semibold">{s.title}</h2><p className="mt-4">{s.text}</p><div className="mt-7"><Start /></div>
      </div></section>);
    case "grid": {
      const dark = s.tone === "dark";
      return (
        <section key={i} className={TONES[s.tone ?? "pale"]}><div className="wrap sec">
          <Head title={s.title} text={s.text} eyebrow={s.eyebrow} />
          <div className={`mt-12 grid gap-4 sm:grid-cols-2 ${s.cards.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>{s.cards.map(([a, b], k) => (
            <div key={a} className={`reveal rounded-xl border p-6 ${dark ? "border-white/10 bg-white/10" : "border-mint bg-white/60"}`}><span className={dark ? "text-lime" : "text-forest"}><Icon i={k} /></span><h3 className="mt-5 font-semibold">{a}</h3><p className={`mt-3 text-sm ${dark ? "text-white/80" : ""}`}>{b}</p></div>))}</div>
        </div></section>);
    }
    case "steps": return (
      <section key={i} className="bg-forest text-white"><div className="wrap sec"><Head title={s.title} text={s.text} />
        <ol className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none">{s.items.map(([a, b], k) => (
          <li key={a} className="reveal"><span className="inline-flex h-8 w-8 items-center justify-center rounded border border-lime text-sm text-lime">{k + 1}</span><h3 className="mt-5 font-semibold">{a}</h3><p className="mt-3 text-sm text-white/85">{b}</p></li>))}</ol>
      </div></section>);
    case "tabs": return (
      <section key={i} className="bg-night text-white"><div className="wrap sec"><h2 className="h2 max-w-3xl">{s.title}</h2>{s.text && <p className="mt-3">{s.text}</p>}<Tabs items={s.items} /></div></section>);
    case "compare": return (
      <section key={i} className="bg-mist"><div className="wrap sec"><Head title={s.title} text={s.text} />
        <div className="mt-12 grid items-center gap-3 md:grid-cols-2">{[s.left, s.right].map(([name, list], side) => (
          <div key={name} className={`rounded-xl border p-8 ${side ? "border-night bg-night text-white shadow-xl" : "border-slate-200 py-6"}`}><h3 className="text-xl font-semibold">{name}</h3>
            <ul className="mt-5 space-y-4 text-sm">{list.map(([a, b]) => <li key={a} className="flex gap-3"><span className={side ? "text-lime" : "text-slate-400"}>{side ? "✓" : "✕"}</span><span><b>{a}:</b> {b}</span></li>)}</ul></div>))}</div>
      </div></section>);
    case "media": return (
      <section key={i} className={s.lime ? "bg-[#f4fcd0]" : "bg-white"}><div className="wrap sec reveal grid items-center gap-12 lg:grid-cols-2">
        <div className={s.flip ? "lg:order-2" : ""}><p className="eyebrow">{s.eyebrow}</p><h2 className="mt-3 text-3xl font-semibold leading-tight">{s.title}</h2><p className="mt-4">{s.text}</p>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-sm">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          {s.chips && <ul className="mt-6 flex flex-wrap gap-2">{s.chips.map((c) => <li key={c} className="rounded-lg border border-forest px-3 py-1.5 text-xs">{c}</li>)}</ul>}</div>
        <Panel n={i} />
      </div></section>);
    case "table": return (
      <section key={i} className="bg-mist"><div className="wrap sec"><Head title={s.title} eyebrow={s.eyebrow} />
        <div className="mt-10 overflow-x-auto rounded-xl border border-slate-200 bg-white"><table className="w-full min-w-[36rem] text-sm">
          <thead><tr>{["Capability", ...s.cols].map((c, k) => <th key={c} className={`p-4 ${k === 1 ? "bg-night text-white" : "text-left"}`}>{c}</th>)}</tr></thead>
          <tbody>{s.rows.map(([name, ...v]) => <tr key={name} className="border-t border-slate-100"><td className="p-4 font-semibold">{name}</td>{v.map((x, k) => <td key={k} className={`p-4 text-center ${k === 0 ? "bg-mint/50" : ""}`}>{["—", "Partial", "✓"][x]}</td>)}</tr>)}</tbody>
        </table></div>
      </div></section>);
    case "prose": return (
      <section key={i} className="wrap sec"><div className="max-w-3xl">{s.title && <h2 className="h2 mb-8">{s.title}</h2>}
        {s.blocks.map(([h, p]) => <div key={h} className="mb-8"><h3 className="h3">{h}</h3><p className="mt-3 leading-relaxed">{p}</p></div>)}</div></section>);
    case "pricing": return (
      <section key={i} className="bg-gradient-to-b from-mint/60 to-pale"><div className="wrap sec"><Head title={s.title} text={s.text} />
        <div className="mt-12 grid gap-4 md:grid-cols-3">{PLANS.map((p, k) => (
          <div key={p.id} className={`rounded-2xl p-8 ${k === 1 ? "bg-night text-white shadow-xl" : "border border-slate-200 bg-white"}`}>
            <h3 className="h3">{p.name}</h3><p className="my-4 text-5xl font-semibold">${p.price}</p>
            <ul className="space-y-2 text-sm">{[`${p.runs} AI runs each month`, "Matters, intake and record uploads", "Chronologies, charge totals and lien ledger", "Editable drafts and record questions"].map((f) => <li key={f}><span className="mr-2 text-olive">✓</span>{f}</li>)}</ul>
            <Link href="/signup" className="b-lime mt-8">Get Started <Arrow /></Link>
          </div>))}</div>
        <p className="mt-6 text-center text-sm">Every account starts with {FREE_RUNS} free AI runs a month. Upgrade from the Billing page after you sign in.</p>
      </div></section>);
  }
}
export default function Sections({ list }: { list: Section[] }) { return <>{list.map(render)}</>; }

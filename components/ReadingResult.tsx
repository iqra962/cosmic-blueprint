"use client";
import { useState } from "react";
import { Copy, Share2, RotateCcw, Sparkles, Compass, Briefcase, Heart, Gem, Brain } from "lucide-react";
import type { Reading } from "@/lib/astrologyEngine";
const ICONS: Record<string, React.ReactNode> = { core: <Brain size={16} />, future: <Compass size={16} />, career: <Briefcase size={16} />, love: <Heart size={16} />, lucky: <Gem size={16} /> };
export default function ReadingResult({ reading, onReset }: { reading: Reading; onReset: () => void }) {
  const ur = reading.lang === "ur"; const [tab, setTab] = useState("core"); const [copied, setCopied] = useState(false);
  const active = reading.sections.find((s) => s.id === tab) ?? reading.sections[0];
  const copy = async () => { try { await navigator.clipboard.writeText(reading.summary); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* ignore */ } };
  const stats: [string, string][] = [[ur ? "Burj" : "Zodiac", reading.sign.name], [ur ? "Unsur" : "Element", reading.sign.element], [ur ? "Hukmran Sitara" : "Ruling Planet", reading.sign.planet], ["Life Path", String(reading.lifePath)], [ur ? "Taqdeer No." : "Destiny", String(reading.destiny)]];
  return (
    <section className="fade-up max-w-4xl mx-auto px-4 pb-24">
      <div className="glass p-6 sm:p-8 text-center mb-6">
        <div className="text-6xl text-amber-400 drop-shadow-[0_0_20px_rgba(245,158,11,.6)]">{reading.sign.symbol}</div>
        <h2 className="font-display text-3xl sm:text-4xl mt-2 text-amber-300">{reading.name}</h2>
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-5 gap-3">
          {stats.map(([k, v]) => (<div key={k} className="rounded-xl bg-white/5 border border-white/10 p-3"><div className="text-xs uppercase tracking-widest text-violet-300">{k}</div><div className="font-semibold mt-1 text-sm">{v}</div></div>))}
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mb-4 justify-center">
        {reading.sections.map((s) => (<button key={s.id} onClick={() => setTab(s.id)} className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm border transition ${tab === s.id ? "bg-violet-500/30 border-violet-400 text-white" : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10"}`}>{ICONS[s.id]}{s.title}</button>))}
      </div>
      <article key={active.id} className="glass p-6 sm:p-8 fade-up">
        <h3 className="font-display text-2xl text-amber-300 mb-4">{active.title}</h3>
        <p className="leading-8 text-gray-200">{active.text}</p>
        {active.id === "lucky" && (<ul className="mt-5 grid sm:grid-cols-2 gap-3 text-sm">{Object.entries(reading.anchors).map(([k, v]) => (<li key={k} className="rounded-xl bg-white/5 border border-white/10 p-3"><span className="text-violet-300 capitalize">{ur ? ({ color: "Rang", gem: "Pathar", day: "Din", numbers: "Numbers", signs: "Signs" } as Record<string, string>)[k] : k}: </span>{v}</li>))}</ul>)}
      </article>
      <div className="flex flex-wrap gap-3 justify-center mt-6">
        <button onClick={copy} className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/10 hover:bg-white/20"><Copy size={16} />{copied ? (ur ? "Copy ho gaya!" : "Copied!") : (ur ? "Summary Copy Karein" : "Copy Summary")}</button>
        <a href={`https://wa.me/?text=${encodeURIComponent(reading.summary)}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600/80 hover:bg-emerald-600"><Share2 size={16} />{ur ? "WhatsApp par Share Karein" : "Share on WhatsApp"}</a>
        <button onClick={onReset} className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-violet-600/80 hover:bg-violet-600"><RotateCcw size={16} />{ur ? "Kisi Aur ko Dekhein" : "Check Another Person"}</button>
      </div>
      <p className="text-center text-xs text-gray-500 mt-8 flex items-center justify-center gap-1"><Sparkles size={12} />{ur ? "Sirf tafreeh aur ghaur-o-fikr ke liye." : "For entertainment and reflection only."}</p>
    </section>
  );
}

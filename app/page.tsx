"use client";
import { useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import ReadingResult from "@/components/ReadingResult";
import { generateReading, type Reading } from "@/lib/astrologyEngine";
import { generateReadingUr } from "@/lib/urduEngine";
export default function Home() {
  const [name, setName] = useState(""); const [dob, setDob] = useState(""); const [partner, setPartner] = useState("Any"); const [lang, setLang] = useState("ur");
  const [loading, setLoading] = useState(false); const [reading, setReading] = useState<Reading | null>(null); const [error, setError] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || !dob) { setError("Please enter your full name and date of birth."); return; }
    setError(""); setLoading(true);
    setTimeout(() => {
      setReading(lang === "ur" ? generateReadingUr(name, dob, partner) : generateReading(name, dob, partner)); setLoading(false);
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    }, 1500);
  };
  const reset = () => { setReading(null); setName(""); setDob(""); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const input = "w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400";
  return (
    <main>
      <section className="min-h-screen flex flex-col items-center justify-center px-4 py-16 text-center">
        <Sparkles className="text-amber-400 mb-4" size={36} />
        <h1 className="font-display text-4xl sm:text-6xl bg-gradient-to-r from-amber-300 via-amber-500 to-violet-400 bg-clip-text text-transparent">Unveil Your Cosmic Blueprint</h1>
        <p className="mt-4 text-gray-400 max-w-xl">Enter your name and birth date to discover your zodiac sign, life path, career, destiny and future love life.</p>
        <form onSubmit={submit} className="glass mt-10 p-6 sm:p-8 w-full max-w-md text-left space-y-4">
          <label className="block text-sm text-violet-300">Full Name<input className={`${input} mt-1`} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ayesha Khan" required /></label>
          <label className="block text-sm text-violet-300">Date of Birth<input type="date" className={`${input} mt-1`} value={dob} max={new Date().toISOString().split("T")[0]} onChange={(e) => setDob(e.target.value)} required /></label>
          <label className="block text-sm text-violet-300">Partner Preference (optional)
            <select className={`${input} mt-1`} value={partner} onChange={(e) => setPartner(e.target.value)}>
              <option value="Any" className="bg-[#090A0F]">Future Spouse/Partner</option><option value="Husband" className="bg-[#090A0F]">Husband</option><option value="Wife" className="bg-[#090A0F]">Wife</option><option value="Partner" className="bg-[#090A0F]">Partner</option>
            </select></label>
          <label className="block text-sm text-violet-300">Reading Language / Zubaan
            <select className={`${input} mt-1`} value={lang} onChange={(e) => setLang(e.target.value)}>
              <option value="ur" className="bg-[#090A0F]">Roman Urdu</option><option value="en" className="bg-[#090A0F]">English</option>
            </select></label>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button disabled={loading} className="w-full py-3 rounded-xl font-semibold text-black bg-gradient-to-r from-amber-400 to-amber-500 shadow-[0_0_25px_rgba(245,158,11,.5)] hover:scale-[1.02] transition disabled:opacity-70">
            {loading ? "Aligning the stars and calculating your Life Path..." : "Reveal My Destiny"}</button>
        </form>
      </section>
      <div ref={resultRef}>{reading && <ReadingResult reading={reading} onReset={reset} />}</div>
    </main>
  );
}

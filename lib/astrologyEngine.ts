import { SIGNS, LIFE_PATHS, DESTINY, OPENERS, Sign } from "./astrologyData";
export interface Reading { lang?: "en" | "ur"; name: string; sign: Sign; lifePath: number; destiny: number; sections: { id: string; title: string; text: string }[]; anchors: { color: string; gem: string; day: string; numbers: string; signs: string }; summary: string; }
const CUTOFFS: [number, number][] = [[120,1],[219,2],[321,3],[420,4],[521,5],[621,6],[723,7],[823,8],[923,9],[1023,10],[1122,11],[1222,0]];
export function getSign(month: number, day: number): Sign {
  const v = month * 100 + day; let idx = 0;
  for (const [c, i] of CUTOFFS) { if (v >= c) idx = i; }
  return SIGNS[idx % 12];
}
const digitSum = (n: number): number => String(n).split("").reduce((a, d) => a + Number(d), 0);
export function reduce(n: number, keepMaster = true): number {
  while (n > 9 && !(keepMaster && (n === 11 || n === 22 || n === 33))) n = digitSum(n);
  return n;
}
export function lifePath(y: number, m: number, d: number): number { return reduce(reduce(y) + reduce(m) + reduce(d)); }
export function destinyNumber(name: string): number {
  let sum = 0; for (const c of name.toLowerCase()) { const code = c.charCodeAt(0); if (code >= 97 && code <= 122) sum += ((code - 97) % 9) + 1; }
  return reduce(sum);
}
function hash(s: string): number { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }
export function generateReading(fullName: string, dob: string, partner: string): Reading {
  const [y, m, d] = dob.split("-").map(Number);
  const name = fullName.trim().replace(/\s+/g, " "); const first = name.split(" ")[0];
  const s = getSign(m, d); const lp = lifePath(y, m, d); const dn = destinyNumber(name); const L = LIFE_PATHS[lp];
  const D = DESTINY[reduce(dn, false)]; const open = OPENERS[hash(name) % OPENERS.length];
  const who = partner === "Any" ? "future spouse or partner" : partner.toLowerCase();
  const el = s.element;
  const core = `${open} ${first}, as a ${s.name} you carry ${el} energy ruled by ${s.planet}, with a ${s.modality.toLowerCase()} temperament that gives you ${s.strengths}. Your Life Path ${lp} marks you as ${L.t}, while your Destiny Number ${dn} adds ${D} to the way your name vibrates. Together these make you more layered than a typical ${s.name}: people often sense confidence first, then discover how deeply you feel and how carefully you observe. Your emotional wiring leans toward ${el === "Water" ? "feeling first and reasoning later" : el === "Fire" ? "acting first and reflecting later" : el === "Air" ? "thinking things through before you feel them" : "steady processing that needs time and security"}. Your shadow side is ${s.shadow}; growth comes from noticing it early and choosing a calmer response. Others usually perceive you as capable and distinctive, and trust you more once you let your softer side show.`;
  const future = `${first}, your Life Path ${lp} suggests a life arranged around being ${L.t}. Expect several defining chapters. Around ages 28–30, in your Saturn return (roughly ${y + 29}), you face a major reset where old habits end and a more honest direction begins. ${L.m.charAt(0).toUpperCase() + L.m.slice(1)}. As a ${s.name}, ${s.planet.split(" ")[0]} shapes how these changes arrive: through ${el === "Fire" ? "bold action" : el === "Earth" ? "gradual, tangible progress" : el === "Air" ? "new ideas and connections" : "emotional insight and intuition"}. Around age 42, a second deep review of your values (the Uranus opposition) invites reinvention rather than regret. Your name's Destiny ${dn} supports this by rewarding ${D}. Long-term fulfillment comes when your daily work, relationships and inner values point the same way, so choose commitments that keep you proud of who you are becoming.`;
  const career = `For work, ${first}, your ${s.name} nature points toward ${s.career}. Your Life Path ${lp} adds a clear rule: ${L.c}. Your leadership style blends ${s.strengths.split(",")[0]} with the ${D} of your Destiny ${dn}, so you lead by example more than by pressure. Money-wise, you are most successful when you treat income as a tool for freedom rather than a scoreboard, and when you diversify instead of relying on one source. Your ideal environment gives ${el === "Fire" ? "room to act and lead" : el === "Earth" ? "structure, stability and visible results" : el === "Air" ? "variety, conversation and autonomy" : "meaning, trust and emotional safety"}. Avoid roles that demand constant micromanagement or that silence your strongest talent. Watch your shadow of ${s.shadow.split(" and ")[0]}, because it can quietly limit promotions and partnerships. Wealth tends to build most strongly after your early thirties, when experience, reputation and focus come together.`;
  const love = `${first}, your future ${who} is likely to be ${s.love}. Your Life Path ${lp} asks for ${L.l}, and your ${el.toLowerCase()} element is most comfortable with ${s.compat.slice(0, 3).join(", ")}, whose energies balance or excite yours. Energetically, expect a ${who} who feels familiar and calming yet challenges you to grow, with a presence that is ${el === "Fire" ? "warm and vivid" : el === "Earth" ? "grounded and reassuring" : el === "Air" ? "bright and curious" : "soft and deep"}. Marriage indicators are strongest in the ${L.a}. Relationship dynamics improve when you communicate needs early instead of waiting to be understood. Your shadow of ${s.shadow.split(" and ")[0]} is the main thing to watch, since it can create distance if left unspoken. Choose a person who respects your calling, shares your core values and laughs with you; those matter more than chemistry alone.`;
  const anchors = { color: s.color, gem: s.gem, day: s.day, numbers: L.n.join(", "), signs: s.compat.join(", ") };
  const lucky = `Your lucky colors are ${s.color}. Your power gemstone is ${s.gem}, your strongest day is ${s.day}, and your compatible numbers are ${L.n.join(", ")}. Best sign matches: ${s.compat.join(", ")}.`;
  const sections = [
    { id: "core", title: "Core Nature & Hidden Psychology", text: core },
    { id: "future", title: "Future Life & Destiny Timeline", text: future },
    { id: "career", title: "Career, Wealth & Success", text: career },
    { id: "love", title: "Future Spouse & Love Life", text: love },
    { id: "lucky", title: "Lucky Cosmic Anchors", text: lucky },
  ];
  const summary = `✨ ${name}'s Cosmic Blueprint ✨\nSign: ${s.name} ${s.symbol} (${el}, ${s.planet})\nLife Path: ${lp} | Destiny: ${dn}\nLucky: ${s.color}, ${s.gem}, ${s.day}\nBest matches: ${s.compat.join(", ")}`;
  return { name, sign: s, lifePath: lp, destiny: dn, sections, anchors, summary };
}

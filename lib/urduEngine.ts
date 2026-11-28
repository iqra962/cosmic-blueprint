import { SIGNS_UR, LP_UR, DESTINY_UR, ELEMENT_UR } from "./urduData";
import { LIFE_PATHS } from "./astrologyData";
import { getSign, lifePath, destinyNumber, reduce, type Reading } from "./astrologyEngine";
const ENV: Record<string, string> = { Fire: "kaam karne aur aage barhne ki jagah", Earth: "nazm, istehkam aur nazar aane wale nataij", Air: "variety, guftagu aur khud-mukhtari", Water: "maqsad, bharosa aur jazbati tahaffuz" };
const WHO: Record<string, string> = { Any: "shareek-e-hayat", Husband: "shohar", Wife: "biwi", Partner: "hamsafar" };
export function generateReadingUr(fullName: string, dob: string, partner: string): Reading {
  const [y, m, d] = dob.split("-").map(Number);
  const name = fullName.trim().replace(/\s+/g, " "); const first = name.split(" ")[0];
  const s = getSign(m, d); const S = SIGNS_UR[s.name]; const lp = lifePath(y, m, d); const dn = destinyNumber(name);
  const L = LP_UR[lp]; const nums = LIFE_PATHS[lp].n.join(", "); const D = DESTINY_UR[reduce(dn, false)]; const el = s.element;
  const shadow1 = S.sh.split(" aur ")[0]; const who = WHO[partner] ?? WHO.Any; const compat = s.compat.join(", ");
  const core = `${first}, ${s.name} hone ke naate aap mein ${ELEMENT_UR[el]} ka unsur hai jis ka hukmran sitara ${s.planet} hai, aur ${s.modality} mizaaj aap ko ${S.s} deta hai. Aap ka Life Path ${lp} aap ko ${L.t} banata hai, jabke Destiny Number ${dn} aap ke naam mein ${D} shamil karta hai. Log pehle aap ka aitemad dekhte hain, phir unhein pata chalta hai ke aap kitna gehra mehsoos karte aur kitni baareeki se dekhte hain. Aap ki kamzori ${S.sh} hai; is par shuru se nazar rakhein aur jazbaat mein thehraao ke saath jawab dein. Log aap ko qabil aur munfarid samajhte hain, aur jab aap apna naram pehlu dikhate hain to woh aap par zyada bharosa karte hain.`;
  const future = `${first}, aap ka Life Path ${lp} batata hai ke aap ki zindagi ${L.t} banne ke gird ghoomegi. Taqreeban 28 se 30 saal ki umar mein (lagbhag ${y + 29}) aap ka Saturn return aata hai, jab purani aadatein khatam hoti hain aur sahi simt saaf nazar aati hai. ${L.m}. Taqreeban 42 saal ki umar mein aap dobara apni aqdar ka jaiza lete hain, jo rukne ke bajaye naye sire se shuruaat ka mauqa hota hai. Aap ke naam ka Destiny ${dn} ${D} ko inaam deta hai. Lambi muddat ka sukoon tab milta hai jab aap ka kaam, rishte aur andar ki aqdar ek hi simt mein hon, is liye wahi wadey karein jin par aap fakhar kar saken.`;
  const career = `Kaam ke liye, ${first}, ${s.name} hone ke naate aap ${S.c} ki taraf mayal hain. Life Path ${lp} ka saaf usool yeh hai: ${L.c}. Aap hukm chalane se zyada apni misaal se qayadat karte hain. Paisay ke maamle mein aap tab kamyab hote hain jab daulat ko azadi ka zariya samjhein, number ya muqabla nahi, aur sirf ek zariye par bharosa na karein. Aap ke liye behtareen mahaul woh hai jahan ${ENV[el]} milti ho. Aise kaam se bachein jahan har waqt nigrani ho ya aap ki sab se bari salahiyat dab jaye. Aap ki kamzori ${shadow1} tarraqi aur partnership mein khamoshi se rukawat ban sakti hai. Daulat aksar tees saal ke baad zyada mazboot hoti hai, jab tajurba, saakh aur tawajju ikatthe ho jate hain.`;
  const love = `${first}, aap ka mustaqbil ka ${who} ${S.l} hone ke imkaan hain. Aap ka Life Path ${lp} ${L.l} chahta hai, aur aap ka ${ELEMENT_UR[el]} ka unsur ${s.compat.slice(0, 3).join(", ")} ke saath zyada sukoon mehsoos karta hai. Aisa insaan jaana-pehchana aur pur-sukoon lagega, magar aap ko behtar banne ki taraf bhi dhakelega. Shaadi ke asaar ${L.a} mein sab se mazboot hain. Rishte tab behtar hote hain jab aap apni zarooratein pehle bata dein aur yeh intezar na karein ke saamne wala khud samajh jaye. Aap ki kamzori ${shadow1} agar kahi na jaye to doori paida kar sakti hai. Aise insaan ko chunein jo aap ke maqsad ki izzat kare, aap ki aqdar share kare aur jis ke saath hansi aaye, kyunke yeh sab sirf kashish se zyada ahem hain.`;
  const lucky = `Aap ke khushqismat rang: ${S.col}. Aap ka khaas pathar ${S.gem} hai, taqatwar din ${S.day} aur khushqismat numbers ${nums} hain. Behtareen jorhi wale signs: ${compat}.`;
  const sections = [
    { id: "core", title: "Asli Fitrat aur Chhupi Nafsiyat", text: core },
    { id: "future", title: "Mustaqbil aur Taqdeer ka Safar", text: future },
    { id: "career", title: "Career, Daulat aur Kamyabi", text: career },
    { id: "love", title: "Jeevan-saathi aur Mohabbat", text: love },
    { id: "lucky", title: "Khushqismat Nishaniyan", text: lucky },
  ];
  const anchors = { color: S.col, gem: S.gem, day: S.day, numbers: nums, signs: compat };
  const summary = `✨ ${name} ka Cosmic Blueprint ✨\nSign: ${s.name} ${s.symbol} (${ELEMENT_UR[el]}, ${s.planet})\nLife Path: ${lp} | Destiny: ${dn}\nKhushqismat: ${S.col}, ${S.gem}, ${S.day}\nBehtareen jorhi: ${compat}`;
  return { name, sign: s, lifePath: lp, destiny: dn, sections, anchors, summary, lang: "ur" };
}

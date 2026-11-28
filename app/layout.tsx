import type { Metadata } from "next";
import { Cinzel, Inter } from "next/font/google";
import "./globals.css";
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
export const metadata: Metadata = {
  title: "Cosmic Blueprint – Zodiac & Numerology Reading",
  description: "Enter your name and birth date to reveal your zodiac sign, life path number, career, destiny and future love life.",
  openGraph: { title: "Cosmic Blueprint", description: "Unveil your personalized astrology and numerology reading.", type: "website" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className={`${cinzel.variable} ${inter.variable} font-sans`}><div className="stars" />{children}</body></html>);
}

import type { Metadata } from "next";
import { Oswald, Archivo } from "next/font/google";
import "./globals.css";

const anton = Oswald({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--f-anton", display: "swap" });
const archivo = Archivo({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-archivo", display: "swap" });

const vars = [anton, archivo].map(f => f.variable).join(" ");

export const metadata: Metadata = {
  title: "KINETIC — Move like you mean it",
  description: "Carbon-plated racers, court shoes and trail grip, wear-tested 300 miles by everyday athletes. 45-day trial, run in them or send them back.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><link rel="preload" as="image" href="/img/hero.webp" /></head>
      <body className={vars}>{children}</body>
    </html>
  );
}

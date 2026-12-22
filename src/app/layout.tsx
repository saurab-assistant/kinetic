import type { Metadata } from "next";
import { Barlow_Condensed, Barlow, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const cond = Barlow_Condensed({ subsets: ["latin"], weight: ["500","600","700"], variable: "--f-cond", display: "swap" });
const barlow = Barlow({ subsets: ["latin"], weight: ["400","500","600","700"], variable: "--f-barlow", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400","500","600"], variable: "--f-mono", display: "swap" });

const vars = [cond, barlow, mono].map(f => f.variable).join(" ");

export const metadata: Metadata = {
  title: "KINETIC — The Start List",
  description: "Carbon-plated racers, court shoes and trail grip, wear-tested 300 miles by everyday athletes. 45-day trial, run in them or send them back.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      
      <body className={vars}>{children}</body>
    </html>
  );
}

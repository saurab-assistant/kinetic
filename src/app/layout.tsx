import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], weight: ["500", "700", "800", "900"], variable: "--f-archivo", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-inter", display: "swap" });

const vars = [archivo, inter].map(f => f.variable).join(" ");

export const metadata: Metadata = { title: "Ten Stores — E-commerce Portfolio", description: "Ten original full e-commerce stores across jewellery, fashion, beauty, home and more." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={vars}>{children}</body></html>;
}

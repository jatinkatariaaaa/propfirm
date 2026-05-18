import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Instrument_Serif } from "next/font/google";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "The People Prop — Trade Our Capital. Keep the Profits.",
    template: "%s — The People Prop",
  },
  description:
    "TPP is a next-generation prop trading firm. Pass a single fair evaluation, get funded up to $200,000, and keep up to 90% of your profits. Launching July 1, 2026.",
  keywords: ["prop firm", "proprietary trading", "funded trader", "trading challenge", "forex prop firm", "TPP"],
  openGraph: {
    title: "The People Prop — Trade Our Capital. Keep the Profits.",
    description:
      "Funded accounts up to $200,000 with 90% profit splits and bi-weekly payouts. Launching July 1, 2026.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "The People Prop — Trade Our Capital. Keep the Profits.",
    description:
      "Funded accounts up to $200,000 with 90% profit splits and bi-weekly payouts. Launching July 1, 2026.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[var(--paper)] text-[var(--ink-950)] antialiased font-[var(--font-inter)]">
        <AnnouncementBar />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

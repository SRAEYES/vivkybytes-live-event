import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VickyBytes – Premium Live Streaming",
  description: "Premium cinematic live event streaming by VickyBytes.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${outfit.variable} ${outfit.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#0a0a0f] text-white">
        {/* Animated Background */}
        <div className="animated-bg" aria-hidden="true">
          <div className="animated-bg-orb1" />
          <div className="animated-bg-orb2" />
          <div className="animated-bg-orb3" />
          <div className="animated-bg-noise" />
          {/* SVG flowing wave lines */}
          <div className="animated-bg-waves">
            <svg viewBox="0 0 1440 300" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <path d="M0 200 C360 100, 720 300, 1440 150 L1440 300 L0 300Z" fill="none" stroke="rgba(167,139,250,0.12)" strokeWidth="1" />
              <path d="M0 230 C300 150, 600 280, 1440 180 L1440 300 L0 300Z" fill="none" stroke="rgba(96,165,250,0.08)" strokeWidth="1" />
              <path d="M0 260 C400 200, 800 300, 1440 220 L1440 300 L0 300Z" fill="none" stroke="rgba(240,192,64,0.06)" strokeWidth="1" />
            </svg>
          </div>
        </div>
        <Navbar />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}

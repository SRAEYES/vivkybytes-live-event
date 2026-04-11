import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VickyBytes – Live Event Platform",
  description: "Premium cinematic live event streaming by VickyBytes.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${outfit.variable} ${outfit.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#0d0d14] text-white">
        {/* Animated Background Layer */}
        <div className="animated-bg" aria-hidden="true">
          <div className="animated-bg-grid" />
          <div className="animated-bg-orb3" />
        </div>
        <Navbar />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}

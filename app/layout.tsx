import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import FloatingBlobs from "@/components/ui/FloatingBlobs";
import MouseGlow from "@/components/ui/MouseGlow";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LaunchLens",
  description: "AI-powered Startup Validation Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-[#09090B] text-white antialiased overflow-x-hidden`}
      >
        <FloatingBlobs />
        <MouseGlow />

        <main className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
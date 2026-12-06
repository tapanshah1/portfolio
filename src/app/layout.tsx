import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tapan Shah | iOS Team Lead & Apple Systems Architect Portfolio",
  description: "Portfolio of Tapan Shah - iOS Team Lead & Senior Systems Engineer with 10+ years of experience in Swift, SwiftUI, Objective-C to SwiftUI migrations, Rust & Go Network Extensions (TunnelFilter), macOS C++ engines, and MicroMDM.",
  keywords: ["iOS Team Lead", "Apple Platform Architect", "SwiftUI", "Swift", "Objective-C Migration", "Rust", "TunnelFilter", "Network Extensions", "Go", "macOS Engineer", "MicroMDM"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#090a0f] text-gray-100 flex flex-col font-sans selection:bg-blue-500/30 selection:text-blue-200">
        {children}
      </body>
    </html>
  );
}

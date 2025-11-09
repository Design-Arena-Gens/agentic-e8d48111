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
  title: "TwistUp — Refreshingly in Motion",
  description:
    "Brand identity system for TwistUp, the modern twist-cap beverage that combines purity, innovation, and vibrant flavor expression.",
  keywords: [
    "TwistUp",
    "beverage branding",
    "brand identity",
    "visual identity",
    "packaging concept",
  ],
  openGraph: {
    title: "TwistUp — Refreshingly in Motion",
    description:
      "A modern, minimal brand system that balances purity, innovation, and a hint of motion through color, typography, and imagery.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TwistUp — Refreshingly in Motion",
    description:
      "Explore the TwistUp brand world: confident, breathable, and lightly energetic.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-surface text-ink`}
      >
        {children}
      </body>
    </html>
  );
}

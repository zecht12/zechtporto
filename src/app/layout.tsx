import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { profile } from "@/content";
import "./globals.css";

const display = localFont({
  src: [
    { path: "./fonts/big-shoulders-display-latin-800-normal.woff2", weight: "800" },
    { path: "./fonts/big-shoulders-display-latin-900-normal.woff2", weight: "900" },
  ],
  variable: "--font-big-shoulders",
  display: "swap",
});

const body = localFont({
  src: [
    { path: "./fonts/instrument-sans-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/instrument-sans-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/instrument-sans-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-instrument",
  display: "swap",
});

const title = `${profile.name} | ${profile.role}`;
const description = `Projects and experience of ${profile.name}, a full stack web developer in Surakarta, Indonesia.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://zechtporto.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website", images: [{ url: "/images/og.jpg", width: 1200, height: 630 }] },
};

export const viewport: Viewport = { themeColor: "#0D1530" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}

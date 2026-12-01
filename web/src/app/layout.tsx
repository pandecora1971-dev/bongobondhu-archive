import type { Metadata, Viewport } from "next";
import { fontVars } from "./fonts";
import { getLang } from "@/lib/i18n";
import "./globals.css";

const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "বঙ্গবন্ধু ও বাংলাদেশ", template: "%s · বঙ্গবন্ধু ও বাংলাদেশ" },
  description: "জাতির পিতা বঙ্গবন্ধু শেখ মুজিবুর রহমানের সংগ্রাম ও আদর্শ এবং শেখ হাসিনার নেতৃত্বে বাংলাদেশের উন্নয়নযাত্রার নির্বাচিত ডিজিটাল আর্কাইভ — মূল নথি ও যাচাইকৃত তথ্যসূত্রসহ।",
  openGraph: { type: "website", siteName: "বঙ্গবন্ধু ও বাংলাদেশ", locale: "bn_BD", images: ["/og-default.png"] },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#1c1b18" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  return (
    <html lang={lang} className={fontVars} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

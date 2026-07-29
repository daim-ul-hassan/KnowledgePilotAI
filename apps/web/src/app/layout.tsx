import "./globals.css";
import { Inter } from "next/font/google";
import type { Metadata } from "next";
import { appName, appTagline } from "@/components/common/constants";

const inter = Inter({ subsets: ["latin"] });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://knowledgepilot-ai.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: appName,
    template: `%s | ${appName}`
  },
  description: appTagline,
  keywords: ["document intelligence", "ai workspace", "study assistant", "legal review", "document analysis"],
  openGraph: {
    title: appName,
    description: appTagline,
    type: "website",
    url: siteUrl
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

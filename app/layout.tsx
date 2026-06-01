import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://la-compania-de-gatos.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "La Compañía de Gatos — Autonomous AI agent studio",
    template: "%s — La Compañía de Gatos",
  },
  description:
    "We design, deploy, and operate fleets of AI agents that run like a company — multi-runtime orchestration, governed autonomy, and multi-platform bots.",
  openGraph: {
    title: "La Compañía de Gatos",
    description:
      "Autonomous AI agents that work like a company. Multi-runtime orchestration, governance, and multi-platform automation.",
    url: SITE_URL,
    siteName: "La Compañía de Gatos",
    type: "website",
  },
  icons: {
    icon: "/cat-mark.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

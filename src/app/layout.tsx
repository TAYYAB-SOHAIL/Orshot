import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { GeistPixelSquare } from "geist/font/pixel";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: "Orshot – Automate Image, PDF & Video generation",
  description:
    "Design a template once. Orshot renders thousands of on-brand files from your API, Google Sheets, n8n, Make, Zapier or an AI agent.",
};

export const viewport: Viewport = {
  themeColor: "#1f1f1f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${GeistPixelSquare.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

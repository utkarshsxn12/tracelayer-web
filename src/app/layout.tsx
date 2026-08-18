import type { Metadata, Viewport } from "next";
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
  title: "TraceLayer — Instant Edge API & Webhook Observability",
  description:
    "Inspect HTTP headers, replay dropped webhooks, and benchmark edge latency in real time. Zero SDK lock-in.",
  keywords: [
    "webhook observability",
    "API inspector",
    "edge latency",
    "schema drift detection",
    "developer tools",
  ],
  authors: [{ name: "TraceLayer Engineering" }],
  openGraph: {
    title: "TraceLayer — Instant Edge API & Webhook Observability",
    description:
      "Debug webhooks and API payloads before your users notice. Zero SDK lock-in.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#09090b] text-[#fafafa] antialiased selection:bg-[#27272a] selection:text-[#fafafa] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}


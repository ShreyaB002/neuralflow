import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-main-loaded",
  display: "swap",
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-display-loaded",
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "NeuralFlow AI — Intelligent Data Automation Platform",
  description:
    "Supercharge your team with NeuralFlow AI — the next-generation AI-driven data automation platform. Build pipelines, extract insights, and scale operations at warp speed.",
  keywords: [
    "AI automation",
    "data pipeline",
    "machine learning platform",
    "business intelligence",
    "NeuralFlow",
  ],
  openGraph: {
    title: "NeuralFlow AI — Intelligent Data Automation Platform",
    description:
      "Next-generation AI-driven data automation. Build pipelines, extract insights, and scale operations at warp speed.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "NeuralFlow AI",
    description: "Next-generation AI-driven data automation platform.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body
        style={{
          fontFamily: "var(--font-main-loaded, var(--font-main))",
        }}
      >
        {children}
      </body>
    </html>
  );
}

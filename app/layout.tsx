import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://varshan-portfolio.vercel.app"),
  title: "Varshan K | AI Engineer",
  description:
    "Varshan K is an early-career AI-focused software engineer building applied AI products, agent workflows, and data-driven applications with Python and TypeScript.",
  keywords: [
    "Varshan K",
    "AI Engineer",
    "Applied AI",
    "Machine Learning",
    "Agentic Systems",
    "Python",
    "TypeScript",
    "FastAPI",
    "Next.js",
    "PostgreSQL",
  ],
  authors: [{ name: "Varshan K" }],
  openGraph: {
    title: "Varshan K | AI Engineer",
    description:
      "Applied AI, agent systems, and thoughtful software engineering.",
    url: "https://varshan-portfolio.vercel.app",
    siteName: "Varshan K",
    locale: "en_IN",
    type: "website",
    images: ["/og.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Varshan K | AI Engineer",
    description:
      "Applied AI, agent systems, and thoughtful software engineering.",
    images: ["/og.svg"],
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
    <html lang="en">
      <body className={inter.variable + " " + jetbrainsMono.variable}>
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Lexend } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Multi-Agent Design Studio",
  description:
    "Interactive toolkit and playbook for designing robust multi-agent systems.",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
  openGraph: {
    title: "Multi-Agent Design Studio",
    description:
      "Explore patterns, canvases, and diagnostics for orchestrating multi-agent systems.",
    siteName: "Multi-Agent Design Studio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Multi-Agent Design Studio",
    description:
      "Interactive toolkit and playbook for designing robust multi-agent systems.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${lexend.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-background text-text">
        <main className="relative">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-accent/20 via-background to-background blur-3xl" />
          <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-16">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}

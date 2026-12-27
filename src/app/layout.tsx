import type { Metadata } from "next";
import { Oswald, Source_Sans_3 } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const display = Oswald({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | ${siteConfig.location}`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: `${siteConfig.tagline}. Run by experienced coaches with proven results and a focus on player development, led by ${siteConfig.coachName}.`,
  icons: {
    icon: "/favicon.png",
    apple: "/hajduk-lions-logo-transparent.png",
  },
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.tagline,
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen bg-ink text-paper antialiased">
        {children}
      </body>
    </html>
  );
}

import type { MetadataRoute } from "next";

function siteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return [
    { url: base },
    { url: `${base}/register` },
    { url: `${base}/lynchburg-spring-classic` },
    { url: `${base}/sponsorships` },
    { url: `${base}/faq` },
    { url: `${base}/refund-policy` },
    { url: `${base}/privacy-policy` },
  ];
}

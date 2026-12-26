import { siteConfig } from "@/config/site";

export function HandbookDownload({
  className = "",
}: {
  className?: string;
}) {
  return (
    <a
      href={siteConfig.parentHandbook.href}
      download="Hajduk-Lions-Parent-Handbook.pdf"
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center rounded-sm border border-white/25 px-6 py-3.5 text-base font-bold text-paper transition hover:border-paper ${className}`}
    >
      {siteConfig.parentHandbook.label}
    </a>
  );
}

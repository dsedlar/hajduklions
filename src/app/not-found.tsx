import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";

export default function NotFound() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-3xl px-4 py-20 text-center sm:px-6">
        <p className="text-sm font-bold tracking-[0.18em] text-crimson">404</p>
        <h1 className="font-display mt-2 text-5xl tracking-wide">PAGE NOT FOUND</h1>
        <p className="mt-4 text-white/75">
          That page is not on the Hajduk Lions site.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-sm bg-crimson px-6 py-3.5 font-bold text-paper"
        >
          Back to Home
        </Link>
      </section>
    </SiteShell>
  );
}

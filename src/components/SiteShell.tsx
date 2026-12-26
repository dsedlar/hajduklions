import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-crimson focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <Navbar />
      <div id="main" className="flex-1">
        {children}
      </div>
      <Footer />
    </div>
  );
}

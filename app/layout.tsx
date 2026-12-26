import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import BootScreen, { BootScript } from "@/components/loading/BootScreen";
import TopBar from "@/components/loading/TopBar";
import { Mark } from "@/components/ui";
import { site } from "@/lib/site";
import "./globals.css";

// JetBrains Mono has no rupee sign in these files, so its metric fallback is off and Inter supplies it (see --font-mono)
const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-jetbrains", adjustFontFallback: false });

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: "DS Techpro LLP builds workflow automation, dashboards and custom software for distributors, workshops and plants.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><BootScript /></head>
      {/* Browser extensions often add classes to body before React starts */}
      <body className="bg-canvas font-sans text-ink antialiased" suppressHydrationWarning>
        <BootScreen />
        <TopBar />
        <a href="#main" className="btn btn-ink sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">Skip to content</a>
        <header className="sticky top-0 z-40 border-b border-line bg-canvas">
          <div className="gutter flex min-h-16 items-center justify-between gap-4">
            <Link href="/" className="flex min-h-12 items-center gap-2 text-[17px] font-bold tracking-tight"><Mark />DS Techpro</Link>
            <nav aria-label="Main" className="flex items-center gap-8 text-[15px] font-medium">
              <Link href="/#services" className="hidden py-3 text-muted hover:text-ink md:block">Services</Link>
              <Link href="/#work" className="hidden py-3 text-muted hover:text-ink md:block">Work</Link>
              <Link href="/#contact" className="hidden py-3 text-muted hover:text-ink sm:block">Contact</Link>
              <Link href="/demo/" className="btn btn-sm btn-ink">Try the demo</Link>
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="on-dark bg-ink text-canvas">
          <div className="gutter">
            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-frame-line py-8 text-[15px]">
              <p>{site.name}</p>
              <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
                {[["/#services", "Services"], ["/#work", "Work"], ["/demo/", "Demo"], ["/#contact", "Contact"]].map(([h, t]) => (
                  <Link key={h} href={h} className="py-3 text-frame-muted hover:text-canvas">{t}</Link>
                ))}
              </nav>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

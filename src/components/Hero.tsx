import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "./Button";
import LangToggle from "./LangToggle";
import ThemeToggle from "./ThemeToggle";
import { tr, type Lang } from "../i18n/config";
import { ui } from "../i18n/ui";

const serif = { fontFamily: "'PPMondwest', serif" };

/**
 * The first fold: the copy on plain night, and right under it the valley where the three products live, at full strength.
 * Nothing is printed over the drawing and nothing dims it (owner, 2026-12-29: "casi no se ve"). It is a night scene, so the
 * fold wears the dark inks on either theme.
 */
export default function Hero({ lang }: { lang: Lang }) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock page scroll while the mobile menu overlay is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navLinks = [
    { label: tr(ui.nav.projects, lang), href: "#projects" },
    { label: tr(ui.nav.about, lang), href: "#about" },
    { label: tr(ui.nav.contact, lang), href: "#contact" },
  ];

  return (
    <section className="dark relative overflow-hidden bg-field text-ink">
      {/* Nav */}
      <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-8">
        <a
          href={lang === "es" ? "/es" : "/"}
          className="flex items-center gap-2.5"
          aria-label="Dalfex"
        >
          <img src="/logo-mark.svg" alt="" className="h-8 w-8 dark:hidden md:h-9 md:w-9" />
          <img src="/logo-mark-light.svg" alt="" className="hidden h-8 w-8 dark:block md:h-9 md:w-9" />
          <span
            className="text-[28px] tracking-tight text-ink md:text-[32px]"
            style={serif}
          >
            Dalfex<sup className="text-[10px] text-accent">&reg;</sup>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink/60 transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle className="hidden md:flex" />
          <LangToggle lang={lang} dark className="hidden md:flex" />
          <span className="hidden sm:block">
            <Button variant="primary" href="#contact">
              {tr(ui.nav.cta, lang)}
            </Button>
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={tr(ui.nav.openMenu, lang)}
            aria-expanded={menuOpen}
            className="-mr-1 p-1 text-ink transition-colors hover:text-ink md:hidden"
          >
            <Menu className="h-6 w-6" strokeWidth={1.5} />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-field md:hidden">
          <div className="flex items-center justify-between px-6 py-5">
            <a
              href={lang === "es" ? "/es" : "/"}
              className="flex items-center gap-2.5"
              aria-label="Dalfex"
              onClick={() => setMenuOpen(false)}
            >
              <img src="/logo-mark.svg" alt="" className="h-8 w-8 dark:hidden" />
              <img src="/logo-mark-light.svg" alt="" className="hidden h-8 w-8 dark:block" />
              <span className="text-[28px] tracking-tight text-ink" style={serif}>
                Dalfex<sup className="text-[10px] text-accent">&reg;</sup>
              </span>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={tr(ui.nav.closeMenu, lang)}
              className="-mr-1 p-1 text-ink/70 transition-colors hover:text-ink"
            >
              <X className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center gap-2 px-8">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="animate-fade-in-up py-2 text-4xl tracking-tight text-ink/90 transition-colors hover:text-ink"
                style={{ ...serif, animationDelay: `${i * 0.06}s` }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="animate-fade-in-up mt-6 inline-flex w-fit items-center rounded-full bg-ink px-7 py-3 text-sm font-medium text-field"
              style={{ animationDelay: `${navLinks.length * 0.06}s` }}
            >
              {tr(ui.nav.cta, lang)}
            </a>
          </nav>

          <div className="flex items-center justify-between border-t border-ink/10 px-8 py-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/30">
              Dalfex
            </span>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <LangToggle lang={lang} dark />
            </div>
          </div>
        </div>
      )}

      {/* Hero content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 pt-12 text-center md:pt-16">
        <h1
          className="animate-fade-in-up text-balance text-[clamp(2.4rem,6vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.035em] text-ink"
          style={{ animationDelay: "0.05s" }}
        >
          {tr(ui.hero.headingPre, lang)}
          <span style={serif}>{tr(ui.hero.headingAccent1, lang)}</span>
          {tr(ui.hero.headingMid, lang)}
          <span style={serif}>{tr(ui.hero.headingAccent2, lang)}</span>
        </h1>
        <p
          className="animate-fade-in-up mx-auto mt-6 max-w-xl text-pretty text-[17px] leading-relaxed text-ink/75"
          style={{ animationDelay: "0.12s" }}
        >
          {tr(ui.hero.p1, lang)}
        </p>
        <div
          className="animate-fade-in-up mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center"
          style={{ animationDelay: "0.18s" }}
        >
          <Button variant="primary" href="#contact">
            {tr(ui.hero.ctaPrimary, lang)}
          </Button>
          <Button variant="secondary" href="#projects">
            {tr(ui.hero.ctaSecondary, lang)}
          </Button>
        </div>
      </div>

      {/* The valley. `lighten` drops the print's own black into the field, so it has no edge. On a phone it scrolls by itself sideways. */}
      <div className="hero-valley relative -mt-2 md:-mt-14">
        <img
          src="/prints/hero.webp"
          alt=""
          width={3168}
          height={1344}
          fetchPriority="high"
          className="animate-fade-in-up mx-auto h-[340px] w-auto max-w-none mix-blend-lighten md:h-auto md:w-full md:max-w-[1800px]"
          style={{ animationDelay: "0.1s" }}
        />
      </div>
    </section>
  );
}

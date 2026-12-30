import { useInViewAnimation } from "../hooks/useInViewAnimation";
import { tr, type Lang } from "../i18n/config";
import { ui } from "../i18n/ui";

const serif = { fontFamily: "'PPMondwest', serif" };

export default function About({ lang }: { lang: Lang }) {
  const { ref, isInView } = useInViewAnimation();

  const tech = [
    "React", "Next.js", "NestJS", "React Native", "Expo",
    "Supabase", "PostgreSQL", "TypeScript", "TailwindCSS",
    "Drizzle", "Zustand", "Framer Motion",
  ];

  return (
    <section id="about" className="grain relative bg-field py-24 md:py-32">
      <div ref={ref} className="mx-auto max-w-6xl px-6 md:px-8">
        {/* Big quote / manifesto */}
        <div
          className={`mx-auto max-w-4xl text-center ${
            isInView ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <p className="mb-8 font-mono text-xs uppercase tracking-widest text-ink/65">
            {tr(ui.about.eyebrow, lang)}
          </p>
          <blockquote className="text-[clamp(1.5rem,4vw,2.8rem)] font-medium leading-[1.25] tracking-tight text-ink">
            {tr(ui.about.quotePre, lang)}
            <span style={serif}>Dalfex</span>
            {tr(ui.about.quotePost, lang)}
          </blockquote>
          <p className="mt-8 text-sm italic text-ink/65">
            {tr(ui.about.attribution, lang)}
          </p>
        </div>

        {/* Tech marquee */}
        <div
          className={`mt-24 overflow-hidden border-y border-ink/10 py-5 ${
            isInView ? "animate-fade-in-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.5s" }}
        >
          <div className="marquee-track flex w-max gap-10">
            {[...tech, ...tech].map((t, i) => (
              <span
                key={`${t}-${i}`}
                className="whitespace-nowrap text-xl tracking-tight text-ink/65 md:text-3xl"
                style={{ fontFamily: "'PPMondwest', serif" }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

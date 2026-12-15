import Link from "next/link";
import { getAllWork } from "@/lib/content";
import { hero, ticker, research, earlier, teaching } from "@/content/home";

function SectionLabel({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <div id={id} className="label scroll-mt-24 flex items-center gap-3 mb-8">
      <span>{children}</span>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

export default function HomePage() {
  const work = getAllWork().filter((w) => w.frontmatter.featured);
  const total = work.length;

  return (
    <div className="max-w-[1080px] mx-auto px-5 md:px-10">
      {/* HERO */}
      <section className="pt-14 md:pt-24 pb-12">
        <div className="label mb-8">{hero.label}</div>
        <blockquote className="font-serif text-[30px] leading-[1.15] md:text-[52px] md:leading-[1.08] tracking-[-0.01em] text-text max-w-[22ch] md:max-w-[24ch]">
          {hero.quote.map((part, i) =>
            part.struck ? (
              <del
                key={i}
                className="text-text-fade decoration-accent decoration-[3px] md:decoration-[4px]"
              >
                {part.text}
              </del>
            ) : part.block ? (
              <span key={i} className="block">
                {part.text}
              </span>
            ) : (
              <span key={i}>{part.text}</span>
            ),
          )}
        </blockquote>
        <div className="label mt-5">{hero.quoteSource}</div>
        <div className="mt-12 grid md:grid-cols-2 gap-6 md:gap-10 max-w-[900px]">
          {hero.intro.map((p, i) => (
            <p key={i} className="text-[16px] md:text-[17px] leading-[1.7] text-text-dim">
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* TICKER */}
      <div
        className="ticker-wrap overflow-hidden border-y border-border py-3 -mx-5 md:mx-0"
        aria-label="Lines from my notes"
      >
        <div className="ticker font-serif italic text-[17px] text-text-dim">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="whitespace-nowrap" aria-hidden={i >= ticker.length}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* WORK */}
      <section className="pt-20">
        <SectionLabel id="work">selected work</SectionLabel>
        <ol className="border-t border-border">
          {work.map((w, i) => (
            <li key={w.slug} className="border-b border-border">
              <Link
                href={`/work/${w.slug}/`}
                className="group grid md:grid-cols-[200px_1fr_auto] gap-x-8 gap-y-2 py-7 md:py-8"
              >
                <div className="font-mono text-[12px] text-text-fade leading-relaxed">
                  <div>
                    {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                  </div>
                  <div>{w.frontmatter.dates ?? w.frontmatter.year}</div>
                </div>
                <div>
                  <h2 className="font-serif text-[26px] md:text-[32px] leading-tight text-text group-hover:text-accent transition-colors">
                    {w.frontmatter.title}
                  </h2>
                  <p className="mt-2 text-[15px] md:text-[16px] leading-[1.6] text-text-dim max-w-[60ch]">
                    {w.frontmatter.thesis}
                  </p>
                  <div className="mt-3 font-mono text-[12px] text-text-fade">
                    {w.frontmatter.role}
                    <span className="mx-2">·</span>
                    {w.frontmatter.tags.join(" · ")}
                  </div>
                </div>
                <div className="hidden md:flex items-start pt-2 font-mono text-[13px] text-text-fade group-hover:text-accent group-hover:translate-x-1 transition-[color,transform]">
                  read →
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* RESEARCH */}
      <section className="pt-24">
        <SectionLabel id="research">what I want to study</SectionLabel>
        <div className="grid md:grid-cols-[200px_1fr] gap-x-8">
          <div />
          <div>
            <p className="font-serif text-[26px] md:text-[34px] leading-[1.2] text-text max-w-[28ch]">
              {research.question}
            </p>
            <div className="mt-8 space-y-5 max-w-[62ch]">
              {research.body.map((p, i) => (
                <p key={i} className="text-[16px] md:text-[17px] leading-[1.7] text-text-dim">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EARLIER WORK */}
      {earlier.length > 0 && (
        <section className="pt-24">
          <SectionLabel>earlier work</SectionLabel>
          <ul className="grid sm:grid-cols-2 gap-x-10 border-t border-border">
            {earlier.map((e) => (
              <li key={e.title} className="py-6 border-b border-border">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-[21px] text-text">
                    {e.href ? (
                      <Link href={e.href} className="hover:text-accent transition-colors">
                        {e.title}
                      </Link>
                    ) : (
                      e.title
                    )}
                  </h3>
                  <span className="font-mono text-[12px] text-text-fade whitespace-nowrap">{e.dates}</span>
                </div>
                <div className="font-mono text-[12px] text-text-fade mt-1">{e.role}</div>
                <p className="mt-2 text-[15px] leading-[1.6] text-text-dim">{e.blurb}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* TEACHING */}
      {teaching.length > 0 && (
        <section className="pt-24">
          <SectionLabel>teaching and community</SectionLabel>
          <ul className="border-t border-border">
            {teaching.map((t) => (
              <li key={t.title} className="grid md:grid-cols-[200px_1fr] gap-x-8 gap-y-1 py-5 border-b border-border">
                <div className="font-serif text-[19px] text-text">{t.title}</div>
                <p className="text-[15px] leading-[1.6] text-text-dim">{t.detail}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* CONTACT */}
      <section className="pt-24">
        <SectionLabel id="contact">contact</SectionLabel>
        <div className="grid md:grid-cols-[200px_1fr] gap-x-8">
          <div />
          <div>
            <p className="font-serif text-[30px] md:text-[40px] leading-tight text-text">Let&apos;s talk.</p>
            <p className="mt-4 text-[16px] leading-[1.7] text-text-dim max-w-[55ch]">
              I&apos;m happy to share the code, the data model or a live walkthrough of any of this work.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px]">
              <a href="mailto:morganswan@outlook.com" className="text-accent border-b border-accent/40 hover:border-accent">
                morganswan@outlook.com
              </a>
              <a href="https://www.linkedin.com/in/bookofmorgan/" target="_blank" rel="noreferrer" className="text-text-dim hover:text-accent">
                linkedin
              </a>
              <a href="https://github.com/bookofmorgan" target="_blank" rel="noreferrer" className="text-text-dim hover:text-accent">
                github
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

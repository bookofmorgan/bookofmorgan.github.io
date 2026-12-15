import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllWork, getWorkSlugs } from "@/lib/content";
import { useMDXComponents } from "@/mdx-components";
import { MdxRevealer } from "@/components/motion/mdx-revealer";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return getWorkSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getAllWork().find((w) => w.slug === slug);
  if (!item) return {};
  return {
    title: item.frontmatter.title,
    description: item.frontmatter.thesis,
  };
}

export default async function WorkPage({ params }: PageProps) {
  const { slug } = await params;
  const all = getAllWork();
  const item = all.find((w) => w.slug === slug);
  if (!item) notFound();

  const { default: MDXContent } = await import(`@/../content/work/${slug}.mdx`);
  const components = useMDXComponents();

  const featured = all.filter((w) => w.frontmatter.featured);
  const idx = featured.findIndex((w) => w.slug === slug);
  const next = idx >= 0 ? featured[(idx + 1) % featured.length] : undefined;
  const num = idx >= 0 ? `${String(idx + 1).padStart(2, "0")} / ${String(featured.length).padStart(2, "0")}` : null;
  const fm = item.frontmatter;

  return (
    <article className="max-w-[1080px] mx-auto px-5 md:px-10 pt-10 md:pt-16 pb-16">
      <header className="pb-10 mb-10 border-b border-border">
        <div className="label mb-10 flex items-center gap-3">
          <Link href="/#work" className="hover:text-accent transition-colors min-h-[44px] flex items-center">
            ← all work
          </Link>
          {num && <span>{num}</span>}
        </div>
        <h1 className="font-serif text-[40px] md:text-[64px] leading-[1.05] tracking-[-0.01em] text-text mb-6">
          {fm.title}
        </h1>
        <p className="font-serif text-[21px] md:text-[26px] leading-[1.35] text-text-dim max-w-[40ch] mb-10">
          {fm.thesis}
        </p>
        <dl className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8 max-w-[760px]">
          <div>
            <dt className="label mb-1">dates</dt>
            <dd className="text-[15px] text-text">{fm.dates ?? fm.year}</dd>
          </div>
          <div>
            <dt className="label mb-1">role</dt>
            <dd className="text-[15px] text-text">{fm.role}</dd>
          </div>
          <div className="col-span-2 md:col-span-1">
            <dt className="label mb-1">about</dt>
            <dd className="text-[15px] text-text">{fm.tags.join(" · ")}</dd>
          </div>
        </dl>
      </header>

      <MdxRevealer className="prose-content md:pl-[232px]">
        <MDXContent components={components} />
      </MdxRevealer>

      {next && next.slug !== slug && (
        <footer className="mt-20 pt-8 border-t border-border">
          <div className="label mb-3">next</div>
          <Link href={`/work/${next.slug}/`} className="group block">
            <div className="font-serif text-[30px] md:text-[40px] leading-tight text-text group-hover:text-accent transition-colors">
              {next.frontmatter.title} →
            </div>
            <p className="mt-2 text-[16px] text-text-dim max-w-[60ch]">{next.frontmatter.thesis}</p>
          </Link>
        </footer>
      )}
    </article>
  );
}

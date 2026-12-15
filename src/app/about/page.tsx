import type { Metadata } from "next";
import { useMDXComponents } from "@/mdx-components";
import { MdxRevealer } from "@/components/motion/mdx-revealer";

export const metadata: Metadata = {
  title: "About",
  description: "Where I come from and how I got to psychology, language and AI.",
};

export default async function AboutPage() {
  const { default: AboutMDX } = await import("@/../content/about.mdx");
  const components = useMDXComponents();
  return (
    <article className="max-w-[1080px] mx-auto px-5 md:px-10 pt-10 md:pt-16 pb-16">
      <header className="pb-10 mb-10 border-b border-border">
        <div className="label mb-8">about</div>
        <h1 className="font-serif text-[40px] md:text-[64px] leading-[1.05] tracking-[-0.01em] text-text">
          Morgan Swan
        </h1>
        <p className="font-serif text-[21px] md:text-[26px] leading-[1.35] text-text-dim max-w-[40ch] mt-4">
          Designer and builder. Psychology, language and AI.
        </p>
      </header>
      <MdxRevealer className="prose-content md:pl-[232px]">
        <AboutMDX components={components} />
      </MdxRevealer>
    </article>
  );
}

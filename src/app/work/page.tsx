import { getAllWork } from "@/lib/content";
import { WorkGrid } from "@/components/work/work-grid";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description: "Projects in psychology, language and AI.",
};

export default function WorkIndexPage() {
  const items = getAllWork();
  return (
    <div className="max-w-[1080px] mx-auto px-5 md:px-10 pt-10 md:pt-16 pb-16">
      <header className="pb-10 mb-10 border-b border-border">
        <div className="label mb-8">work</div>
        <h1 className="font-serif text-[40px] md:text-[64px] leading-[1.05] tracking-[-0.01em] text-text">
          Work
        </h1>
        <p className="font-serif text-[21px] md:text-[26px] leading-[1.35] text-text-dim max-w-[40ch] mt-4">
          Projects in psychology, language and AI, with earlier product work on the homepage.
        </p>
      </header>
      <WorkGrid items={items} />
    </div>
  );
}

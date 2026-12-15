import Link from "next/link";
import { NavLinks } from "./nav-links";

export function Nav() {
  return (
    <header className="bg-bg/85 backdrop-blur-sm sticky top-0 z-40 border-b border-border">
      <div className="max-w-[1080px] mx-auto px-5 md:px-10 flex items-center justify-between gap-4 min-h-[56px]">
        <Link
          href="/"
          className="font-serif text-[18px] md:text-[19px] whitespace-nowrap text-text hover:text-accent transition-colors min-h-[44px] flex items-center"
        >
          Morgan Swan
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}

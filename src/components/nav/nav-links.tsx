"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#work", label: "work" },
  { href: "/#research", label: "research" },
  { href: "/about/", label: "about" },
  { href: "/#contact", label: "contact" },
];

export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav className="flex items-center font-mono text-[12px] md:text-[13px]">
      {links.map((link) => {
        const active = link.href.startsWith("/about") && pathname.startsWith("/about");
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "px-1.5 md:px-3 min-h-[44px] flex items-center transition-colors",
              active ? "text-accent" : "text-text-dim hover:text-text",
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

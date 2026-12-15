import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/nav/nav";
import { Footer } from "@/components/nav/footer";
import { LenisProvider } from "@/components/motion/lenis-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const SITE_URL = "https://bookofmorgan.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Morgan Swan · psychology, language and AI",
    template: "%s · Morgan Swan",
  },
  description:
    "Morgan Swan builds tools that help people understand themselves through their own words: a digital twin built from personal journals, a voice memo pipeline and research on language, memory and self-concept.",
  openGraph: {
    title: "Morgan Swan · psychology, language and AI",
    description:
      "Morgan Swan builds tools that help people understand themselves through their own words: a digital twin built from personal journals, a voice memo pipeline and research on language, memory and self-concept.",
    url: SITE_URL,
    siteName: "Morgan Swan",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Morgan Swan",
    description:
      "Morgan Swan builds tools that help people understand themselves through their own words: a digital twin built from personal journals, a voice memo pipeline and research on language, memory and self-concept.",
  },
  // Preview: noindex until Morgan approves content. Flip to true at domain switch.
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} ${newsreader.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <LenisProvider>
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { content } from "@/lib/content";
import { fontVariables } from "@/lib/fonts";
import { gateScript, placeScript } from "@/lib/prefs";
import { pathOf, siteUrl, type Lang } from "@/lib/site";
import "@/styles/base.css";
import "@/styles/nav.css";
import "@/styles/hero.css";
import "@/styles/sections.css";
import "@/styles/visuals.css";
import "@/styles/play.css";

export const viewport: Viewport = { themeColor: "#0b0b0c" };

export function metadataOf(lang: Lang): Metadata {
  const { title, description } = content[lang].meta;
  return {
    metadataBase: siteUrl,
    title,
    description,
    alternates: { canonical: pathOf(lang), languages: { en: "/", ar: "/ar", "x-default": "/" } },
    openGraph: { type: "website", siteName: "Gerges Faiz", title, description, url: pathOf(lang), locale: lang === "ar" ? "ar_EG" : "en_US", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image" },
  };
}

/** The document for both languages. Each one is its own page, so the words are right before any script runs. */
export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={fontVariables} data-theme="dark" suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- this is the root layout of the app router */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: gateScript }} />
      </head>
      <body>
        <a className="skip" href="#projects">
          {content[lang].ui.skip}
        </a>
        {children}
        <script dangerouslySetInnerHTML={{ __html: placeScript }} />
      </body>
    </html>
  );
}

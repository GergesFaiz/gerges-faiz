import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Ground } from "@/components/Ground";
import { Header } from "@/components/Header";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

const din = localFont({
  src: [
    { path: "./fonts/dinish-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/dinish-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/dinish-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-din",
  display: "swap",
});

/** For the name and the headings. Variable: weight 200 to 900, width 75 to 125. */
const hubot = localFont({
  src: "./fonts/hubot-sans-latin-variable.woff2",
  weight: "200 900",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
  variable: "--font-hubot",
  display: "swap",
});

const description =
  "Gerges Faiz is a full stack .NET developer in Cairo who builds POS and ERP systems, with ASP.NET Core and PostgreSQL behind and Flutter in front.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Gerges Faiz, full stack .NET developer",
    template: "%s | Gerges Faiz",
  },
  description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Gerges Faiz, full stack .NET developer",
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#e9e7f1" };

// Runs before the first paint. The theme is light until the visitor picks dark. The loader plays once per visit, on the home page only,
// and never for people who follow a link to a section. On a computer, asking for less motion turns it off. Phones ask for that by
// themselves when they save battery, so there it plays anyway.
// data-motion lets the WORK turn take its full height in CSS, so nothing moves when React starts.
const introGate = `try{var d=document.documentElement;try{if(localStorage.getItem("gf-theme")==="dark")d.dataset.theme="dark"}catch(e){}var calm=matchMedia("(prefers-reduced-motion: reduce)").matches;if(!calm)d.dataset.motion="full";if(location.pathname==="/"&&!location.hash&&!sessionStorage.getItem("gf-intro")&&(!calm||matchMedia("(pointer: coarse)").matches)){d.dataset.intro="play";setTimeout(function(){if(!window.gfIntro)delete d.dataset.intro},7000)}}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${din.variable} ${hubot.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGate }} />
      </head>
      <body>
        <a className="btn skip" href="#main">
          Skip to content
        </a>
        <Ground />
        <Header />
        {children}
      </body>
    </html>
  );
}

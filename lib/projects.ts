import type { CSSProperties } from "react";

export type Shot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  /** Which side to keep when a card crops the picture. */
  keep?: "left" | "right";
};

export type Figure = { value: string; label: string };

export type Project = {
  slug: string;
  title: string;
  kind: string;
  /** One or two sentences, used on the home page card. */
  summary: string;
  /** The first paragraph of the project page. */
  intro: string;
  stack: string[];
  /** Leave it out when the code is private. */
  code?: string;
  live?: string;
  /** The words on the button for `live`. */
  liveLabel?: string;
  /** `true` gives it a full card on the home page. The others are listed under "More builds". */
  featured?: boolean;
  /** Colours of the card and the project page, taken from the project itself. `glow` is lent to the ground. `dark` says the background is a dark one. */
  look: { bg: string; fg: string; glow: string; dark: boolean };
  /** A short silent recording of the site, 1280x800. The poster is its first frame. */
  clip?: { src: string; poster: string; alt: string };
  shots: Shot[];
  /** Shown in place of pictures when there are none. Without it, the project shows the role panel of lib/server.ts. */
  figures?: Figure[];
  did: string[];
};

export const projects: Project[] = [
  {
    slug: "fatorgi",
    title: "Fatorgi",
    kind: "Offline point of sale",
    summary: "A till and invoicing app for Egyptian shops. It scans, sells, prints and counts the stock, and it keeps going when the internet does not.",
    intro:
      "In a busy shop, a lost connection cannot mean a lost sale. Fatorgi keeps the whole shop on the device, prints the receipt, and backs the data up to the owner’s own Google Drive. It is published on the Microsoft Store.",
    stack: ["Flutter", "Riverpod", "Drift", "SQLite", "ASP.NET Core"],
    live: "https://apps.microsoft.com/detail/9NNPNT8HQT2V",
    liveLabel: "Get it on the Microsoft Store",
    featured: true,
    look: { bg: "#0e4a5f", fg: "#f1f8fa", glow: "#8cc8dd", dark: true },
    shots: [
      { src: "/work/fatorgi-1.jpg", width: 1920, height: 1080, alt: "Fatorgi sales screen: product tiles, a cart with five items and a total of 271 pounds", keep: "right" },
      { src: "/work/fatorgi-2.jpg", width: 1920, height: 1080, alt: "Fatorgi dashboard with today’s sales and the products running low", keep: "right", caption: "The day at a glance: sales, bills and what is about to run out." },
      { src: "/work/fatorgi-3.jpg", width: 1920, height: 1080, alt: "The Fatorgi sales screen in Arabic, laid out from right to left", caption: "The same screen in Arabic. The language changes from the settings, at once." },
      { src: "/work/fatorgi-4.jpg", width: 1920, height: 1080, alt: "Fatorgi products screen", caption: "Products, categories, prices and stock in one list." },
    ],
    did: [
      "Kept every screen working without internet, on a local database with Drift.",
      "Added barcode scanning by camera or by a USB or Bluetooth reader.",
      "Handled goods sold by weight, credit sales, discounts, expiry dates and split payments.",
      "Printed receipts on 58 and 80 mm thermal printers, or as a PDF to share.",
      "Built it in Arabic and English, with an owner account and limits for cashiers.",
    ],
  },
  {
    slug: "timsah-erp",
    title: "Timsah ERP",
    kind: "ERP for a manufacturer",
    summary: "One system for a maker of electrical wires and hoses: buying, stock, manufacturing, sales reps, treasury and accounts.",
    intro:
      "The factory ran on an old Firebird system. I mapped its tables, built the tool that moves its data, and wrote the new system around it: a .NET API, a Windows back office, and an Android app for sales reps that works on the road without a signal.",
    stack: [".NET 9", "ASP.NET Core", "Entity Framework Core", "PostgreSQL", "Flutter", "xUnit"],
    featured: true,
    look: { bg: "#f0b63a", fg: "#231803", glow: "#f3cf7d", dark: false },
    shots: [],
    figures: [
      { value: "232", label: "tables mapped in the old system" },
      { value: "146", label: "API endpoints" },
      { value: "18", label: "back-office modules" },
      { value: "7", label: "roles, each with its own screens" },
    ],
    did: [
      "Built the API in layers, with JWT sign-in and role-based access for seven roles.",
      "Wrote an import tool that moves items, customers, balances and old documents, and corrects known mistakes on the way.",
      "Made the sales rep app offline first: it sells on the road and syncs when it is back online.",
      "Sent live updates to the back office, so a change on one device shows on the others.",
      "Packed the API and PostgreSQL into an installer that runs them as Windows services, with a backup every night.",
    ],
  },
  {
    slug: "fatorgi-server",
    title: "Fatorgi Server",
    kind: "Licensing and billing API",
    summary: "The back end of Fatorgi. It knows who owns which shop, signs the licenses that work offline, and takes the subscriptions.",
    intro:
      "An offline app still has to know if it is paid for. This server signs a license for each device, and the app can check it with no connection. Everything a caller may do is decided here, not by hiding buttons in the app.",
    stack: [".NET 10", "ASP.NET Core", "Entity Framework Core", "PostgreSQL", "JWT", "Docker"],
    featured: true,
    look: { bg: "#241a4d", fg: "#f4f1ff", glow: "#b7a2ff", dark: true },
    shots: [],
    did: [
      "Signed licenses with Ed25519, so a device can check its own without internet.",
      "Built sign-in with emailed codes, JWT and refresh tokens that rotate.",
      "Connected Paymob for subscriptions, with a webhook that extends the shop’s plan.",
      "Tested the real app against a fresh PostgreSQL database for each test class.",
    ],
  },
  {
    slug: "library-cashier",
    title: "Library Cashier",
    kind: "Client work, Windows",
    summary: "An offline till delivered to a stationery shop: sales, purchases, returns, expenses, the cash drawer and daily reports.",
    intro:
      "A stationery shop needed one computer to run everything, with no internet at all. The program scans, prints receipts and barcode labels, and always knows how much money should be in the drawer.",
    stack: ["Flutter", "SQLite", "Thermal printing", "Inno Setup"],
    featured: true,
    look: { bg: "#0b231d", fg: "#e8f6f0", glow: "#88d8bc", dark: true },
    shots: [
      { src: "/work/library-1.jpg", width: 1266, height: 683, alt: "Library Cashier sales screen in Arabic with a cart, a discount and the total", keep: "left" },
      { src: "/work/library-2.jpg", width: 1266, height: 683, alt: "Library Cashier report with sales, profit, expenses and stock value", keep: "left", caption: "Sales, profit, expenses and the value of the stock, for any period." },
      { src: "/work/library-3.jpg", width: 1266, height: 683, alt: "Library Cashier treasury screen", caption: "The treasury: what is in the drawer now, and every movement that led to it." },
    ],
    did: [
      "Stored money as whole piasters, so the totals are exact.",
      "Moved old data to the new format by itself on the first run, and kept a copy of the old file.",
      "Made a daily backup that keeps the last fourteen days.",
      "Tied each license, and each password reset, to one device, with no server needed.",
    ],
  },
];

/** The project's colours as CSS variables, for an element with the class `look` (globals.css). */
export const lookOf = ({ look }: Project) => ({ "--bg": look.bg, "--fg": look.fg, "--accent": look.glow }) as CSSProperties;

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

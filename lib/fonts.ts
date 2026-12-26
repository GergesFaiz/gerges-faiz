import { Geist, Geist_Mono, Instrument_Serif, Vazirmatn } from "next/font/google";

// No size-adjusted fallbacks: next/font makes them from Arial, and Arial's own Arabic letters would be used before Vazirmatn.
const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap", adjustFontFallback: false });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap", adjustFontFallback: false });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-instrument", display: "swap", adjustFontFallback: false });
// The English page shows no Arabic, so this face is not preloaded there.
const arabic = Vazirmatn({ subsets: ["arabic"], variable: "--font-vazirmatn", display: "swap", adjustFontFallback: false, preload: false });

export const fontVariables = [sans, mono, serif, arabic].map((f) => f.variable).join(" ");

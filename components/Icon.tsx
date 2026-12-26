import { brand } from "@/lib/brand";
import { icons, type IconName } from "@/lib/icons";

/** Line icons drawn for this site on a 24 grid. */
const lines = {
  out: "M7 17 17 7M8.5 7H17v8.5",
  down: "M12 5v14M6 13l6 6 6-6",
  language: "M4 6h9M8.5 4v2M11 6c-.6 4-3 6.8-6.5 8.5M6 9.5c1 2.2 2.800 3.900 5 5M12.500 20l4-9 4 9M13.900 17h5.200",
  moon: "M20 14.500A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500Z",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M5.600 18.400 7 17M17 7l1.400-1.400",
  screen: "M4 5h16v11H4ZM9 20h6M12 16v4",
  spark: "M4 12h3l2.500-6 4 13 3-9 1.200 2H21",
  menu: "M4 8h16M4 16h16",
  close: "M6 6l12 12M18 6 6 18",
  plus: "M12 5v14M5 12h14",
  check: "M5 12.500 10 17 19 7.500",
  mail: "M3.500 6h17v12h-17ZM4 7l8 6 8-6",
  server: "M4 4.500h16v6H4ZM4 13.500h16v6H4ZM7.500 7.500h.01M7.500 16.500h.01",
  devices: "M3 5h13v9H3ZM7 18h4M15 10h6v10h-6Z",
  database: "M12 4c4 0 7 1.200 7 2.800S16 9.600 12 9.600 5 8.400 5 6.800 8 4 12 4ZM5 6.800v10.400C5 18.800 8 20 12 20s7-1.200 7-2.800V6.800M5 12c0 1.600 3 2.800 7 2.800s7-1.200 7-2.800",
  wrench: "M14.500 6.500a4 4 0 0 0-5.200 5.200L4 17v3h3l5.300-5.300a4 4 0 0 0 5.200-5.200L15 12l-3-3Z",
} as const;

export type LineName = keyof typeof lines;

export function Line({ name, size = 18, className }: { name: LineName; size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={lines[name]} />
    </svg>
  );
}

export function Logo({ name, size = 18, tinted = false }: { name: IconName; size?: number; tinted?: boolean }) {
  const icon = icons[name];
  return (
    <svg width={size} height={size} viewBox={`0 0 ${icon.size} ${icon.size}`} fill="currentColor" style={tinted ? { color: brand[name] } : undefined} aria-hidden="true">
      <path d={icon.d} />
    </svg>
  );
}

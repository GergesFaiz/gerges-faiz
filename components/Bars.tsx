import { nameCode } from "@/lib/barcode";

/** "GERGES FAIZ" as a barcode. A scanner reads it. */
export function Bars({ className = "" }: { className?: string }) {
  return (
    <svg className={`bars ${className}`} viewBox={`0 0 ${nameCode.size} 60`} preserveAspectRatio="none" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
      {nameCode.bars.map(([x, w], i) => (
        <rect key={x} x={x} width={w} height={60} style={{ "--i": Math.abs(i - nameCode.bars.length / 2) } as React.CSSProperties} />
      ))}
    </svg>
  );
}

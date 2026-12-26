import type { Service } from "@/lib/content";

const times = (n: number) => Array.from({ length: n }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />);

/** A small moving drawing for each service. It runs only while its row is the active one. */
export function Demo({ kind }: { kind: Service["demo"] }) {
  return (
    <div className={`demo demo--${kind}`} dir="ltr" aria-hidden="true">
      {kind === "receipt" && (
        <>
          <span className="demo__code">{times(14)}</span>
          <span className="demo__paper">{times(4)}</span>
        </>
      )}
      {kind === "erp" && times(12)}
      {kind === "api" && (
        <>
          <b>UI</b>
          <b>API</b>
          <b>DB</b>
          <i />
        </>
      )}
      {kind === "screens" && <span>{times(3)}</span>}
      {kind === "rows" && (
        <>
          <span>{times(4)}</span>
          <span>{times(4)}</span>
        </>
      )}
      {kind === "deploy" && times(7)}
    </div>
  );
}

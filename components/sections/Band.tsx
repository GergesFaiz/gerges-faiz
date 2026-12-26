import { Shape } from "@/components/Shape";

/** Two rows of what I build that slide against each other with the scroll. One word in each row is filled. */
export function Band({ rows }: { rows: [string[], string[]] }) {
  return (
    <section className="band" aria-hidden="true">
      <Shape name="wave" />
      {rows.map((words, r) => (
        <div key={r} className="band__row" data-band={r ? 1 : -1}>
          {[0, 1, 2].map((copy) => (
            <span key={copy} className="band__part">
              {words.map((w, i) => (
                <span key={w} className="band__word" data-fill={i === (r ? 0 : 1) ? (r ? "teal" : "amber") : undefined}>
                  {w}
                </span>
              ))}
            </span>
          ))}
        </div>
      ))}
    </section>
  );
}

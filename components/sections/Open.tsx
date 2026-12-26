import { Cta } from "@/components/Cta";
import { Shape } from "@/components/Shape";
import type { Content } from "@/lib/content";

export function Open({ t }: { t: Content }) {
  const o = t.open;
  // Arabic letters join, so the word stays in one piece there.
  const parts = /[\u0600-\u06ff]/.test(o.word) ? [o.word] : [...o.word];
  return (
    <section id="open" className="open wrap" aria-labelledby="open-title">
      <div className="open__top">
        <h2 id="open-title" className="open__word">
          <span className="sr-only">{o.word}</span>
          {parts.map((p, i) => (
            <span key={i} className="open__letter" aria-hidden="true">
              <span>{p}</span>
            </span>
          ))}
          <span className="open__letter open__letter--dot" aria-hidden="true">
            <span />
          </span>
        </h2>
        <div className="open__side">
          <p className="open__lede">{o.lede}</p>
          <Cta href="#contact" label={t.ui.start} />
          <p className="fine">{o.fine}</p>
        </div>
      </div>
      <div className="log">
        <div>
          <p className="eyebrow">{o.logLabel}</p>
          <p className="log__year">{o.year}</p>
          <p className="fine">{o.logNote}</p>
          <Shape name="pyramids" />
        </div>
        <ol>
          {o.log.map((entry) => (
            <li key={entry.text}>
              <time>{entry.year}</time>
              {entry.text}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

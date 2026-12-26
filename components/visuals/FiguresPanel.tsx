import { Line } from "@/components/Icon";
import type { Content } from "@/lib/content";

/** Timsah has no public pictures, so its card is drawn from its own numbers. */
export function FiguresPanel({ t }: { t: Content["timsah"] }) {
  return (
    <div className="board" data-shift>
      <header className="board__bar">
        <i />
        <i />
        <i />
        <p>{t.heading}</p>
      </header>
      <div className="board__body">
        <div className="board__modules">
          <p className="mono">{t.modulesLabel}</p>
          <ul>
            {t.modules.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
        <div className="board__main">
          <ol className="board__flow" dir="ltr">
            {t.flow.map((step, i) => (
              <li key={step}>
                {i === t.flow.length - 1 && <Line name="database" size={16} />}
                <bdi>{step}</bdi>
              </li>
            ))}
          </ol>
          <dl className="board__figures">
            {t.figures.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}

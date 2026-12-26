import { Heading } from "@/components/Split";
import { Demo } from "@/components/visuals/Demo";
import type { Content } from "@/lib/content";

export function Services({ t }: { t: Content["services"] }) {
  return (
    <section id="services" className="services wrap" aria-labelledby="services-title">
      <header className="section-head">
        <p className="eyebrow">{t.label}</p>
        <div>
          <Heading id="services-title" className="title title--small" title={t.title} />
          <p className="section-head__intro">{t.intro}</p>
        </div>
      </header>
      <ol className="index">
        {t.list.map((s, i) => (
          <li key={s.title} className={`index__row tone-${s.tone}`} data-row>
            <span className="index__number">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="index__title">{s.title}</h3>
            <div className="index__text">
              <p>{s.body}</p>
              <p className="index__points">{s.points}</p>
            </div>
            <Demo kind={s.demo} />
          </li>
        ))}
      </ol>
      <p className="also">
        <span className="mono">{t.worksWith}</span>
        {t.with.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </p>
    </section>
  );
}

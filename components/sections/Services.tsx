import { Shape } from "@/components/Shape";
import { Heading } from "@/components/Split";
import { Demo } from "@/components/visuals/Demo";
import type { Content, Service } from "@/lib/content";
import type { ShapeName } from "@/lib/shapes";

const shapes: Record<Service["demo"], ShapeName> = { receipt: "till", erp: "factory", api: "server", screens: "devices", rows: "migration", deploy: "gears" };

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
      <div className="services__body">
      <div className="services__stage">
        <Shape name="till" />
      </div>
      <ol className="index">
        {t.list.map((s, i) => (
          <li key={s.title} className={`index__row tone-${s.tone}`} data-row={shapes[s.demo]}>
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
      </div>
      <p className="also">
        <span className="mono">{t.worksWith}</span>
        {t.with.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </p>
    </section>
  );
}

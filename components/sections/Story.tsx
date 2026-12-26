import { Bars } from "@/components/Bars";
import { Shape } from "@/components/Shape";
import type { Content } from "@/lib/content";

/** One sale, from the beep to the report. The screen stays while the steps change with the scroll. */
export function Story({ t }: { t: Content["story"] }) {
  return (
    <section id="story" className="story" aria-label={t.label}>
      <div className="story__stage wrap">
        <p className="eyebrow story__label">
          <span className="dot" />
          {t.label}
        </p>
        <ol className="story__steps">
          {t.steps.map((s, i) => (
            <li key={s.shape} className="story__step" data-step data-on={i ? undefined : ""}>
              <Shape name={s.shape} />
              <div className="story__text">
                <h2>{s.title}</h2>
                <p>{s.body}</p>
                <p className="mono">{s.by}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="story__foot" aria-hidden="true">
          <div className="story__bars" dir="ltr">
            <Bars />
            <Bars />
          </div>
        </div>
        <p className="story__end">{t.end}</p>
      </div>
    </section>
  );
}

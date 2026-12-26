"use client";

import { useState } from "react";
import { Logo } from "@/components/Icon";
import { Mark } from "@/components/Mark";
import { Heading } from "@/components/Split";
import type { Content } from "@/lib/content";

export function Journey({ t }: { t: Content["journey"] }) {
  return (
    <section id="journey" className="journey" aria-labelledby="journey-title">
      <div className="journey__air" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="journey__grid wrap">
        <div className="journey__copy">
          <p className="eyebrow">{t.label}</p>
          <Heading id="journey-title" className="title title--small" title={t.title} />
          <p className="journey__lede">{t.lede}</p>
          <dl className="notes">
            {t.notes.map((n) => (
              <div key={n.label}>
                <dt>{n.label}</dt>
                <dd>{n.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="journey__panels">
          <Toolkit t={t} />
          <Experience t={t} />
        </div>
      </div>
    </section>
  );
}

function Experience({ t }: { t: Content["journey"] }) {
  const [open, setOpen] = useState(0);
  return (
    <figure className="panel panel--jobs" data-depth="0.16">
      <div className="panel__glass">
        <header className="panel__bar">
          <Mark />
          <h3>{t.experience}</h3>
          <span className="panel__status">
            <span className="dot" />
            {t.status}
          </span>
        </header>
        {t.jobs.map((job, i) => (
          <section key={job.title} className={`job tone-${job.tone}`} data-open={open === i ? "" : undefined}>
            <button type="button" aria-expanded={open === i} aria-controls={`job-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
              <i className="job__light" />
              <span>
                <strong>{job.title}</strong>
                <small>{job.at}</small>
              </span>
              <time>{job.when}</time>
            </button>
            <div id={`job-${i}`} className="fold" inert={open !== i}>
              <ul>
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
      <figcaption>{t.experienceCaption}</figcaption>
    </figure>
  );
}

function Toolkit({ t }: { t: Content["journey"] }) {
  const [group, setGroup] = useState(0);
  const total = t.groups.reduce((sum, g) => sum + g.tools.length, 0);
  return (
    <figure className="panel panel--tools" data-depth="-0.12">
      <div className="panel__glass">
        <header className="panel__bar">
          <h3>{t.toolkit}</h3>
          <span className="mono">{total}</span>
        </header>
        <div className="panel__tabs" role="group" aria-label={t.toolkit}>
          {t.groups.map((g, i) => (
            <button key={g.name} type="button" aria-pressed={group === i} onClick={() => setGroup(i)}>
              {g.name}
            </button>
          ))}
        </div>
        <ul className="tools" key={group}>
          {t.groups[group].tools.map((tool, i) => (
            <li key={tool.name} style={{ "--i": i } as React.CSSProperties}>
              <span className="tools__logo">{tool.icon ? <Logo name={tool.icon} tinted /> : <i />}</span>
              <bdi>{tool.name}</bdi>
              <small>{tool.tag}</small>
            </li>
          ))}
        </ul>
      </div>
      <figcaption>{t.toolkitCaption}</figcaption>
    </figure>
  );
}

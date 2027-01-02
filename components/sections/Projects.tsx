import Image from "next/image";
import { Line } from "@/components/Icon";
import { Split } from "@/components/Split";
import { AccessPanel } from "@/components/visuals/AccessPanel";
import { FiguresPanel } from "@/components/visuals/FiguresPanel";
import { Pair } from "@/components/visuals/Pair";
import { Screens } from "@/components/visuals/Screens";
import type { Content, Project } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

const two = (n: number) => String(n).padStart(2, "0");

export function Projects({ t }: { t: Content }) {
  const { label, title, intro, list } = t.projects;
  return (
    <section id="projects" className="projects wrap" aria-labelledby="projects-title">
      <header className="projects__head">
        <div>
          <p className="eyebrow">
            <span className="dot" />
            {label}
          </p>
          <h2 id="projects-title" className="title">
            <span className="sr-only">{title}</span>
            <Split laser text={title} />
          </h2>
        </div>
        <p className="projects__intro">{intro}</p>
      </header>
      <ol className="deck">
        {list.map((p, i) => (
          <li key={p.slug} style={{ "--i": i } as React.CSSProperties}>
            <article className={`project tone-${p.tone}`} aria-labelledby={`project-${p.slug}`} data-glow>
              <i className="project__light" />
              <div className="project__text">
                <p className="project__meta">
                  <span className="project__count">
                    <b>{two(i + 1)}</b>/{two(list.length)}
                  </span>
                  {p.kind}
                </p>
                <h3 id={`project-${p.slug}`} className="project__title">
                  {p.title}
                </h3>
                <p className="project__body">{p.body}</p>
                <ul className="chips" dir="ltr">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <a className="project__link" href={p.link ?? whatsappLink(t.contact.demo.replace("{project}", p.title))} target="_blank" rel="noopener noreferrer" aria-label={`${p.action}: ${p.title}, ${t.ui.newTab}`}>
                  {p.action}
                  <span>
                    <Line name="out" />
                  </span>
                </a>
              </div>
              <div className="project__visual" data-row-in>
                <Visual project={p} t={t} />
              </div>
              <i className="project__shade" />
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Visual({ project: { visual, cover }, t }: { project: Project; t: Content }) {
  if (visual.type === "figures" || visual.type === "access") {
    const panel = visual.type === "figures" ? <FiguresPanel t={t.timsah} /> : <AccessPanel t={t.access} />;
    return cover ? <Pair cover={cover}>{panel}</Pair> : panel;
  }
  if (visual.type === "screens") return <Screens label={visual.label} list={visual.list} />;
  return (
    <div className="project__shot" data-shift>
      <Image src={visual.src} width={visual.width} height={visual.height} alt={visual.alt} quality={88} sizes="(max-width: 900px) 100vw, 66vw" />
    </div>
  );
}

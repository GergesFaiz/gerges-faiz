import Image from "next/image";
import { Cta } from "@/components/Cta";
import { Line, Logo } from "@/components/Icon";
import { Signature } from "@/components/visuals/Signature";
import type { Content } from "@/lib/content";
import { site } from "@/lib/site";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as React.CSSProperties;

export function Hero({ t }: { t: Content }) {
  const { hero, ui } = t;
  const away = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <section id="top" className="hero" aria-label={t.fullName}>
      <div className="hero__light" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <p className="eyebrow hero__status hero__in" style={at(0.45)}>
        <span className="dot" />
        {hero.status}
      </p>
      <div className="hero__ring" aria-hidden="true">
        <i />
        <i />
      </div>
      <h1 className="hero__name">
        <span className="hero__word">
          <span>{t.first}</span>
        </span>{" "}
        <span className="hero__word">
          <em>{t.last}</em>
        </span>
      </h1>
      <div className="hero__figure">
        <div className="hero__person">
          <Image src="/portrait/gerges.webp" width={1254} height={1164} alt={hero.alt} priority quality={88} sizes="(max-width: 900px) 120vw, 62vw" />
        </div>
      </div>
      <Signature />
      <div className="hero__side">
        <p className="hero__role hero__in" style={at(0.55)}>
          {hero.role}
        </p>
        <p className="hero__intro hero__in" style={at(0.62)}>
          {hero.intro}
        </p>
      </div>
      <div className="hero__actions hero__in" style={at(0.7)}>
        <Cta href="#projects" label={hero.explore} icon="down" />
        <ul className="hero__links">
          <li>
            <a href={site.cv} download>
              <Line name="down" size={16} />
              {hero.cv}
            </a>
          </li>
          <li>
            <a href={site.github} {...away} aria-label={`GitHub, ${ui.newTab}`}>
              <Logo name="github" size={15} />
              GitHub
            </a>
          </li>
          <li>
            <a href={site.linkedin} {...away} aria-label={`LinkedIn, ${ui.newTab}`}>
              <Logo name="linkedin" size={15} />
              LinkedIn
            </a>
          </li>
          <li>
            <a href="#contact">
              <Line name="out" size={16} />
              {hero.touch}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

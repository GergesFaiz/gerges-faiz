import { Cta } from "@/components/Cta";
import { Line, Logo } from "@/components/Icon";
import { Shape } from "@/components/Shape";
import { Portrait } from "@/components/visuals/Portrait";
import { Signature } from "@/components/visuals/Signature";
import { Stickers } from "@/components/visuals/Stickers";
import type { Content } from "@/lib/content";
import { site } from "@/lib/site";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as React.CSSProperties;

/** Latin letters can move one by one. Arabic letters join, so the word stays whole. */
const pieces = (word: string) => (/[\u0600-\u06ff]/.test(word) ? [word] : [...word]).map((c, i) => <i key={i} className="hero__letter">{c}</i>);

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
      <Shape name="orbit" className="hero__orbit" />
      <h1 className="hero__name">
        <span className="sr-only">{`${t.first} ${t.last}`}</span>
        <span className="hero__word hero__word--first" aria-hidden="true">
          <span>{pieces(t.first)}</span>
        </span>
        <span className="hero__word hero__word--last" aria-hidden="true">
          <em>{pieces(t.last)}</em>
        </span>
      </h1>
      <div className="hero__figure">
        <Portrait alt={hero.alt} />
      </div>
      <Signature />
      <Stickers />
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

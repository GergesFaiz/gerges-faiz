import { Cta } from "@/components/Cta";
import { Line, Logo } from "@/components/Icon";
import { Heading, Split } from "@/components/Split";
import type { Content } from "@/lib/content";
import { icons } from "@/lib/icons";
import { site } from "@/lib/site";

export function About({ t }: { t: Content }) {
  const { label, title, lead, bio, sides } = t.about;
  return (
    <section id="about" className="about wrap" aria-labelledby="about-title">
      <div className="about__top">
        <div>
          <p className="eyebrow">
            <span className="dot" />
            {label}
          </p>
          <Heading id="about-title" title={title} broken />
        </div>
        <p className="about__lead">
          <span className="sr-only">{lead}</span>
          <Split text={lead} />
        </p>
      </div>
      <div className="about__grid">
        <div className="about__bio">
          {bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <Cta href={site.cv} download label={t.hero.cv} icon="down" />
        </div>
        <ul className="sides">
          {sides.map((side) => (
            <li key={side.title} className={`side tone-${side.tone}`} data-glow>
              <i className="side__light" />
              <Line name={side.icon} size={24} className="side__icon" />
              <h3>{side.title}</h3>
              <ul className="logos">
                {side.tools.map((tool) => (
                  <li key={tool} title={icons[tool].label}>
                    <Logo name={tool} size={20} tinted />
                    <span className="sr-only">{icons[tool].label}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

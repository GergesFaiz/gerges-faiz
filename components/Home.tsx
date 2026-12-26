import { content } from "@/lib/content";
import type { Lang } from "@/lib/site";
import { About } from "./sections/About";
import { Band } from "./sections/Band";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { Journey } from "./sections/Journey";
import { Learning } from "./sections/Learning";
import { More } from "./sections/More";
import { Open } from "./sections/Open";
import { Projects } from "./sections/Projects";
import { Services } from "./sections/Services";
import { Story } from "./sections/Story";
import { Intro } from "./Intro";
import { Motion } from "./Motion";
import { Nav } from "./Nav";

export function Home({ lang }: { lang: Lang }) {
  const t = content[lang];
  return (
    <>
      <Intro />
      <Nav lang={lang} name={`${t.first} ${t.last}`} items={t.nav} ui={t.ui} />
      <main>
        <Hero t={t} />
        <Story t={t.story} />
        <Projects t={t} />
        <About t={t} />
        <Band rows={t.band} />
        <Services t={t.services} />
        <Journey t={t.journey} />
        <Open t={t} />
        <More t={t.more} newTab={t.ui.newTab} />
        <Learning t={t.learning} close={t.ui.close} />
        <Contact t={t.contact} newTab={t.ui.newTab} />
      </main>
      <Footer t={t} />
      <Motion />
    </>
  );
}

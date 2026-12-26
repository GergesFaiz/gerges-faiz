"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Content, SectionId } from "@/lib/content";
import { followSystemTheme, hasMotion, rememberPlace, switchMotion, switchTheme, themeChoice, type ThemeChoice } from "@/lib/prefs";
import { pathOf, type Lang } from "@/lib/site";
import { Line, type LineName } from "./Icon";
import { Mark } from "./Mark";

type Props = { lang: Lang; name: string; items: Content["nav"]; ui: Content["ui"] };

const themes: { id: ThemeChoice; icon: LineName }[] = [
  { id: "system", icon: "screen" },
  { id: "light", icon: "sun" },
  { id: "dark", icon: "moon" },
];

const never = () => () => undefined;

export function Nav({ lang, name, items, ui }: Props) {
  const [compact, setCompact] = useState(false);
  const [current, setCurrent] = useState<SectionId | null>(null);
  const [menu, setMenu] = useState(false);
  const other: Lang = lang === "en" ? "ar" : "en";

  useEffect(() => {
    const scroll = () => setCompact(scrollY > 40);
    scroll();
    addEventListener("scroll", scroll, { passive: true });
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id as SectionId)),
      { rootMargin: "-45% 0px -50%" },
    );
    document.querySelectorAll("main > section[id]").forEach((s) => seen.observe(s));
    return () => {
      removeEventListener("scroll", scroll);
      seen.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menu) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    const wide = matchMedia("(min-width: 1081px)");
    const close = () => setMenu(false);
    addEventListener("keydown", key);
    wide.addEventListener("change", close);
    document.documentElement.dataset.menu = "open";
    return () => {
      removeEventListener("keydown", key);
      wide.removeEventListener("change", close);
      delete document.documentElement.dataset.menu;
    };
  }, [menu]);

  const links = items.map((item) => (
    <a key={item.id} href={`#${item.id}`} aria-current={current === item.id ? "true" : undefined} onClick={() => setMenu(false)}>
      {item.label}
    </a>
  ));

  return (
    <header className="nav" data-compact={compact || menu ? "" : undefined}>
      <i className="nav__plate" />
      <a className="nav__brand" href="#top" aria-label={`${name}, ${ui.top}`} onClick={() => setMenu(false)}>
        <Mark />
        <span>{name}</span>
      </a>
      <nav className="nav__links">{links}</nav>
      <div className="nav__actions">
        <a className="nav__icon" href={pathOf(other)} hrefLang={other} lang={other} title={ui.language} aria-label={ui.language} onClick={rememberPlace}>
          <Line name="language" />
        </a>
        <Preferences ui={ui} />
        <a className="nav__cta" href="#contact" onClick={() => setMenu(false)}>
          {ui.start}
          <Line name="out" size={15} />
        </a>
        <button type="button" className="nav__icon nav__burger" aria-expanded={menu} aria-controls="menu" aria-label={menu ? ui.close : ui.menu} onClick={() => setMenu(!menu)}>
          <Line name={menu ? "close" : "menu"} />
        </button>
      </div>
      <div id="menu" className="menu" inert={!menu} data-open={menu ? "" : undefined}>
        <nav>{links}</nav>
      </div>
    </header>
  );
}

function Preferences({ ui }: { ui: Content["ui"] }) {
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState<ThemeChoice>("dark");
  const motion = useSyncExternalStore(never, hasMotion, () => true);

  useEffect(() => followSystemTheme(), []);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => !box.current!.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current!.focus();
    };
    addEventListener("pointerdown", outside);
    addEventListener("keydown", key);
    return () => {
      removeEventListener("pointerdown", outside);
      removeEventListener("keydown", key);
    };
  }, [open]);

  const pick = (id: ThemeChoice) => {
    const b = button.current!.getBoundingClientRect();
    setChoice(id);
    setOpen(false);
    switchTheme(id, b.left + b.width / 2, b.top + b.height / 2);
  };

  return (
    <div className="prefs" ref={box}>
      <button
        ref={button}
        type="button"
        className="nav__icon prefs__button"
        aria-expanded={open}
        aria-controls="prefs"
        aria-label={ui.theme}
        title={ui.theme}
        onClick={() => {
          setChoice(themeChoice());
          setOpen(!open);
        }}
      >
        <Line name="moon" className="prefs__moon" />
        <Line name="sun" className="prefs__sun" />
      </button>
      <div id="prefs" className="prefs__menu" data-open={open ? "" : undefined} inert={!open}>
        <p className="mono">{ui.theme}</p>
        {themes.map(({ id, icon }) => (
          <button key={id} type="button" aria-pressed={choice === id} onClick={() => pick(id)}>
            <Line name={icon} size={16} />
            {ui.themes[id]}
            {choice === id && <Line name="check" size={15} className="prefs__check" />}
          </button>
        ))}
        <button type="button" role="switch" aria-checked={motion} className="prefs__motion" onClick={() => switchMotion(!motion)}>
          <Line name="spark" size={16} />
          {ui.motion}
          <i className="switch" />
        </button>
      </div>
    </div>
  );
}

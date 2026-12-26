export type ThemeChoice = "system" | "light" | "dark";

/** Everything the browser remembers for the visitor. The first script on the page reads the same keys. */
export const keys = { theme: "gf-theme", motion: "gf-motion", intro: "gf-intro", place: "gf-place" } as const;

const lightQuery = "(prefers-color-scheme: light)";
const root = () => document.documentElement;

export const hasMotion = () => root().dataset.motion === "full";

function read(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

export function themeChoice(): ThemeChoice {
  const saved = read(keys.theme);
  return saved === "light" || saved === "system" ? saved : "dark";
}

const resolve = (choice: ThemeChoice) => (choice === "system" ? (matchMedia(lightQuery).matches ? "light" : "dark") : choice);

function paint(choice: ThemeChoice) {
  const theme = resolve(choice);
  root().dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0b0b0c" : "#f2f1ee");
}

/** The new theme opens as a circle from the point that was pressed. */
export function switchTheme(choice: ThemeChoice, x: number, y: number) {
  write(keys.theme, choice);
  if (!document.startViewTransition || !hasMotion() || resolve(choice) === root().dataset.theme) return paint(choice);
  root().dataset.switching = "theme";
  const change = document.startViewTransition(() => paint(choice));
  change.ready
    .then(() => {
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root().animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 800, easing: "cubic-bezier(.65, 0, .2, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => undefined);
  change.finished.finally(() => delete root().dataset.switching);
}

export function followSystemTheme() {
  const query = matchMedia(lightQuery);
  const change = () => themeChoice() === "system" && paint("system");
  query.addEventListener("change", change);
  return () => query.removeEventListener("change", change);
}

/** The visitor's own choice wins over the setting of the computer. The page starts again in the new mode, at the same place. */
export function switchMotion(on: boolean) {
  write(keys.motion, on ? "full" : "calm");
  rememberPlace();
  location.replace(location.pathname);
}

/** Notes which section is on screen, so the page in the other language opens there. */
export function rememberPlace() {
  const sections = [...document.querySelectorAll<HTMLElement>("main > section[id]")];
  const current = sections.findLast((s) => s.getBoundingClientRect().top <= innerHeight * 0.4);
  if (!current) return;
  const box = current.getBoundingClientRect();
  try {
    sessionStorage.setItem(keys.place, JSON.stringify({ id: current.id, part: -box.top / box.height }));
  } catch {}
}

/** Runs before the first paint: theme, motion and whether the opening plays. If the app never starts, everything is shown as it is. */
export const gateScript = `(function(){var d=document.documentElement,q=new URLSearchParams(location.search).get("motion"),g=function(s,k){try{return s.getItem(k)}catch(e){return null}},L=null,S=null;try{L=localStorage;S=sessionStorage;if(q==="full"||q==="calm")L.setItem("${keys.motion}",q)}catch(e){}var t=L&&g(L,"${keys.theme}");d.dataset.theme=t==="light"||(t==="system"&&matchMedia("${lightQuery}").matches)?"light":"dark";var m=(L&&g(L,"${keys.motion}"))||q;if(m==="full"||(m!=="calm"&&!matchMedia("(prefers-reduced-motion: reduce)").matches)){d.dataset.motion="full";if(!location.hash&&S&&!g(S,"${keys.intro}")&&!g(S,"${keys.place}"))d.dataset.intro="play";setTimeout(function(){if(!window.gfReady){delete d.dataset.motion;delete d.dataset.intro}},7000)}})()`;

/** Runs at the end of the page: goes back to the section noted by rememberPlace. */
export const placeScript = `(function(){try{var p=JSON.parse(sessionStorage.getItem("${keys.place}"));sessionStorage.removeItem("${keys.place}");var e=p&&document.getElementById(p.id);if(e){var b=e.getBoundingClientRect();scrollTo({top:b.top+scrollY+b.height*p.part,behavior:"instant"})}}catch(e){}})()`;

declare global {
  interface Window {
    gfReady?: boolean;
  }
}

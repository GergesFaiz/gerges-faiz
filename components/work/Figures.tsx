import type { Figure } from "@/lib/projects";
import s from "./Figures.module.css";

/** For a private project with no pictures to show: the size of the work, in numbers. */
export function Figures({ items }: { items: Figure[] }) {
  return (
    <dl className={s.figures}>
      {items.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

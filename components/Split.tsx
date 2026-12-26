import { Fragment } from "react";
import type { Title } from "@/lib/content";

/** Words that come into view one after the other: they rise from behind a line, or a laser reads each one out of a barcode. Screen readers get the sentence in one piece. */
export function Split({ text, accent, start = 0, laser }: { text: string; accent?: boolean; start?: number; laser?: boolean }) {
  return (
    <span className={laser ? "laser" : "split"} data-split aria-hidden="true">
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className={laser ? "laser__word" : "split__mask"} style={{ "--i": start + i } as React.CSSProperties}>
            <span className={laser ? "laser__text" : "split__word"}>{accent ? <em>{word}</em> : word}</span>
          </span>
        </Fragment>
      ))}
    </span>
  );
}

export function Heading({ title, id, className = "title", broken = false }: { title: Title; id: string; className?: string; broken?: boolean }) {
  return (
    <h2 id={id} className={className}>
      <span className="sr-only">{[title.plain, title.accent].filter(Boolean).join(" ")}</span>
      {title.plain && <Split laser text={title.plain} />}
      {title.plain && (broken ? <br aria-hidden="true" /> : " ")}
      <Split laser text={title.accent} accent start={title.plain ? title.plain.split(" ").length : 0} />
    </h2>
  );
}

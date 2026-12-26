import { Fragment } from "react";
import type { Title } from "@/lib/content";

/** Words that rise from behind a line when they come into view. Screen readers get the sentence in one piece. */
export function Split({ text, accent, start = 0 }: { text: string; accent?: boolean; start?: number }) {
  return (
    <span className="split" data-split aria-hidden="true">
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="split__mask">
            <span className="split__word" style={{ "--i": start + i } as React.CSSProperties}>
              {accent ? <em>{word}</em> : word}
            </span>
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
      {title.plain && <Split text={title.plain} />}
      {title.plain && (broken ? <br aria-hidden="true" /> : " ")}
      <Split text={title.accent} accent start={title.plain ? title.plain.split(" ").length : 0} />
    </h2>
  );
}

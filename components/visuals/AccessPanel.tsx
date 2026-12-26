"use client";

import { useState } from "react";
import type { Content } from "@/lib/content";
import { answer, callers, endpoints, type Caller } from "@/lib/server";

/** The real access rules of Fatorgi Server: pick a caller and the answers change. */
export function AccessPanel({ t }: { t: Content["access"] }) {
  const [caller, setCaller] = useState<Caller>("cashier");
  return (
    <div className="board" data-shift>
      <header className="board__bar">
        <i />
        <i />
        <i />
        <p>{t.heading}</p>
      </header>
      <div className="access">
        <div className="access__callers" role="group" aria-label={t.hint}>
          {callers.map((c) => (
            <button key={c} type="button" aria-pressed={caller === c} onClick={() => setCaller(c)}>
              {t.callers[c]}
            </button>
          ))}
        </div>
        <p className="access__hint">{t.hint}</p>
        <ul className="access__list" dir="ltr" aria-live="polite">
          {endpoints.map((e) => {
            const status = answer(e.access, caller);
            return (
              <li key={e.method + e.path} data-status={status}>
                <span className="access__method">{e.method}</span>
                <code>{e.path}</code>
                <b>{status}</b>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

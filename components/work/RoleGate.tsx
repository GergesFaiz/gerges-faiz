"use client";

import { useId, useState } from "react";
import { answer, endpoints, roles, type Caller } from "@/lib/server";
import s from "./RoleGate.module.css";

const words = { 200: "Allowed", 401: "Sign in first", 403: "Not your role" } as const;

/** Pick who is calling and see which doors of the Fatorgi API open. */
export function RoleGate({ rows = endpoints.length, wide = false }: { rows?: number; wide?: boolean }) {
  const [caller, setCaller] = useState<Caller>("Cashier");
  const id = useId();
  const list = endpoints.slice(0, rows);

  return (
    <div className={s.gate}>
      <fieldset className={s.callers}>
        <legend>Who is calling?</legend>
        <div className={s.options}>
          {roles.map((r) => (
            <label key={r}>
              <input type="radio" name={id} value={r} checked={caller === r} onChange={() => setCaller(r)} />
              <span>{r}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <p className="sr" role="status">
        {caller}: {list.filter((e) => answer(e.access, caller) === 200).length} of {list.length} requests allowed
      </p>
      <ul className={wide ? `${s.list} ${s.wide}` : s.list}>
        {list.map((e) => {
          const code = answer(e.access, caller);
          return (
            <li key={e.does} data-open={code === 200}>
              <span className={s.does}>
                {e.does}
                <code>
                  {[e.method, e.path].filter(Boolean).join(" ")}
                </code>
              </span>
              <span className={s.code}>
                <b>{code}</b> {words[code]}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

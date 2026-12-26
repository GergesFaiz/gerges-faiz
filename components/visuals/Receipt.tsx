import { Bars } from "@/components/Bars";
import { Mark } from "@/components/Mark";
import type { Content } from "@/lib/content";

export type Order = { name: string; email: string; about: string };

/** The message as a till receipt. It comes out of the printer line by line while the form is filled, and is torn off when it is sent. */
export function Receipt({ t: r, order, sent }: { t: Content["contact"]["receipt"]; order: Order; sent: number }) {
  const rows = [
    { label: r.from, value: order.name },
    { label: r.reply, value: order.email },
  ];
  const any = rows.some((x) => x.value.trim()) || !!order.about.trim();
  return (
    <div className="printer" aria-hidden="true">
      <div className="printer__paper" key={sent} data-sent={sent || undefined}>
        <div className="paper">
          <header>
            <Mark />
            <strong>{r.head}</strong>
          </header>
          {rows.map((x) => (
            <div key={x.label} className="paper__fold" data-open={x.value.trim() ? "" : undefined}>
              <p className="paper__row">
                <span>{x.label}</span>
                <bdi>{x.value}</bdi>
              </p>
            </div>
          ))}
          <div className="paper__fold" data-open={order.about.trim() ? "" : undefined}>
            <div className="paper__order">
              <span>{r.order}</span>
              <p>{order.about}</p>
            </div>
          </div>
          <div className="paper__fold" data-open={any ? undefined : ""}>
            <p className="paper__wait">
              {r.waiting}
              <i />
            </p>
          </div>
          <div className="paper__fold" data-open={any ? "" : undefined}>
            <div>
              <p className="paper__row paper__total">
                <span>{r.total}</span>
                <b>{r.value}</b>
              </p>
              <Bars />
              <p className="paper__thanks">{r.thanks}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="printer__body">
        <i />
        <span>
          <i />
          GF-80
        </span>
      </div>
    </div>
  );
}

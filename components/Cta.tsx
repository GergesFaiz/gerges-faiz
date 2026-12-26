import { Line, type LineName } from "./Icon";

type Props = { label: string; icon?: LineName } & ({ href: string; external?: boolean; download?: boolean } | { submit: true });

/** The orange button with a dark circle at its end. */
export function Cta({ label, icon = "out", ...rest }: Props) {
  const inside = (
    <>
      <span>{label}</span>
      <span className="cta__icon">
        <Line name={icon} size={17} />
      </span>
    </>
  );
  if ("submit" in rest)
    return (
      <button type="submit" className="cta">
        {inside}
      </button>
    );
  return (
    <a className="cta" href={rest.href} download={rest.download} {...(rest.external && { target: "_blank", rel: "noopener noreferrer" })}>
      {inside}
    </a>
  );
}

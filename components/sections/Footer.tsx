import { Mark } from "@/components/Mark";
import type { Content } from "@/lib/content";
import { site } from "@/lib/site";

export function Footer({ t }: { t: Content }) {
  const elsewhere = [
    { label: "GitHub", href: site.github },
    { label: "LinkedIn", href: site.linkedin },
    { label: "WhatsApp", href: site.whatsapp },
    { label: t.contact.email, href: `mailto:${site.email}` },
  ];
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div className="footer__brand">
            <Mark />
            <div>
              <strong>{t.fullName}</strong>
              <p>{t.footer.line}</p>
            </div>
          </div>
          <nav aria-label={t.footer.sections}>
            <p className="mono">{t.footer.sections}</p>
            <ul>
              {[...t.nav, { id: "contact", label: t.contact.label }].map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t.footer.elsewhere}>
            <p className="mono">{t.footer.elsewhere}</p>
            <ul>
              {elsewhere.map((e) => (
                <li key={e.label}>
                  <a href={e.href} {...(e.href.startsWith("https") && { target: "_blank", rel: "noopener noreferrer" })}>
                    {e.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="footer__legal">
          <span>
            © {new Date().getFullYear()} {t.fullName} · {t.footer.rights}
          </span>
          <a href="#top">{t.ui.top}</a>
        </div>
        <p className="footer__mark" data-shape="name" data-text={`${t.first} ${t.last}`} aria-hidden="true">
          {t.first} {t.last}
        </p>
      </div>
    </footer>
  );
}

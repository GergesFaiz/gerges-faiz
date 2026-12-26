"use client";

import { useState } from "react";
import { Cta } from "@/components/Cta";
import { Line, Logo } from "@/components/Icon";
import { Heading } from "@/components/Split";
import { Receipt, type Order } from "@/components/visuals/Receipt";
import type { Content } from "@/lib/content";
import { contactMessage, site, whatsappLink } from "@/lib/site";

const empty: Order = { name: "", email: "", about: "" };

export function Contact({ t, newTab }: { t: Content["contact"]; newTab: string }) {
  const [missing, setMissing] = useState(false);
  const [order, setOrder] = useState(empty);
  const [sent, setSent] = useState(0);
  const f = t.form;

  const channels = [
    { label: t.email, value: site.email, href: `mailto:${site.email}`, icon: <Line name="mail" /> },
    { label: t.whatsapp, value: site.phone, href: site.whatsapp, icon: <Logo name="whatsapp" /> },
    { label: "GitHub", value: site.githubName, href: site.github, icon: <Logo name="github" /> },
    { label: "LinkedIn", value: site.linkedinName, href: site.linkedin, icon: <Logo name="linkedin" /> },
  ];

  const write = (e: React.InputEvent<HTMLFormElement>) => {
    const data = new FormData(e.currentTarget);
    setOrder({ name: String(data.get("name")), email: String(data.get("email")), about: String(data.get("about")) });
  };

  const send = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!order.about.trim()) {
      setMissing(true);
      e.currentTarget.querySelector("textarea")!.focus();
      return;
    }
    window.open(whatsappLink(contactMessage(t.message, order)), "_blank", "noopener,noreferrer");
    setSent((n) => n + 1);
  };

  return (
    <section id="contact" className="contact wrap" aria-labelledby="contact-title">
      <header className="section-head">
        <p className="eyebrow">{t.label}</p>
        <div>
          <Heading id="contact-title" className="title title--small" title={t.title} />
          <p className="section-head__intro">{t.intro}</p>
        </div>
      </header>
      <div className="contact__body">
        <Receipt t={t.receipt} order={order} sent={sent} />
        <form className="form" onSubmit={send} onInput={write} noValidate>
          <label>
            {f.name}
            <input name="name" autoComplete="name" maxLength={80} placeholder={f.namePlaceholder} />
          </label>
          <label>
            {f.email}
            <input name="email" type="email" dir="ltr" autoComplete="email" maxLength={120} placeholder={f.emailPlaceholder} />
          </label>
          <label>
            {f.about}
            <textarea name="about" rows={4} maxLength={1200} placeholder={f.aboutPlaceholder} aria-invalid={missing} aria-describedby={missing ? "about-missing" : undefined} onInput={() => setMissing(false)} />
          </label>
          {missing && (
            <p id="about-missing" className="form__error" role="alert">
              {f.needAbout}
            </p>
          )}
          <Cta submit label={f.send} />
          <p className="form__note">{f.note}</p>
        </form>
      </div>
      <p className="contact__hello">{t.hello}</p>
      <ul className="channels">
        {channels.map((c) => {
          const web = c.href.startsWith("https");
          return (
            <li key={c.label}>
              <a href={c.href} {...(web && { target: "_blank", rel: "noopener noreferrer" })}>
                {c.icon}
                <span>
                  <small>{c.label}</small>
                  <bdi dir="ltr">{c.value}</bdi>
                  {web && <span className="sr-only">, {newTab}</span>}
                </span>
                <Line name="out" size={16} className="channels__go" />
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

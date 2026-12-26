export type Lang = "en" | "ar";

export const site = {
  email: "gergesfaiz3@gmail.com",
  phone: "+20 128 085 7093",
  whatsapp: "https://wa.me/201280857093",
  github: "https://github.com/GergesFaiz",
  githubName: "GergesFaiz",
  linkedin: "https://www.linkedin.com/in/gerges-faiz-4133431b5",
  linkedinName: "in/gerges-faiz",
  cv: "/Gerges-Faiz-CV.pdf",
} as const;

export const pathOf = (lang: Lang) => (lang === "ar" ? "/ar" : "/");

/** A WhatsApp link that opens with the message already written. */
export const whatsappLink = (text: string) => `${site.whatsapp}?text=${encodeURIComponent(text)}`;

/** Joins the contact form into one message and leaves out what is empty. */
export function contactMessage(t: { hello: string; iAm: string; emailIs: string }, form: { name: string; email: string; about: string }) {
  const name = form.name.trim();
  const email = form.email.trim();
  const first = [t.hello, name && t.iAm.replace("{name}", name)].filter(Boolean).join(" ");
  return [first, form.about.trim(), email && t.emailIs.replace("{email}", email)].filter(Boolean).join("\n\n");
}

/** Set NEXT_PUBLIC_SITE_URL once the site has its own domain. */
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
);

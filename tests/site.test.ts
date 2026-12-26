import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { content } from "../lib/content.ts";
import { answer } from "../lib/server.ts";
import { contactMessage, site, whatsappLink } from "../lib/site.ts";

const { en, ar } = content;

test("both languages show the same things", () => {
  const shape = (c: typeof en) => ({
    nav: c.nav.map((n) => n.id),
    projects: c.projects.list.map((p) => [p.slug, p.link, p.visual.type, p.visual.type === "screens" && p.visual.list.map((s) => s.src), p.stack]),
    services: c.services.list.map((s) => s.demo),
    sides: c.about.sides.map((s) => s.tools),
    jobs: c.journey.jobs.map((j) => j.points.length),
    tools: c.journey.groups.map((g) => g.tools.map((t) => t.name)),
    log: c.open.log.map((l) => l.year),
    builds: c.more.list.map((b) => [b.href, b.shape]),
    story: c.story.steps.map((s) => s.shape),
    shots: c.more.list.map((b) => b.shots?.map((s) => s.src)),
    courses: c.learning.list.map((l) => l.image?.src),
    figures: c.timsah.figures.map((f) => f.value),
  });
  assert.deepEqual(shape(ar), shape(en));
});

test("every file the page points at exists", () => {
  const shots = en.projects.list.flatMap((p) => (p.visual.type === "shot" ? [p.visual.src] : p.visual.type === "screens" ? p.visual.list.map((s) => s.src) : []));
  const phones = en.more.list.flatMap((b) => b.shots?.map((s) => s.src) ?? []);
  const certificates = en.learning.list.flatMap((c) => (c.image ? [c.image.src] : []));
  for (const file of [site.cv, "/portrait/gerges.webp", "/og.jpg", ...shots, ...phones, ...certificates]) assert.ok(existsSync(`public${file}`), file);
});

test("the contact message leaves out empty fields", () => {
  const t = en.contact.message;
  assert.equal(contactMessage(t, { name: " Mina ", email: "m@x.com", about: "A till" }), "Hi Gerges, I'm Mina.\n\nA till\n\nMy email: m@x.com");
  assert.equal(contactMessage(t, { name: "", email: "", about: "A till" }), "Hi Gerges,\n\nA till");
});

test("the WhatsApp link carries Arabic and symbols safely", () => {
  const text = "أهلًا & شكرًا?\nسطر";
  assert.equal(new URL(whatsappLink(text)).searchParams.get("text"), text);
});

test("the access panel answers like the API", () => {
  assert.equal(answer("public", "none"), 200);
  assert.equal(answer("owner", "none"), 401);
  assert.equal(answer("owner", "cashier"), 403);
  assert.equal(answer("member", "cashier"), 200);
  assert.equal(answer("owner", "owner"), 200);
});

# Gerges Faiz, portfolio

Next.js, TypeScript and GSAP. The opening, the portrait and the moving ground are drawn with plain WebGL2.

Live: https://gerges-faiz.vercel.app

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` makes the production version, `npm start` serves it.

Every push to `main` goes live on Vercel (project `gerges-faiz`). A push to any other branch gets a preview address.

## Change things

| What | Where |
| --- | --- |
| Links, email, CV link, skills, education, certificates, smaller builds | `lib/site.ts` |
| Projects and their pictures | `lib/projects.ts` and `public/work/` |
| The Fatorgi Server role panel, steps and tables | `lib/server.ts` |
| Portrait | `public/portrait/photo.webp` and `machine.webp`, both 1000 by 914 and lined up with each other |
| Colours of the light and dark look | the top of `app/globals.css`, and the ground in `components/land.ts` |
| The GF letters | `lib/mark.ts`. `public/intro/wall-gf.webp` is a picture of them for phones without WebGL |

## Add a project

1. Put its pictures in `public/work/`.
2. In `lib/projects.ts`, copy one of the entries and change it. Its page at `/work/<slug>` is made by itself.
3. `featured: true` gives it a full card on the home page. Without it, the project is listed under "More builds".
4. Leave out `code` when the repo is private. The button becomes "Ask for a demo".

## Add a certificate

Put its picture in `public/certificates/`, then add it at the top of `certificates` in `lib/site.ts`:

```ts
{ title: "Name of the certificate", from: "Who gave it", when: "March 2027", image: { src: "/certificates/name.jpg", width: 1600, height: 1130 } },
```

## Good to know

- The opening plays once per browser session, on the home page only.
- "Start a project" writes a message and opens WhatsApp or the mail app with it. The site stores nothing.
- Fonts: DINish and Hubot Sans, both SIL Open Font License (`app/fonts/`). Logos: simple-icons (CC0) and devicon (MIT).

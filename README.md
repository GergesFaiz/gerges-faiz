# Gerges Faiz: portfolio

One page in English (`/`) and Arabic (`/ar`). Next.js 16, React 19, TypeScript, GSAP and Lenis.

Live: https://gerges-faiz.vercel.app

## Run

```powershell
npm install
npm run dev
```

Then open http://localhost:3000. For the production version: `npm run build`, then `npm start`.

## Change something

| What | Where |
| --- | --- |
| All text, in both languages | `lib/content.ts` |
| Email, phone, GitHub, LinkedIn, CV path | `lib/site.ts` |
| Portrait | `public/portrait/gerges.webp` (transparent background) |
| Project screenshots | `public/work/` |
| Phone screens in More work | `public/apps/` |
| Showcase picture of each project (Overview button and More work) | `public/showcase/` |
| Certificates | `public/certificates/` |
| CV | `public/Gerges-Faiz-CV.pdf` |
| Image shown when the link is shared | `public/og.jpg` (1200 × 630) |
| Shapes made of points | `lib/shapes.ts` |
| Things stuck around the portrait | `components/visuals/Stickers.tsx` |
| Colours and spacing | the top of `styles/base.css` |

A project card takes one screenshot (`shot`), a few with a button for each (`screens`), or a drawn panel. See `visual` in `lib/content.ts`.

## Motion

One cloud of points runs behind the whole page (`lib/motion/field.ts`, WebGL 2). Where an element has `data-shape`, the points gather there into that shape; between shapes they drift as dust. A slow computer gets fewer points by itself, and without motion each shape is drawn once and stays still.

The page follows the "reduce motion" setting of the device. A visitor can change it under the theme button, and `/?motion=full` or `/?motion=calm` sets it once and remembers it. The opening plays once per visit.

## Publishing

Every push to `main` goes live on Vercel (project `gerges-faiz`). A push to any other branch gets a preview address.

Shared links use the Vercel address by themselves. With a domain of its own, set `NEXT_PUBLIC_SITE_URL` to it.

## Checks

```powershell
npm run lint
npm run typecheck
npm test
npm run build
```

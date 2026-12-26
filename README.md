# DS Techpro LLP website

Next.js + Tailwind CSS, exported as a static site.

- `npm install`, then `npm run dev` to work locally
- `npm run build` writes the finished site to `out/`; upload that folder to any static host
- Company email and currency: `lib/site.ts` (the email is a placeholder)
- Sample projects and process text: `app/page.tsx`; services: `components/home/Modules.tsx`
- Demo sample data: `lib/demo-data.ts` (demo page) and `lib/ops-data.ts` (home page)
- Colours, radii, easing and other design tokens: top of `app/globals.css`

The site expects to be served from the root of a domain. For a subfolder, set `basePath` in `next.config.ts`.

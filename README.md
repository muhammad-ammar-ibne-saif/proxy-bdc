# Proxy BDC website

Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion. Fonts (Sora and Manrope) are self-hosted.

## Run it

```
npm install
npm run dev
```

Production: `npm run build` then `npm start`.

## Before launch checklist

1. Copy `.env.example` to `.env.local` and fill it in.
   - `NEXT_PUBLIC_SITE_URL`: the live domain.
   - `NEXT_PUBLIC_CALENDLY_URL`: your scheduler link. It embeds on /contact.
   - `NEXT_PUBLIC_GA_ID`: Google Analytics ID. The cookie notice only appears when this is set, and analytics only load after a visitor accepts.
   - `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`: form submissions are emailed through Resend. Verify the sending domain in Resend first.
   - `CONTACT_WEBHOOK_URL`: optional. Every submission is also posted here as JSON, which is how you store leads in Google Sheets (Apps Script web app), Zapier, Make or a CRM.
2. Fill in `src/lib/site.ts`: phone, address, registered company details, LinkedIn URL and the team list for the About page.
3. Have the Privacy Policy and Terms reviewed by a lawyer.
4. Replace the logo SVG in `src/components/Logo.tsx` and `src/app/icon.svg` with the client's final vector files if they differ.
5. In production, empty fields hide themselves. While running `npm run dev` they show orange "Placeholder" notes so nothing is forgotten.
6. Add the domain in Google Search Console and submit `/sitemap.xml`.

## Editing content

| What | File |
| --- | --- |
| Services, steps, benefits, FAQ, testimonials, client logos | `src/lib/content.ts` |
| Contact details, company details, team, navigation | `src/lib/site.ts` |
| Blog posts | `src/lib/posts.ts` |
| Colors and fonts | `tailwind.config.ts` |

Testimonials and client logos are empty arrays. Add real entries and the sections appear on the homepage automatically.

## Platform recommendation

Next.js on Vercel. It gives the fastest pages (static HTML, tiny JavaScript), free or near-free hosting for a marketing site, HTTPS and backups through Git history, and no plugin updates to keep patched. The trade-off is editing: content lives in the files above, so changes need a developer or a quick edit in GitHub. If the client wants to edit without touching code, add a headless CMS such as Sanity or Storyblok later. The content shapes in `content.ts` and `posts.ts` map directly onto CMS fields.
